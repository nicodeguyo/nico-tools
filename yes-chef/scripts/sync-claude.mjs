// The OpenAI edition holds the shared brief. Only the discovery text and
// interface instructions differ for Claude. Run with --check for a read-only test.
import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'

const source = join(import.meta.dirname, '../../plugins/yes-chef/skills/yes-chef')
const target = join(import.meta.dirname, '../skills/yes-chef')
const check = process.argv.includes('--check')
const adapter = readFileSync(join(import.meta.dirname, '../rules/claude.md'), 'utf8').trim()
const description = 'Plan each new interactive job when Yes Chef is enabled. Use for Yes Chef this, Grill me harder or /yes-chef. Read back the outcome, challenge the brief, interview in rounds, confirm alignment and preview the ticket for approval. Skip plain questions, confirmations, answers, raw: requests, just do it, in-scope follow-ups and unattended tasks.'
for (const file of ['SKILL.md', 'references/ambition.md', 'references/grilling.md', 'references/validation.md', 'references/orchestration.md']) {
  const input = readFileSync(join(source, file), 'utf8')
  const output = file === 'SKILL.md'
    ? input.replace(/^description: .+$/m, 'description: ' + JSON.stringify(description)).trimEnd() + '\n\n' + adapter + '\n'
    : input
  const path = join(target, file)
  if (check) {
    if (!existsSync(path) || readFileSync(path, 'utf8') !== output) throw new Error('Run sync-claude.mjs to refresh ' + file)
  } else {
    mkdirSync(join(target, 'references'), { recursive: true })
    writeFileSync(path, output)
  }
}
