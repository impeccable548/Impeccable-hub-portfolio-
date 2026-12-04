import { useState } from 'react'
import { MotionConfig } from 'framer-motion'
import {
  Navbar,
  ProfileBubble,
  Hero,
  CurrentStatus,
  Projects,
  ProcessSection,
  LabSection,
  Skills,
  AboutSection,
  ThisSiteIsSoftware,
  Contact,
  Footer,
  AdminPanel,
} from './components'
import { HandDrawnDivider } from './components/NotebookUI'

function App() {
  const [showAdminPanel, setShowAdminPanel] = useState(false)

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen notebook-grid text-ink flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-ink focus:text-paper focus:px-4 focus:py-2 focus:rounded"
        >
          Skip to main content
        </a>

        <Navbar onAdminClick={() => setShowAdminPanel(true)} />

        <main id="main-content" className="flex-1">
          <Hero />
          <CurrentStatus />
          <HandDrawnDivider />
          <Projects />
          <HandDrawnDivider />
          <ProcessSection />
          <HandDrawnDivider />
          <LabSection />
          <HandDrawnDivider />
          <Skills />
          <HandDrawnDivider />
          <AboutSection />
          <ThisSiteIsSoftware />
          <HandDrawnDivider />
          <Contact />
        </main>

        <Footer />

        <ProfileBubble />

        <AdminPanel
          isOpen={showAdminPanel}
          onClose={() => setShowAdminPanel(false)}
        />
      </div>
    </MotionConfig>
  )
}

export default App