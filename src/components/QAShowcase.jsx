import { AlertCircle, Bug } from 'lucide-react'
import StatusBadge from './shared/StatusBadge'
import SeverityBadge from './shared/SeverityBadge'

/* ─── Data ──────────────────────────────────────────── */

const BUG_REPORTS = [
  {
    id: 'BUG-001',
    title: 'Editing a Folder Name Causes Existing Subfolders to Disappear',
    description: 'When a user edits the name of an existing folder, the subfolders associated with that folder are no longer displayed after the update is saved. The folder name is updated successfully, but its child folders appear to be missing from the folder hierarchy.',
    severity: 'CRITICAL',
    priority: 'HIGH',
    steps: [
      'Create a folder with one or more subfolders.',
      'Verify that the subfolders are displayed correctly under the parent folder.',
      'Edit the name of the parent folder.',
      'Save the changes.',
      'Observe the folder structure.',
    ],
    expected: 'The folder name is updated successfully.\nAll existing subfolders remain associated with the parent folder.\nThe folder hierarchy is preserved and displayed correctly.',
    actual: 'The folder name is updated successfully.\nThe subfolders are no longer displayed under the parent folder after the update.\nThe folder hierarchy appears to be broken or incomplete.',
  },
  {
    id: 'BUG-002',
    title: 'Estimated Time Field Accepts Non-Numeric Input Without Validation Error',
    description: 'The Estimated Time field is expected to accept numeric values only. However, the system allows users to enter text or other non-numeric characters without displaying a validation error. This may result in invalid data being submitted and stored in the system.',
    severity: 'MAJOR',
    priority: 'HIGH',
    steps: [
      'Navigate to the form containing the Estimated Time field.',
      'Enter valid data in all required fields.',
      'In the Estimated Time field, enter text (e.g., "abc", "test", or "one hour").',
      'Click Save or Submit.',
      'Observe the result.',
    ],
    expected: 'The Estimated Time field should only accept numeric values.\nThe system should display a validation error when non-numeric input is entered.\nThe form should not be submitted until a valid numeric value is provided.',
    actual: 'The Estimated Time field accepts non-numeric input.\nNo validation error message is displayed.\nThe system allows the form submission to proceed with invalid data.',
  },
  {
    id: 'BUG-003',
    title: 'Duplicate Name Validation Is Case-Sensitive and Allows Duplicate Records',
    description: 'The system validates duplicate names only when the input matches the existing name with the exact same letter casing. When the user enters a name that already exists but uses different capitalization (e.g., lowercase instead of uppercase), the system does not detect it as a duplicate and allows the record to be created or updated successfully.\n\nThis behavior may result in duplicate records that differ only by letter case, causing data inconsistency and user confusion.',
    severity: 'MAJOR',
    priority: 'MEDIUM',
    steps: [
      'Create a record with the name "Machine A".',
      'Verify that the record is successfully created.',
      'Navigate to the Add/Edit form.',
      'Enter "machine a" as the name.',
      'Fill in all other required fields with valid data.',
      'Click Save.',
      'Observe the result.',
    ],
    expected: 'The system should perform case-insensitive duplicate validation.\nThe system should recognize "Machine A" and "machine a" as the same name.\nA validation error message should be displayed, such as: "This name already exists."\nThe record should not be created or updated.',
    actual: 'The system does not detect the duplicate name when different letter casing is used.\nNo validation error message is displayed.\nThe record is successfully created or updated, resulting in duplicate names that differ only by capitalization.',
  },
]

export default function QAShowcase() {
  return (
    <section id="qa-showcase" className="py-20 bg-white dark:bg-slate-900" aria-labelledby="showcase-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="reveal mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/60 text-rose-600 dark:text-rose-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Bug size={14} />
            Defect Reporting & Bug Documentation
          </div>
          <h2 id="showcase-heading" className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-slate-50 mb-3">
            QA Bug Reports
          </h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-2xl text-base leading-relaxed">
            Detailed sample bug reports demonstrating defect identification, clear steps to reproduce, severity & priority classification, and expected vs. actual result documentation.
          </p>
        </div>

        {/* Bug Reports Cards */}
        <div className="reveal space-y-5">
          {BUG_REPORTS.map(bug => (
            <div key={bug.id} className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/60 shadow-sm hover:shadow-md transition-shadow overflow-hidden">
              <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-700/80 flex flex-wrap items-center justify-between gap-3 bg-slate-50/50 dark:bg-slate-800/80">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="font-mono text-xs font-bold text-slate-400 dark:text-slate-500 bg-slate-100 dark:bg-slate-700/60 px-2 py-0.5 rounded">{bug.id}</span>
                  <AlertCircle size={16} className="text-rose-500 flex-shrink-0" />
                  <h3 className="text-base font-bold text-slate-800 dark:text-slate-100 truncate">{bug.title}</h3>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  {bug.module && <span className="text-xs text-slate-400">Module: <strong className="text-slate-600 dark:text-slate-300">{bug.module}</strong></span>}
                  <SeverityBadge level={bug.severity} label={`${bug.severity}`} />
                  <SeverityBadge level={bug.priority} label={`Priority: ${bug.priority}`} />
                  {bug.status && <StatusBadge status={bug.status} />}
                </div>
              </div>
              <div className="p-5 grid lg:grid-cols-2 gap-6 text-xs">
                <div className="space-y-4">
                  {bug.description && (
                    <div>
                      <p className="font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">Description</p>
                      <p className="text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-line">{bug.description}</p>
                    </div>
                  )}
                  <div>
                    <p className="font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Steps to Reproduce</p>
                    <ol className="list-decimal list-inside space-y-1.5 text-slate-600 dark:text-slate-300">
                      {bug.steps.map((s, i) => <li key={i} className="leading-relaxed">{s}</li>)}
                    </ol>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800">
                    <p className="font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider mb-1.5">Expected Result</p>
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-line">{bug.expected}</p>
                  </div>
                  <div className="p-3.5 rounded-lg bg-rose-50/50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/30">
                    <p className="font-bold text-rose-600 dark:text-rose-400 uppercase tracking-wider mb-1.5">Actual Result</p>
                    <p className="text-rose-700 dark:text-rose-300 leading-relaxed whitespace-pre-line">{bug.actual}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
