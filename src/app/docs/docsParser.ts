import fs from 'fs'
import path from 'path'
import {cache} from 'react'
import matter from 'gray-matter'
import {docsSections} from '@/docs'
import {markdownToHtml} from '@/core/markdown'

const docsDirectory = path.join(process.cwd(), 'src/docs')

/** Drafts and the points to confirm are shown by `npm run dev` only, never on the published site. */
export const showDrafts = process.env.NODE_ENV === 'development'

export type DocHeading = {id: string; text: string; level: 2 | 3}

export type Doc = {
  slug: string
  href: string
  section: string
  title: string
  /** Shorter title for the menu */
  menuTitle: string
  description: string
  /** Not published yet */
  draft: boolean
  /** What still has to be checked in the app */
  toConfirm: string[]
  headings: DocHeading[]
  /** Button names, question types and other terms in bold or in code, for the search */
  terms: string[]
  contentHtml: string
}

/** What the menu needs, without the content of the pages */
export type DocsMenuSection = {
  title: string
  pages: (Pick<Doc, 'href' | 'draft'> & {title: string; keywords: string})[]
}

const readDoc = (slug: string) => matter(fs.readFileSync(path.join(docsDirectory, `${slug}.md`), 'utf8'))

const textOf = (node: any): string => (node.type === 'text' ? node.value : (node.children ?? []).map(textOf).join(''))

async function parseDoc(
  section: string,
  slug: string,
  publishedSlugs: Set<string>,
  allSlugs: Set<string>,
): Promise<Doc> {
  const {data, content} = readDoc(slug)
  const headings: DocHeading[] = []
  const terms = new Set<string>()

  const contentHtml = await markdownToHtml(content, tree => {
    const visit = (node: any) => {
      if (node.tagName === 'h2' || node.tagName === 'h3')
        headings.push({id: node.properties.id, text: textOf(node), level: node.tagName === 'h2' ? 2 : 3})

      if (node.tagName === 'strong' || node.tagName === 'code') terms.add(textOf(node))

      const linkedSlug = node.tagName === 'a' && /^\/docs\/([^#]+)/.exec(node.properties.href)?.[1]
      if (linkedSlug && !allSlugs.has(linkedSlug)) throw new Error(`${slug}.md links to an unknown page: ${linkedSlug}`)
      // A link to a page that isn't published yet becomes plain text
      if (linkedSlug && !publishedSlugs.has(linkedSlug)) {
        node.tagName = 'span'
        node.properties = {}
      }
      node.children?.forEach(visit)
    }
    visit(tree)
  })

  return {
    slug,
    href: `/docs/${slug}`,
    section,
    title: data.title,
    menuTitle: data.menuTitle ?? data.title,
    description: data.description,
    draft: !!data.draft,
    toConfirm: data.toConfirm ?? [],
    headings,
    terms: [...terms].filter(_ => _.length < 40),
    contentHtml,
  }
}

/** Pages in reading order, without the drafts on the published site */
export const getDocs = cache(async (): Promise<Doc[]> => {
  const entries = docsSections.flatMap(section => section.pages.map(slug => ({section: section.title, slug})))
  const visible = entries.filter(_ => showDrafts || !readDoc(_.slug).data.draft)
  const publishedSlugs = new Set(visible.map(_ => _.slug))
  const allSlugs = new Set(entries.map(_ => _.slug))
  return Promise.all(visible.map(_ => parseDoc(_.section, _.slug, publishedSlugs, allSlugs)))
})

export async function getDocsMenu(): Promise<DocsMenuSection[]> {
  const docs = await getDocs()
  return docsSections
    .map(section => ({
      title: section.title,
      pages: docs
        .filter(_ => _.section === section.title)
        .map(_ => ({
          href: _.href,
          draft: _.draft,
          title: _.menuTitle,
          keywords: [_.title, _.description, ..._.headings.map(h => h.text), ..._.terms].join(' ').toLowerCase(),
        })),
    }))
    .filter(_ => _.pages.length > 0)
}
