type RGB = [number, number, number]

/**
 * BBC Weather temperature bands, by lowest temperature in °C.
 * @see https://www.bbc.com/weather/features/66293839
 */
const tempBands: [number, RGB][] = [
  [41, [154, 27, 30]],
  [36, [194, 32, 38]],
  [30, [238, 42, 42]],
  [25, [237, 80, 57]],
  [21, [242, 106, 48]],
  [19, [246, 138, 31]],
  [17, [250, 163, 26]],
  [15, [252, 182, 20]],
  [13, [252, 202, 13]],
  [11, [252, 221, 5]],
  [9, [208, 217, 62]],
  [7, [174, 210, 82]],
  [5, [158, 207, 128]],
  [3, [169, 214, 174]],
  [1, [174, 221, 216]],
  [-2, [78, 192, 238]],
  [-5, [62, 163, 218]],
  [-10, [55, 137, 199]],
  [-15, [23, 116, 183]],
  [-21, [20, 98, 170]],
]
const coldest: RGB = [30, 70, 154]

function luminance(r: number, g: number, b: number) {
  const [rs, gs, bs] = [r, g, b].map((v) => {
    const s = v / 255
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs
}

export function tempStyle(temp: number) {
  const [r, g, b] = tempBands.find(([min]) => temp >= min)?.[1] ?? coldest
  return {
    backgroundColor: `rgb(${r},${g},${b})`,
    color: luminance(r, g, b) > 0.21 ? '#1d1d1b' : '#ffffff',
  }
}
