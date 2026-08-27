import { ArrowDown, Mail, CheckCircle2, FileText } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './shared/BrandIcons'
import { motion } from 'framer-motion'

const SOCIAL_LINKS = [
  { icon: LinkedinIcon, label: 'LinkedIn', href: 'https://www.linkedin.com/in/yudhisahsan/', color: 'hover:text-blue-500' },
  { icon: GithubIcon, label: 'GitHub', href: 'https://github.com/yoosch', color: 'hover:text-slate-900 dark:hover:text-white' },
  { icon: Mail, label: 'Email', href: 'mailto:yudhisahsan@gmail.com', color: 'hover:text-emerald-500' },
]

const FADE_UP = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay, ease: [0.25, 0.1, 0.25, 1] },
})

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center bg-white dark:bg-slate-900 pt-16 overflow-hidden"
      aria-label="Hero section"
    >
      {/* Subtle grid background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
        style={{
          backgroundImage:
            'linear-gradient(#64748b 1px, transparent 1px), linear-gradient(90deg, #64748b 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      {/* Accent blobs */}
      <div aria-hidden="true" className="pointer-events-none absolute top-1/4 right-1/4 w-96 h-96 bg-emerald-400/5 dark:bg-emerald-500/5 rounded-full blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute bottom-1/4 left-1/4 w-64 h-64 bg-blue-400/5 dark:bg-blue-500/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="max-w-3xl">

          {/* Status pill */}
          <motion.div {...FADE_UP(0)} className="mb-6">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 text-sm font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              Open to QA Opportunities
            </span>
          </motion.div>

          {/* Name & Nickname */}
          <motion.div {...FADE_UP(0.1)} className="mb-3">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
              Muhammad Ahsan <span className="bg-gradient-to-r from-emerald-600 via-teal-500 to-cyan-600 dark:from-emerald-400 dark:via-teal-300 dark:to-cyan-400 bg-clip-text text-transparent">Yudhistira</span>
            </h1>
          </motion.div>

          {/* Title */}
          <motion.p {...FADE_UP(0.2)} className="text-xl sm:text-2xl font-bold text-emerald-600 dark:text-emerald-400 mb-6 flex items-center gap-2 flex-wrap">
            Junior Software Quality Assurance Engineer
          </motion.p>

          {/* Education */}
          <motion.p {...FADE_UP(0.25)} className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-6 flex items-center gap-2">
            <CheckCircle2 size={15} className="text-emerald-500 flex-shrink-0" />
            Informatics Graduate — Diponegoro University
          </motion.p>

          {/* Description */}
          <motion.p {...FADE_UP(0.3)} className="text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl mb-10">
            Software Quality Assurance professional with hands-on experience in manual testing,
            test case design, defect reporting, and software testing processes.
            Committed to ensuring software quality that reaches users with confidence.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div {...FADE_UP(0.4)} className="flex flex-wrap items-center gap-3 mb-10">
            <button
              onClick={() => scrollTo('projects')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600 text-white font-semibold transition-all duration-200 hover:shadow-lg hover:shadow-emerald-500/20 hover:-translate-y-0.5"
              aria-label="View my QA work"
            >
              View My Work
              <ArrowDown size={16} />
            </button>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 hover:border-slate-400 dark:hover:border-slate-500 transition-all duration-200 hover:-translate-y-0.5"
              aria-label="Download CV"
            >
              <FileText size={16} />
              Download CV
            </a>
          </motion.div>

          {/* Social links */}
          <motion.div {...FADE_UP(0.5)} className="flex items-center gap-4">
            <span className="text-sm text-slate-400 dark:text-slate-500">Find me on</span>
            <div className="flex items-center gap-3">
              {SOCIAL_LINKS.map(({ icon: Icon, label, href, color }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('mailto') ? undefined : '_blank'}
                  rel={href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
                  aria-label={label}
                  className={`text-slate-400 dark:text-slate-500 transition-colors duration-200 ${color}`}
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </motion.div>

          {/* QA focus tags */}
          <motion.div {...FADE_UP(0.6)} className="mt-12 flex flex-wrap gap-2">
            {['Manual Testing', 'Test Case Design', 'Defect Reporting', 'STLC'].map(tag => (
              <span
                key={tag}
                className="px-3 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-xs font-medium border border-slate-200 dark:border-slate-700"
              >
                {tag}
              </span>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-slate-400 dark:text-slate-600"
        aria-hidden="true"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
        >
          <ArrowDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  )
}
