const SENSITIVE_SEARCH_PARAM_PATTERN =
  /(?:token|key|secret|password|passwd|pwd|auth|signature|sig|bearer|credential)/i

export function createChannelFeedUrl(
  feed: string,
  channel: string,
  locationHref = window.location.href,
) {
  const url = new URL(feed, locationHref)
  url.searchParams.set('channel', channel)
  return url
}

export function formatFeedUrlForDisplay(url: URL) {
  const safeUrl = new URL(url)
  safeUrl.username = ''
  safeUrl.password = ''
  safeUrl.hash = ''

  for (const key of new Set(safeUrl.searchParams.keys())) {
    if (SENSITIVE_SEARCH_PARAM_PATTERN.test(key)) {
      safeUrl.searchParams.set(key, 'redacted')
    }
  }

  return safeUrl.toString()
}
