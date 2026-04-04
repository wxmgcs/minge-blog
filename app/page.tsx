import Link from 'next/link'
import { getSortedPostsData } from '@/lib/posts'

export default function Home() {
  const allPostsData = getSortedPostsData()

  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="text-3xl font-bold mb-8">最新文章</h2>
      {allPostsData.length === 0 ? (
        <p className="text-gray-500">暂无文章，快去 content/posts 目录下创建吧！</p>
      ) : (
        <ul className="space-y-8">
          {allPostsData.map(({ slug, date, title, excerpt }) => (
            <li key={slug} className="border-b pb-6">
              <Link href={`/posts/${slug}`} className="hover:underline">
                <h3 className="text-2xl font-semibold mb-2">{title}</h3>
              </Link>
              <p className="text-sm text-gray-500 mb-2">{date}</p>
              <p className="text-gray-600">{excerpt}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
