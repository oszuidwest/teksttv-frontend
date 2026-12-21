import { describe, expect, test } from 'bun:test'
import { createChannelFeedUrl, formatFeedUrlForDisplay } from './feedUrls'

const locationHref = 'https://playout.example/zuidwest-1/?nav'

describe('feed URL helpers', () => {
  test('encodes channel values instead of allowing query injection', () => {
    const url = createChannelFeedUrl(
      'https://example.com/wp-json/teksttv/v1/slides',
      'tv1&admin=1',
      locationHref,
    )

    expect(url.toString()).toBe(
      'https://example.com/wp-json/teksttv/v1/slides?channel=tv1%26admin%3D1',
    )
  })

  test('resolves relative feed URLs and replaces only the channel', () => {
    const url = createChannelFeedUrl(
      '/wp-json/teksttv/v1/slides?site=5&channel=tv1',
      'intern',
      locationHref,
    )

    expect(url.toString()).toBe(
      'https://playout.example/wp-json/teksttv/v1/slides?site=5&channel=intern',
    )
  })

  test('formats feed URLs for display without leaking credentials', () => {
    const url = new URL(
      'https://user:pass@example.com/feed?site=5&token=secret&api_key=abc#frag',
    )

    expect(formatFeedUrlForDisplay(url)).toBe(
      'https://example.com/feed?site=5&token=redacted&api_key=redacted',
    )
  })
})
