import { describe, expect, it } from 'vitest'
import { config } from './config.js'

describe('config.siteUrl', () => {
  it('est une adresse complète en https, terminée par « / »', () => {
    // Sans le « / » final, l'image d'aperçu (siteUrl + "apercu.png") serait introuvable.
    expect(config.siteUrl).toMatch(/^https:\/\/.+\/$/)
  })
})
