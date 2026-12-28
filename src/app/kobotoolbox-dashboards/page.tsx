import type {Metadata} from 'next'
import type {ReactNode} from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {Box} from '@mui/material'
import {appConf} from '@/core/conf'
import {m} from '@/core/i18n'
import {FaqCard} from '@/sections/Faq/FaqCard'
import {Footer} from '@/sections/Footer/Footer'
import {BtnBookDemo} from '@/shared/BtnBookDemo'
import {BtnExplore} from '@/shared/BtnExplore'
import {BtnSignUp} from '@/shared/BtnSignUp'
import {DarkBackground} from '@/shared/DarkBackground'
import {Section} from '@/shared/Section'
import {SectionTitle} from '@/shared/SectionTitle'

const t = m.koboDashboards_
const url = `${appConf.websiteUrl}/kobotoolbox-dashboards`
const images = [`${appConf.websiteUrl}/kobotoolbox-dashboards/cover.jpg`]

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: {canonical: url},
  openGraph: {title: t.metaTitle, description: t.metaDescription, url, images},
}

export default function KoboDashboardsPage() {
  return (
    <>
      <main>
        <DarkBackground>
          <Section sx={{position: 'relative', pt: {xs: 7, sm: 8}, pb: {xs: 3, sm: 4}, textAlign: 'center'}}>
            <Box
              component="h1"
              sx={{
                m: 0,
                fontSize: {xs: '2.2rem', sm: '3rem', md: '3.4rem'},
                fontWeight: 600,
                lineHeight: 1.15,
                textWrap: 'balance',
              }}
            >
              {t.title}
            </Box>
            <Box
              component="p"
              sx={{
                maxWidth: 760,
                mx: 'auto',
                mt: 1,
                mb: 2,
                fontSize: {xs: '1.15rem', sm: '1.3rem'},
                opacity: 0.85,
                textWrap: 'balance',
              }}
            >
              {t.subTitle}
            </Box>
            <Box sx={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 1}}>
              <BtnExplore />
              <BtnSignUp />
            </Box>
            <Box component="figure" sx={{m: 0, mt: 3}}>
              <a href={appConf.demoUrl} target="_blank" rel="noopener">
                <Screenshot
                  src="/kobotoolbox-dashboards/dashboard.webp"
                  height={704}
                  width={1258}
                  alt={t.demoAlt}
                  priority
                />
              </a>
              <Box component="figcaption" sx={{mt: 0.75, opacity: 0.75}}>
                {t.demoCaption}
              </Box>
            </Box>
          </Section>
        </DarkBackground>

        <Section>
          <SectionTitle>{t.steps.title}</SectionTitle>
          <Box
            component="ol"
            sx={{
              display: 'grid',
              gridTemplateColumns: {xs: '1fr', md: '1fr 1fr 1fr'},
              gap: 1,
              m: 0,
              p: 0,
              listStyle: 'none',
            }}
          >
            {t.steps.list.map((step, i) => (
              <Box key={step.title} component="li" sx={{p: 1.5, borderRadius: 1, backgroundColor: 'background.paper'}}>
                <Box sx={{color: 'primary.main', fontWeight: 700, fontSize: '1.5rem'}}>{i + 1}</Box>
                <CardTitle>{step.title}</CardTitle>
                <Box component="p" sx={{m: 0, mb: 0.75}}>
                  {step.desc}
                </Box>
                <TextLink href={step.href}>{step.link}</TextLink>
              </Box>
            ))}
          </Box>
        </Section>

        <Section sx={{pt: 0}}>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {xs: 'minmax(0, 1fr)', md: 'minmax(0, 5fr) minmax(0, 7fr)'},
              gap: {xs: 2, md: 3},
              alignItems: 'center',
            }}
          >
            <Box>
              <SectionTitle sx={{textAlign: 'left', fontSize: {xs: '1.8rem', sm: '2.2rem'}, mt: 0, mb: 1}}>
                {t.features.title}
              </SectionTitle>
              {t.features.list.map(_ => (
                <Box key={_.title} sx={{mb: 1}}>
                  <CardTitle>{_.title}</CardTitle>
                  <Box component="p" sx={{m: 0}}>
                    {_.desc}
                  </Box>
                </Box>
              ))}
              <TextLink href="/docs/dashboard-widgets">{t.features.link}</TextLink>
            </Box>
            <Box component="figure" sx={{m: 0}}>
              <Screenshot
                src="/kobotoolbox-dashboards/filter.webp"
                height={454}
                width={946}
                alt={t.features.imageAlt}
              />
              <Box component="figcaption" sx={{mt: 0.75, color: 'text.secondary'}}>
                {t.features.imageCaption}
              </Box>
            </Box>
          </Box>
        </Section>

        <Section sx={{pt: 0}}>
          <SectionTitle sx={{mb: 1}}>{t.comparison.title}</SectionTitle>
          <Box
            component="p"
            sx={{maxWidth: 760, mx: 'auto', mt: 0, mb: 2, fontSize: '1.1rem', textAlign: 'center', textWrap: 'balance'}}
          >
            {t.comparison.desc}
          </Box>
          {/* Focusable, so that the table can also be scrolled with the keyboard on small screens */}
          <Box role="region" aria-label={t.comparison.title} tabIndex={0} sx={{overflowX: 'auto'}}>
            <Box
              component="table"
              sx={{
                width: '100%',
                minWidth: 760,
                tableLayout: 'fixed',
                borderCollapse: 'collapse',
                'th, td': {
                  p: 0.75,
                  textAlign: 'left',
                  verticalAlign: 'top',
                  borderBottom: '1px solid',
                  borderColor: 'divider',
                },
              }}
            >
              <colgroup>
                <col style={{width: '16%'}} />
                <Box component="col" sx={{backgroundColor: 'background.paper'}} />
              </colgroup>
              <thead>
                <tr>
                  <td />
                  {t.comparison.columns.map(_ => (
                    <th key={_} scope="col">
                      {_}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {t.comparison.rows.map(row => (
                  <tr key={row.label}>
                    <th scope="row">{row.label}</th>
                    {row.values.map((value, i) => (
                      <td key={i}>{value}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </Box>
          </Box>
          <Box
            sx={{
              mt: 1,
              fontSize: '.9rem',
              color: 'text.secondary',
              a: {color: 'primary.main'},
            }}
          >
            {t.comparison.sources}{' '}
            {t.comparison.sourceLinks.map((_, i) => (
              <span key={_.href}>
                {i > 0 && ', '}
                <a href={_.href} target="_blank" rel="noopener">
                  {_.label}
                </a>
              </span>
            ))}
            .
          </Box>
          <Box sx={{mt: 1}}>
            <TextLink href="/blog/nexusportal-vs-odk-vs-kobotoolbox">{t.comparison.link}</TextLink>
          </Box>
        </Section>

        <Section sx={{pt: 0}}>
          <Box sx={{maxWidth: 760, margin: 'auto', '& article a': {color: 'primary.main'}}}>
            <SectionTitle>{m.faq.title}</SectionTitle>
            {t.faq.map(_ => (
              <FaqCard key={_.question} {..._} />
            ))}
          </Box>
        </Section>

        <DarkBackground>
          <Section sx={{position: 'relative', textAlign: 'center'}}>
            <SectionTitle sx={{mt: 0, mb: 1}}>{t.cta.title}</SectionTitle>
            <Box component="p" sx={{m: 0, mb: 2, fontSize: '1.2rem', opacity: 0.85, textWrap: 'balance'}}>
              {t.cta.desc}
            </Box>
            <Box sx={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 1}}>
              <BtnSignUp variant="contained" sx={{color: 'white'}} />
              <BtnBookDemo variant="outlined" sx={{color: 'primary.light'}} />
            </Box>
          </Section>
        </DarkBackground>
      </main>
      <Footer />
      <Box sx={{px: 1, pb: 1, textAlign: 'center', fontSize: '.8rem', color: 'text.secondary'}}>{t.trademarks}</Box>
    </>
  )
}

function Screenshot({alt, ...props}: {src: string; width: number; height: number; alt: string; priority?: boolean}) {
  return (
    <Box
      sx={{
        overflow: 'hidden',
        lineHeight: 0,
        borderRadius: '16px',
        border: '1px solid',
        borderColor: 'divider',
        boxShadow: 4,
      }}
    >
      <Image {...props} alt={alt} sizes="(max-width: 1290px) 100vw, 1258px" style={{width: '100%', height: 'auto'}} />
    </Box>
  )
}

function CardTitle({children}: {children: ReactNode}) {
  return (
    <Box component="h3" sx={{m: 0, mb: 0.25, fontSize: '1.2rem', fontWeight: 700}}>
      {children}
    </Box>
  )
}

function TextLink({href, children}: {href: string; children: ReactNode}) {
  return (
    <Box component="span" sx={{a: {color: 'primary.main', fontWeight: 700}, 'a:hover': {textDecoration: 'underline'}}}>
      <Link href={href}>{children}</Link>
    </Box>
  )
}
