import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getSortedPostsData, getAllPostSlugs } from '@/lib/posts'

export async function generateStaticParams() {
  const slugs = getAllPostSlugs()
  return slugs
}

export default async function Post({ params }: { params: { slug: string } }) {
  const allPosts = getSortedPostsData()
  const post = allPosts.find((p) => p.slug === params.slug)

  if (!post) {
    notFound()
  }

  const PostContent = (await import(`@/content/posts/${params.slug}.mdx`)).default

  return (
    <article className="max-w-3xl mx-auto">
      <nav className="mb-8">
        <Link href="/" className="text-blue-600 hover:underline">
          ← 返回首页
        </Link>
      </nav>
      <header className="mb-8">
        <h1 className="text-4xl font-bold mb-4">{post.title}</h1>
        <p className="text-gray-500">{post.date}</p>
      </header>
      <div className="prose prose-lg max-w-none">
        <PostContent />
      </div>
    </article>
  )
}
