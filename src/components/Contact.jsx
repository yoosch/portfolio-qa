import { Mail, FileText } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './shared/BrandIcons'

const CONTACT_LINKS = [
  {
    icon: LinkedinIcon,
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/yudhisahsan/',
    description: 'Connect on LinkedIn',
    color: 'hover:border-blue-400 dark:hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400',
  },
  {
    icon: GithubIcon,
    label: 'GitHub',
    href: 'https://github.com/yoosch',
    description: 'View GitHub Profile',
    color: 'hover:border-slate-500 dark:hover:border-slate-400 hover:text-slate-800 dark:hover:text-slate-200',
  },
  {
    icon: Mail,
    label: 'Email',
    href: 'mailto:yudhisahsan@gmail.com',
    description: 'yudhisahsan@gmail.com',
    color: 'hover:border-emerald-400 dark:hover:border-emerald-500 hover:text-emerald-600 dark:hover:text-emerald-400',
  },
  {
    icon: FileText,
    label: 'Download CV',
    href: '/resume.pdf',
    description: 'Download my resume',
    color: 'hover:border-violet-400 dark:hover:border-violet-500 hover:text-violet-600 dark:hover:text-violet-400',
  },
]

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-white dark:bg-slate-900" aria-labelledby="contact-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center reveal">
          {/* Heading */}
          <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider mb-3">Let's connect</p>
          <h2 id="contact-heading" className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-50 mb-4">
            Let&rsquo;s Build Better Software
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed mb-3">
            I am currently open to opportunities in <strong className="text-slate-800 dark:text-slate-200">Software Quality Assurance</strong> and
            Software Testing — as a Junior QA Engineer, Software Tester, or QA Analyst.
          </p>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-10">
            Feel free to reach out via any of the channels below.
          </p>

          {/* Contact cards */}
          <div className="grid sm:grid-cols-2 gap-3 mb-10">
            {CONTACT_LINKS.map(({ icon: Icon, label, href, description, color }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className={`flex items-center gap-3 p-4 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 transition-all duration-200 group ${color}`}
                aria-label={label}
              >
                <div className="h-9 w-9 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center flex-shrink-0 group-hover:bg-slate-200 dark:group-hover:bg-slate-700 transition-colors">
                  <Icon size={18} />
                </div>
                <div className="text-left">
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">{label}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-500">{description}</p>
                </div>
              </a>
            ))}
          </div>

          {/* Status badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 text-sm font-medium">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            Currently open to QA opportunities
          </div>
        </div>
      </div>
    </section>
  )
}
