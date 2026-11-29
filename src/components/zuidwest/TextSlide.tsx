import type { TextSlideData } from '../../types'
import { SlideShell } from './SlideShell'
import { type ThemeName, themes } from './theme'

export function TextSlide({
  content,
  theme,
  children,
}: {
  content: TextSlideData
  theme: ThemeName
  children?: React.ReactNode
}) {
  const imageUrl = content.image?.url
  const hasImage = !!imageUrl
  const attribution = content.image?.attribution

  return (
    <>
      <SlideShell theme={theme} ticker={children}>
        <div className="h-full overflow-hidden px-[56px] pt-[32px]">
          {/* Reserve wrapped text space for the overlaid photo. */}
          {hasImage && (
            <div
              className="float-right ml-[20px]"
              style={{ width: '448px', height: '408px' }}
            />
          )}

          <h1
            className="mb-[44px] text-[58px] leading-[59px] font-black text-[#1d1d1b]"
            dangerouslySetInnerHTML={{ __html: content.title }}
          />

          <div className="text-[42px] leading-[58px] font-[500] text-[#1d1d1b] [&_p+p]:mt-[0.85em]">
            <div dangerouslySetInnerHTML={{ __html: content.body }} />
          </div>
        </div>
      </SlideShell>

      {/* Outside the card so overlay stripes cross the photo. */}
      {hasImage && (
        <div
          className="absolute top-[160px] right-0 z-10 h-[440px] w-[640px] overflow-hidden"
          style={{ borderBottomLeftRadius: '64px' }}
        >
          <img src={imageUrl} alt="" className="h-full w-full object-cover" />
          {/* Top left: the overlay stripes cover the photo's bottom right. */}
          {attribution && (
            <span
              className="font-nunito absolute top-[16px] left-[16px] max-w-[608px] truncate rounded-full px-[14px] py-[6px] text-[20px] leading-[24px] font-extrabold text-white"
              style={{ backgroundColor: themes[theme].accentDark }}
            >
              Foto: {attribution}
            </span>
          )}
        </div>
      )}
    </>
  )
}
