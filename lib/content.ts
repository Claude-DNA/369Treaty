import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

const contentDirectory = path.join(process.cwd(), 'content')

export interface ContentMeta {
  title: string
  description?: string
  convergenceStatus?: 'stable' | 'active' | 'divergent'
  lastUpdated?: string
  contributors?: string[]
}

export interface ContentItem {
  slug: string
  meta: ContentMeta
  content: string
}

export function getContentBySlug(category: string, slug: string): ContentItem | null {
  try {
    const filePath = path.join(contentDirectory, category, `${slug}.mdx`)
    const fileContents = fs.readFileSync(filePath, 'utf8')
    const { data, content } = matter(fileContents)
    
    return {
      slug,
      meta: data as ContentMeta,
      content,
    }
  } catch {
    return null
  }
}

export function getAllContentInCategory(category: string): ContentItem[] {
  const categoryPath = path.join(contentDirectory, category)
  
  try {
    const files = fs.readdirSync(categoryPath)
    
    return files
      .filter(file => file.endsWith('.mdx'))
      .map(file => {
        const slug = file.replace(/\.mdx$/, '')
        const content = getContentBySlug(category, slug)
        return content
      })
      .filter((item): item is ContentItem => item !== null)
  } catch {
    return []
  }
}

export function getCategories(): string[] {
  try {
    const items = fs.readdirSync(contentDirectory)
    return items.filter(item => {
      const itemPath = path.join(contentDirectory, item)
      return fs.statSync(itemPath).isDirectory()
    })
  } catch {
    return []
  }
}
