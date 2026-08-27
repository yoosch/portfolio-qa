import { useEffect } from 'react'
import { ThemeProvider } from './context/ThemeProvider'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import QAShowcase from './components/QAShowcase'
import STLCSection from './components/STLCSection'
import QAMindset from './components/QAMindset'
import Contact from './components/Contact'
import Footer from './components/Footer'

function ScrollReveal() {
  useEffect(() => {
    // Fallback for browsers without scroll-driven animations
    if (CSS.supports('(animation-timeline: view()) and (animation-range: entry)')) return

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.08 }
    )

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return null
}

export default function App() {
  return (
    <ThemeProvider>
      <ScrollReveal />
      <div className="min-h-screen bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 transition-colors duration-300">
        <Navbar />
        <main id="main-content">
          <Hero />
          <About />
          <Skills />
          <Experience />
          {/* <Projects /> */}
          <QAShowcase />
          {/* <STLCSection /> */}
          <QAMindset />
          <Contact />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  )
}
