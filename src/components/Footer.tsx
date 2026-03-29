import { Link } from '@tanstack/react-router'

export function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-900 pt-16 pb-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">N</span>
              </div>
              <span className="font-bold text-xl tracking-tight text-white">NorthReach</span>
            </Link>
            <p className="text-slate-400 max-w-sm">
              The premier performance marketing network connecting top-tier Media Buyers, Call Centers, and Service Providers across North America.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Platform</h4>
            <ul className="space-y-3">
              <li><Link to="/campaigns" className="text-slate-400 hover:text-white transition-colors">Live Campaigns</Link></li>
              <li><Link to="/smart-match" className="text-slate-400 hover:text-white transition-colors">Smart Matcher</Link></li>
              <li><Link to="/dashboard" className="text-slate-400 hover:text-white transition-colors">Performance Dashboard</Link></li>
              <li><Link to="/join" className="text-slate-400 hover:text-white transition-colors">Join Network</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-3">
              <li><Link to="/about" className="text-slate-400 hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/blog" className="text-slate-400 hover:text-white transition-colors">Blog & Insights</Link></li>
              <li><Link to="/contact" className="text-slate-400 hover:text-white transition-colors">Contact</Link></li>
              <li><Link to="/contact" className="text-slate-400 hover:text-white transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-900 pt-8 flex justify-center text-center">
          <p className="text-slate-500 text-sm">
            &copy; 2026 NorthReach Marketplace. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
