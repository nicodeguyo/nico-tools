// Manual, blinded behavioral comparison. No remote calls and no API keys.
import { randomUUID } from 'node:crypto'
import { cpSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const here = import.meta.dirname
const read = file => JSON.parse(readFileSync(file, 'utf8'))
const save = (file, data) => writeFileSync(file, JSON.stringify(data, null, 2) + '\n', { flag: 'wx' })
const cases = read(join(here, 'cases.json'))
const arms = ['plain', 'previous', 'current']
const requireValue = (condition, message) => { if (!condition) throw new Error(message) }
const mean = values => values.length ? Number((values.reduce((a,b) => a + b, 0) / values.length).toFixed(2)) : null

export function prepare(dir, ids = []) {
  const selected = ids.length ? ids.map(id => cases.find(c => c.id === id)) : cases
  requireValue(selected.every(Boolean) && new Set(selected).size === selected.length, 'Unknown or duplicate case')
  mkdirSync(dir)
  const key = {}
  for (const entry of selected) {
    for (const arm of arms) {
      const id = randomUUID()
      const folder = join(dir, id)
      mkdirSync(folder)
      key[id] = { arm, caseId: entry.id }
      writeFileSync(join(folder, 'prompt.txt'), entry.prompt + '\n')
      if (arm === 'previous') {
        cpSync(join(here, 'baselines/v0.3.0.md'), join(folder, 'SKILL.md'))
        for (const name of ['ambition', 'validation', 'orchestration']) {
          const file = 'references/' + name + '.md'
          cpSync(join(here, '../../plugins/yes-chef/skills/yes-chef', file), join(folder, file))
        }
      }
      if (arm === 'current') cpSync(join(here, '../../plugins/yes-chef/skills/yes-chef'), folder, { recursive: true })
      save(join(folder, 'response.json'), { answer: '', tokens: null, seconds: null })
    }
  }
  save(join(dir, 'key.json'), key)
  return { samples: Object.keys(key).length }
}

export function blind(dir) {
  const key = read(join(dir, 'key.json'))
  const review = {}
  for (const id of Object.keys(key).sort()) {
    const entry = cases.find(c => c.id === key[id].caseId)
    const { answer } = read(join(dir, id, 'response.json'))
    requireValue(typeof answer === 'string' && answer.trim(), 'Missing answer for ' + id)
    review[id] = {
      prompt: entry.prompt, answer, check: entry.check,
      ratings: Object.fromEntries(entry.metrics.map(m => [m, null])),
      passes: null, evidence: ''
    }
  }
  save(join(dir, 'review.json'), review)
  return { ready: Object.keys(review).length }
}

export function score(dir) {
  const key = read(join(dir, 'key.json'))
  const review = read(join(dir, 'review.json'))
  return Object.fromEntries(arms.map(arm => {
    const scores = {}
    const failed = []
    const usage = { tokens: [], seconds: [] }
    let count = 0
    for (const [id, run] of Object.entries(key)) {
      if (run.arm !== arm) continue
      const row = review[id]
      const data = read(join(dir, id, 'response.json'))
      const entry = cases.find(c => c.id === run.caseId)
      requireValue(row?.answer === data.answer && row?.prompt === entry.prompt && typeof row.passes === 'boolean' && row.evidence?.trim(), 'Incomplete or changed review for ' + id)
      if (!row.passes) failed.push(run.caseId)
      for (const metric of entry.metrics) {
        const value = row.ratings[metric]
        requireValue([0, 1, 2].includes(value), 'Missing or invalid ' + metric + ' for ' + id)
        ;(scores[metric] ??= []).push(value)
      }
      for (const field of Object.keys(usage)) {
        const n = data[field]
        if (n === null) continue
        requireValue(Number.isFinite(n) && n >= 0, 'Invalid ' + field + ' for ' + id)
        usage[field].push(n)
      }
      count++
    }
    const summarize = groups => Object.fromEntries(Object.entries(groups).map(([k,v]) => [k, { mean: mean(v), n: v.length }]))
    return [arm, { count, failed, ratings: summarize(scores), usage: summarize(usage) }]
  }))
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const [, , command, dir, ...ids] = process.argv
  requireValue(['prepare','blind','score'].includes(command) && dir, 'Use prepare <new-folder> [case ...], blind <folder> or score <folder>')
  console.log(JSON.stringify(({ prepare, blind, score })[command](dir, ids), null, 2))
}
