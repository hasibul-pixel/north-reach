import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/smart-match')({
  component: SmartMatch,
})

function SmartMatch() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center animate-fade-in-up">
      <div className="w-20 h-20 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-8 animate-float">
        <svg className="w-10 h-10 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      </div>
      <h1 className="text-4xl font-bold text-white mb-6">AI Smart Matcher</h1>
      <p className="text-xl text-slate-400 mb-10">Our AI analyzes your traffic profile and automatically matches you with the highest converting campaigns.</p>
      
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 max-w-2xl mx-auto text-left shadow-2xl">
        <h3 className="text-xl font-semibold text-white mb-4">Start Analysis</h3>
        <form className="space-y-4">
          <div>
            <label className="block text-sm text-slate-400 mb-2">Primary Traffic Source</label>
            <select className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-white">
              <option>Search (Google/Bing)</option>
              <option>Social (Facebook/TikTok)</option>
              <option>Native/Display</option>
              <option>Email/SMS</option>
            </select>
          </div>
          <div>
            <label className="block text-sm text-slate-400 mb-2">Target Verticals</label>
            <select className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-white">
              <option>Home Services</option>
              <option>Financial/Insurance</option>
              <option>Legal</option>
              <option>Healthcare</option>
            </select>
          </div>
          <button type="button" className="w-full bg-purple-600 hover:bg-purple-500 text-white font-bold py-3 rounded-lg transition-colors mt-6">
            Run AI Matcher
          </button>
        </form>
      </div>
    </div>
  )
}
