import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/join')({
  component: Join,
})

function Join() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 animate-fade-in-up">
      <h1 className="text-4xl font-bold text-white mb-4 text-center">Apply to Join NorthReach</h1>
      <p className="text-xl text-slate-400 mb-12 text-center">Get instant access to premium campaigns and our automated marketplace features.</p>
      
      <div className="bg-slate-900 rounded-2xl p-8 border border-slate-800 max-w-2xl mx-auto">
        <form className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">First Name</label>
              <input type="text" className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-white" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">Last Name</label>
              <input type="text" className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-white" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-2">Company Name</label>
            <input type="text" className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-white" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-2">Account Type</label>
            <select className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-white">
              <option>Media Buyer / Affiliate</option>
              <option>Call Center</option>
              <option>Advertiser / Brand</option>
            </select>
          </div>
          <button type="button" className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-lg transition-colors mt-4 shadow-lg shadow-blue-500/20">
            Submit Application
          </button>
        </form>
      </div>
    </div>
  )
}
