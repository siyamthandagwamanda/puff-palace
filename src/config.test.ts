import { BUSINESS, FLAVOURS, RANGE, SLIDES, whatsappLink } from './config'

describe('config', () => {
  test('whatsappLink targets the business number and encodes the message', () => {
    const url = whatsappLink('Hi & bye\nnew line')
    expect(url.startsWith(`https://wa.me/${BUSINESS.whatsappNumber}?text=`)).toBe(true)
    expect(decodeURIComponent(url.split('?text=')[1])).toBe('Hi & bye\nnew line')
  })

  test('flavours are grouped by brand', () => {
    expect(FLAVOURS.map((g) => g.brand)).toEqual(['Adalya', 'Ameren'])
    expect(FLAVOURS[0].items).toEqual(['Lady Killer', 'Joker', 'Sheik Money', 'Miyagi'])
    expect(FLAVOURS[1].items).toEqual(['Gum & Mint', 'Mint Cream'])
  })

  test('range ids are unique and every image path is a webp', () => {
    expect(new Set(RANGE.map((r) => r.id)).size).toBe(RANGE.length)
    for (const s of SLIDES) expect(s.src).toMatch(/^\/hero\/.+\.webp$/)
    for (const r of RANGE) expect(r.img).toMatch(/^\/products\/.+\.webp$/)
  })
})