'use client'
import {Button, ButtonProps} from '@mui/material'
import OpenInNew from '@mui/icons-material/OpenInNew'
import {appConf} from '@/core/conf'
import {m} from '@/core/i18n'

export const BtnXlsFormEditor = (props: ButtonProps<'a'>) => {
  const handleClick = () => {
    if (typeof window === 'undefined') return
    window.gtag?.('event', 'cta_click', {
      cta: 'xlsform_editor',
    })
  }
  return (
    <Button
      onClick={handleClick}
      href={appConf.xlsFormEditorUrl}
      target="_blank"
      rel="noopener"
      variant="contained"
      size="large"
      endIcon={<OpenInNew />}
      {...props}
    >
      {m.xlsFormEditor_.open}
    </Button>
  )
}
