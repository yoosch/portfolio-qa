import { Building2, CheckCircle2, Wrench, Lightbulb } from 'lucide-react'

const RESPONSIBILITIES = [
  'Created and maintained test cases based on software requirements',
  'Performed manual and functional testing across multiple features',
  'Identified, documented, and reported software defects clearly',
  'Collaborated with developers during defect resolution and retesting',
  'Participated in Scrum activities: daily standups, sprint planning, retrospectives',
  'Performed retesting after bug fixes to verify resolution',
  'Worked with QA documentation tools and testing management systems',
]

const TOOLS_USED = ['TestLink', 'OpenProject', 'Figma']

const LEARNED = [
  'Translating requirements into practical test scenarios',
  'Writing clear, reproducible test cases',
  'Reporting defects with enough detail for developers to reproduce',
  'Communicating effectively with development teams',
  'Understanding QA activities within an Agile/Scrum environment',
]

export default function Experience() {
  return (
    <section id="experience" className="py-20 bg-slate-50 dark:bg-slate-800/30" aria-labelledby="experience-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal mb-12">
          <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider mb-2">Where I've worked</p>
          <h2 id="experience-heading" className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-50">
            Experience
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative reveal">
          {/* Vertical line */}
          <div className="absolute left-5 top-0 bottom-0 w-px bg-slate-200 dark:bg-slate-700 hidden sm:block" aria-hidden="true" />

          <div className="sm:ml-14">
            {/* Timeline dot */}
            <div className="absolute left-3 top-6 h-5 w-5 rounded-full border-2 border-emerald-500 bg-white dark:bg-slate-900 hidden sm:flex items-center justify-center" aria-hidden="true">
              <div className="h-2 w-2 rounded-full bg-emerald-500" />
            </div>

            {/* Card */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/60 overflow-hidden">
              {/* Card header */}
              <div className="p-6 border-b border-slate-100 dark:border-slate-700">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                  <div className="flex items-start gap-4">
                    <div className="h-12 w-12 rounded-xl bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center flex-shrink-0">
                      <Building2 size={22} className="text-emerald-600 dark:text-emerald-400" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                        Software Quality Assurance Intern
                      </h3>
                      <p className="text-base font-semibold text-emerald-600 dark:text-emerald-400">
                        Formulatrix Indonesia
                      </p>
                      <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                        Salatiga, Indonesia
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center px-3 py-1 rounded-md bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs font-medium self-start sm:self-auto">
                    Internship
                  </span>
                </div>
                <p className="mt-4 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Worked as a Software Quality Assurance Intern supporting software quality activities
                  within an Agile development environment, gaining practical exposure to the full testing lifecycle.
                </p>
              </div>

              {/* Card body */}
              <div className="p-6 grid md:grid-cols-3 gap-6">
                {/* Responsibilities */}
                <div className="md:col-span-2">
                  <h4 className="text-sm font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-3">
                    Responsibilities
                  </h4>
                  <ul className="space-y-2">
                    {RESPONSIBILITIES.map(r => (
                      <li key={r} className="flex items-start gap-2">
                        <CheckCircle2 size={15} className="text-emerald-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-slate-600 dark:text-slate-400">{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Sidebar */}
                <div className="space-y-5">
                  {/* Tools */}
                  <div>
                    <h4 className="flex items-center gap-1.5 text-sm font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-3">
                      <Wrench size={13} />
                      Tools Used
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {TOOLS_USED.map(t => (
                        <span key={t} className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs font-medium border border-slate-200 dark:border-slate-600">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* What I Learned */}
                  <div>
                    <h4 className="flex items-center gap-1.5 text-sm font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-3">
                      <Lightbulb size={13} />
                      What I Learned
                    </h4>
                    <ul className="space-y-2">
                      {LEARNED.map(l => (
                        <li key={l} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-emerald-400 flex-shrink-0" />
                          <span className="text-xs text-slate-500 dark:text-slate-400">{l}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
