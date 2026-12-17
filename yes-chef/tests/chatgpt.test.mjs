import { test } from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { tmpdir } from 'node:os'

const project = join(import.meta.dirname, '../..')
const source = join(project, 'plugins', 'yes-chef', 'skills', 'yes-chef')
function fixture(t) {
  const home = mkdtempSync(join(tmpdir(), 'Yes Chef test '))
  t.after(() => rmSync(home, { recursive: true, force: true }))
  const env = { HOME: home, TMPDIR: home, CODEX_HOME: join(home, '.codex'), PATH: process.env.PATH }
  const target = join(home, '.agents', 'skills', 'yes-chef')
  const command = join(home, 'Install-Yes-Chef.command')
  const publish = (...args) => spawnSync(process.execPath, [join(project, 'yes-chef/scripts/publish.mjs'), ...args], { env, encoding: 'utf8' })
  const run = () => spawnSync(command, [], { cwd: home, env, encoding: 'utf8' })
  const prepared = publish('chatgpt', home)
  assert.equal(prepared.status, 0, prepared.stderr)
  return { home, target, command, publish, run }
}

test('export is standalone and repeat installation preserves global instructions', t => {
  const { home, target, run } = fixture(t)
  assert.equal(existsSync(target), false)
  mkdirSync(join(home, '.codex'))
  const existing = join(home, '.codex', 'AGENTS.md')
  writeFileSync(existing, 'My rules')
  const first = run()
  assert.equal(first.status, 0, first.stderr)
  assert.equal(run().status, 0)
  for (const path of ['SKILL.md', 'agents/openai.yaml', 'references/ambition.md', 'references/grilling.md', 'references/orchestration.md', 'references/validation.md']) {
    assert.deepEqual(readFileSync(join(target, path)), readFileSync(join(source, path)))
  }
  assert.equal(readFileSync(existing, 'utf8'), 'My rules')
  assert.equal(existsSync(join(home, '.claude')), false)
})
test('preserve a locally edited copy and a previous export', t => {
  const { home, target, publish, run, command } = fixture(t)
  assert.equal(run().status, 0)
  const local = join(target, 'SKILL.md')
  writeFileSync(local, 'my edits')
  assert.equal(run().status, 1)
  assert.equal(readFileSync(local, 'utf8'), 'my edits')
  writeFileSync(command, 'previous export')
  assert.notEqual(publish('chatgpt', home).status, 0)
  assert.equal(readFileSync(command, 'utf8'), 'previous export')
})
test('skip a symlink at the target', t => {
  const { target, home, run } = fixture(t)
  mkdirSync(join(home, '.agents/skills'), { recursive: true })
  symlinkSync(home, target)
  assert.equal(run().status, 1)
  assert.equal(existsSync(join(home, 'SKILL.md')), false)
})
test('avoid a duplicate when the legacy Codex copy is present', t => {
  const { target, home, run } = fixture(t)
  mkdirSync(join(home, '.codex/skills/yes-chef'), { recursive: true })
  assert.equal(run().status, 1)
  assert.equal(existsSync(target), false)
})
test('keep existing Codex and repository publishing and drift checks working', t => {
  const { publish, home } = fixture(t)
  for (const args of [['codex'], ['repo', join(home, 'demo')]]) {
    assert.equal(publish(...args).status, 0)
    assert.equal(publish('check', ...args).status, 0)
  }
  const prior = join(home, '.codex/skills/yes-chef/SKILL.md')
  assert.deepEqual(readFileSync(prior), readFileSync(join(source, 'SKILL.md')))
  writeFileSync(prior, 'changed')
  assert.equal(publish('check', 'codex').status, 1)
})

const old = readFileSync(join(project, 'yes-chef/evals/baselines/previous.md'))
function previous(target) {
  mkdirSync(join(target, 'agents'), { recursive: true })
  writeFileSync(join(target, 'agents/openai.yaml'), readFileSync(join(source, 'agents/openai.yaml')))
  writeFileSync(join(target, 'SKILL.md'), old)
}
test('update the previous edition once, retain its backup, and preserve other files', t => {
  const { target, run } = fixture(t)
  previous(target)
  writeFileSync(join(target, 'notes.txt'), 'keep me')
  const result = run()
  assert.equal(result.status, 0, result.stderr)
  assert.equal(run().status, 0)
  const backups = readdirSync(target).filter(name => name.startsWith('previous.'))
  assert.equal(backups.length, 1)
  assert.deepEqual(readFileSync(join(target, backups[0])), old)
  assert.deepEqual(readFileSync(join(target, 'SKILL.md')), readFileSync(join(source, 'SKILL.md')))
  assert.equal(readFileSync(join(target, 'notes.txt'), 'utf8'), 'keep me')
})
test('refuse changed settings or symlinked instructions', t => {
  const { target, home, run } = fixture(t)
  previous(target)
  const installed = join(target, 'SKILL.md')
  const settings = join(target, 'agents/openai.yaml')
  const original = readFileSync(settings)
  writeFileSync(installed, old)
  writeFileSync(settings, 'custom metadata')
  assert.equal(run().status, 1)
  assert.deepEqual(readFileSync(installed), old)
  assert.equal(readFileSync(settings, 'utf8'), 'custom metadata')
  writeFileSync(settings, original)
  const link = join(home, 'unchanged.md')
  writeFileSync(link, old)
  rmSync(installed)
  symlinkSync(link, installed)
  assert.equal(run().status, 1)
  assert.deepEqual(readFileSync(link), old)
})

test('leave existing reference directories and customized guides intact', t => {
  const { target, run } = fixture(t)
  previous(target)
  mkdirSync(join(target, 'references'))
  assert.equal(run().status, 1)
  assert.deepEqual(readFileSync(join(target, 'SKILL.md')), old)
  rmSync(join(target, 'references'), { recursive: true })
  assert.equal(run().status, 0)
  const guide = join(target, 'references/validation.md')
  writeFileSync(guide, 'my guide')
  assert.equal(run().status, 1)
  assert.equal(readFileSync(guide, 'utf8'), 'my guide')
})
test('do not double install the shared skill into Codex', t => {
  const { run, publish } = fixture(t)
  assert.equal(run().status, 0)
  assert.notEqual(publish('codex').status, 0)
})
test('Claude shares the core and all four reference guides', () => {
  const result = spawnSync(process.execPath, [join(project, 'yes-chef/scripts/sync-claude.mjs'), '--check'])
  assert.equal(result.status, 0, String(result.stderr))
})

function v030(target) {
  previous(target)
  writeFileSync(join(target, 'SKILL.md'), readFileSync(join(project, 'yes-chef/evals/baselines/v0.3.0.md')))
  mkdirSync(join(target, 'references'))
  for (const name of ['ambition', 'orchestration', 'validation']) {
    const guide = 'references/' + name + '.md'
    writeFileSync(join(target, guide), readFileSync(join(source, guide)))
  }
}
test('0.3.0 upgrade adds the interview, preserves other files and backs up the exact old core once', t => {
  const { target, run } = fixture(t)
  v030(target)
  const before = readFileSync(join(target, 'SKILL.md'))
  const notes = join(target, 'references/private.md')
  writeFileSync(notes, 'untouched')
  for (let pass = 0; pass < 2; pass++) {
    const result = run()
    assert.equal(result.status, 0, result.stderr)
  }
  assert.equal(readFileSync(notes, 'utf8'), 'untouched')
  const backups = readdirSync(target).filter(name => name.startsWith('previous.'))
  assert.equal(backups.length, 1)
  assert.deepEqual(readFileSync(join(target, backups[0])), before)
  for (const path of ['SKILL.md','references/grilling.md']) {
    assert.deepEqual(readFileSync(join(source, path)), readFileSync(join(target, path)))
  }
})
test('0.3.0 never overwrites changed, missing or symlinked guides or a user-owned grilling file', t => {
  const { target, run, home } = fixture(t)
  v030(target)
  const before = readFileSync(join(target, 'SKILL.md'))
  const guide = join(target, 'references/ambition.md')
  const other = join(home, 'owner.md')
  const saved = readFileSync(guide)
  writeFileSync(guide, 'custom')
  assert.equal(run().status, 1)
  rmSync(guide)
  assert.equal(run().status, 1)
  writeFileSync(other, saved)
  symlinkSync(other, guide)
  assert.equal(run().status, 1)
  rmSync(guide)
  writeFileSync(guide, saved)
  const collision = join(target, 'references/grilling.md')
  writeFileSync(collision, 'existing')
  assert.equal(run().status, 1)
  assert.equal(readFileSync(collision, 'utf8'), 'existing')
  assert.deepEqual(readFileSync(join(target, 'SKILL.md')), before)
  assert.ok(!readdirSync(target).some(n => n.startsWith('previous.')))
})
test('combined updater invokes only an existing nico-tools Claude user installation and checks the reported version',
  { skip: process.platform !== 'darwin' }, t => {
    const { home, publish, target } = fixture(t)
    assert.equal(publish('mac', home).status, 0)
    const cmd = join(home, 'Yes-Chef-0.4.0.command')
    const bin = join(home, '.local/bin')
    const dir = join(home, '.claude/plugins')
    mkdirSync(dir, { recursive: true })
    mkdirSync(bin, { recursive: true })
    const cli = join(bin, 'claude')
    writeFileSync(cli, '#!/bin/sh\necho "$*" >> "$HOME/log"\n', { mode: 0o755 })
    const run = () => spawnSync(cmd, [], {
      cwd: home, encoding: 'utf8', env: { HOME: home, PATH: '/usr/bin:/bin', TMPDIR: home }
    })
    const market = repo => writeFileSync(join(dir,'known_marketplaces.json'), JSON.stringify({
      'nico-tools': { source: { source: 'github', repo } }
    }))
    const inventory = version => JSON.stringify({plugins:{'yes-chef@nico-tools':[{version,scope:'user'}]}})
    writeFileSync(join(dir,'installed_plugins.json'), inventory('0.2.1'))
    market('other/repo')
    assert.equal(run().status, 0)
    assert.ok(!existsSync(join(home, 'log')))
    market('nicodeguyo/nico-tools')
    assert.equal(run().status, 1)
    assert.ok(existsSync(join(target, 'references/grilling.md')))
    const calls = 'plugin marketplace update nico-tools\nplugin update yes-chef@nico-tools --scope user\n'
    assert.equal(readFileSync(join(home, 'log'), 'utf8'), calls)
    writeFileSync(cli, `#!/bin/sh
echo "$*" >> "$HOME/log"
if [ "$2" = update ]; then echo '${inventory('0.4.0')}' > "$HOME/.claude/plugins/installed_plugins.json"; fi
`)
    assert.equal(run().status, 0)
    assert.equal(run().status, 0)
    assert.equal(readFileSync(join(home, 'log'), 'utf8'), calls + calls)
  })
