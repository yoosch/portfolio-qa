import { Search, Users, FileText, HeartHandshake } from 'lucide-react'

const PRINCIPLES = [
  {
    icon: Search,
    title: 'Think Beyond the Happy Path',
    color: 'emerald',
    iconBg: 'bg-emerald-100 dark:bg-emerald-900/30',
    iconColor: 'text-emerald-600 dark:text-emerald-400',
    description:
      "I don't only test whether a feature works. I also test invalid input, edge cases, unexpected behavior, and boundary conditions. Real users don't always follow instructions.",
  },
  {
    icon: Users,
    title: 'Test From the User\'s Perspective',
    color: 'blue',
    iconBg: 'bg-blue-100 dark:bg-blue-900/30',
    iconColor: 'text-blue-600 dark:text-blue-400',
    description:
      'Testing should reflect how real users interact with the system — not just how developers intend it to be used. I ask: what would a real user do here?',
  },
  {
    icon: FileText,
    title: 'Document Clearly',
    color: 'violet',
    iconBg: 'bg-violet-100 dark:bg-violet-900/30',
    iconColor: 'text-violet-600 dark:text-violet-400',
    description:
      'A good bug report allows developers to reproduce and understand the problem quickly. Clear documentation reduces back-and-forth and speeds up resolution.',
  },
  {
    icon: HeartHandshake,
    title: 'Quality Is a Team Effort',
    color: 'rose',
    iconBg: 'bg-rose-100 dark:bg-rose-900/30',
    iconColor: 'text-rose-600 dark:text-rose-400',
    description:
      'QA works closely with developers, product owners, and other stakeholders throughout the development lifecycle. Testing is most effective when everyone shares ownership of quality.',
  },
]

export default function QAMindset() {
  return (
    <section id="qa-mindset" className="py-20 bg-slate-50 dark:bg-slate-800/30" aria-labelledby="mindset-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal mb-12">
          <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider mb-2">My approach</p>
          <h2 id="mindset-heading" className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-50 mb-3">
            How I Approach Testing
          </h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-xl text-base">
            Testing is more than executing test cases. These principles guide how I think about software quality.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-5 reveal">
          {PRINCIPLES.map(p => {
            const Icon = p.icon
            return (
              <div
                key={p.title}
                className="relative p-6 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/60 hover:shadow-md transition-all duration-200 group"
              >
                <div className={`h-10 w-10 rounded-xl ${p.iconBg} flex items-center justify-center mb-4`}>
                  <Icon size={20} className={p.iconColor} />
                </div>
                <h3 className="text-base font-bold text-slate-800 dark:text-slate-200 mb-2 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                  {p.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed italic">
                  &ldquo;{p.description}&rdquo;
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
