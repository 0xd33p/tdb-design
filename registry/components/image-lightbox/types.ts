export type ImageLightboxItem = {
  id: string
  src: string
  filename: string
  size: number
}

export type ImageLightboxProps = {
  images: ImageLightboxItem[]
  openIndex: number | null
  onOpenChange?: (open: boolean) => void
  onIndexChange?: (index: number) => void
  onDownload?: (image: ImageLightboxItem) => void
  className?: string
}
