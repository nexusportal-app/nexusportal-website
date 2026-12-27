import {remark} from 'remark'
import remarkGfm from 'remark-gfm'
import remarkRehype from 'remark-rehype'
import rehypeHighlight from 'rehype-highlight'
import rehypeSlug from 'rehype-slug'
import rehypeStringify from 'rehype-stringify'
import remarkGithubAlerts from 'remark-github-blockquote-alert'

// Load images only when the reader scrolls to them
const rehypeLazyImages = () => (tree: any) => {
  const visit = (node: any) => {
    if (node.tagName === 'img') node.properties = {...node.properties, loading: 'lazy', decoding: 'async'}
    node.children?.forEach(visit)
  }
  visit(tree)
}

/** `transform` can change the HTML tree before it is written, for example to rewrite links. */
export async function markdownToHtml(markdown: string, transform: (tree: any) => void = () => {}): Promise<string> {
  const html = await remark()
    .use(remarkGfm)
    .use(remarkGithubAlerts)
    .use(remarkRehype)
    .use(rehypeSlug)
    .use(rehypeHighlight)
    .use(rehypeLazyImages)
    .use(() => transform)
    .use(rehypeStringify)
    .process(markdown)
  return html.toString()
}
