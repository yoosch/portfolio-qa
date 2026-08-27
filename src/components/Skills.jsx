import { FlaskConical, Settings, Wrench, Code2 } from 'lucide-react'

const SKILL_CATEGORIES = [
  {
    id: 'testing',
    icon: FlaskConical,
    title: 'Testing Techniques',
    color: 'emerald',
    iconBg: 'bg-emerald-100 dark:bg-emerald-900/30',
    iconColor: 'text-emerald-600 dark:text-emerald-400',
    borderColor: 'border-emerald-200 dark:border-emerald-800/50',
    primary: true,
    skills: [
      'Manual Testing',
      'Functional Testing',
      'Regression Testing',
      'Smoke Testing',
      'Exploratory Testing',
      'Negative Testing',
      'Boundary Value Analysis',
      'Equivalence Partitioning',
    ],
  },
  {
    id: 'qa-process',
    icon: Settings,
    title: 'QA Process',
    color: 'blue',
    iconBg: 'bg-blue-100 dark:bg-blue-900/30',
    iconColor: 'text-blue-600 dark:text-blue-400',
    borderColor: 'border-blue-200 dark:border-blue-800/50',
    primary: true,
    skills: [
      'SDLC',
      'STLC',
      'Test Planning',
      'Test Case Design',
      'Test Execution',
      'Defect Lifecycle',
      'Retesting',
      'Test Reporting',
    ],
  },
  {
    id: 'tools',
    icon: Wrench,
    title: 'Tools',
    color: 'violet',
    iconBg: 'bg-violet-100 dark:bg-violet-900/30',
    iconColor: 'text-violet-600 dark:text-violet-400',
    borderColor: 'border-violet-200 dark:border-violet-800/50',
    primary: false,
    skills: [
      'TestLink',
      'Postman',
      'OpenProject',
      'Git',
    ],
  },
  {
    id: 'technical',
    icon: Code2,
    title: 'Technical',
    color: 'slate',
    iconBg: 'bg-slate-100 dark:bg-slate-700',
    iconColor: 'text-slate-600 dark:text-slate-400',
    borderColor: 'border-slate-200 dark:border-slate-700',
    primary: false,
    skills: [
      'SQL / MySQL',
      'REST API',
      'JavaScript',
      'Python',
      'PHP',
    ],
  },
]

function SkillTag({ skill, primary }) {
  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-md text-xs font-medium border
      ${primary
        ? 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:border-emerald-300 dark:hover:border-emerald-700 transition-colors'
        : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400'
      }`}
    >
      {skill}
    </span>
  )
}

function SkillCard({ category }) {
  const Icon = category.icon
  return (
    <div className={`relative p-6 rounded-2xl border bg-white dark:bg-slate-800/60 ${category.borderColor} flex flex-col gap-4 ${category.primary ? 'ring-1 ring-inset ring-slate-100 dark:ring-slate-700/50' : ''}`}>
      {category.primary}
      <div className="flex items-center gap-3">
        <div className={`h-9 w-9 rounded-lg ${category.iconBg} flex items-center justify-center flex-shrink-0`}>
          <Icon size={18} className={category.iconColor} />
        </div>
        <h3 className="font-semibold text-slate-800 dark:text-slate-200 text-base">{category.title}</h3>
      </div>
      <div className="flex flex-wrap gap-2">
        {category.skills.map(skill => (
          <SkillTag key={skill} skill={skill} primary={category.primary} />
        ))}
      </div>
    </div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="py-20 bg-white dark:bg-slate-900" aria-labelledby="skills-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal mb-12">
          <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider mb-2">What I bring</p>
          <h2 id="skills-heading" className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-50 mb-3">
            Skills & Expertise
          </h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-xl text-base">
            QA-first skill set — testing techniques and processes take priority over general programming skills.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-5 reveal">
          {SKILL_CATEGORIES.map(cat => (
            <SkillCard key={cat.id} category={cat} />
          ))}
        </div>
      </div>
    </section>
  )
}
