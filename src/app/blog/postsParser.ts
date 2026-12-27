import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import {markdownToHtml} from '@/core/markdown'

const postsDirectory = path.join(process.cwd(), 'src/posts')

export function getPostSlugs() {
  return fs.readdirSync(postsDirectory)
}

export type Post = {
  slug: string
  frontmatter: {
    date: string
    title: string
    description?: string
    coverPath: string
    tags: string[]
    author: string
    hidden?: boolean
    /** Address that replaces this article, for example a documentation page. The article then redirects to it. */
    movedTo?: string
  }
  contentHtml: string
}

export type PostSummary = Pick<Post, 'slug' | 'frontmatter'>

export async function getPostBySlug(slug: string): Promise<Post> {
  const realSlug = slug.replace(/\.md$/, '')
  const fullPath = path.join(postsDirectory, `${realSlug}.md`)
  const fileContents = fs.readFileSync(fullPath, 'utf8')

  const {data, content} = matter(fileContents)

  const tags = Array.isArray(data.tags)
    ? data.tags
    : typeof data.tags === 'string' && data.tags.trim()
      ? data.tags.split(',')
      : []

  const contentHtml = await markdownToHtml(content)

  return {
    slug: realSlug,
    frontmatter: {...data, tags: tags.map((tag: unknown) => String(tag).trim()).filter(Boolean)} as any,
    contentHtml,
  }
}

export async function getAllPosts() {
  const slugs = getPostSlugs()
  const posts = await Promise.all(slugs.map(slug => getPostBySlug(slug)))

  return posts.sort((a, b) => new Date(b.frontmatter.date).getTime() - new Date(a.frontmatter.date).getTime())
}
