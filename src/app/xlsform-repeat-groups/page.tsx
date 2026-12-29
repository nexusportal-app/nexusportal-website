import type {Metadata} from 'next'
import type {ReactNode} from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {Box} from '@mui/material'
import Cancel from '@mui/icons-material/CancelOutlined'
import CheckCircle from '@mui/icons-material/CheckCircle'
import FilterAlt from '@mui/icons-material/FilterAlt'
import RemoveCircle from '@mui/icons-material/RemoveCircleOutline'
import {appConf} from '@/core/conf'
import {m} from '@/core/i18n'
import {Footer} from '@/sections/Footer/Footer'
import {BtnBookDemo} from '@/shared/BtnBookDemo'
import {BtnSignUp} from '@/shared/BtnSignUp'
import {DarkBackground} from '@/shared/DarkBackground'
import {Section} from '@/shared/Section'
import {SectionTitle} from '@/shared/SectionTitle'
import {FilledForm} from './FilledForm'
import {tint} from './tint'

const t = m.repeatGroups_
const url = `${appConf.websiteUrl}/xlsform-repeat-groups`
const cover = '/docs/repeat.webp'
const images = [`${appConf.websiteUrl}${cover}`]

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: {canonical: url},
  openGraph: {title: t.metaTitle, description: t.metaDescription, url, images},
}

export default function RepeatGroupsPage() {
  const {ownTable, rows, columns} = t.views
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
            <Box component="figure" sx={{m: 0, mt: 3}}>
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
                <Image
                  src={cover}
                  width={1400}
                  height={593}
                  alt={t.coverAlt}
                  priority
                  sizes="(max-width: 1290px) 100vw, 1258px"
                  style={{width: '100%', height: 'auto'}}
                />
              </Box>
              <Box component="figcaption" sx={{mt: 0.75, opacity: 0.75}}>
                {t.coverCaption}
              </Box>
            </Box>
          </Section>
        </DarkBackground>

        <Section sx={{pb: 0}}>
          <Intro {...t.form} />
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {xs: 'minmax(0, 1fr)', md: 'minmax(0, 1fr) minmax(0, 1fr)'},
              gap: {xs: 2, md: 3},
            }}
          >
            <FormPanel {...t.form.xlsForm}>
              <DataTable {...t.form.xlsForm.table} label={t.form.xlsForm.caption} />
            </FormPanel>
            <FormPanel {...t.form.filled}>
              <FilledForm />
            </FormPanel>
          </Box>
        </Section>

        <Section sx={{display: 'grid', gap: {xs: 4, md: 6}}}>
          <Intro {...t.transition} />
          <View {...ownTable}>
            <Box sx={{display: 'flex', gap: 0.5, mb: 0.75, fontSize: '.9rem', fontWeight: 700}}>
              {ownTable.tabs.map((tab, i) => (
                <Box
                  key={tab}
                  sx={{
                    px: 0.75,
                    py: 0.25,
                    borderRadius: '8px',
                    ...(i === ownTable.tabs.length - 1
                      ? {color: 'primary.main', backgroundColor: tint}
                      : {color: 'text.secondary'}),
                  }}
                >
                  {tab}
                </Box>
              ))}
            </Box>
            <DataTable {...ownTable.table} label={ownTable.title} />
          </View>

          <View {...rows}>
            <Box sx={{display: 'flex', flexWrap: 'wrap', gap: 0.5, mb: 0.75}}>
              {rows.filters.map(filter => (
                <Box
                  key={filter}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 0.25,
                    px: 0.75,
                    py: 0.25,
                    borderRadius: 1,
                    fontSize: '.85rem',
                    fontWeight: 700,
                    color: 'primary.main',
                    backgroundColor: tint,
                  }}
                >
                  <FilterAlt sx={{fontSize: '1rem'}} />
                  {filter}
                </Box>
              ))}
            </Box>
            <DataTable {...rows.table} label={rows.title} />
          </View>

          <View {...columns}>
            <DataTable {...columns.table} label={columns.title} />
          </View>
        </Section>

        <Section sx={{pt: 0}}>
          <SectionTitle>{t.more.title}</SectionTitle>
          <Box sx={{display: 'grid', gridTemplateColumns: {xs: '1fr', sm: '1fr 1fr'}, gap: 1}}>
            {t.more.list.map(_ => (
              <Box key={_.title} sx={{p: 1.5, borderRadius: 1, backgroundColor: 'background.paper'}}>
                <Box component="h3" sx={{m: 0, mb: 0.25, fontSize: '1.2rem', fontWeight: 700}}>
                  {_.title}
                </Box>
                <Box component="p" sx={{m: 0}} dangerouslySetInnerHTML={{__html: _.desc}} />
              </Box>
            ))}
          </Box>
          <Box sx={{mt: 1.5, textAlign: 'center', a: {color: 'primary.main', fontWeight: 700}}}>
            <Link href="/docs/repeat-groups">{t.more.link}</Link>
          </Box>
        </Section>

        <Section sx={{pt: 0}}>
          <Intro {...t.comparison} />
          <ComparisonTable />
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

function Intro({title, desc}: {title: string; desc: string}) {
  return (
    <Box sx={{mb: 2, textAlign: 'center'}}>
      <SectionTitle sx={{mt: 0, mb: 1}}>{title}</SectionTitle>
      <Box
        component="p"
        sx={{maxWidth: 760, mx: 'auto', my: 0, fontSize: '1.1rem', textWrap: 'balance'}}
        dangerouslySetInnerHTML={{__html: desc}}
      />
    </Box>
  )
}

function View({title, desc, caption, children}: {title: string; desc: string; caption: string; children: ReactNode}) {
  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: {xs: 'minmax(0, 1fr)', md: 'minmax(0, 5fr) minmax(0, 7fr)'},
        gap: {xs: 1.5, md: 3},
        alignItems: 'center',
      }}
    >
      <Box>
        <Box
          component="h2"
          sx={{m: 0, mb: 0.75, fontSize: {xs: '1.6rem', sm: '2rem'}, lineHeight: 1.25, fontWeight: 600}}
        >
          {title}
        </Box>
        <Box component="p" sx={{m: 0, fontSize: '1.1rem'}} dangerouslySetInnerHTML={{__html: desc}} />
      </Box>
      <Box component="figure" sx={{m: 0}}>
        {children}
        <Box component="figcaption" sx={{mt: 0.75, color: 'text.secondary'}}>
          {caption}
        </Box>
      </Box>
    </Box>
  )
}

function FormPanel({title, caption, children}: {title: string; caption: string; children: ReactNode}) {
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

/** Tints the repeat group as in the app: its columns in the data, its rows in the XLSForm. */
function DataTable({
  label,
  head,
  body,
  repeatFrom,
  repeatTo,
  repeatFromRow,
  repeatToRow,
  matches,
}: {
  label: string
  head: string[]
  body: string[][]
  repeatFrom?: number
  repeatTo?: number
  repeatFromRow?: number
  repeatToRow?: number
  matches?: number[]
}) {
  const isIn = (i: number, from?: number, to?: number) => from !== undefined && to !== undefined && i >= from && i <= to
  const rowStyle = (i: number) => {
    if (isIn(i, repeatFromRow, repeatToRow)) return {backgroundColor: tint}
    if (matches) return matches.includes(i) ? {backgroundColor: tint, fontWeight: 700} : {opacity: 0.45}
  }
  return (
    <Box
      tabIndex={0}
      role="region"
      aria-label={label}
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
          'td:first-of-type': {color: 'primary.main', fontWeight: 700},
        }}
      >
        <thead>
          <tr>
            {head.map((_, i) => (
              <Box
                key={_}
                component="th"
                scope="col"
                sx={{backgroundColor: isIn(i, repeatFrom, repeatTo) ? tint : undefined}}
              >
                {_}
              </Box>
            ))}
          </tr>
        </thead>
        <tbody>
          {body.map((row, i) => (
            <Box key={row[0]} component="tr" sx={rowStyle(i)}>
              {row.map((cell, j) => (
                <td key={head[j]}>{cell}</td>
              ))}
            </Box>
          ))}
        </tbody>
      </Box>
    </Box>
  )
}

const verdictIcons = {
  yes: <CheckCircle color="success" titleAccess={t.comparison.iconLabels.yes} />,
  work: <RemoveCircle color="warning" titleAccess={t.comparison.iconLabels.work} />,
  no: <Cancel color="error" titleAccess={t.comparison.iconLabels.no} />,
}

/** On phones, the cells of a row are stacked and each one shows its tool. The roles keep it a table for screen readers. */
function ComparisonTable() {
  const {title, columns, rows} = t.comparison
  return (
    <Box
      component="table"
      role="table"
      aria-label={title}
      sx={{
        width: '100%',
        tableLayout: 'fixed',
        borderCollapse: 'separate',
        borderSpacing: 0,
        display: {xs: 'block', md: 'table'},
        thead: {display: {xs: 'none', md: 'table-header-group'}},
        tbody: {display: {xs: 'block', md: 'table-row-group'}},
        tr: {display: {xs: 'block', md: 'table-row'}, mb: 1.5},
        'th, td': {p: {xs: 0.75, md: 1}, textAlign: 'left', verticalAlign: 'top'},
        'tbody th, tbody td': {
          display: {xs: 'block', md: 'table-cell'},
          borderTop: {md: '1px solid'},
          borderColor: {md: 'divider'},
        },
        'thead td': {width: 180},
        'thead th': {fontSize: '1.2rem'},
        '.win': {backgroundColor: tint, borderRadius: {xs: '12px', md: 0}},
        'thead .win': {color: 'primary.main', borderRadius: '16px 16px 0 0'},
        'tbody tr:last-of-type .win': {borderRadius: {xs: '12px', md: '0 0 16px 16px'}},
      }}
    >
      <thead role="rowgroup">
        <tr role="row">
          <td role="cell" />
          {columns.map((column, i) => (
            <th key={column} role="columnheader" scope="col" className={i === 0 ? 'win' : undefined}>
              {column}
            </th>
          ))}
        </tr>
      </thead>
      <tbody role="rowgroup">
        {rows.map(row => (
          <tr key={row.label} role="row">
            <th role="rowheader" scope="row">
              {row.label}
            </th>
            {row.cells.map((cell, i) => (
              <td key={columns[i]} role="cell" className={i === 0 ? 'win' : undefined}>
                <Box
                  aria-hidden
                  sx={{display: {md: 'none'}, mb: 0.25, fontSize: '.8rem', fontWeight: 700, color: 'text.secondary'}}
                >
                  {columns[i]}
                </Box>
                <Box sx={{display: 'flex', alignItems: 'flex-start', gap: 0.5, opacity: i > 0 ? 0.8 : undefined}}>
                  <Box sx={{mt: 0.25}}>{verdictIcons[cell.icon]}</Box>
                  <div>
                    <Box sx={{fontSize: '.9rem', fontWeight: 500}}>{cell.verdict}</Box>
                    <Box sx={{fontSize: '.9rem', color: 'text.secondary'}}>{cell.detail}</Box>
                  </div>
                </Box>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </Box>
  )
}
