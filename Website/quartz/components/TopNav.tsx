import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { FullSlug, resolveRelative } from "../util/path"

const TopNav: QuartzComponent = ({ fileData }: QuartzComponentProps) => {
  const current = fileData.slug ?? ("index" as FullSlug)
  const links = [
    { label: "Blog", slug: "blog/index" as FullSlug, folder: "blog/" },
    { label: "Gallery", slug: "gallery/index" as FullSlug, folder: "gallery/" },
    { label: "About", slug: "about" as FullSlug, folder: undefined },
  ]

  return (
    <nav class="site-nav" aria-label="Primary navigation">
      <a class="site-brand" href={resolveRelative(current, "index" as FullSlug)}>
        Narog
      </a>
      <div class="site-nav-links">
        {links.map((link) => {
          const active =
            current === link.slug || (link.folder !== undefined && current.startsWith(link.folder))
          return (
            <a
              class={active ? "site-nav-link active" : "site-nav-link"}
              href={resolveRelative(current, link.slug)}
              aria-current={current === link.slug ? "page" : undefined}
            >
              {link.label}
            </a>
          )
        })}
      </div>
    </nav>
  )
}

export default (() => TopNav) satisfies QuartzComponentConstructor
