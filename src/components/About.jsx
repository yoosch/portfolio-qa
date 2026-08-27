import { GraduationCap, Briefcase, Target, CheckCircle2 } from 'lucide-react'

const FOCUSING_ON = [
  'Manual Testing',
  'API Testing',
  'Test Case Design',
  'STLC',
  'Defect Management',
  'Software Quality',
]

export default function About() {
  return (
    <section id="about" className="py-20 bg-slate-50 dark:bg-slate-800/30" aria-labelledby="about-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section header */}
        <div className="reveal mb-12">
          <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider mb-2">Get to know me</p>
          <h2 id="about-heading" className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-50">
            About Me
          </h2>
        </div>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Bio */}
          <div className="lg:col-span-3 space-y-5 reveal">
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-base">
              I am an <strong className="text-slate-800 dark:text-slate-200 font-semibold">Informatics graduate from Diponegoro University</strong> with
              hands-on experience as a <strong className="text-slate-800 dark:text-slate-200 font-semibold">Software Quality Assurance Intern at Formulatrix Indonesia</strong>.
            </p>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-base">
              During my internship, I gained practical experience in test case creation, manual testing,
              defect identification and documentation, and collaboration with development teams in an
              Agile/Scrum environment.
            </p>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-base">
              I became interested in QA because I enjoy analyzing how software behaves, identifying
              edge cases, and ensuring a product works as expected before it reaches real users.
              There&rsquo;s a genuine satisfaction in being the person who catches problems early.
            </p>

            {/* Education card */}
            <div className="mt-6 p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/60 flex items-start gap-3">
              <div className="h-9 w-9 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center flex-shrink-0">
                <GraduationCap size={18} className="text-emerald-600 dark:text-emerald-400" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">Informatics</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">Diponegoro University</p>
              </div>
            </div>

            {/* Experience card */}
            <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/60 flex items-start gap-3">
              <div className="h-9 w-9 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center flex-shrink-0">
                <Briefcase size={18} className="text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">Software Quality Assurance Intern</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">Formulatrix Indonesia</p>
              </div>
            </div>
          </div>

          {/* Currently Focusing On */}
          <div className="lg:col-span-2 reveal">
            <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/60 h-full">
              <div className="flex items-center gap-2 mb-5">
                <div className="h-8 w-8 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
                  <Target size={16} className="text-emerald-600 dark:text-emerald-400" />
                </div>
                <h3 className="text-base font-semibold text-slate-800 dark:text-slate-200">Currently Focusing On</h3>
              </div>
              <ul className="space-y-3">
                {FOCUSING_ON.map(item => (
                  <li key={item} className="flex items-center gap-3">
                    <CheckCircle2 size={16} className="text-emerald-500 flex-shrink-0" />
                    <span className="text-sm text-slate-600 dark:text-slate-400 font-medium">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-700">
                <p className="text-xs text-slate-400 dark:text-slate-500 leading-relaxed">
                  Seeking opportunities as a Junior SQA Engineer, Software Tester, or QA Analyst where
                  I can apply and grow my testing knowledge.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
