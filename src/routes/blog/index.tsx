import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/blog/')({
  component: BlogIndex,
})

function BlogIndex() {
  const posts = [
    { title: "Media Buyers Marketplace", slug: "media-buyers-marketplace", desc: "Discover how top media buyers are leveraging new tools to scale." },
    { title: "Affiliate Marketplace USA", slug: "affiliate-marketplace-usa", desc: "The ultimate guide to navigating the US affiliate ecosystem." },
    { title: "Pay Per Call Campaigns", slug: "pay-per-call-campaigns", desc: "Why Pay-Per-Call is the highest converting channel in 2026." }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 animate-fade-in-up">
      <h1 className="text-4xl font-bold text-white mb-8">Blog & Insights</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {posts.map(post => (
          <Link to={`/blog/${post.slug}`} key={post.slug} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-blue-500/50 transition-all group">
            <h2 className="text-2xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">{post.title}</h2>
            <p className="text-slate-400">{post.desc}</p>
            <div className="mt-4 text-blue-500 font-medium">Read Article &rarr;</div>
          </Link>
        ))}
      </div>
    </div>
  )
}
