import type {Metadata} from 'next'
import type {ReactNode} from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {Box} from '@mui/material'
import {appConf} from '@/core/conf'
import {m} from '@/core/i18n'
import {Page} from '@/shared/Page'
import {BtnSignUp} from '@/shared/BtnSignUp'
import {BtnXlsFormEditor} from '@/shared/BtnXlsFormEditor'

const t = m.xlsFormEditor_
const url = `${appConf.websiteUrl}/xlsform-editor`
const cover = '/docs/form-editor.webp'

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: {canonical: url},
  openGraph: {
    title: t.metaTitle,
    description: t.metaDescription,
    url,
    images: [`${appConf.websiteUrl}${cover}`],
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: `${m.title} ${m.xlsFormEditor}`,
  description: t.metaDescription,
  url: appConf.xlsFormEditorUrl,
  mainEntityOfPage: url,
  image: `${appConf.websiteUrl}${cover}`,
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  isAccessibleForFree: true,
  offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'},
  publisher: {'@type': 'Organization', name: m.title, url: appConf.websiteUrl},
}

export default function XlsFormEditorPage() {
  return (
    <Page width="md" title={t.title} subTitle={t.subTitle}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{__html: JSON.stringify(jsonLd).replace(/</g, '\\u003c')}}
      />
      <Box sx={{textAlign: 'center', mb: 2}}>
        <BtnXlsFormEditor />
        <Box sx={{mt: 0.5, color: 'text.secondary'}}>{t.openHint}</Box>
      </Box>
      <Screenshot src={cover} alt={t.coverAlt} width={1280} height={800} priority />

      {t.features.map((feature, i) => (
        <Box
          key={feature.title}
          component="section"
          sx={{
            display: 'grid',
            gridTemplateColumns: {xs: '1fr', md: '1fr 1fr'},
            alignItems: 'center',
            gap: {xs: 1, md: 3},
            mt: {xs: 3, md: 5},
          }}
        >
          <Box sx={{order: {md: i % 2}}}>
            <Title>{feature.title}</Title>
            <Text>{feature.desc}</Text>
          </Box>
          <Screenshot {...feature.image} />
        </Box>
      ))}

      <Block title={t.steps.title}>
        <Box component="ol" sx={{m: 0, pl: 1.5, fontSize: '1.1rem', li: {mb: 0.5}}}>
          {t.steps.list.map(step => (
            <li key={step}>{step}</li>
          ))}
        </Box>
        <LinkText>
          {t.guide} <Link href="/docs/create-an-xlsform">{t.guideLink}</Link>
        </LinkText>
      </Block>

      <Block title={t.questionsTitle}>
        {t.questions.map(_ => (
          <Box key={_.question} sx={{mb: 1.25}}>
            <Box component="h3" sx={{m: 0, mb: 0.25, fontSize: '1.15rem', fontWeight: 700}}>
              {_.question}
            </Box>
            <Text>{_.answer}</Text>
          </Box>
        ))}
      </Block>

      <Box component="section" sx={{mt: {xs: 3, md: 5}}}>
        <Title>{t.versions.title}</Title>
        <Text>{t.versions.desc}</Text>
        <Box sx={{display: 'grid', gridTemplateColumns: {xs: '1fr', md: '1fr 1fr'}, gap: 1, mt: 1.5}}>
          <Version {...t.versions.standalone}>
            <BtnXlsFormEditor variant="outlined" />
          </Version>
          <Version {...t.versions.integrated} highlighted>
            <LinkText>
              <Link href="/docs/create-a-form">{t.versions.integrated.formLink}</Link>
              <br />
              <Link href="/docs/connect-kobotoolbox">{t.versions.integrated.koboLink}</Link>
            </LinkText>
            <BtnSignUp variant="contained" sx={{mt: 1}} />
          </Version>
        </Box>
      </Box>
    </Page>
  )
}

function Block({title, children}: {title: string; children: ReactNode}) {
  return (
    <Box component="section" sx={{maxWidth: 760, mx: 'auto', mt: {xs: 3, md: 5}}}>
      <Title>{title}</Title>
      {children}
    </Box>
  )
}

function Version({
  title,
  desc,
  list,
  highlighted,
  children,
}: {
  title: string
  desc: string
  list: string[]
  highlighted?: boolean
  children: ReactNode
}) {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        p: {xs: 1.25, sm: 2},
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: 1,
        backgroundColor: highlighted ? 'background.paper' : undefined,
      }}
    >
      <Box component="h3" sx={{m: 0, mb: 0.5, fontSize: '1.35rem', fontWeight: 700}}>
        {title}
      </Box>
      <Text>{desc}</Text>
      <Box component="ul" sx={{my: 1, pl: 1.5, fontSize: '1.05rem', li: {mb: 0.5}}}>
        {list.map(_ => (
          <li key={_}>{_}</li>
        ))}
      </Box>
      <Box sx={{mt: 'auto'}}>{children}</Box>
    </Box>
  )
}

function Title({children}: {children: ReactNode}) {
  return (
    <Box
      component="h2"
      sx={{m: 0, mb: 0.75, fontSize: {xs: '1.5rem', sm: '1.8rem'}, lineHeight: 1.25, fontWeight: 700}}
    >
      {children}
    </Box>
  )
}

function Text({children}: {children: ReactNode}) {
  return (
    <Box component="p" sx={{m: 0, fontSize: '1.1rem', color: 'text.secondary'}}>
      {children}
    </Box>
  )
}

function LinkText({children}: {children: ReactNode}) {
  return (
    <Box component="p" sx={{m: 0, mt: 1, fontSize: '1.1rem', a: {color: 'primary.main', fontWeight: 700}}}>
      {children}
    </Box>
  )
}

function Screenshot({
  src,
  alt,
  width,
  height,
  priority,
}: {
  src: string
  alt: string
  width: number
  height: number
  priority?: boolean
}) {
  return (
    <Box sx={{img: {display: 'block', borderRadius: '12px', border: '1px solid', borderColor: 'divider'}}}>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        style={{width: '100%', height: 'auto'}}
      />
    </Box>
  )
}
