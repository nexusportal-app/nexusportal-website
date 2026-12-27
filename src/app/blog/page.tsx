import {Suspense} from 'react'
import type {Metadata} from 'next'
import {Box} from '@mui/material'
import {getAllPosts} from '@/app/blog/postsParser'
import {BlogList, BlogListFromUrl} from '@/app/blog/BlogList'
import {Page} from '@/shared/Page'
import {SectionTitle} from '@/shared/SectionTitle'
import {appConf} from '@/core/conf'
import {m} from '@/core/i18n'

const url = `${appConf.websiteUrl}/blog`

export const metadata: Metadata = {
  title: m.blog_.metaTitle,
  description: m.blog_.description,
  alternates: {canonical: url},
  openGraph: {
    title: m.blog_.metaTitle,
    description: m.blog_.description,
    url,
    images: [`${appConf.websiteUrl}/ss3/ss-dashboard.png`],
  },
}

export default async function BlogPage() {
  const posts = (await getAllPosts())
    .filter(_ => !_.frontmatter.hidden)
    // The list doesn't need the articles' content, don't send it to the browser
    .map(({slug, frontmatter}) => ({slug, frontmatter}))

  return (
    <Page width="lg" noAnimation>
      <SectionTitle component="h1" sx={{mt: 1, mb: 0.5}}>
        {m.blog}
      </SectionTitle>
      <Box
        component="p"
        sx={{m: 0, mb: 2, textAlign: 'center', textWrap: 'balance', color: 'text.secondary', fontSize: '1.1rem'}}
      >
        {m.blog_.description}
      </Box>
      <Suspense fallback={<BlogList posts={posts} />}>
        <BlogListFromUrl posts={posts} />
      </Suspense>
    </Page>
  )
}
