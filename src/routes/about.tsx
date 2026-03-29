import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/about')({
  component: About,
})

function About() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 animate-fade-in-up">
      <h1 className="text-4xl md:text-5xl font-bold text-white mb-8 text-center">About NorthReach</h1>
      <p className="text-xl text-slate-400 mb-12 text-center leading-relaxed">
        NorthReach is the premier performance marketing network connecting top-tier Media Buyers, Call Centers, and Service Providers across North America.
      </p>
      
      <div className="bg-slate-900 rounded-2xl p-8 border border-slate-800 mb-12">
        <h2 className="text-2xl font-bold text-white mb-4">Our Mission</h2>
        <p className="text-slate-400 leading-relaxed mb-6">
          We built NorthReach on the foundation of transparency and trust. In an industry often clouded by opacity, we provide a clear, technology-driven marketplace where both buyers and sellers can thrive.
        </p>
        <p className="text-slate-400 leading-relaxed">
          Our proprietary tools, including the Automated Compliance Shield and AI Smart Matcher, ensure that every interaction is high-quality, compliant, and optimized for maximum ROI.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-slate-900 rounded-xl p-8 border border-slate-800 text-center">
          <div className="text-4xl mb-4">🌍</div>
          <h3 className="text-xl font-bold text-white mb-2">North American Focus</h3>
          <p className="text-slate-400">Hyper-targeted operations specifically designed for the US and Canadian markets.</p>
        </div>
        <div className="bg-slate-900 rounded-xl p-8 border border-slate-800 text-center">
          <div className="text-4xl mb-4">🔒</div>
          <h3 className="text-xl font-bold text-white mb-2">Strictly Vetted</h3>
          <p className="text-slate-400">Every partner goes through a rigorous compliance check to ensure network integrity.</p>
        </div>
      </div>
    </div>
  )
}
