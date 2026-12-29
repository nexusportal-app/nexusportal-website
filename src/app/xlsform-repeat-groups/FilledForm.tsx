'use client'
import {useState} from 'react'
import {Box, IconButton} from '@mui/material'
import Add from '@mui/icons-material/Add'
import {m} from '@/core/i18n'
import {tint} from './tint'

const {household, group, questions, members, add} = m.repeatGroups_.form.filled

/** The form as the person filling it in sees it, with the repeat group tinted as in the tables. */
export function FilledForm() {
  const [count, setCount] = useState(members.length)
  return (
    <Box sx={{p: 1, border: '1px solid', borderColor: 'divider', borderRadius: '12px'}}>
      <Box sx={{mb: 1}}>
        <Answer {...household} />
      </Box>
      <Box sx={{display: 'grid', gap: 0.5}}>
        {Array.from({length: count}, (_, i) => (
          <Box
            key={i}
            role="group"
            aria-label={`${group} #${i + 1}`}
            sx={{p: 0.75, borderRadius: '8px', backgroundColor: tint}}
          >
            <Box sx={{mb: 0.5, fontSize: '.9rem', fontWeight: 700, color: 'primary.main'}}>
              {group} #{i + 1}
            </Box>
            <Box sx={{display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 0.5}}>
              {questions.map((question, j) => (
                <Answer
                  key={question.label}
                  {...question}
                  value={members[i]?.[j]}
                  autoFocus={i >= members.length && j === 0}
                />
              ))}
            </Box>
          </Box>
        ))}
      </Box>
      <Box sx={{mt: 0.5, textAlign: 'center'}}>
        <IconButton
          aria-label={add}
          color="primary"
          onClick={() => setCount(_ => _ + 1)}
          sx={{backgroundColor: tint, '&:hover': {backgroundColor: tint, filter: 'brightness(.93)'}}}
        >
          <Add />
        </IconButton>
      </Box>
    </Box>
  )
}

/** A list when the question has options, a number otherwise. */
function Answer({
  label,
  options,
  value = '',
  autoFocus,
}: {
  label: string
  options?: string[]
  value?: string
  autoFocus?: boolean
}) {
  return (
    <Box
      component="label"
      sx={{
        display: 'block',
        fontSize: '.8rem',
        color: 'text.secondary',
        'input, select': {
          display: 'block',
          boxSizing: 'border-box',
          width: '100%',
          height: 32,
          px: 0.5,
          font: 'inherit',
          // Below 16px, iOS zooms in when the field gets the focus.
          fontSize: {xs: '16px', md: '.9rem'},
          color: 'text.primary',
          border: '1px solid',
          borderColor: 'divider',
          borderRadius: '6px',
          backgroundColor: 'background.default',
        },
      }}
    >
      {label}
      {options ? (
        <select defaultValue={value}>
          <option value="" />
          {options.map(option => (
            <option key={option}>{option}</option>
          ))}
        </select>
      ) : (
        <input type="number" min={0} defaultValue={value} autoFocus={autoFocus} />
      )}
    </Box>
  )
}
