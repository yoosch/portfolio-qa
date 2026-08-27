import { useEffect } from 'react'
import { X, AlertCircle, ChevronRight, RotateCcw } from 'lucide-react'
import StatusBadge from './shared/StatusBadge'
import SeverityBadge from './shared/SeverityBadge'

/* ─── Data ─────────────────────────────────────────────────────── */

const CASE_STUDIES = {
  attendance: {
    title: 'Employee Attendance System QA',
    type: 'Web Application Testing',
    role: 'Software QA Engineer',
    testingType: 'Manual Testing',
    description: 'Comprehensive manual testing of an employee attendance web application, covering core attendance workflows, edge cases, and validation logic.',
    scope: ['Login & Authentication', 'Employee Attendance Submission', 'Location Validation', 'Attendance History', 'Duplicate Attendance Prevention'],
    scenarios: [
      { id: 'TS-001', scenario: 'Verify login with valid credentials' },
      { id: 'TS-002', scenario: 'Verify login with invalid credentials' },
      { id: 'TS-003', scenario: 'Verify attendance submission with valid location' },
      { id: 'TS-004', scenario: 'Verify duplicate attendance prevention' },
      { id: 'TS-005', scenario: 'Verify attendance history display' },
    ],
    testCases: [
      { id: 'TC-001', scenario: 'Login — valid credentials', pre: 'Application is accessible; user account exists', steps: '1. Open login page\n2. Enter valid username and password\n3. Click Login', expected: 'User is redirected to the dashboard', actual: 'User is redirected to the dashboard', status: 'PASS' },
      { id: 'TC-002', scenario: 'Login — invalid password', pre: 'Application is accessible', steps: '1. Open login page\n2. Enter valid username, wrong password\n3. Click Login', expected: 'Error message is displayed; user stays on login page', actual: 'Error message is displayed; user stays on login page', status: 'PASS' },
      { id: 'TC-003', scenario: 'Submit attendance — valid location', pre: 'User is logged in; within allowed location radius', steps: '1. Open attendance page\n2. Click Submit Attendance', expected: 'Attendance is recorded; success confirmation shown', actual: 'Attendance is recorded; success confirmation shown', status: 'PASS' },
      { id: 'TC-004', scenario: 'Submit attendance — outside location', pre: 'User is logged in; outside allowed radius', steps: '1. Open attendance page\n2. Click Submit Attendance', expected: 'System rejects submission with location error', actual: 'System rejects submission with location error', status: 'PASS' },
      { id: 'TC-005', scenario: 'Duplicate attendance submission', pre: 'User has already submitted attendance today', steps: '1. Submit attendance\n2. Attempt to submit again', expected: 'System prevents second submission', actual: 'System accepted second submission', status: 'FAIL' },
      { id: 'TC-006', scenario: 'Attendance history — correct records', pre: 'User has submitted attendance on prior dates', steps: '1. Navigate to attendance history\n2. Review displayed records', expected: 'All prior attendance records are displayed correctly', actual: 'Records displayed correctly', status: 'PASS' },
    ],
    bugs: [
      {
        id: 'BUG-001',
        title: 'Duplicate Attendance Submission Allowed',
        severity: 'MEDIUM',
        priority: 'HIGH',
        status: 'RESOLVED',
        environment: 'Web Application',
        steps: ['Login as an employee', 'Open the attendance page', 'Submit attendance successfully', 'Attempt to submit attendance again on the same day'],
        expected: 'System should prevent duplicate attendance submissions with a clear error message.',
        actual: 'System accepted the second attendance submission without any validation.',
        resolution: 'Backend validation was added to check for existing attendance records for the current day before accepting new submissions.',
      },
    ],
    summary: { total: 6, pass: 5, fail: 1, blocked: 0 },
  },
  api: {
    title: 'REST API Testing — Employee Endpoints',
    type: 'API Testing',
    role: 'QA Engineer',
    testingType: 'API Functional Testing',
    description: 'Functional testing of a RESTful Employee API using Postman, validating positive flows, negative scenarios, HTTP status codes, and JSON response structures.',
    scope: ['GET /employees', 'GET /employees/{id}', 'POST /employees', 'PUT /employees/{id}', 'DELETE /employees/{id}'],
    scenarios: [
      { id: 'TS-001', scenario: 'Retrieve all employees — positive flow' },
      { id: 'TS-002', scenario: 'Retrieve employee by valid ID' },
      { id: 'TS-003', scenario: 'Retrieve employee by invalid/non-existent ID' },
      { id: 'TS-004', scenario: 'Create employee with valid payload' },
      { id: 'TS-005', scenario: 'Create employee with missing required fields' },
      { id: 'TS-006', scenario: 'Create employee with invalid data types' },
      { id: 'TS-007', scenario: 'Update employee — valid data' },
      { id: 'TS-008', scenario: 'Delete employee — valid ID' },
      { id: 'TS-009', scenario: 'Unauthorized request (no auth token)' },
    ],
    testCases: [
      { id: 'TC-001', scenario: 'GET /employees — valid request', pre: 'API is running; valid auth token available', steps: 'Send GET /employees with valid auth header', expected: '200 OK; JSON array of employees returned', actual: '200 OK; JSON array returned', status: 'PASS' },
      { id: 'TC-002', scenario: 'GET /employees/{id} — valid ID', pre: 'Employee with ID exists', steps: 'Send GET /employees/1', expected: '200 OK; employee object with correct fields', actual: '200 OK; correct response', status: 'PASS' },
      { id: 'TC-003', scenario: 'GET /employees/{id} — invalid ID', pre: 'Employee with given ID does not exist', steps: 'Send GET /employees/99999', expected: '404 Not Found with error message', actual: '404 Not Found with error message', status: 'PASS' },
      { id: 'TC-004', scenario: 'POST /employees — valid payload', pre: 'API is running; valid auth token', steps: 'Send POST /employees with complete valid body', expected: '201 Created; new employee object returned', actual: '201 Created; new employee object returned', status: 'PASS' },
      { id: 'TC-005', scenario: 'POST /employees — missing required field', pre: 'API is running', steps: 'Send POST /employees omitting required "name" field', expected: '400 Bad Request; validation error returned', actual: '400 Bad Request; validation error returned', status: 'PASS' },
      { id: 'TC-006', scenario: 'POST /employees — invalid data type', pre: 'API is running', steps: 'Send POST /employees with numeric value for "email"', expected: '400 Bad Request; type validation error', actual: '400 Bad Request; type validation error', status: 'PASS' },
      { id: 'TC-007', scenario: 'DELETE /employees/{id} — unauthorized', pre: 'Request sent without auth token', steps: 'Send DELETE /employees/1 without Authorization header', expected: '401 Unauthorized', actual: '401 Unauthorized', status: 'PASS' },
    ],
    bugs: [],
    summary: { total: 7, pass: 7, fail: 0, blocked: 0 },
  },
  webapp: {
    title: 'Web Application — Manual Testing',
    type: 'Manual Testing',
    role: 'Software QA Engineer',
    testingType: 'Functional & Regression Testing',
    description: 'End-to-end manual testing of a web application following the full STLC: requirement analysis, test case design, execution, defect reporting, retesting, and regression testing.',
    scope: ['User Registration & Login', 'Core Feature Workflows', 'Form Validation', 'Error Handling', 'Navigation & Accessibility'],
    scenarios: [
      { id: 'TS-001', scenario: 'User can register and log in successfully' },
      { id: 'TS-002', scenario: 'Form validation rejects invalid inputs' },
      { id: 'TS-003', scenario: 'Core workflows function as specified' },
      { id: 'TS-004', scenario: 'Error messages are informative and accurate' },
      { id: 'TS-005', scenario: 'Navigation is consistent and accessible' },
    ],
    testCases: [
      { id: 'TC-001', scenario: 'Register with valid data', pre: 'Application accessible; unique email available', steps: '1. Open registration page\n2. Fill all required fields with valid data\n3. Submit form', expected: 'Account created; success message shown', actual: 'Account created; success message shown', status: 'PASS' },
      { id: 'TC-002', scenario: 'Register with duplicate email', pre: 'Email already registered', steps: '1. Open registration page\n2. Enter existing email\n3. Submit form', expected: '\"Email already in use\" error shown', actual: '\"Email already in use\" error shown', status: 'PASS' },
      { id: 'TC-003', scenario: 'Form — empty required fields', pre: 'Registration page open', steps: '1. Leave required fields blank\n2. Click Submit', expected: 'Validation errors shown per field', actual: 'Validation errors shown per field', status: 'PASS' },
      { id: 'TC-004', scenario: 'Login with valid credentials', pre: 'Account exists', steps: '1. Enter valid email + password\n2. Click Login', expected: 'Redirected to dashboard', actual: 'Redirected to dashboard', status: 'PASS' },
      { id: 'TC-005', scenario: 'Core feature — happy path', pre: 'User logged in', steps: 'Follow the specified happy-path workflow', expected: 'Feature completes successfully', actual: 'Error shown unexpectedly', status: 'FAIL' },
    ],
    bugs: [
      {
        id: 'BUG-002',
        title: 'Core Feature Error on Valid Input',
        severity: 'HIGH',
        priority: 'HIGH',
        status: 'RESOLVED',
        environment: 'Web Application — Chrome',
        steps: ['Log in as a registered user', 'Navigate to the core feature page', 'Submit the form with valid data'],
        expected: 'Feature should complete successfully and display a confirmation.',
        actual: 'An unexpected error message is displayed despite valid input data.',
        resolution: 'Root cause identified as a null-check bug in the backend validation layer. Fix verified in retest.',
      },
    ],
    summary: { total: 5, pass: 4, fail: 1, blocked: 0 },
  },
}

/* ─── Sub-components ────────────────────────────────────────────── */

function SectionHeading({ children }) {
  return (
    <h3 className="text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-3 flex items-center gap-2">
      {children}
    </h3>
  )
}

function TestCaseTable({ testCases }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
      <table className="w-full text-xs">
        <thead>
          <tr className="bg-slate-50 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
            {['ID', 'Scenario', 'Preconditions', 'Expected Result', 'Actual Result', 'Status'].map(h => (
              <th key={h} className="px-3 py-2.5 text-left font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider whitespace-nowrap">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-slate-700/60">
          {testCases.map(tc => (
            <tr key={tc.id} className="bg-white dark:bg-slate-800/40 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
              <td className="px-3 py-2.5 font-mono font-semibold text-slate-500 dark:text-slate-400 whitespace-nowrap">{tc.id}</td>
              <td className="px-3 py-2.5 text-slate-700 dark:text-slate-300 font-medium max-w-[180px]">{tc.scenario}</td>
              <td className="px-3 py-2.5 text-slate-500 dark:text-slate-400 max-w-[160px]">{tc.pre}</td>
              <td className="px-3 py-2.5 text-slate-600 dark:text-slate-400 max-w-[160px]">{tc.expected}</td>
              <td className="px-3 py-2.5 text-slate-600 dark:text-slate-400 max-w-[160px]">{tc.actual}</td>
              <td className="px-3 py-2.5 whitespace-nowrap"><StatusBadge status={tc.status} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function BugCard({ bug }) {
  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/60 overflow-hidden">
      <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-700 flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2">
          <span className="font-mono text-xs font-bold text-slate-400">{bug.id}</span>
          <AlertCircle size={14} className="text-rose-500" />
          <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">{bug.title}</span>
        </div>
        <div className="flex items-center gap-2">
          <SeverityBadge level={bug.severity} label={`Severity: ${bug.severity}`} />
          <SeverityBadge level={bug.priority} label={`Priority: ${bug.priority}`} />
          <StatusBadge status={bug.status} />
        </div>
      </div>
      <div className="p-4 grid sm:grid-cols-2 gap-4 text-xs">
        <div>
          <p className="font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">Steps to Reproduce</p>
          <ol className="space-y-1 list-decimal list-inside text-slate-600 dark:text-slate-400">
            {bug.steps.map((s, i) => <li key={i}>{s}</li>)}
          </ol>
        </div>
        <div className="space-y-3">
          <div>
            <p className="font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Expected</p>
            <p className="text-slate-600 dark:text-slate-400">{bug.expected}</p>
          </div>
          <div>
            <p className="font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Actual</p>
            <p className="text-rose-600 dark:text-rose-400">{bug.actual}</p>
          </div>
          <div>
            <p className="font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Resolution</p>
            <p className="text-emerald-600 dark:text-emerald-400">{bug.resolution}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

function RetestFlow() {
  const steps = [
    { label: 'FAIL', color: 'bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-400 border-rose-200 dark:border-rose-800' },
    { label: 'Dev Fix', color: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-800' },
    { label: 'Retest', color: 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-800' },
    { label: 'PASS', color: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800' },
  ]
  return (
    <div className="flex items-center gap-2 flex-wrap">
      {steps.map((s, i) => (
        <div key={s.label} className="flex items-center gap-2">
          <span className={`px-3 py-1.5 rounded-lg border text-xs font-bold uppercase tracking-wider ${s.color}`}>{s.label}</span>
          {i < steps.length - 1 && <ChevronRight size={14} className="text-slate-400" />}
        </div>
      ))}
    </div>
  )
}

function SummaryDashboard({ summary }) {
  const pct = (n) => summary.total ? Math.round((n / summary.total) * 100) : 0
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {[
        { label: 'Total',   value: summary.total,   color: 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300' },
        { label: 'Pass',    value: summary.pass,    color: 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400' },
        { label: 'Fail',    value: summary.fail,    color: 'bg-rose-50 dark:bg-rose-900/20 text-rose-700 dark:text-rose-400' },
        { label: 'Blocked', value: summary.blocked, color: 'bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-400' },
      ].map(({ label, value, color }) => (
        <div key={label} className={`rounded-xl p-4 ${color} text-center`}>
          <p className="text-2xl font-bold">{value}</p>
          <p className="text-xs font-semibold uppercase tracking-wider opacity-70">{label}</p>
          {label !== 'Total' && <p className="text-xs opacity-60 mt-0.5">{pct(value)}%</p>}
        </div>
      ))}
    </div>
  )
}

/* ─── Modal ─────────────────────────────────────────────────────── */

export default function CaseStudyModal({ projectKey, onClose }) {
  const cs = CASE_STUDIES[projectKey]

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  if (!cs) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center bg-black/60 backdrop-blur-sm overflow-y-auto p-4 sm:p-8"
      onClick={e => { if (e.target === e.currentTarget) onClose() }}
      role="dialog"
      aria-modal="true"
      aria-label={`Case study: ${cs.title}`}
    >
      <div className="relative w-full max-w-5xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl my-4">
        {/* Header */}
        <div className="sticky top-0 z-10 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700 rounded-t-2xl px-6 py-4 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider mb-1">Case Study</p>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-50">{cs.title}</h2>
            <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1 text-xs text-slate-500 dark:text-slate-400">
              <span>Type: <strong className="text-slate-700 dark:text-slate-300">{cs.type}</strong></span>
              <span>Role: <strong className="text-slate-700 dark:text-slate-300">{cs.role}</strong></span>
              <span>Testing: <strong className="text-slate-700 dark:text-slate-300">{cs.testingType}</strong></span>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close case study"
            className="p-2 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex-shrink-0"
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-8">
          {/* Overview */}
          <div>
            <SectionHeading>Project Overview</SectionHeading>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{cs.description}</p>
          </div>

          {/* Scope */}
          <div>
            <SectionHeading>Testing Scope</SectionHeading>
            <div className="flex flex-wrap gap-2">
              {cs.scope.map(s => (
                <span key={s} className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-600 dark:text-slate-400">
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* Test Scenarios */}
          <div>
            <SectionHeading>Test Scenarios</SectionHeading>
            <div className="grid sm:grid-cols-2 gap-2">
              {cs.scenarios.map(s => (
                <div key={s.id} className="flex items-start gap-2 p-3 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                  <span className="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5">{s.id}</span>
                  <span className="text-xs text-slate-600 dark:text-slate-400">{s.scenario}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Test Cases */}
          <div>
            <SectionHeading>Test Cases</SectionHeading>
            <TestCaseTable testCases={cs.testCases} />
          </div>

          {/* Bugs */}
          {cs.bugs.length > 0 && (
            <div>
              <SectionHeading>Bugs Found</SectionHeading>
              <div className="space-y-3">
                {cs.bugs.map(b => <BugCard key={b.id} bug={b} />)}
              </div>
            </div>
          )}

          {/* Retest flow */}
          {cs.bugs.length > 0 && (
            <div>
              <SectionHeading><RotateCcw size={13} /> Retest Flow</SectionHeading>
              <RetestFlow />
            </div>
          )}

          {/* Summary */}
          <div>
            <SectionHeading>Test Summary</SectionHeading>
            <SummaryDashboard summary={cs.summary} />
          </div>
        </div>
      </div>
    </div>
  )
}
