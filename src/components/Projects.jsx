import { useState } from 'react'
import { Monitor, Globe, Code, CheckCircle2, ArrowRight, ExternalLink } from 'lucide-react'
import StatusBadge from './shared/StatusBadge'
import CaseStudyModal from './CaseStudyModal'

const PROJECTS = [
  {
    key: 'attendance',
    icon: Monitor,
    category: 'Web Application Testing',
    title: 'Employee Attendance System QA',
    role: 'Software QA Engineer',
    description: 'Manual testing of an employee attendance web application covering login flows, location validation, attendance submission, and duplicate prevention.',
    activities: ['Requirement Analysis', 'Test Scenario Design', 'Test Case Creation', 'Functional Testing', 'Negative Testing', 'Boundary Testing', 'Bug Reporting', 'Retesting'],
    scope: ['Login & Auth', 'Attendance Submission', 'Location Validation', 'Attendance History', 'Duplicate Prevention'],
    metrics: [
      { label: 'Test Cases', value: '6+' },
      { label: 'Test Scenarios', value: '5' },
      { label: 'Bugs Found', value: '1' },
    ],
    sampleResults: [
      { tc: 'TC-003', scenario: 'Attend — valid location', status: 'PASS' },
      { tc: 'TC-005', scenario: 'Duplicate submission', status: 'FAIL' },
      { tc: 'TC-006', scenario: 'Attendance history', status: 'PASS' },
    ],
    color: 'emerald',
    accent: 'border-emerald-200 dark:border-emerald-800/50',
    tagBg: 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400',
  },
  {
    key: 'api',
    icon: Globe,
    category: 'API Testing',
    title: 'REST API Testing — Employee Endpoints',
    role: 'QA Engineer',
    description: 'API functional testing using Postman — validating CRUD endpoints, HTTP status codes, JSON response structures, and negative scenarios.',
    activities: ['API Functional Testing', 'Positive Testing', 'Negative Testing', 'Request/Response Validation', 'HTTP Status Code Validation', 'JSON Validation'],
    scope: ['GET /employees', 'GET /employees/{id}', 'POST /employees', 'PUT /employees/{id}', 'DELETE /employees/{id}'],
    metrics: [
      { label: 'Endpoints', value: '5' },
      { label: 'Test Cases', value: '7+' },
      { label: 'Scenarios', value: '9' },
    ],
    sampleResults: [
      { tc: 'TC-004', scenario: 'POST /employees — valid', status: 'PASS' },
      { tc: 'TC-005', scenario: 'POST — missing field', status: 'PASS' },
      { tc: 'TC-007', scenario: 'DELETE — unauthorized', status: 'PASS' },
    ],
    color: 'blue',
    accent: 'border-blue-200 dark:border-blue-800/50',
    tagBg: 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400',
  },
  {
    key: 'webapp',
    icon: Code,
    category: 'Manual Testing',
    title: 'Web Application — Manual Testing',
    role: 'Software QA Engineer',
    description: 'End-to-end manual testing following the complete STLC: requirement analysis, test case design, execution, defect reporting, retesting, and regression testing.',
    activities: ['Requirement Analysis', 'Test Scenario Design', 'Test Case Design', 'Test Execution', 'Defect Reporting', 'Retesting', 'Regression Testing'],
    scope: ['User Registration', 'Login', 'Core Feature Workflows', 'Form Validation', 'Error Handling'],
    metrics: [
      { label: 'Test Cases', value: '5+' },
      { label: 'Scenarios', value: '5' },
      { label: 'Bugs Found', value: '1' },
    ],
    sampleResults: [
      { tc: 'TC-001', scenario: 'Register — valid data', status: 'PASS' },
      { tc: 'TC-003', scenario: 'Form — empty fields', status: 'PASS' },
      { tc: 'TC-005', scenario: 'Core feature flow', status: 'FAIL' },
    ],
    color: 'violet',
    accent: 'border-violet-200 dark:border-violet-800/50',
    tagBg: 'bg-violet-50 dark:bg-violet-900/20 text-violet-700 dark:text-violet-400',
  },
]

function ProcessFlow({ activities }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5 py-2">
      {activities.slice(0, 5).map((a, i) => (
        <span key={a} className="flex items-center gap-1.5">
          <span className="text-xs text-slate-500 dark:text-slate-400">{a}</span>
          {i < Math.min(activities.length, 5) - 1 && (
            <ArrowRight size={11} className="text-slate-300 dark:text-slate-600 flex-shrink-0" />
          )}
        </span>
      ))}
      {activities.length > 5 && (
        <span className="text-xs text-slate-400">+{activities.length - 5} more</span>
      )}
    </div>
  )
}

function ProjectCard({ project, onOpenModal }) {
  const Icon = project.icon
  return (
    <article className={`flex flex-col rounded-2xl border bg-white dark:bg-slate-800/60 overflow-hidden hover:shadow-lg hover:shadow-slate-200/60 dark:hover:shadow-slate-900/60 transition-all duration-300 hover:-translate-y-0.5 ${project.accent}`}>
      {/* Card header */}
      <div className="p-6 border-b border-slate-100 dark:border-slate-700/60">
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className={`h-10 w-10 rounded-xl flex items-center justify-center flex-shrink-0 bg-${project.color}-100 dark:bg-${project.color}-900/30`}>
            <Icon size={20} className={`text-${project.color}-600 dark:text-${project.color}-400`} />
          </div>
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${project.tagBg}`}>
            {project.category}
          </span>
        </div>
        <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 mb-1">{project.title}</h3>
        <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-3">Role: {project.role}</p>
        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{project.description}</p>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-3 divide-x divide-slate-100 dark:divide-slate-700/60 border-b border-slate-100 dark:border-slate-700/60">
        {project.metrics.map(m => (
          <div key={m.label} className="p-3 text-center">
            <p className="text-lg font-bold text-slate-800 dark:text-slate-100">{m.value}</p>
            <p className="text-xs text-slate-400 dark:text-slate-500 font-medium">{m.label}</p>
          </div>
        ))}
      </div>

      {/* Process / Activities */}
      <div className="px-6 pt-4 pb-2">
        <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Testing Activities</p>
        <ProcessFlow activities={project.activities} />
      </div>

      {/* Sample results */}
      <div className="px-6 pb-4">
        <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Sample Results</p>
        <div className="space-y-1.5">
          {project.sampleResults.map(r => (
            <div key={r.tc} className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <span className="font-mono text-xs text-slate-400 flex-shrink-0">{r.tc}</span>
                <span className="text-xs text-slate-600 dark:text-slate-400 truncate">{r.scenario}</span>
              </div>
              <StatusBadge status={r.status} />
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="px-6 pb-6 mt-auto">
        <button
          onClick={() => onOpenModal(project.key)}
          className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-300 text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-500 transition-all duration-200"
          aria-label={`View case study for ${project.title}`}
        >
          <ExternalLink size={15} />
          View Case Study
        </button>
      </div>
    </article>
  )
}

export default function Projects() {
  const [activeModal, setActiveModal] = useState(null)

  return (
    <section id="projects" className="py-20 bg-white dark:bg-slate-900" aria-labelledby="projects-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal mb-12">
          <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider mb-2">QA Case Studies</p>
          <h2 id="projects-heading" className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-50 mb-3">
            Featured QA Projects
          </h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-xl text-base">
            Real testing work — test cases, bug reports, and complete testing documentation.
            Click any project to explore the full case study.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 sm:grid-cols-2 gap-6 reveal">
          {PROJECTS.map(p => (
            <ProjectCard key={p.key} project={p} onOpenModal={setActiveModal} />
          ))}
        </div>

        {/* Note */}
        <div className="mt-8 reveal flex items-start gap-2 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 max-w-xl">
          <CheckCircle2 size={16} className="text-emerald-500 mt-0.5 flex-shrink-0" />
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            All test data is representative. Specific metrics are kept conservative and factual
            — the focus is on demonstrating QA process and documentation quality.
          </p>
        </div>
      </div>

      {activeModal && (
        <CaseStudyModal projectKey={activeModal} onClose={() => setActiveModal(null)} />
      )}
    </section>
  )
}
