import { type ThemeName, themes } from './theme'

/** Renders shared ZuidWest card geometry; the ticker remains outside the card. */
export function SlideShell({
  theme,
  ticker,
  children,
}: {
  theme: ThemeName
  ticker?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <div
      className="group absolute top-[160px] bottom-[112px] left-[134px] flex flex-col gap-[2px] rounded-tl-[42px] rounded-tr-[80px] rounded-bl-[42px] pb-[2px]"
      style={{ backgroundColor: themes[theme].accent, width: '1650px' }}
    >
      {/* The ticker element is always passed but renders nothing without
          items; the card then takes over its rounded bottom-left corner. */}
      <div
        className="font-nunito relative ml-[2px] flex flex-1 flex-col overflow-hidden rounded-tl-[40px] rounded-tr-[40px] group-has-[>[data-ticker]:empty]:rounded-bl-[40px]"
        style={{ backgroundColor: themes[theme].surface }}
      >
        {children}
      </div>
      {ticker && (
        <div data-ticker className="ml-[2px] empty:hidden">
          {ticker}
        </div>
      )}
    </div>
  )
}
