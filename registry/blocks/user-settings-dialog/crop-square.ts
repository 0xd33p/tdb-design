import type { Area } from "react-easy-crop"

export const AVATAR_SIZE = 512

const loadImage = (src: string): Promise<HTMLImageElement> =>
  new Promise((resolve, reject) => {
    const image = new Image()
    image.addEventListener("load", () => resolve(image))
    image.addEventListener("error", reject)
    image.src = src
  })

export async function cropSquare(src: string, area: Area): Promise<Blob> {
  const image = await loadImage(src)
  const canvas = document.createElement("canvas")
  const side = Math.min(AVATAR_SIZE, Math.round(area.width))
  canvas.width = side
  canvas.height = side
  const context = canvas.getContext("2d")
  if (!context) throw new Error("canvas unavailable")
  context.drawImage(image, area.x, area.y, area.width, area.height, 0, 0, side, side)
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error("empty crop"))),
      "image/png",
    )
  })
}
