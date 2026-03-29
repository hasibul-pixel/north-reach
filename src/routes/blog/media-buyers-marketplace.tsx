import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/blog/media-buyers-marketplace')({
  component: BlogPost,
})

function BlogPost() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 animate-fade-in-up">
      <Link to="/blog" className="text-blue-500 hover:text-blue-400 mb-6 inline-block">&larr; Back to Blog</Link>
      <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Media Buyers Marketplace</h1>
      <div className="flex items-center gap-4 text-sm text-slate-400 mb-10">
        <span>March 29, 2026</span>
        <span>•</span>
        <span>5 min read</span>
      </div>
      <div className="prose prose-invert prose-blue max-w-none text-slate-300">
        <p className="text-lg font-medium text-white mb-4">Discover how top media buyers are leveraging new tools to scale.</p>
        <p className="mb-4">In today's competitive landscape, performance marketing relies heavily on automated, transparent platforms. Our newest features are built directly with top-tier media buyers in mind...</p>
        <h2 className="text-2xl font-bold text-white mt-8 mb-4">Why Transparency Matters</h2>
        <p>When routing thousands of leads daily, knowing exactly where your traffic is going and how it's performing is crucial. That's why we built our Predictive Revenue Forecaster and AI Smart Matcher.</p>
      </div>
    </div>
  )
}
