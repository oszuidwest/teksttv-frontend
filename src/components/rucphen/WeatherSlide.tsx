import type { WeatherDay, WeatherSlideData } from '../../types'
import { tempStyle } from '../../utils/tempColor'
import { WeatherIcon } from '../WeatherIcon'
import { WindArrow } from '../WindArrow'

const slant = 'polygon(8px 0, 100% 0, calc(100% - 8px) 100%, 0 100%)'

function TempPill({ temp, className }: { temp: number; className: string }) {
  return (
    <div
      className={`flex items-center justify-center leading-none ${className}`}
      style={{ ...tempStyle(temp), clipPath: slant }}
    >
      {temp}°
    </div>
  )
}

/** One day column; today is wider, with a yellow header and border. */
function DayColumn({ day }: { day: WeatherDay }) {
  const today = day.day_short === 'vandaag'
  const [weekday, ...date] = day.date.split(' ')
  const pill = today ? 'h-[90px] w-[150px]' : 'h-[72px] w-[116px]'

  return (
    <div
      className={`flex basis-0 flex-col items-center bg-[#5c6069] ${
        today ? 'grow-[1.3] pb-[20px] shadow-[inset_0_0_0_8px_#F7BF19]' : 'grow'
      }`}
    >
      <div
        className={`flex h-[130px] shrink-0 flex-col items-center justify-center self-stretch leading-none ${
          today ? 'bg-[#F7BF19] text-[#1d1d1b]' : 'text-shadow-brand text-white'
        }`}
      >
        <span
          className={`font-bold tracking-wide uppercase ${today ? 'text-[52px]' : 'text-[36px]'}`}
        >
          {today ? 'Vandaag' : weekday}
        </span>
        <span className="mt-[10px] text-[28px] opacity-70">
          {date.join(' ')}
        </span>
      </div>

      {/* The icon gives way when a long description needs three lines. */}
      <WeatherIcon
        icon={day.icon}
        alt={day.description}
        className={`min-h-0 object-contain ${today ? 'size-[180px]' : 'mt-[6px] size-[160px]'}`}
      />
      {/* Two reserved lines keep the other days' temperatures aligned. */}
      <span
        className={`text-shadow-brand shrink-0 px-[24px] text-center leading-tight text-white ${
          today ? 'text-[38px] font-bold' : 'mt-[6px] min-h-[2.5em] text-[30px]'
        }`}
      >
        {day.description}
      </span>

      <div className="mt-[14px] flex shrink-0 gap-[4px]">
        <TempPill
          temp={day.temp_max}
          className={`${pill} font-bold ${today ? 'text-[62px]' : 'text-[48px]'}`}
        />
        <TempPill
          temp={day.temp_min}
          className={`${pill} ${today ? 'text-[52px]' : 'text-[42px]'}`}
        />
      </div>

      <div className="mt-[24px] flex shrink-0 items-center gap-[14px]">
        <WindArrow
          direction={day.wind_direction}
          stroke="white"
          className="size-[52px] shrink-0"
        />
        <span
          className={`text-shadow-brand font-bold text-white ${today ? 'text-[34px]' : 'text-[32px]'}`}
        >
          {day.wind_direction} {day.wind_beaufort}
        </span>
        <span
          className={`text-white/70 ${today ? 'text-[28px]' : 'text-[26px]'}`}
        >
          Bft
        </span>
      </div>
    </div>
  )
}

export function WeatherSlide({
  content,
  children,
}: {
  content: WeatherSlideData
  children?: React.ReactNode
}) {
  return (
    <div className="font-tahoma relative h-full w-full bg-[#BBBBBB]">
      {/* Rucphen diagonal signature gradient. */}
      <svg
        className="absolute inset-0 z-5 h-full w-full"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient
            id="weatherSlantedGradient"
            x1="0%"
            y1="0%"
            x2="18%"
            y2="0.276%"
          >
            <stop offset="0%" stopColor="rgba(0,0,0,0.25)" />
            <stop offset="60%" stopColor="rgba(0,0,0,0)" />
          </linearGradient>
        </defs>
        <rect width="100%" height="100%" fill="url(#weatherSlantedGradient)" />
      </svg>

      <div className="absolute inset-0 flex flex-col">
        <div className="z-20 mt-[92px] flex w-full items-baseline justify-between bg-[#626671] px-[116px] py-[14px]">
          <h1 className="text-shadow-brand text-[51px] font-bold tracking-wide text-white uppercase">
            Weerbericht
          </h1>
          <span className="text-shadow-brand text-[36px] text-white/70">
            Weerstation {content.location}
          </span>
        </div>

        <div className="relative z-10 mt-[12px] mb-[92px] grow overflow-hidden bg-[#70747D] px-[116px]">
          <div className="mt-[30px] flex h-[630px] gap-[12px]">
            {content.days.slice(0, 5).map((day) => (
              <DayColumn key={day.date} day={day} />
            ))}
          </div>
        </div>
      </div>
      {children}
    </div>
  )
}
