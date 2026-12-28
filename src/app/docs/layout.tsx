import type {ReactNode} from 'react'
import {Box} from '@mui/material'
import {DocsMenu} from '@/app/docs/DocsMenu'
import {getDocsMenu} from '@/app/docs/docsParser'
import {Page} from '@/shared/Page'

export default async function DocsLayout({children}: {children: ReactNode}) {
  return (
    <Page width="lg" noAnimation sx={{pt: 6}}>
      <Box sx={{display: {xs: 'block', md: 'flex'}, alignItems: 'flex-start', gap: 2}}>
        <Box
          sx={{
            width: {md: 260},
            flexShrink: 0,
            mb: {xs: 1.5, md: 0},
            position: {md: 'sticky'},
            top: {md: 96},
            maxHeight: {md: 'calc(100vh - 112px)'},
            overflowY: {md: 'auto'},
            // Room for the outline of the search field, which the scroll area would cut
            p: '2px',
          }}
        >
          <DocsMenu sections={await getDocsMenu()} />
        </Box>
        <Box sx={{flex: 1, minWidth: 0}}>{children}</Box>
      </Box>
    </Page>
  )
}
