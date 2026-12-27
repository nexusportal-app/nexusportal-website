'use client'
import {Box, ButtonBase} from '@mui/material'
import {useSearchParams} from 'next/navigation'
import {useMemo} from 'react'
import type {PostSummary} from '@/app/blog/postsParser'
import {BlogCard} from '@/app/blog/BlogCard'
import {m} from '@/core/i18n'

const topicParam = 'topic'

const toParam = (tag: string) => tag.toLowerCase().replace(/\s+/g, '-')

const selectTopic = (topic?: string) => {
  const url = new URL(window.location.href)
  if (topic) url.searchParams.set(topicParam, toParam(topic))
  else url.searchParams.delete(topicParam)
  // Kept in sync with useSearchParams by Next.js, without a server round trip
  window.history.replaceState(null, '', url)
}

/** Reads the topic from the URL. Must be wrapped in <Suspense> with <BlogList> as fallback,
 * so the static HTML always contains a link to every article. */
export const BlogListFromUrl = ({posts}: {posts: PostSummary[]}) => {
  const topic = useSearchParams().get(topicParam) ?? undefined
  return <BlogList posts={posts} topic={topic} />
}

export const BlogList = ({posts, topic}: {posts: PostSummary[]; topic?: string}) => {
  const topics = useMemo(() => {
    const counts = new Map<string, number>()
    posts.forEach(post => post.frontmatter.tags.forEach(tag => counts.set(tag, (counts.get(tag) ?? 0) + 1)))
    return [...counts].sort(([a, countA], [b, countB]) => countB - countA || a.localeCompare(b))
  }, [posts])

  // An unknown topic in the URL shows everything
  const selected = topics.find(([tag]) => toParam(tag) === topic)?.[0]
  const visiblePosts = selected ? posts.filter(_ => _.frontmatter.tags.includes(selected)) : posts

  return (
    <>
      <Box
        role="group"
        aria-label={m.blog_.filterByTopic}
        sx={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 0.5, mb: 2}}
      >
        <TopicBtn label={m.blog_.allTopics} count={posts.length} selected={!selected} onClick={() => selectTopic()} />
        {topics.map(([tag, count]) => (
          <TopicBtn key={tag} label={tag} count={count} selected={tag === selected} onClick={() => selectTopic(tag)} />
        ))}
      </Box>
      <Box
        component="ul"
        sx={{
          m: 0,
          p: 0,
          listStyle: 'none',
          display: 'grid',
          gap: 1.5,
          gridTemplateColumns: {xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)'},
        }}
      >
        {visiblePosts.map((post, i) => (
          <BlogCard key={post.slug} post={post} priority={i === 0} />
        ))}
      </Box>
    </>
  )
}

const TopicBtn = ({
  label,
  count,
  selected,
  onClick,
}: {
  label: string
  count: number
  selected: boolean
  onClick: () => void
}) => (
  <ButtonBase
    onClick={onClick}
    aria-pressed={selected}
    sx={{
      px: 1,
      minHeight: 40,
      gap: 0.5,
      borderRadius: 20,
      border: '1px solid',
      borderColor: selected ? 'text.primary' : 'divider',
      backgroundColor: selected ? 'text.primary' : 'transparent',
      color: selected ? 'background.default' : 'text.primary',
      fontSize: '.95rem',
      fontFamily: 'inherit',
      fontWeight: 500,
      transition: 'background-color 150ms, color 150ms',
      '&:hover': {backgroundColor: selected ? 'text.primary' : 'background.paper'},
      '&:focus-visible': {outline: '2px solid', outlineColor: 'primary.main', outlineOffset: 2},
    }}
  >
    {label}
    <Box component="span" sx={{opacity: 0.7, fontSize: '.85em'}}>
      {count}
    </Box>
  </ButtonBase>
)
