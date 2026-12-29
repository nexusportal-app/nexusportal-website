import {appConf} from '@/core/conf'
import LinkedIn from '@mui/icons-material/LinkedIn'
import OpenInNew from '@mui/icons-material/OpenInNew'
import GitHub from '@mui/icons-material/GitHub'
import {Box} from '@mui/material'
import {m} from '@/core/i18n'
import Link from 'next/link'
import {FooterHealthCheck} from '@/sections/Footer/FooterHealthCheck'
import {FooterBtn} from '@/sections/Footer/FooterBtn'
import {FooterCookiePreferences} from '@/sections/Footer/FooterCookiePreferences'

type FooterGroupProps = {
  title: string
  links: {href: string; label: string}[]
}

const footerGroups: FooterGroupProps[] = [
  {
    title: m.footer_.product,
    links: [
      {href: '/xlsform-editor', label: m.xlsFormEditor},
      {href: '/xlsform-repeat-groups', label: m.repeatGroups},
      {href: '/data-actions', label: m.actions},
      {href: '/power-bi-alternative-for-kobotoolbox', label: m.powerBiAlternative},
      {href: '/pricing', label: m.pricing},
    ],
  },
  {
    title: m.footer_.help,
    links: [
      {href: '/docs', label: m.docs_.title},
      {href: '/blog', label: m.blog},
      {href: '/contact', label: m.contact},
    ],
  },
  {
    title: m.footer_.legal,
    links: [
      {href: '/legal', label: m.legalNotice},
      {href: '/privacy', label: m.privacyPolicy},
      {href: '/terms-of-service', label: m.termOfService},
    ],
  },
]

export const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        p: 1,
        display: 'flex',
        flexDirection: {xs: 'column', sm: 'column'},
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 1,
        maxWidth: 800,
        width: '100%',
        margin: 'auto',
        mt: 2,
        color: 'text.disabled',
        fontSize: '0.874em',

        '& a': {
          transition: 'all 200ms ease',
        },
        '& a:hover': {
          color: 'primary.dark',
        },
      }}
    >
      <Box
        component="nav"
        aria-label="Footer"
        sx={{
          display: 'grid',
          gridTemplateColumns: {xs: 'repeat(2, auto)', sm: 'repeat(3, auto)'},
          justifyContent: 'center',
          columnGap: {xs: 2, sm: 5},
          rowGap: 1.5,
          mb: 1,
        }}
      >
        {footerGroups.map(group => (
          <FooterGroup key={group.title} {...group} />
        ))}
      </Box>

      <Box
        sx={{
          display: 'flex',
          gap: {xs: 1, sm: 1},
          flexDirection: {xs: 'column', sm: 'row'},
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Box sx={{opacity: 0.7}}>© 2026 {m.title}</Box>
        <Box sx={{display: 'flex', gap: 0.5}}>
          <Link href="/status">
            <FooterBtn>
              <FooterHealthCheck />
              <Box component="span" sx={{mx: 0.25}}>
                {m.status}
              </Box>
              <OpenInNew fontSize="inherit" color="disabled" />
            </FooterBtn>
          </Link>
          <FooterCookiePreferences />
        </Box>
        <Box sx={{display: 'flex', alignItems: 'center', gap: 1}}>
          <Box sx={{display: 'contents'}} component="a" target="_blank" href={appConf.repoUrl}>
            <GitHub />
          </Box>
          <Box sx={{display: 'contents'}} component="a" target="_blank" href={appConf.linkedInUrl}>
            <LinkedIn />
          </Box>
        </Box>
      </Box>
    </Box>
  )
}

function FooterGroup({title, links}: FooterGroupProps) {
  return (
    <Box>
      <Box sx={{fontWeight: 700, fontSize: '0.875em', opacity: .7, letterSpacing: '1px', textTransform: 'uppercase', mb: 0.5}}>{title}</Box>
      <Box component="ul" aria-label={title} sx={{listStyle: 'none', m: 0, p: 0}}>
        {links.map(link => (
          <Box component="li" key={link.href} sx={{py: 0.25, fontWeight: 500, color: 'text.disabled'}}>
            <Link href={link.href}>{link.label}</Link>
          </Box>
        ))}
      </Box>
    </Box>
  )
}
