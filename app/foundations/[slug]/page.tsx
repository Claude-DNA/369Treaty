import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { MDXRemote } from 'next-mdx-remote/rsc'
import { PageWrapper } from '@/components/PageWrapper'

interface PageProps {
  params: Promise<{ slug: string }>
}

async function getContent(slug: string) {
  const filePath = path.join(process.cwd(), 'content', 'foundations', `${slug}.mdx`)
  
  try {
    const fileContents = fs.readFileSync(filePath, 'utf8')
    const { data, content } = matter(fileContents)
    return { meta: data, content }
  } catch {
    return null
  }
}

export default async function FoundationPage({ params }: PageProps) {
  const { slug } = await params
  const data = await getContent(slug)
  
  if (!data) {
    return <div className="text-gray-400">Page not found</div>
  }

  return (
    <PageWrapper
      title={data.meta.title}
      description={data.meta.description}
      githubPath={`content/foundations/${slug}.mdx`}
      lastUpdated={data.meta.lastUpdated}
      convergenceStatus={data.meta.convergenceStatus}
    >
      <MDXRemote source={data.content} />
    </PageWrapper>
  )
}

export async function generateStaticParams() {
  const dir = path.join(process.cwd(), 'content', 'foundations')
  
  try {
    const files = fs.readdirSync(dir)
    return files
      .filter(file => file.endsWith('.mdx'))
      .map(file => ({ slug: file.replace('.mdx', '') }))
  } catch {
    return []
  }
}
