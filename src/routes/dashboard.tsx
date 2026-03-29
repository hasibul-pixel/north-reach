import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/dashboard')({
  component: Dashboard,
})

function Dashboard() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 animate-fade-in-up">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10">
        <div>
          <h1 className="text-3xl font-bold text-white">Performance Dashboard</h1>
          <p className="text-slate-400">Welcome back. Here's your overview for today.</p>
        </div>
        <div className="mt-4 md:mt-0 flex gap-4">
          <button className="bg-slate-800 hover:bg-slate-700 text-white px-4 py-2 rounded-lg text-sm border border-slate-700">Date Range: Today</button>
          <button className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-sm">Download Report</button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
          <div className="text-slate-400 text-sm mb-2">Total Revenue</div>
          <div className="text-3xl font-bold text-white">$1,245.00</div>
          <div className="text-green-400 text-sm mt-2">↑ 12% vs yesterday</div>
        </div>
        <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
          <div className="text-slate-400 text-sm mb-2">Active Campaigns</div>
          <div className="text-3xl font-bold text-white">8</div>
          <div className="text-slate-500 text-sm mt-2">2 pending approval</div>
        </div>
        <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
          <div className="text-slate-400 text-sm mb-2">Total Leads/Calls</div>
          <div className="text-3xl font-bold text-white">124</div>
          <div className="text-green-400 text-sm mt-2">↑ 5% vs yesterday</div>
        </div>
        <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
          <div className="text-slate-400 text-sm mb-2">Conversion Rate</div>
          <div className="text-3xl font-bold text-white">18.5%</div>
          <div className="text-red-400 text-sm mt-2">↓ 2% vs yesterday</div>
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 h-96 flex items-center justify-center">
        <p className="text-slate-500">Interactive Chart Placeholder</p>
      </div>
    </div>
  )
}
