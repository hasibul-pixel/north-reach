import { Link } from '@tanstack/react-router'

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex-shrink-0 flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">N</span>
            </div>
            <span className="font-bold text-xl tracking-tight text-white">NorthReach Marketplace</span>
          </Link>
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/campaigns" className="text-slate-300 hover:text-white transition-colors text-sm font-medium [&.active]:text-blue-400">Campaigns</Link>
            <Link to="/smart-match" className="text-slate-300 hover:text-white transition-colors text-sm font-medium [&.active]:text-blue-400">Smart Match</Link>
            <Link to="/dashboard" className="text-slate-300 hover:text-white transition-colors text-sm font-medium [&.active]:text-blue-400">Dashboard</Link>
            <Link to="/about" className="text-slate-300 hover:text-white transition-colors text-sm font-medium [&.active]:text-blue-400">About</Link>
            <Link to="/blog" className="text-slate-300 hover:text-white transition-colors text-sm font-medium [&.active]:text-blue-400">Blog</Link>
            <Link to="/contact" className="text-slate-300 hover:text-white transition-colors text-sm font-medium [&.active]:text-blue-400">Contact</Link>
            <Link to="/join" className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2 rounded-full text-sm font-medium transition-colors shadow-lg shadow-blue-500/20">
              Join Now
            </Link>
          </div>
          {/* Mobile menu button could go here */}
        </div>
      </div>
    </nav>
  )
}
