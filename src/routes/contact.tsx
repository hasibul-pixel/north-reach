import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/contact')({
  component: Contact,
})

function Contact() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 animate-fade-in-up">
      <h1 className="text-4xl font-bold text-white mb-8 text-center">Contact Us</h1>
      <p className="text-xl text-slate-400 mb-12 text-center">Have questions? We're here to help you scale.</p>
      
      <div className="bg-slate-900 rounded-2xl p-8 border border-slate-800 max-w-2xl mx-auto">
        <form className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-2">Name</label>
            <input type="text" className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-white focus:border-blue-500 focus:outline-none" placeholder="Jane Doe" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-2">Email</label>
            <input type="email" className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-white focus:border-blue-500 focus:outline-none" placeholder="jane@example.com" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-2">Message</label>
            <textarea rows={4} className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-white focus:border-blue-500 focus:outline-none" placeholder="How can we help you?"></textarea>
          </div>
          <button type="button" className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-lg transition-colors">
            Send Message
          </button>
        </form>
      </div>
    </div>
  )
}
