import {Box, Typography} from '@mui/material'
import Image from 'next/image'
import Link from 'next/link'
import {format, parseISO} from 'date-fns'
import type {PostSummary} from '@/app/blog/postsParser'
import {Tag} from '@/app/blog/BlogListItem'

export const BlogCard = ({post, priority}: {post: PostSummary; priority?: boolean}) => {
  const {title, description, date, coverPath, tags, movedTo} = post.frontmatter
  return (
    <Box component="li" sx={{display: 'flex'}}>
      <Box
        component={Link}
        href={movedTo ?? `/blog/${post.slug}`}
        sx={{
          display: 'flex',
          flexDirection: 'column',
          width: '100%',
          overflow: 'hidden',
          borderRadius: 1,
          border: '1px solid',
          borderColor: 'divider',
          transition: 'box-shadow 200ms, transform 200ms',
          '&:hover': {boxShadow: 3, transform: 'translateY(-2px)'},
          '&:focus-visible': {outline: '2px solid', outlineColor: 'primary.main', outlineOffset: 2},
        }}
      >
        <Box sx={{position: 'relative', aspectRatio: '16 / 9', backgroundColor: 'background.paper'}}>
          <Image
            src={coverPath}
            alt=""
            fill
            priority={priority}
            sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 420px"
            style={{objectFit: 'cover'}}
          />
        </Box>
        <Box sx={{p: 1, flex: 1, display: 'flex', flexDirection: 'column', gap: 0.5}}>
          <Typography component="h2" sx={{fontSize: '1.15rem', fontWeight: 700, lineHeight: 1.35}}>
            {title}
          </Typography>
          {description && (
            <Typography
              color="textSecondary"
              sx={{
                fontSize: '.95rem',
                display: '-webkit-box',
                WebkitLineClamp: 3,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
              }}
            >
              {description}
            </Typography>
          )}
          <Box sx={{mt: 'auto', pt: 0.5, display: 'flex', alignItems: 'center', gap: 0.5, flexWrap: 'wrap'}}>
            {tags.map(tag => (
              <Tag key={tag} sx={{fontSize: '.8rem', py: 0.125}}>
                {tag}
              </Tag>
            ))}
            <Typography
              component="time"
              dateTime={date}
              color="textSecondary"
              sx={{ml: 'auto', fontSize: '.85rem', whiteSpace: 'nowrap'}}
            >
              {format(parseISO(date), 'MMM d, yyyy')}
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  )
}
