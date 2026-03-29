import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/blog/affiliate-marketplace-usa')({
  component: BlogPost,
})

function BlogPost() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 animate-fade-in-up">
      <Link to="/blog" className="text-blue-500 hover:text-blue-400 mb-6 inline-block">&larr; Back to Blog</Link>
      <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Affiliate Marketplace USA</h1>
      <div className="flex items-center gap-4 text-sm text-slate-400 mb-10">
        <span>March 25, 2026</span>
        <span>•</span>
        <span>4 min read</span>
      </div>
      <div className="prose prose-invert prose-blue max-w-none text-slate-300">
        <p className="text-lg font-medium text-white mb-4">The ultimate guide to navigating the US affiliate ecosystem.</p>
        <p className="mb-4">The US market remains the gold standard for performance marketing payouts. However, it also requires strict adherence to compliance standards such as TCPA.</p>
        <h2 className="text-2xl font-bold text-white mt-8 mb-4">Staying Compliant</h2>
        <p>Our automated compliance shield makes it easier than ever to ensure your traffic is fully vetted before it reaches the advertiser, keeping your payouts guaranteed and your accounts in good standing.</p>
      </div>
    </div>
  )
}
