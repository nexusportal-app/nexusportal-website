import type {Metadata} from 'next'
import Link from 'next/link'
import {Box} from '@mui/material'
import {docsSections} from '@/docs'
import {getDocs} from '@/app/docs/docsParser'
import {DraftTag} from '@/app/docs/DraftTag'
import {appConf} from '@/core/conf'
import {m} from '@/core/i18n'

const url = `${appConf.websiteUrl}/docs`

export const metadata: Metadata = {
  title: m.docs_.metaTitle,
  description: m.docs_.description,
  alternates: {canonical: url},
  openGraph: {
    title: m.docs_.metaTitle,
    description: m.docs_.description,
    url,
    images: [`${appConf.websiteUrl}/ss3/ss-dashboard.png`],
  },
}

export default async function DocsHomePage() {
  const docs = await getDocs()
  const [first] = docs

  return (
    <>
      <Box component="h1" sx={{fontSize: {xs: '2rem', sm: '2.4rem'}, fontWeight: 700, lineHeight: 1.2, mt: 0, mb: 0.5}}>
        {m.docs_.title}
      </Box>
      <Box component="p" sx={{m: 0, mb: 1, fontSize: '1.1rem', color: 'text.secondary', maxWidth: 640}}>
        {m.docs_.description}
      </Box>
      <Box component="p" sx={{m: 0, mb: 2, a: {color: 'primary.main', fontWeight: 700}}}>
        {m.docs_.startHere} <Link href={first.href}>{first.title}</Link>
      </Box>
      <Box sx={{display: 'grid', gap: 1, gridTemplateColumns: {xs: '1fr', sm: '1fr 1fr', lg: '1fr 1fr 1fr'}}}>
        {docsSections.map(section => {
          const pages = docs.filter(_ => _.section === section.title)
          if (pages.length === 0) return null
          return (
            <Box
              key={section.title}
              component="section"
              sx={{p: 1.25, border: '1px solid', borderColor: 'divider', borderRadius: '16px'}}
            >
              <Box component="h2" sx={{fontSize: '1.15rem', fontWeight: 700, m: 0}}>
                {section.title}
              </Box>
              <Box component="p" sx={{m: 0, mb: 0.75, color: 'text.secondary'}}>
                {section.description}
              </Box>
              <Box component="ul" sx={{m: 0, p: 0, listStyle: 'none', a: {color: 'primary.main'}, li: {py: 0.2}}}>
                {pages.map(page => (
                  <li key={page.slug}>
                    <Link href={page.href}>{page.menuTitle}</Link> {page.draft && <DraftTag />}
                  </li>
                ))}
              </Box>
            </Box>
          )
        })}
      </Box>
    </>
  )
}
