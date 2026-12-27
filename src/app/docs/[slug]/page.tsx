import type {Metadata} from 'next'
import type {ReactNode} from 'react'
import Link from 'next/link'
import {notFound} from 'next/navigation'
import {Box} from '@mui/material'
import 'github-markdown-css/github-markdown-light.css'
import 'highlight.js/styles/github.css'
import {type Doc, getDocs, showDrafts} from '@/app/docs/docsParser'
import {appConf} from '@/core/conf'
import {m} from '@/core/i18n'

type Props = {params: Promise<{slug: string}>}

export const dynamicParams = false

export async function generateStaticParams() {
  return (await getDocs()).map(({slug}) => ({slug}))
}

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {slug} = await params
  const doc = (await getDocs()).find(_ => _.slug === slug)
  if (!doc) return {}
  const url = `${appConf.websiteUrl}${doc.href}`
  return {
    title: `${doc.title} | ${m.title} ${m.docs}`,
    description: doc.description,
    alternates: {canonical: url},
    openGraph: {
      type: 'article',
      title: doc.title,
      description: doc.description,
      url,
      images: [`${appConf.websiteUrl}/ss3/ss-dashboard.png`],
    },
  }
}

export default async function DocPage({params}: Props) {
  const {slug} = await params
  const docs = await getDocs()
  const index = docs.findIndex(_ => _.slug === slug)
  const doc = docs[index]
  if (!doc) notFound()

  return (
    <Box sx={{display: 'flex', alignItems: 'flex-start', gap: 2}}>
      <Box component="article" sx={{flex: 1, minWidth: 0, maxWidth: 760}}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{__html: JSON.stringify(getJsonLd(doc)).replace(/</g, '\\u003c')}}
        />
        <Box sx={{color: 'text.secondary', fontSize: '.9rem', mb: 0.25, 'a:hover': {color: 'primary.main'}}}>
          <Link href="/docs">{m.docs_.title}</Link> › {doc.section}
        </Box>
        <Box
          component="h1"
          sx={{fontSize: {xs: '1.9rem', sm: '2.3rem'}, fontWeight: 700, lineHeight: 1.2, m: 0, mb: 1}}
        >
          {doc.title}
        </Box>
        {doc.draft && <DevNotice title={m.docs_.draftNotice} />}
        {showDrafts && doc.toConfirm.length > 0 && (
          <DevNotice title={`${m.docs_.toConfirm}. ${m.docs_.toConfirmNotice}`}>
            <ul>
              {doc.toConfirm.map(_ => (
                <li key={_}>{_}</li>
              ))}
            </ul>
          </DevNotice>
        )}
        <Box
          className="markdown-body"
          dangerouslySetInnerHTML={{__html: doc.contentHtml}}
          sx={{
            fontSize: {xs: 15, md: 16},
            'h2, h3': {scrollMarginTop: '90px'},
            img: {
              display: 'block',
              maxHeight: 560,
              borderRadius: '12px',
              border: '1px solid',
              borderColor: 'divider',
              my: 1,
            },
            '.markdown-alert-title svg': {mr: 0.5},
          }}
        />
        <Box
          component="nav"
          sx={{
            display: 'grid',
            gridTemplateColumns: {sm: '1fr 1fr'},
            gap: 1,
            mt: 3,
            pt: 1.5,
            borderTop: '1px solid',
            borderColor: 'divider',
          }}
        >
          {docs[index - 1] ? <SiblingLink label={m.docs_.previous} doc={docs[index - 1]} /> : <span />}
          {docs[index + 1] && <SiblingLink label={m.docs_.next} doc={docs[index + 1]} alignRight />}
        </Box>
        <Box sx={{mt: 1.5, color: 'text.secondary', a: {color: 'primary.main', fontWeight: 700}}}>
          {m.docs_.help} <Link href="/contact">{m.docs_.helpLink}</Link>
        </Box>
      </Box>

      {doc.headings.length > 1 && (
        <Box
          component="nav"
          aria-label={m.docs_.onThisPage}
          sx={{
            display: {xs: 'none', lg: 'block'},
            width: 210,
            flexShrink: 0,
            position: 'sticky',
            top: 96,
            maxHeight: 'calc(100vh - 112px)',
            overflowY: 'auto',
            fontSize: '.9rem',
            a: {display: 'block', py: 0.2, color: 'text.secondary'},
            'a:hover': {color: 'primary.main'},
          }}
        >
          <Box sx={{fontWeight: 700, mb: 0.25}}>{m.docs_.onThisPage}</Box>
          {doc.headings.map(_ => (
            <Box key={_.id} sx={{pl: _.level === 3 ? 0.75 : 0}}>
              <a href={`#${_.id}`}>{_.text}</a>
            </Box>
          ))}
        </Box>
      )}
    </Box>
  )
}

function SiblingLink({label, doc, alignRight}: {label: string; doc: Doc; alignRight?: boolean}) {
  return (
    <Box
      sx={{
        a: {
          display: 'block',
          p: 1,
          height: '100%',
          border: '1px solid',
          borderColor: 'divider',
          borderRadius: '12px',
          textAlign: alignRight ? 'right' : 'left',
        },
        'a:hover': {borderColor: 'primary.main'},
      }}
    >
      <Link href={doc.href}>
        <Box sx={{fontSize: '.85rem', color: 'text.secondary'}}>{label}</Box>
        <Box sx={{fontWeight: 700, color: 'primary.main'}}>{doc.menuTitle}</Box>
      </Link>
    </Box>
  )
}

/** Shown by `npm run dev` only */
function DevNotice({title, children}: {title: string; children?: ReactNode}) {
  return (
    <Box
      sx={{
        mb: 1,
        p: 1,
        borderRadius: '12px',
        color: '#5c3900',
        backgroundColor: '#fff3dc',
        ul: {m: 0, mt: 0.25, pl: 1.25},
      }}
    >
      <Box sx={{fontWeight: 700}}>{title}</Box>
      {children}
    </Box>
  )
}

function getJsonLd(doc: Doc) {
  const url = `${appConf.websiteUrl}${doc.href}`
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: doc.title,
      description: doc.description,
      publisher: {'@type': 'Organization', name: m.title, url: appConf.websiteUrl},
      mainEntityOfPage: url,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {'@type': 'ListItem', position: 1, name: m.docs_.title, item: `${appConf.websiteUrl}/docs`},
        {'@type': 'ListItem', position: 2, name: doc.title, item: url},
      ],
    },
  ]
}
