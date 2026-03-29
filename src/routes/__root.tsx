import { HeadContent, Scripts, createRootRoute, Outlet } from '@tanstack/react-router'
import { Navbar } from '../components/Navbar'
import { Footer } from '../components/Footer'
import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'NorthReach Marketplace - #1 North American Performance Network',
      },
      {
        name: 'description',
        content: 'Connecting Media Buyers and Service Providers Across North America. Access premium Pay-Per-Call, CPL, and CPA campaigns.',
      }
    ],
  }),
  shellComponent: RootDocument,
  component: () => (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-50 font-sans">
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  ),
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
