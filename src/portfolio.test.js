import { existsSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { en } from './i18n/en.js'
import { fr } from './i18n/fr.js'
import { jobs, projects, schools, skillGroups } from './portfolio.js'

// Chaque élément du portfolio doit avoir ses textes dans les deux langues.
describe('portfolio', () => {
  for (const [lang, t] of [['fr', fr], ['en', en]]) {
    it(`a tous ses textes en ${lang}`, () => {
      for (const { key, kind, caseStudy, images } of projects) {
        const texts = t.work.projects[key]
        expect(texts?.title).toBeTruthy()
        if (caseStudy) {
          expect(texts.need && texts.did && texts.result).toBeTruthy()
        } else {
          expect(texts.text).toBeTruthy()
        }
        // Une capture sans description serait muette pour les lecteurs d'écran.
        if (images) {
          expect(texts.alts).toHaveLength(images.length)
          for (const alt of texts.alts) expect(alt).toBeTruthy()
        }
        expect(t.work[kind]).toBeTruthy()
      }
      for (const { key } of jobs) expect(t.career.jobs[key]?.title).toBeTruthy()
      for (const { key } of schools) expect(t.career.schools[key]?.title).toBeTruthy()
      for (const { key } of skillGroups) expect(t.skills.groups[key]).toBeTruthy()
    })
  }

  it('a toutes ses captures dans public/', () => {
    for (const { images = [] } of projects) {
      for (const image of images) {
        expect(existsSync(new URL(`../public/${image}`, import.meta.url))).toBe(true)
      }
    }
  })

  it("n'a pas de clé en double", () => {
    for (const list of [projects, jobs, schools, skillGroups]) {
      const keys = list.map((item) => item.key)
      expect(new Set(keys).size).toBe(keys.length)
    }
  })
})
