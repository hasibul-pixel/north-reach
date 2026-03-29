import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/blog/pay-per-call-campaigns')({
  component: BlogPost,
})

function BlogPost() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 animate-fade-in-up">
      <Link to="/blog" className="text-blue-500 hover:text-blue-400 mb-6 inline-block">&larr; Back to Blog</Link>
      <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Pay Per Call Campaigns</h1>
      <div className="flex items-center gap-4 text-sm text-slate-400 mb-10">
        <span>March 20, 2026</span>
        <span>•</span>
        <span>6 min read</span>
      </div>
      <div className="prose prose-invert prose-blue max-w-none text-slate-300">
        <p className="text-lg font-medium text-white mb-4">Why Pay-Per-Call is the highest converting channel in 2026.</p>
        <p className="mb-4">While standard CPA leads have their place, nothing beats the intent of a live inbound caller. Pay-Per-Call campaigns routinely offer payouts 5x to 10x higher than traditional web leads.</p>
        <h2 className="text-2xl font-bold text-white mt-8 mb-4">Maximizing EPCs</h2>
        <p>By utilizing our Dynamic Post-back Generator, you can track every duration milestone and optimize your keyword bidding in real-time.</p>
      </div>
    </div>
  )
}
