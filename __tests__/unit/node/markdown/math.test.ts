import {
  createMarkdownRenderer,
  disposeMdItInstance
} from 'node/markdown/markdown'
import { compileTemplate } from 'vue/compiler-sfc'

describe('math rendering', () => {
  afterEach(() => {
    disposeMdItInstance()
    vi.doUnmock('markdown-it-mathjax3')
  })

  test('preserves math plugin setup errors', async () => {
    const error = new TypeError('invalid TeX options')
    vi.doMock('markdown-it-mathjax3', () => ({
      default() {
        throw error
      }
    }))
    await expect(
      createMarkdownRenderer(process.cwd(), { math: true })
    ).rejects.toBe(error)
  })

  test('preserves options, SVG attributes and display keyboard access', async () => {
    const md = await createMarkdownRenderer(process.cwd(), {
      math: { tex: { macros: { RR: '\\mathbb{R}' } } }
    })
    const html = await md.renderAsync(
      'Inline $\\RR$.\n\n$$\nx^2 + y^2 = z^2\n$$'
    )
    expect(html.match(/<mjx-container\b/g)).toHaveLength(2)
    expect(html).toMatch(/<mi[^>]*>R<\/mi>/)
    expect(html).not.toMatch(/mathcolor="red"|<style\b|\bviewbox=/)
    expect(html.match(/\bviewBox=/g)).toHaveLength(2)
    expect(html.match(/<mjx-container v-pre tabindex="0" /g)).toHaveLength(1)
    expect(html.match(/<mjx-container v-pre /g)).toHaveLength(2)
  })

  test('compiles literal braces as math content instead of Vue expressions', async () => {
    const md = await createMarkdownRenderer(process.cwd(), { math: true })
    const expression = String.raw`\text{\{\{ unknownValue \}\}}`
    const html = await md.renderAsync(
      `$${expression}$\n\n$$\n${expression}\n$$`
    )
    expect(html).toContain('{{ unknownValue }}')
    const result = compileTemplate({
      source: html,
      filename: 'math.vue',
      id: 'math'
    })
    expect(result.errors).toEqual([])
    expect(result.code).not.toContain('_ctx.unknownValue')
  })
})
