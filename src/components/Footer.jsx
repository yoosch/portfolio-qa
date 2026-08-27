import { Mail } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './shared/BrandIcons'

const FOOTER_LINKS = [
  { icon: LinkedinIcon, label: 'LinkedIn', href: 'https://www.linkedin.com/in/yudhisahsan/' },
  { icon: GithubIcon, label: 'GitHub', href: 'https://github.com/yoosch' },
  { icon: Mail, label: 'Email', href: 'mailto:yudhisahsan@gmail.com' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-slate-900 dark:bg-slate-950 border-t border-slate-800 py-10" aria-label="Site footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="text-center sm:text-left">
            <div className="flex items-center gap-2 justify-center sm:justify-start mb-1">
              <span className="text-slate-200 font-bold text-sm">Muhammad Ahsan Yudhistira</span>
            </div>
            <p className="text-slate-500 text-xs">Junior Software Quality Assurance Engineer</p>
          </div>

          {/* Social links */}
          <div className="flex items-center gap-3">
            {FOOTER_LINKS.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                aria-label={label}
                className="h-8 w-8 rounded-lg flex items-center justify-center text-slate-500 hover:text-slate-200 hover:bg-slate-800 transition-all duration-200"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-slate-800 text-center">
          <p className="text-xs text-slate-500">
            © {year} Muhammad Ahsan Yudhistira. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
