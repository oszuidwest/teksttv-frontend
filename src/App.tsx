import { useEffect, useState } from 'react'
import { useCarousel } from './hooks/useCarousel'
import {
  type IframeSlideComponent,
  renderSlide,
  type SlideKit,
} from './SlideRenderer'

const IFRAME_MAX_AGE_MS = 5 * 60 * 1000

function PersistentIframeSlide({
  component: IframeSlide,
  url,
  active,
}: {
  component: IframeSlideComponent
  url: string
  active: boolean
}) {
  // Doubles as the iframe's key, so renewing it is the reload.
  const [loadedAt, setLoadedAt] = useState(() => Date.now())

  useEffect(() => {
    // Reloading an embed that is on screen puts a blank frame in front of the
    // viewer, so only hidden ones are reloaded.
    if (active) return

    // What is left of the embed's lifetime, not a fresh window per hand-over:
    // a playlist shorter than IFRAME_MAX_AGE_MS would never reach the end of
    // one.
    const refresh = setTimeout(
      () => setLoadedAt(Date.now()),
      Math.max(0, IFRAME_MAX_AGE_MS - (Date.now() - loadedAt)),
    )

    return () => clearTimeout(refresh)
  }, [active, loadedAt])

  return (
    <div
      className="pointer-events-none"
      style={{ visibility: active ? 'visible' : 'hidden' }}
    >
      <IframeSlide key={loadedAt} url={url} active={active} />
    </div>
  )
}

interface AppProps extends SlideKit {
  apiBase: string
  channel?: string
}

function App({ apiBase, channel, slides, Ticker, Frame }: AppProps) {
  const {
    slides: slideData,
    currentSlide,
    tickerItems,
    tickerIndex,
    imagesToPreload,
    iframeUrls,
    paused,
    error,
    navEnabled,
  } = useCarousel({ apiBase, channel })

  if (slideData.length === 0) {
    if (error) {
      return (
        <div className="flex h-[1080px] w-[1920px] items-center justify-center bg-black p-24 text-white">
          <div className="max-w-[1180px] border-l-8 border-red-500 bg-zinc-950 px-12 py-10 shadow-2xl">
            <h1 className="mb-6 text-6xl font-bold">Feed niet beschikbaar</h1>
            <p className="mb-6 text-4xl leading-tight break-words">{error}</p>
            <p className="text-2xl text-zinc-300">
              Controleer de feed-url, channel-parameter, CORS en JSON-output. De
              app probeert automatisch opnieuw te laden.
            </p>
          </div>
        </div>
      )
    }

    return <div>Loading...</div>
  }

  const currentSlideData = slideData[currentSlide] ?? slideData[0]
  if (!currentSlideData) {
    return <div>Loading...</div>
  }

  const IframeSlide = slides.iframe
  const activeIframeUrl =
    currentSlideData.type === 'iframe' ? currentSlideData.url : null

  const tickerElement = (
    <Ticker items={tickerItems} currentIndex={tickerIndex} />
  )

  // Keep keyed iframe URLs mounted so returning embeds do not reload; inactive
  // instances refresh periodically without touching the live slide.
  const iframeLayer = IframeSlide
    ? iframeUrls.map((url) => (
        <PersistentIframeSlide
          key={url}
          component={IframeSlide}
          url={url}
          active={url === activeIframeUrl}
        />
      ))
    : null

  // Iframe slides render through the persistent layer; themes without an
  // iframe component intentionally leave those slides blank.
  const slideElement =
    currentSlideData.type === 'iframe'
      ? null
      : renderSlide(slides, currentSlideData, tickerElement, currentSlide)

  const content = (
    <>
      {imagesToPreload.map((url) => (
        <link key={url} rel="preload" as="image" href={url} />
      ))}
      {slideElement}
      {iframeLayer}
    </>
  )

  return (
    <div className="relative h-[1080px] w-[1920px]">
      {Frame ? <Frame>{content}</Frame> : content}
      {navEnabled && (
        <div className="absolute top-2 right-2 z-50 rounded bg-black/70 px-3 py-1.5 font-mono text-xs text-white">
          {paused ? '⏸' : '▶'} {currentSlide + 1}/{slideData.length}
        </div>
      )}
    </div>
  )
}

export default App
