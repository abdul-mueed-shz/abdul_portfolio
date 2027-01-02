import { Vector3 } from 'three'
import { EXHIBIT_COUNT, exhibitSide } from './navigation.js'

/** World landmarks shared by geometry, camera keyframes and the storyboard (docs/STORYBOARD.md). */
export const SCULPTURE_ORIGIN = new Vector3(0, 3.4, 0)
export const FINAL_ORIGIN = new Vector3(0, 3.4, -140)
export const NAME_WALL = new Vector3(-6.6, 11.7, -11)
export const NAME_WALL_YAW = 0.25
export const NAME_WALL_MOBILE = new Vector3(0.5, 12.2, -10.5)
export const ATRIUM = new Vector3(-3, 0, -100)

export const EXHIBIT_Y = 2.6
export const EXHIBIT_SIZE = { w: 4.5, h: 3.0 }
// Keep the original 10 m spacing between exhibits. With the shorter project list,
// the gallery now ends before the engineer chapter's camera path.
const EXHIBIT_SPAN = 50

/** Portfolio exhibits alternate sides of the hall. side = +1 means right of the visitor (x > 0). */
export const EXHIBITS = Array.from({ length: EXHIBIT_COUNT }, (_, i) => {
  const side = exhibitSide(i)
  const depth = i * (EXHIBIT_SPAN / (EXHIBIT_COUNT - 1))
  return { side, position: new Vector3(side * 5.6, EXHIBIT_Y, -24 - depth) }
})

export { exhibitProgress, CHAPTERS, NAV_TARGETS, chapterAt } from './navigation.js'
