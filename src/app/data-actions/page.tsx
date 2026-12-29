import type {Metadata} from 'next'
import type {ReactNode} from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {Box} from '@mui/material'
import ArrowForward from '@mui/icons-material/ArrowForward'
import 'highlight.js/styles/github.css'
import {appConf} from '@/core/conf'
import {m} from '@/core/i18n'
import {markdownToHtml} from '@/core/markdown'
import {Footer} from '@/sections/Footer/Footer'
import {BtnBookDemo} from '@/shared/BtnBookDemo'
import {BtnSignUp} from '@/shared/BtnSignUp'
import {DarkBackground} from '@/shared/DarkBackground'
import {Section} from '@/shared/Section'
import {SectionTitle} from '@/shared/SectionTitle'
import {mapCode, reduceCode} from './code'

const t = m.actions_
const url = `${appConf.websiteUrl}/data-actions`
const editorImage = '/data-actions/editor.webp'
const images = [`${appConf.websiteUrl}${editorImage}`]

const tint = 'color-mix(in srgb, var(--main-palette-primary-main) 9%, transparent)'
/** One background per group, the same in the rows and in their total. */
const groupTints = [tint, 'color-mix(in srgb, #f59e0b 18%, transparent)']

/** For each breakpoint of the section padding, so that it wins over it. */
const flush = {xs: 0, sm: 0}

const twoColumns = {
  display: 'grid',
  gridTemplateColumns: {xs: 'minmax(0, 1fr)', md: 'minmax(0, 1fr) minmax(0, 1fr)'},
  gap: {xs: 2, md: 3},
}

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: {canonical: url},
  openGraph: {title: t.metaTitle, description: t.metaDescription, url, images},
}

export default async function ActionsPage() {
  const {problem, kinds, map, reduce, truth, power} = t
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
              <BtnSignUp variant="contained" sx={{color: 'white'}} />
              <BtnBookDemo variant="outlined" sx={{color: 'primary.light'}} />
            </Box>
            <Flow />
          </Section>
        </DarkBackground>

        <Section sx={{pb: flush}}>
          <Intro {...problem} />
          <Box sx={twoColumns}>
            {problem.forms.map(form => (
              <TablePanel key={form.title} {...form} />
            ))}
          </Box>
          <Lead html={problem.result} sx={{mt: 2.5, textAlign: 'center'}} />
        </Section>

        <Section sx={{pb: flush}}>
          <Intro {...kinds} />
          <Box sx={{display: 'grid', gridTemplateColumns: {xs: '1fr', sm: '1fr 1fr'}, gap: 1}}>
            {kinds.list.map(_ => (
              <Card key={_.title} title={_.title} desc={_.desc}>
                <Box sx={{mb: 0.5, fontSize: '1.1rem', fontWeight: 700, color: 'primary.main'}}>{_.rule}</Box>
              </Card>
            ))}
          </Box>
        </Section>

        <Section sx={{pb: flush}}>
          <Intro {...map} />
          <Box sx={twoColumns}>
            <TablePanel {...map.steps} />
            <Panel title={map.codeTitle} caption={map.codeCaption}>
              <Code label={map.codeTitle} code={mapCode} />
            </Panel>
          </Box>
          <Box sx={{maxWidth: 760, mx: 'auto', mt: 3}}>
            <TablePanel {...map.output} />
          </Box>
        </Section>

        <Section>
          <Intro {...reduce} />
          <Box sx={twoColumns}>
            <TablePanel {...reduce.input} />
            <TablePanel {...reduce.output} />
          </Box>
          <Box sx={{maxWidth: 760, mx: 'auto', mt: 3}}>
            <Panel title={reduce.codeTitle} caption={reduce.codeCaption}>
              <Code label={reduce.codeTitle} code={reduceCode} />
            </Panel>
          </Box>
        </Section>

        <Section sx={{pt: flush}}>
          <Intro {...truth} />
          <Box sx={{display: 'grid', gridTemplateColumns: {xs: '1fr', sm: '1fr 1fr'}, gap: 1}}>
            {truth.list.map(_ => (
              <Card key={_.title} {..._} />
            ))}
          </Box>
        </Section>

        <Section sx={{pt: flush}}>
          <Intro {...power} />
          <Box component="figure" sx={{maxWidth: 900, mx: 'auto', my: 0}}>
            <Box sx={{overflow: 'hidden', lineHeight: 0, borderRadius: '16px', boxShadow: 4}}>
              <Image
                src={editorImage}
                width={1045}
                height={588}
                alt={power.imageAlt}
                sizes="(max-width: 932px) 100vw, 900px"
                style={{width: '100%', height: 'auto'}}
              />
            </Box>
            <Box component="figcaption" sx={{mt: 0.75, textAlign: 'center', color: 'text.secondary'}}>
              {power.imageCaption}
            </Box>
          </Box>
          <Box
            sx={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              columnGap: 2,
              rowGap: 0.5,
              mt: 1.5,
              a: {color: 'primary.main', fontWeight: 700},
            }}
          >
            {power.links.map(_ => (
              <Link key={_.href} href={_.href}>
                {_.label}
              </Link>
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
    </>
  )
}

/** The whole example at a glance: left to right on a computer, top to bottom on a phone. */
function Flow() {
  const {sources, map, unified, reduce, report, caption} = t.flow
  return (
    <Box component="figure" sx={{m: 0, mt: 4}}>
      <Box
        sx={{
          display: 'flex',
          flexDirection: {xs: 'column', md: 'row'},
          alignItems: 'center',
          justifyContent: 'center',
          gap: 1,
        }}
      >
        <Box sx={{display: 'flex', flexDirection: {xs: 'row', md: 'column'}, gap: 1}}>
          {sources.map(_ => (
            <FlowBox key={_.title} {..._} />
          ))}
        </Box>
        <FlowArrow label={map} />
        <FlowBox {...unified} />
        <FlowArrow label={reduce} />
        <FlowBox {...report} />
      </Box>
      <Box component="figcaption" sx={{mt: 1.5, opacity: 0.75}}>
        {caption}
      </Box>
    </Box>
  )
}

function FlowBox({title, desc}: {title: string; desc: string}) {
  return (
    <Box
      sx={{
        minWidth: {xs: 150, md: 200},
        px: 1,
        py: 0.75,
        borderRadius: '12px',
        border: '1px solid rgba(255,255,255, 0.18)',
        background: 'rgba(255,255,255, 0.07)',
      }}
    >
      <Box sx={{fontSize: '1.1rem', fontWeight: 700}}>{title}</Box>
      <Box sx={{fontSize: '.9rem', opacity: 0.75}}>{desc}</Box>
    </Box>
  )
}

function FlowArrow({label}: {label: string}) {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: {xs: 'row', md: 'column'},
        alignItems: 'center',
        gap: {xs: 0.5, md: 0},
        px: {md: 1},
        color: 'primary.light',
        fontSize: '1.1rem',
        fontWeight: 700,
      }}
    >
      {label}
      <ArrowForward sx={{transform: {xs: 'rotate(90deg)', md: 'none'}}} />
    </Box>
  )
}

function Lead({html, sx}: {html: string; sx?: object}) {
  return (
    <Box
      component="p"
      sx={{maxWidth: 760, mx: 'auto', my: 0, fontSize: '1.1rem', textWrap: 'pretty', ...sx}}
      dangerouslySetInnerHTML={{__html: html}}
    />
  )
}

function Intro({title, desc}: {title: string; desc: string}) {
  return (
    <Box sx={{mb: 2, textAlign: 'center'}}>
      <SectionTitle sx={{mt: 0, mb: 1, textWrap: 'balance'}}>{title}</SectionTitle>
      <Lead html={desc} />
    </Box>
  )
}

function Card({title, desc, children}: {title: string; desc: string; children?: ReactNode}) {
  return (
    <Box sx={{p: 1.5, borderRadius: 1, backgroundColor: 'background.paper'}}>
      <Box component="h3" sx={{m: 0, mb: 0.25, fontSize: '1.2rem', fontWeight: 700}}>
        {title}
      </Box>
      {children}
      <Box component="p" sx={{m: 0}} dangerouslySetInnerHTML={{__html: desc}} />
    </Box>
  )
}

function Panel({title, caption, children}: {title: string; caption: string; children: ReactNode}) {
  return (
    <Box component="figure" sx={{m: 0}}>
      <Box component="h3" sx={{m: 0, mb: 0.75, fontSize: '1.2rem', fontWeight: 700}}>
        {title}
      </Box>
      {children}
      <Box component="figcaption" sx={{mt: 0.75, color: 'text.secondary'}}>
        {caption}
      </Box>
    </Box>
  )
}

type Table = {
  head: string[]
  body: string[][]
  tintedColumns?: number[]
  /** For each row, the index of its group in `groupTints`. */
  groups?: number[]
}

function TablePanel({title, caption, table}: {title: string; caption: string; table: Table}) {
  const {head, body, tintedColumns, groups} = table
  const columnTint = (i: number) => (tintedColumns?.includes(i) ? tint : undefined)
  return (
    <Panel title={title} caption={caption}>
      <Box
        tabIndex={0}
        role="region"
        aria-label={title}
        sx={{overflowX: 'auto', border: '1px solid', borderColor: 'divider', borderRadius: '12px'}}
      >
        <Box
          component="table"
          sx={{
            width: '100%',
            borderCollapse: 'collapse',
            whiteSpace: 'nowrap',
            fontSize: '.9rem',
            'th, td': {px: 0.6, py: 0.5, textAlign: 'left'},
            td: {borderTop: '1px solid', borderColor: 'divider'},
          }}
        >
          <thead>
            <tr>
              {head.map((_, i) => (
                <Box key={_} component="th" scope="col" sx={{backgroundColor: columnTint(i)}}>
                  {_}
                </Box>
              ))}
            </tr>
          </thead>
          <tbody>
            {body.map((row, i) => (
              <Box key={i} component="tr" sx={{backgroundColor: groups && groupTints[groups[i]]}}>
                {row.map((cell, j) => (
                  <Box key={head[j]} component="td" sx={{backgroundColor: columnTint(j)}}>
                    {cell}
                  </Box>
                ))}
              </Box>
            ))}
          </tbody>
        </Box>
      </Box>
    </Panel>
  )
}

async function Code({label, code}: {label: string; code: string}) {
  return (
    <Box
      tabIndex={0}
      role="region"
      aria-label={label}
      sx={{
        overflowX: 'auto',
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: '12px',
        backgroundColor: 'background.paper',
        pre: {m: 0, p: 1, fontSize: '.85rem', lineHeight: 1.6},
        'pre code.hljs': {p: 0, overflow: 'visible', background: 'none'},
      }}
      dangerouslySetInnerHTML={{__html: await markdownToHtml(`\`\`\`ts\n${code}\n\`\`\``)}}
    />
  )
}
