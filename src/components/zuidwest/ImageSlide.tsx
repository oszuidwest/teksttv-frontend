import type { FullScreenSlideData } from '../../types'
import { type ThemeName, themes } from './theme'

export function ImageSlide({
  content,
  theme,
}: {
  content: FullScreenSlideData
  theme: ThemeName
}) {
  const c = themes[theme]
  const caption = content.type === 'image' ? content.caption : undefined
  const attribution = content.type === 'image' ? content.attribution : undefined

  return (
    <div className="absolute inset-0 z-40 bg-black">
      <img src={content.url} alt="" className="h-full w-full object-cover" />
      {/* Translucent so the photo still shows through behind the bar. */}
      {(caption || attribution) && (
        <div
          className="font-nunito absolute right-[136px] bottom-[112px] left-[134px] flex items-center gap-[32px] rounded-tr-[40px] rounded-bl-[40px] py-[20px] pr-[40px] pl-[56px]"
          style={{ backgroundColor: `${c.accentDark}d9` }}
        >
          {caption && (
            <span className="line-clamp-2 min-w-0 flex-1 text-[36px] leading-[46px] font-bold text-white">
              {caption}
            </span>
          )}
          {attribution && (
            <span
              className="ml-auto max-w-[600px] shrink-0 truncate rounded-full px-[18px] py-[8px] text-[24px] leading-[28px] font-extrabold"
              style={{ backgroundColor: c.accent, color: c.accentDark }}
            >
              Foto: {attribution}
            </span>
          )}
        </div>
      )}
    </div>
  )
}
