import { describe, expect, it } from 'vitest'
import { parseRegFonts } from '../src/main/fonts'

const SAMPLE = `
HKEY_LOCAL_MACHINE\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Fonts
    Arial (TrueType)    REG_SZ    arial.ttf
    Arial Bold (TrueType)    REG_SZ    arialbd.ttf
    Arial Bold Italic (TrueType)    REG_SZ    arialbi.ttf
    Cambria & Cambria Math (TrueType)    REG_SZ    cambria.ttc
    Segoe UI Semibold (TrueType)    REG_SZ    seguisb.ttf
    Modern (All res)    REG_SZ    modern.fon
    Lobster Regular (TrueType)    REG_SZ    C:\\Users\\me\\AppData\\Local\\Microsoft\\Windows\\Fonts\\Lobster-Regular.ttf
`

describe('Windows font registry', () => {
  it('turns registry entries into font families', () => {
    const fonts = parseRegFonts(SAMPLE, 'C:\\Windows\\Fonts')
    const families = [...new Set(fonts.map((f) => f.family))].sort()
    expect(families).toEqual(['Arial', 'Cambria', 'Cambria Math', 'Lobster', 'Segoe UI'])
    const boldItalic = fonts.find((f) => f.family === 'Arial' && f.italic)!
    expect(boldItalic.weight).toBe(700)
    expect(fonts.find((f) => f.family === 'Lobster')!.path).toContain('Lobster-Regular.ttf')
    expect(fonts.find((f) => f.family === 'Arial' && f.style === 'Regular')!.path).toMatch(/arial\.ttf$/)
  })
})
