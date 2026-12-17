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
  for (const path of ['SKILL.md', 'agents/openai.yaml', 'references/ambition.md', 'references/orchestration.md', 'references/validation.md']) {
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
test('Claude shares the core and all three reference guides', () => {
  const result = spawnSync(process.execPath, [join(project, 'yes-chef/scripts/sync-claude.mjs'), '--check'])
  assert.equal(result.status, 0, String(result.stderr))
})
