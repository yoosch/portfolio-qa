import { useState } from 'react'
import { ChevronDown, ChevronRight } from 'lucide-react'
import clsx from 'clsx'

const STAGES = [
  {
    id: 1,
    name: 'Requirement Analysis',
    short: 'Understanding what to test',
    color: 'blue',
    details: [
      'Review software requirements, user stories, and specifications',
      'Identify testable requirements and ambiguities',
      'Communicate with stakeholders to clarify unclear requirements',
      'Define the scope of testing',
      'Identify risks related to requirements',
    ],
    output: 'Requirement Traceability Matrix (RTM)',
  },
  {
    id: 2,
    name: 'Test Planning',
    short: 'Defining the testing approach',
    color: 'indigo',
    details: [
      'Define test scope, objectives, and approach',
      'Identify required resources (people, tools, environments)',
      'Estimate effort and schedule',
      'Define entry and exit criteria',
      'Identify and document testing risks',
    ],
    output: 'Test Plan Document',
  },
  {
    id: 3,
    name: 'Test Case Design',
    short: 'Writing test cases and scenarios',
    color: 'violet',
    details: [
      'Create test scenarios based on requirements',
      'Write detailed test cases with steps, expected results, and preconditions',
      'Apply techniques: boundary value analysis, equivalence partitioning',
      'Design negative test cases',
      'Review and sign-off on test cases',
    ],
    output: 'Test Cases & Test Data',
  },
  {
    id: 4,
    name: 'Test Environment Setup',
    short: 'Preparing the testing environment',
    color: 'purple',
    details: [
      'Set up test environment matching production configuration',
      'Install and configure required tools (test management, bug tracking)',
      'Prepare test data',
      'Verify environment readiness',
    ],
    output: 'Ready Test Environment',
  },
  {
    id: 5,
    name: 'Test Execution',
    short: 'Running the test cases',
    color: 'emerald',
    details: [
      'Execute test cases according to the test plan',
      'Log test results: PASS, FAIL, BLOCKED',
      'Document actual results for each test case',
      'Capture evidence (screenshots, logs) for failed tests',
      'Track execution progress against the schedule',
    ],
    output: 'Test Execution Report',
  },
  {
    id: 6,
    name: 'Defect Reporting',
    short: 'Documenting bugs found',
    color: 'rose',
    details: [
      'Log defects with clear reproduction steps',
      'Assign severity (Critical/High/Medium/Low) and priority',
      'Attach evidence: screenshots, logs, recordings',
      'Assign defects to the appropriate developer',
      'Track defects in the bug tracking system',
    ],
    output: 'Bug Reports in Tracking System',
  },
  {
    id: 7,
    name: 'Retesting',
    short: 'Verifying bug fixes',
    color: 'amber',
    details: [
      'Receive notification that a bug fix has been deployed',
      'Re-execute the failed test case that reported the defect',
      'Verify the fix resolves the issue as expected',
      'Close the defect if the fix is verified',
      'Reopen the defect if the issue persists',
    ],
    output: 'Updated Defect Status',
  },
  {
    id: 8,
    name: 'Regression Testing',
    short: 'Ensuring existing features still work',
    color: 'orange',
    details: [
      'Re-execute a subset of existing test cases after code changes',
      'Verify that previously passing tests still pass',
      'Ensure new changes did not break existing functionality',
      'Focus regression on high-risk and critical areas',
    ],
    output: 'Regression Test Results',
  },
  {
    id: 9,
    name: 'Test Closure',
    short: 'Wrapping up the testing cycle',
    color: 'slate',
    details: [
      'Verify all planned test cases have been executed',
      'Confirm exit criteria have been met',
      'Compile test summary report',
      'Document lessons learned',
      'Archive test artifacts for future reference',
    ],
    output: 'Test Summary Report',
  },
]

const colorMap = {
  blue:   { dot: 'bg-blue-500',   line: 'bg-blue-200 dark:bg-blue-800',   badge: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300',   ring: 'ring-blue-200 dark:ring-blue-800'   },
  indigo: { dot: 'bg-indigo-500', line: 'bg-indigo-200 dark:bg-indigo-800', badge: 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300', ring: 'ring-indigo-200 dark:ring-indigo-800' },
  violet: { dot: 'bg-violet-500', line: 'bg-violet-200 dark:bg-violet-800', badge: 'bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300', ring: 'ring-violet-200 dark:ring-violet-800' },
  purple: { dot: 'bg-purple-500', line: 'bg-purple-200 dark:bg-purple-800', badge: 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300', ring: 'ring-purple-200 dark:ring-purple-800' },
  emerald:{ dot: 'bg-emerald-500',line: 'bg-emerald-200 dark:bg-emerald-800', badge: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300', ring: 'ring-emerald-200 dark:ring-emerald-800' },
  rose:   { dot: 'bg-rose-500',   line: 'bg-rose-200 dark:bg-rose-800',   badge: 'bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-300',     ring: 'ring-rose-200 dark:ring-rose-800'   },
  amber:  { dot: 'bg-amber-500',  line: 'bg-amber-200 dark:bg-amber-800', badge: 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300',   ring: 'ring-amber-200 dark:ring-amber-800'  },
  orange: { dot: 'bg-orange-500', line: 'bg-orange-200 dark:bg-orange-800', badge: 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300', ring: 'ring-orange-200 dark:ring-orange-800' },
  slate:  { dot: 'bg-slate-500',  line: 'bg-slate-200 dark:bg-slate-700', badge: 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300',      ring: 'ring-slate-200 dark:ring-slate-700'  },
}

function StageRow({ stage, isExpanded, onToggle, isLast }) {
  const c = colorMap[stage.color]
  return (
    <div className="relative flex gap-4 sm:gap-6">
      {/* Timeline column */}
      <div className="flex flex-col items-center flex-shrink-0">
        <button
          onClick={onToggle}
          aria-expanded={isExpanded}
          aria-label={`${isExpanded ? 'Collapse' : 'Expand'} ${stage.name}`}
          className={clsx(
            'h-9 w-9 rounded-full border-2 border-white dark:border-slate-900 flex items-center justify-center z-10 ring-2 flex-shrink-0 transition-all duration-200',
            isExpanded ? `${c.dot} ring-0 text-white` : `bg-white dark:bg-slate-800 ${c.ring} text-slate-500 dark:text-slate-400`,
          )}
        >
          <span className="text-xs font-bold">{stage.id}</span>
        </button>
        {!isLast && <div className={clsx('w-0.5 flex-1 mt-1', c.line)} />}
      </div>

      {/* Content */}
      <div className="pb-6 flex-1 min-w-0">
        <button
          onClick={onToggle}
          className="w-full text-left group"
          aria-expanded={isExpanded}
        >
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                {stage.name}
              </h3>
              <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">{stage.short}</p>
            </div>
            {isExpanded
              ? <ChevronDown size={16} className="text-slate-400 flex-shrink-0" />
              : <ChevronRight size={16} className="text-slate-400 flex-shrink-0" />
            }
          </div>
        </button>

        {isExpanded && (
          <div className="mt-3 p-4 rounded-xl bg-white dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-3">
            <ul className="space-y-1.5">
              {stage.details.map(d => (
                <li key={d} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-400">
                  <span className={clsx('mt-1.5 h-1.5 w-1.5 rounded-full flex-shrink-0', c.dot)} />
                  {d}
                </li>
              ))}
            </ul>
            <div className="pt-2 border-t border-slate-100 dark:border-slate-700 flex items-center gap-2">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Output:</span>
              <span className={clsx('text-xs font-medium px-2 py-0.5 rounded-md', c.badge)}>
                {stage.output}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default function STLCSection() {
  const [expanded, setExpanded] = useState(new Set([1]))

  const toggle = (id) => {
    setExpanded(prev => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  return (
    <section id="stlc" className="py-20 bg-white dark:bg-slate-900" aria-labelledby="stlc-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal mb-12">
          <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider mb-2">QA Process Knowledge</p>
          <h2 id="stlc-heading" className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-50 mb-3">
            Software Testing Life Cycle
          </h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-xl text-base">
            Click any stage to expand its activities and outputs. Understanding STLC is fundamental to
            structured, systematic testing.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 reveal">
          {/* Left — stages 1–5 */}
          <div>
            {STAGES.slice(0, 5).map((stage, i) => (
              <StageRow
                key={stage.id}
                stage={stage}
                isExpanded={expanded.has(stage.id)}
                onToggle={() => toggle(stage.id)}
                isLast={i === 4}
              />
            ))}
          </div>
          {/* Right — stages 6–9 */}
          <div>
            {STAGES.slice(5).map((stage, i) => (
              <StageRow
                key={stage.id}
                stage={stage}
                isExpanded={expanded.has(stage.id)}
                onToggle={() => toggle(stage.id)}
                isLast={i === 3}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
