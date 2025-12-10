import GlobalHeader from './GlobalHeader'
import GlobalFooter from './GlobalFooter'
import FloatingSidebar from './FloatingSidebar'

interface AppLayoutProps {
  children: React.ReactNode
}

export default function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <GlobalHeader />
      <FloatingSidebar />
      <main id="main-content" className="flex-1 pt-16 lg:pt-20">
        {children}
      </main>
      <GlobalFooter />
    </div>
  )
}