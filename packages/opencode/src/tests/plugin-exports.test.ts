import { describe, expect, test } from 'bun:test'

describe('plugin module exports', () => {
  test('does not expose a state-mutating test hook to the OpenCode loader', async () => {
    const pluginModule = await import('../index')

    expect('__setBootProfileHydrationForTest' in pluginModule).toBe(false)
  })

  test('server entry serves both OpenCode 1.x and OpenCode 2', async () => {
    const { default: entry } = await import('../v2/server')
    const { AnthropicAuthPlugin } = await import('../index')

    expect(entry.server).toBe(AnthropicAuthPlugin)
    expect(typeof entry.setup).toBe('function')
  })
})
