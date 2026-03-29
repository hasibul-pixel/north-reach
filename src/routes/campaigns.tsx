import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/campaigns')({
  component: Campaigns,
})

function Campaigns() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 animate-fade-in-up">
      <h1 className="text-4xl font-bold text-white mb-8">Live Campaigns</h1>
      <p className="text-slate-400 mb-8">Browse our premium selection of Pay-Per-Call, CPL, and CPA campaigns.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="bg-slate-900 border border-slate-800 rounded-xl p-6 hover:border-blue-500/50 transition-all">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-xl font-semibold text-white">Campaign #{i}</h3>
              <span className="bg-blue-500/20 text-blue-400 text-xs px-2 py-1 rounded">Pay-Per-Call</span>
            </div>
            <p className="text-slate-400 text-sm mb-4">High converting inbound calls for US market. Requires compliance review.</p>
            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-500">Payout: <strong className="text-white">${30 + i * 5}.00</strong></span>
              <button className="text-blue-400 hover:text-blue-300">Apply &rarr;</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
