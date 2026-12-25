export function formatFileSize(size: number) {
  if (!Number.isFinite(size) || size <= 0) {
    return "0 B"
  }
  if (size < 1024) {
    return `${Math.round(size)} B`
  }
  const kilobytes = size / 1024
  if (kilobytes < 1024) {
    const value =
      kilobytes >= 10 ? Math.round(kilobytes) : Number(kilobytes.toFixed(1))
    return `${value} KB`
  }
  const megabytes = kilobytes / 1024
  const value =
    megabytes >= 10 ? Math.round(megabytes) : Number(megabytes.toFixed(1))
  return `${value} MB`
}
