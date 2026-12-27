import {getAllPosts, getPostBySlug, Post} from '@/app/blog/postsParser'
import {BlogListItem} from '@/app/blog/BlogListItem'
import {PostPage} from '@/app/blog/[slug]/PostPage'
import {Page} from '@/shared/Page'
import 'github-markdown-css/github-markdown-light.css'
import 'highlight.js/styles/github.css'
import type {Metadata} from 'next'
import {permanentRedirect} from 'next/navigation'
import {appConf} from '@/core/conf'

export async function generateMetadata({params}: {params: Post}): Promise<Metadata> {
  const {slug} = await params
  const post = await getPostBySlug(slug)

  return {
    title: post.frontmatter.title,
    description: post.frontmatter.description,
    alternates: {
      canonical: `https://www.nexusportal.app/blog/${post.slug}`,
    },
    openGraph: {
      type: 'article',
      title: post.frontmatter.title,
      description: post.frontmatter.description,
      url: `https://www.nexusportal.app/blog/${post.slug}`,
      images: [post.frontmatter.coverPath],
    },
  }
}

export default async function PostPagePage({params}: {params: Post}) {
  const {slug} = await params
  const post = await getPostBySlug(slug)
  if (post.frontmatter.movedTo) permanentRedirect(post.frontmatter.movedTo)
  const [authorName, authorJobTitle] = post.frontmatter.author.split('--').map(_ => _.trim())

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.frontmatter.title,
    description: post.frontmatter.description,
    image: `${appConf.websiteUrl}${post.frontmatter.coverPath}`,
    datePublished: post.frontmatter.date,
    author: {'@type': 'Person', name: authorName, jobTitle: authorJobTitle},
    publisher: {'@type': 'Organization', name: 'NexusPortal', url: appConf.websiteUrl},
    mainEntityOfPage: `${appConf.websiteUrl}/blog/${post.slug}`,
  }

  return (
    <Page
      component="article"
      width="sm"
      sx={{
        '.markdown-alert-note': {
          backgroundColor: 'rgba(2, 136, 209, 0.1)',
        },
        '.markdown-alert-title svg': {
          mr: 0.5,
        },
        img: {
          boxShadow: 1,
          width: '100%',
          borderRadius: 1,
          mb: 1,
        },
      }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{__html: JSON.stringify(jsonLd).replace(/</g, '\\u003c')}}
      />
      <BlogListItem post={post} titleComponent="h1" />
      <br />
      <PostPage contentHtml={post.contentHtml} />
    </Page>
  )
}

export async function generateStaticParams() {
  const posts = await getAllPosts()
  return posts.map(p => ({slug: p.slug}))
}
