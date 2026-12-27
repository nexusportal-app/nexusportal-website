import type {MetadataRoute} from 'next'
import {getAllPosts} from '@/app/blog/postsParser'
import {appConf} from '@/core/conf'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = (await getAllPosts()).filter(_ => !_.frontmatter.hidden)

  return [
    ...['', '/pricing', '/blog', '/contact'].map(path => ({url: `${appConf.websiteUrl}${path}`})),
    ...posts.map(post => ({
      url: `${appConf.websiteUrl}/blog/${post.slug}`,
      lastModified: new Date(post.frontmatter.date),
    })),
  ]
}
