import { describe, expect, it } from 'vitest'
import { en } from './i18n/en.js'
import { fr } from './i18n/fr.js'
import { jobs, projects, schools, skillGroups } from './portfolio.js'

// Chaque élément du portfolio doit avoir ses textes dans les deux langues.
describe('portfolio', () => {
  for (const [lang, t] of [['fr', fr], ['en', en]]) {
    it(`a tous ses textes en ${lang}`, () => {
      for (const { key, kind } of projects) {
        expect(t.work.projects[key]?.title).toBeTruthy()
        expect(t.work.projects[key]?.text).toBeTruthy()
        expect(t.work[kind]).toBeTruthy()
      }
      for (const { key } of jobs) expect(t.career.jobs[key]?.title).toBeTruthy()
      for (const { key } of schools) expect(t.career.schools[key]?.title).toBeTruthy()
      for (const { key } of skillGroups) expect(t.skills.groups[key]).toBeTruthy()
    })
  }

  it("n'a pas de clé en double", () => {
    for (const list of [projects, jobs, schools, skillGroups]) {
      const keys = list.map((item) => item.key)
      expect(new Set(keys).size).toBe(keys.length)
    }
  })
})
