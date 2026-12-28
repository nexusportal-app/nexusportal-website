'use client'
import {Button, ButtonProps} from '@mui/material'
import Link from 'next/link'
import {m} from '@/core/i18n'

export const BtnBookDemo = (props: ButtonProps) => {
  const handleClick = () => {
    if (typeof window === 'undefined') return
    window.gtag?.('event', 'cta_click', {
      cta: 'book_demo',
    })
  }
  return (
    <Button component={Link} onClick={handleClick} href="/contact" variant="contained" size="large" {...props}>
      {m.bookDemo}
    </Button>
  )
}
