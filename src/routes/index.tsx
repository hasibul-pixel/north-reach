import { createFileRoute, Link } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/')({
  component: NorthReachLanding,
})

function NorthReachLanding() {
  const [leads, setLeads] = useState<number>(500);
  const [payout, setPayout] = useState<number>(45);

  const monthlyRevenue = leads * payout * 30;

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative pt-32 pb-40 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-slate-950 to-slate-900 -z-10" />
        <div className="absolute top-0 right-0 -mr-64 -mt-64 w-[800px] h-[800px] bg-blue-500/10 rounded-full blur-[120px] -z-10 animate-float" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center animate-fade-in-up">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-300">
            The #1 North American<br/>Performance Network
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-slate-400 mb-10">
            Connecting Media Buyers and Service Providers Across North America.
            Access premium Pay-Per-Call, CPL, and CPA campaigns. Scale your traffic or find high-intent leads with our transparent, technology-driven marketplace.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/campaigns" className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all shadow-xl shadow-blue-500/20 hover:scale-105">
              Browse Campaigns
            </Link>
            <Link to="/smart-match" className="bg-slate-800 hover:bg-slate-700 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all border border-slate-700 hover:border-slate-600">
              Try Smart Matcher
            </Link>
          </div>
        </div>
      </section>

      {/* Powerful Tools Section */}
      <section className="py-24 bg-slate-900 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-3xl font-bold text-white mb-4">Powerful Tools, 100% Free</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">Sign up today and get instant access to our automated marketplace features designed to scale your operations.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-slate-800/50 p-8 rounded-2xl border border-slate-700 hover:border-blue-500/50 hover:bg-slate-800 transition-all duration-300 group hover:-translate-y-2">
              <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">AI Smart Matcher</h3>
              <p className="text-slate-400 leading-relaxed">Automatically connects media buyers with the highest-converting campaigns based on traffic profile and AI-driven historical performance.</p>
            </div>
            
            {/* Feature 2 */}
            <div className="bg-slate-800/50 p-8 rounded-2xl border border-slate-700 hover:border-indigo-500/50 hover:bg-slate-800 transition-all duration-300 group hover:-translate-y-2">
              <div className="w-12 h-12 bg-indigo-500/20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Automated Compliance Shield</h3>
              <p className="text-slate-400 leading-relaxed">Real-time fraud detection using machine learning that scores traffic before it hits the advertiser, filtering out bots effortlessly.</p>
            </div>

            {/* Feature 3 */}
            <div className="bg-slate-800/50 p-8 rounded-2xl border border-slate-700 hover:border-purple-500/50 hover:bg-slate-800 transition-all duration-300 group hover:-translate-y-2">
              <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Dynamic Post-back Generator</h3>
              <p className="text-slate-400 leading-relaxed">One-click integration that automatically detects your tracking platform and generates the precise server-to-server post-back pixel instantly.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Built for Scale & Trust */}
      <section className="py-24 relative overflow-hidden bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-3xl font-bold text-white mb-4">Built for Scale & Trust</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">NorthReach was built on the foundation of transparency. We vet every buyer and seller to ensure high-quality interactions.</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6 border border-slate-800 rounded-xl bg-slate-900/50 hover:bg-slate-800 transition">
              <div className="w-16 h-16 mx-auto bg-green-500/10 text-green-400 rounded-full flex items-center justify-center mb-4 text-2xl">✓</div>
              <h4 className="text-lg font-bold text-white mb-2">Vetted Network</h4>
              <p className="text-sm text-slate-400">Every partner goes through a rigorous compliance check.</p>
            </div>
            <div className="text-center p-6 border border-slate-800 rounded-xl bg-slate-900/50 hover:bg-slate-800 transition">
              <div className="w-16 h-16 mx-auto bg-orange-500/10 text-orange-400 rounded-full flex items-center justify-center mb-4 text-2xl">☎</div>
              <h4 className="text-lg font-bold text-white mb-2">Exclusive Pay-Per-Call</h4>
              <p className="text-sm text-slate-400">Access high-converting inbound call flows and transfers.</p>
            </div>
            <div className="text-center p-6 border border-slate-800 rounded-xl bg-slate-900/50 hover:bg-slate-800 transition">
              <div className="w-16 h-16 mx-auto bg-blue-500/10 text-blue-400 rounded-full flex items-center justify-center mb-4 text-2xl">🌎</div>
              <h4 className="text-lg font-bold text-white mb-2">North American Focus</h4>
              <p className="text-sm text-slate-400">Hyper-targeted campaigns for US and Canadian markets.</p>
            </div>
            <div className="text-center p-6 border border-slate-800 rounded-xl bg-slate-900/50 hover:bg-slate-800 transition">
              <div className="w-16 h-16 mx-auto bg-yellow-500/10 text-yellow-400 rounded-full flex items-center justify-center mb-4 text-2xl">$</div>
              <h4 className="text-lg font-bold text-white mb-2">Guaranteed Payouts</h4>
              <p className="text-sm text-slate-400">On-time payments with multiple schedule options available.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Revenue Forecaster & Call to action */}
      <section className="py-24 relative overflow-hidden bg-slate-900">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-950 rounded-3xl p-8 md:p-12 border border-slate-800 shadow-2xl relative overflow-hidden mb-16">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-[80px]" />
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 relative z-10">
              <div>
                <h2 className="text-3xl font-bold text-white mb-4">Predictive Revenue Forecaster</h2>
                <p className="text-slate-400 mb-8">Calculate your potential earnings using our automated ROI prediction tool based on top-tier payouts.</p>
                
                <div className="space-y-8">
                  <div>
                    <div className="flex justify-between mb-2">
                      <label className="text-sm font-medium text-slate-300">Daily Leads/Calls</label>
                      <span className="text-blue-400 font-semibold">{leads.toLocaleString()}</span>
                    </div>
                    <input 
                      type="range" 
                      min="10" 
                      max="10000" 
                      step="10"
                      value={leads}
                      onChange={(e) => setLeads(Number(e.target.value))}
                      className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
                    />
                  </div>
                  
                  <div>
                    <div className="flex justify-between mb-2">
                      <label className="text-sm font-medium text-slate-300">Average Payout</label>
                      <span className="text-blue-400 font-semibold">${payout.toLocaleString()}</span>
                    </div>
                    <input 
                      type="range" 
                      min="5" 
                      max="500" 
                      step="5"
                      value={payout}
                      onChange={(e) => setPayout(Number(e.target.value))}
                      className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
                    />
                  </div>
                </div>
              </div>
              
              <div className="flex items-center justify-center lg:justify-end">
                <div className="text-center lg:text-right">
                  <div className="text-sm font-medium text-slate-400 mb-2 uppercase tracking-wider">Estimated Monthly Revenue</div>
                  <div className="text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-white to-slate-400">
                    ${monthlyRevenue.toLocaleString()}
                  </div>
                  <div className="mt-4 text-sm text-slate-500">
                    Based on AI predictions and consistent volume.
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center animate-fade-in-up">
            <h2 className="text-4xl font-bold text-white mb-6">Ready to Elevate Your Performance?</h2>
            <p className="text-xl text-slate-400 mb-8">Join hundreds of top-tier partners currently scaling their businesses on the NorthReach platform.</p>
            <Link to="/join" className="inline-block bg-blue-600 hover:bg-blue-500 text-white px-10 py-5 rounded-full text-xl font-bold transition-all shadow-xl shadow-blue-500/20 hover:scale-105">
              Apply to Join Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
