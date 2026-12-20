export function isCollectionIndex(slug?: string) {
  return slug === "blog/index" || slug === "gallery/index" || slug === "gallery/song/index"
}

export function isLandingPage(slug?: string) {
  return isCollectionIndex(slug) || ["index", "about"].includes(slug ?? "")
}
