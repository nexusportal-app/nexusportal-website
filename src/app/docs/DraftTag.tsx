import {Box} from '@mui/material'
import {m} from '@/core/i18n'

export const DraftTag = () => (
  <Box
    component="span"
    sx={{
      px: 0.4,
      borderRadius: '6px',
      fontSize: '.7rem',
      fontWeight: 700,
      color: '#7a4b00',
      backgroundColor: '#ffe9c2',
    }}
  >
    {m.docs_.draft}
  </Box>
)
