'use client'

import {useState} from 'react'
import Link from 'next/link'
import {usePathname} from 'next/navigation'
import {Box, Button, InputAdornment, TextField} from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'
import MenuIcon from '@mui/icons-material/Menu'
import type {DocsMenuSection} from '@/app/docs/docsParser'
import {DraftTag} from '@/app/docs/DraftTag'
import {m} from '@/core/i18n'

export const DocsMenu = ({sections}: {sections: DocsMenuSection[]}) => {
  const pathname = usePathname()
  const [search, setSearch] = useState('')
  const [openOnMobile, setOpenOnMobile] = useState(false)

  const words = search.toLowerCase().split(/\s+/).filter(Boolean)
  const results = sections
    .map(section => ({
      ...section,
      pages: section.pages.filter(page =>
        words.every(word => page.keywords.includes(word) || section.title.toLowerCase().includes(word)),
      ),
    }))
    .filter(_ => _.pages.length > 0)

  const isOpen = openOnMobile || words.length > 0

  const close = () => {
    setSearch('')
    setOpenOnMobile(false)
  }

  return (
    <Box component="nav" aria-label={m.docs_.title}>
      <TextField
        fullWidth
        size="small"
        type="search"
        value={search}
        onChange={e => setSearch(e.target.value)}
        placeholder={m.docs_.search}
        slotProps={{
          htmlInput: {'aria-label': m.docs_.search},
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon fontSize="small" />
              </InputAdornment>
            ),
          },
        }}
      />
      <Button
        fullWidth
        variant="outlined"
        startIcon={<MenuIcon />}
        aria-expanded={isOpen}
        onClick={() => setOpenOnMobile(_ => !_)}
        sx={{display: {md: 'none'}, mt: 0.5}}
      >
        {m.docs_.menu}
      </Button>
      <Box sx={{display: {xs: isOpen ? 'block' : 'none', md: 'block'}, mt: 1}}>
        {results.length === 0 && <Box sx={{color: 'text.secondary', px: 0.5}}>{m.docs_.noResult}</Box>}
        {results.map(section => (
          <Box key={section.title} sx={{mb: 1.25}}>
            <Box sx={{px: 0.5, mb: 0.25, fontWeight: 700, fontSize: '.9rem'}}>{section.title}</Box>
            <Box component="ul" sx={{m: 0, p: 0, listStyle: 'none'}}>
              {section.pages.map(page => {
                const isActive = pathname === page.href
                return (
                  <li key={page.href}>
                    <Box
                      component={Link}
                      href={page.href}
                      onClick={close}
                      aria-current={isActive ? 'page' : undefined}
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 0.5,
                        px: 0.5,
                        py: 0.3,
                        borderRadius: '8px',
                        fontSize: '.95rem',
                        color: isActive ? 'primary.main' : 'text.secondary',
                        fontWeight: isActive ? 700 : 400,
                        backgroundColor: isActive ? 'action.focus' : undefined,
                        '&:hover': {backgroundColor: isActive ? 'action.focus' : 'action.hover'},
                      }}
                    >
                      {page.title}
                      {page.draft && <DraftTag />}
                    </Box>
                  </li>
                )
              })}
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  )
}
