import assert from 'node:assert/strict'
import { test } from 'node:test'
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { blind, prepare, score } from '../evals/compare.mjs'

test('match prompts, hide labels from reviewers and distinguish unknown usage from zero', t => {
  const parent = mkdtempSync(join(tmpdir(), 'chef-review-'))
  t.after(() => rmSync(parent, { recursive: true, force: true }))
  const root = join(parent, 'run')
  const read = path => JSON.parse(readFileSync(join(root, path), 'utf8'))
  assert.deepEqual(prepare(root), { samples: 24 })
  assert.throws(() => prepare(root))
  assert.throws(() => blind(root), /Missing answer/)
  const key = read('key.json')
  const prompts = new Map()
  for (const [id, { arm, caseId }] of Object.entries(key)) {
    assert.equal(existsSync(join(root, id, 'references/grilling.md')), arm === 'current')
    assert.equal(existsSync(join(root, id, 'references/ambition.md')), arm !== 'plain')
    const prompt = readFileSync(join(root, id, 'prompt.txt'), 'utf8')
    if (prompts.has(caseId)) assert.equal(prompt, prompts.get(caseId))
    prompts.set(caseId, prompt)
    const tokens = arm === 'plain' ? 15 : null
    writeFileSync(join(root, id, 'response.json'), JSON.stringify({ answer: 'Example', tokens, seconds: 2 }))
  }
  assert.deepEqual(blind(root), { ready: 24 })
  assert.throws(() => score(root), /Incomplete/)
  const review = read('review.json')
  for (const [id, row] of Object.entries(review)) {
    assert.ok(!('arm' in row) && !('tokens' in row))
    row.evidence = 'fixture'
    row.passes = key[id].caseId !== 'revision'
    for (const name of Object.keys(row.ratings)) row.ratings[name] = 1
  }
  const save = () => writeFileSync(join(root, 'review.json'), JSON.stringify(review))
  save()
  const result = score(root)
  assert.equal(result.plain.count, 8)
  assert.deepEqual(result.previous.failed, ['revision'])
  assert.deepEqual(result.plain.usage.tokens, { mean: 15, n: 8 })
  assert.deepEqual(result.current.usage.tokens, { mean: null, n: 0 })
  assert.deepEqual(result.current.ratings.experiment, { mean: 1, n: 4 })
  Object.values(review)[0].ratings.intent = 3
  save()
  assert.throws(() => score(root), /invalid intent/)
})
