import type {MetadataRoute} from 'next'
import {getAllPosts} from '@/app/blog/postsParser'
import {getDocs} from '@/app/docs/docsParser'
import {appConf} from '@/core/conf'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = (await getAllPosts()).filter(_ => !_.frontmatter.hidden && !_.frontmatter.movedTo)
  const docs = (await getDocs()).filter(_ => !_.draft)

  return [
    ...[
      '',
      '/pricing',
      '/xlsform-editor',
      '/xlsform-repeat-groups',
      '/data-actions',
      '/power-bi-alternative-for-kobotoolbox',
      '/docs',
      '/blog',
      '/contact',
    ].map(path => ({
      url: `${appConf.websiteUrl}${path}`,
    })),
    ...docs.map(doc => ({url: `${appConf.websiteUrl}${doc.href}`})),
    ...posts.map(post => ({
      url: `${appConf.websiteUrl}/blog/${post.slug}`,
      lastModified: new Date(post.frontmatter.date),
    })),
  ]
}
