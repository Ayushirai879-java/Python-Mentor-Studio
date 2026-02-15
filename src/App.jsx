
import { useEffect, useMemo, useState } from 'react'
import './App.css'

const publicNavItems = [
  { label: 'Overview', href: '#public-dashboard' },
  { label: 'Features', href: '#public-features' },
  { label: 'Sign In', href: '#auth' },
]

const privateNavItems = [
  { label: 'Dashboard', href: '#dashboard' },
  { label: 'Workspace', href: '#workspace' },
  { label: 'Theory', href: '#theory' },
  { label: 'Quiz', href: '#quiz' },
  { label: 'Planner', href: '#planner' },
  { label: 'Resources', href: '#resources' },
  { label: 'Progress', href: '#progress' },
]

const featureHighlights = [
  {
    title: 'Adaptive AI Mentoring',
    detail: 'Responses adapt by level, subject, and learning style.',
    chip: 'Personalized',
  },
  {
    title: 'Theory + Practice',
    detail: 'Concept explanations with practical Python snippets.',
    chip: 'Balanced',
  },
  {
    title: 'Progress Intelligence',
    detail: 'Track streaks, quiz trends, and completed modules.',
    chip: 'Data',
  },
  {
    title: 'Local Profile Memory',
    detail: 'Sign-in profiles and progress stored in localStorage.',
    chip: 'Persistent',
  },
]

const trackCards = [
  {
    level: 'Beginner',
    summary: 'Syntax, loops, conditions, functions, debugging.',
    milestones: ['Read tracebacks', 'Build scripts', 'Solve basics'],
  },
  {
    level: 'Intermediate',
    summary: 'OOP, APIs, testing, modular structure.',
    milestones: ['Reusable code', 'API projects', 'Architecture habits'],
  },
  {
    level: 'Pro',
    summary: 'Complexity, optimization, and design trade-offs.',
    milestones: ['Performance tuning', 'System thinking', 'Interview prep'],
  },
]

const metricCards = [
  { label: 'Avg weekly study', value: '11.8h', trend: '+2.3h' },
  { label: 'Retention score', value: '92%', trend: '+9%' },
  { label: 'Project completion', value: '87%', trend: '+12%' },
  { label: 'Interview readiness', value: '73%', trend: '+15%' },
]

const quizCatalog = {
  Beginner: [
    {
      prompt: 'What does len("python") return?',
      options: ['5', '6', '7', 'Error'],
      answer: '6',
      insight: 'python has 6 characters.',
    },
    {
      prompt: 'Which keyword defines a function?',
      options: ['def', 'func', 'class', 'return'],
      answer: 'def',
      insight: 'Functions are declared with def.',
    },
  ],
  Intermediate: [
    {
      prompt: 'Which structure stores key-value pairs?',
      options: ['list', 'dictionary', 'set', 'tuple'],
      answer: 'dictionary',
      insight: 'Dictionary maps keys to values.',
    },
    {
      prompt: 'List comprehension returns what?',
      options: ['list', 'set', 'dict', 'tuple'],
      answer: 'list',
      insight: 'List comprehensions produce lists.',
    },
  ],
  Pro: [
    {
      prompt: 'Average dictionary lookup complexity:',
      options: ['O(n)', 'O(log n)', 'O(1)', 'O(n log n)'],
      answer: 'O(1)',
      insight: 'Hash maps are O(1) average-case.',
    },
    {
      prompt: 'Best core module for async I/O?',
      options: ['asyncio', 'pickle', 'random', 'pathlib'],
      answer: 'asyncio',
      insight: 'asyncio handles event-loop I/O concurrency.',
    },
  ],
}

const theoryModules = [
  {
    id: 'exec',
    title: 'Python Execution Model',
    level: 'Beginner',
    readTime: '8 min',
    summary: 'Understand references, flow, and tracebacks.',
    explanation:
      'Python executes line by line and variables hold references to objects. Debugging improves when you treat traceback lines as precise runtime signals.',
    keyPoints: ['References vs mutation', 'Indentation flow', 'Traceback reading'],
    code: `items = [1, 2]\ncopy = items\ncopy.append(3)\nprint(items)`,
  },
  {
    id: 'oop',
    title: 'Practical OOP',
    level: 'Intermediate',
    readTime: '10 min',
    summary: 'Design classes around responsibilities.',
    explanation:
      'Use classes where state and behavior belong together. Prefer composition and simple class interfaces over deep inheritance.',
    keyPoints: ['Single responsibility classes', 'Clear public methods', 'Composition first'],
    code: `class Progress:\n    def __init__(self):\n        self.done = set()\n    def mark(self, topic):\n        self.done.add(topic)`,
  },
  {
    id: 'complexity',
    title: 'Complexity Thinking',
    level: 'Pro',
    readTime: '12 min',
    summary: 'Make measured optimization decisions.',
    explanation:
      'Big-O helps compare scaling behavior. First write a correct solution, then optimize measured bottlenecks.',
    keyPoints: ['Measure before optimize', 'Runtime + memory trade-offs', 'Correctness first'],
    code: `def has_dupes(nums):\n    seen = set()\n    for n in nums:\n        if n in seen:\n            return True\n        seen.add(n)\n    return False`,
  },
]
const resourceCatalog = [
  { title: 'Python Foundation Sprint', category: 'Course', level: 'Beginner', duration: '4 weeks' },
  { title: 'Data Structures Deep Dive', category: 'Guide', level: 'Intermediate', duration: '8 modules' },
  { title: 'Async Python Systems', category: 'Masterclass', level: 'Pro', duration: '5 sessions' },
  { title: 'DSA Interview Arena', category: 'Practice', level: 'Pro', duration: '150 questions' },
]

const subjectMap = {
  Fundamentals: {
    concept: 'Variables, loops, and functions are the base of Python problem-solving.',
    mindset: 'Think input -> transformation -> output.',
    code: `def total(nums):\n    s = 0\n    for n in nums:\n        s += n\n    return s`,
  },
  OOP: {
    concept: 'Classes help package state and behavior for domain entities.',
    mindset: 'Design around responsibilities and clear APIs.',
    code: `class Student:\n    def __init__(self, name):\n        self.name = name`,
  },
  DSA: {
    concept: 'Data structure choice changes runtime and clarity.',
    mindset: 'Compare alternatives before implementing.',
    code: `def binary_search(nums, target):\n    l, r = 0, len(nums)-1\n    while l <= r:\n        m = (l+r)//2\n        if nums[m] == target:\n            return m\n        if nums[m] < target:\n            l = m+1\n        else:\n            r = m-1\n    return -1`,
  },
  Web: {
    concept: 'APIs need validation, clean boundaries, and reliability.',
    mindset: 'Start simple, then add robust safeguards.',
    code: `from fastapi import FastAPI\napp = FastAPI()\n@app.get('/health')\ndef health():\n    return {'ok': True}`,
  },
}

const planBlueprint = {
  Beginner: ['Syntax + Flow', 'Functions + Data', 'Mini Project'],
  Intermediate: ['OOP + APIs', 'Testing + Refactor', 'Portfolio Project'],
  Pro: ['Complexity + Scale', 'Reliability + Design', 'Interview Prep'],
}

const storageKeys = {
  users: 'pmt_users_v4',
  session: 'pmt_session_v4',
  progress: 'pmt_progress_v4',
  notes: 'pmt_notes_v4',
  theme: 'pmt_theme_v3',
}

function readStorage(key, fallbackValue) {
  if (typeof window === 'undefined') {
    return fallbackValue
  }
  try {
    const raw = window.localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallbackValue
  } catch {
    return fallbackValue
  }
}

function writeStorage(key, value) {
  if (typeof window === 'undefined') {
    return
  }
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Ignore localStorage write failures.
  }
}

function dayKey(date = new Date()) {
  return date.toLocaleDateString('en-CA')
}

function computeStreak(days) {
  const set = new Set(days || [])
  let streak = 0
  const cursor = new Date()
  while (set.has(dayKey(cursor))) {
    streak += 1
    cursor.setDate(cursor.getDate() - 1)
  }
  return streak
}

function getTimestamp() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

function defaultProgress(goal = 'Confident Python Developer') {
  return {
    goal,
    mentorSessions: 0,
    quizzesTaken: 0,
    quizCorrect: 0,
    quizTotal: 0,
    theoryDone: [],
    activeDays: [],
    streak: 0,
  }
}

function buildTutorReply({ subject, style }) {
  const unit = subjectMap[subject] || subjectMap.Fundamentals
  return {
    title: `Mentor reply on ${subject}`,
    text: `${unit.concept} ${unit.mindset} Learning style: ${style}.`,
    code: unit.code,
  }
}
function App() {
  const [users, setUsers] = useState(() => readStorage(storageKeys.users, []))
  const [activeUserId, setActiveUserId] = useState(() => readStorage(storageKeys.session, null))
  const [progressByUser, setProgressByUser] = useState(() => readStorage(storageKeys.progress, {}))
  const [notesByUser, setNotesByUser] = useState(() => readStorage(storageKeys.notes, {}))
  const [theme, setTheme] = useState(() => (readStorage(storageKeys.theme, 'light') === 'dark' ? 'dark' : 'light'))

  const [authMode, setAuthMode] = useState('signin')
  const [authForm, setAuthForm] = useState({ name: '', email: '', password: '', goal: 'Confident Python Developer' })
  const [authMessage, setAuthMessage] = useState('')
  const [authError, setAuthError] = useState('')

  const [subject, setSubject] = useState('Fundamentals')
  const [level, setLevel] = useState('Beginner')
  const [style, setStyle] = useState('Hands-on')
  const [question, setQuestion] = useState('How should I think while solving Python problems?')
  const [isGenerating, setIsGenerating] = useState(false)
  const [chatLog, setChatLog] = useState([
    {
      role: 'assistant',
      title: 'Tutor Ready',
      text: 'Sign in first, then I will personalize mentorship for your level.',
      time: getTimestamp(),
    },
  ])

  const [quizLevel, setQuizLevel] = useState('Beginner')
  const [quizAnswers, setQuizAnswers] = useState({})
  const [quizChecked, setQuizChecked] = useState(false)

  const [weeklyHours, setWeeklyHours] = useState(10)
  const [timelineWeeks, setTimelineWeeks] = useState(8)
  const [goalRole, setGoalRole] = useState('Confident Python Developer')
  const [studyNote, setStudyNote] = useState('')

  const [resourceQuery, setResourceQuery] = useState('')
  const [resourceLevel, setResourceLevel] = useState('All')
  const [resourceCategory, setResourceCategory] = useState('All')

  const [theoryQuery, setTheoryQuery] = useState('')
  const [theoryLevel, setTheoryLevel] = useState('All')
  const [activeTheoryId, setActiveTheoryId] = useState(theoryModules[0].id)

  const currentUser = useMemo(() => users.find((u) => u.id === activeUserId) || null, [activeUserId, users])
  const userProgress = currentUser ? progressByUser[currentUser.id] || null : null
  const isAuthed = Boolean(currentUser)

  useEffect(() => writeStorage(storageKeys.users, users), [users])
  useEffect(() => writeStorage(storageKeys.session, activeUserId), [activeUserId])
  useEffect(() => writeStorage(storageKeys.progress, progressByUser), [progressByUser])
  useEffect(() => writeStorage(storageKeys.notes, notesByUser), [notesByUser])
  useEffect(() => writeStorage(storageKeys.theme, theme), [theme])
  useEffect(() => {
    document.body.classList.toggle('body-dark', theme === 'dark')
  }, [theme])

  useEffect(() => {
    if (!currentUser) {
      setStudyNote('')
      return
    }

    setProgressByUser((previous) => {
      if (previous[currentUser.id]) {
        return previous
      }
      return { ...previous, [currentUser.id]: defaultProgress(currentUser.goal) }
    })

    const existing = progressByUser[currentUser.id]
    setGoalRole(existing?.goal || currentUser.goal || 'Confident Python Developer')
    setStudyNote(notesByUser[currentUser.id] || '')
  }, [currentUser, notesByUser, progressByUser])

  const activeQuiz = quizCatalog[quizLevel]
  const quizScore = useMemo(
    () => activeQuiz.reduce((sum, q, index) => (quizAnswers[index] === q.answer ? sum + 1 : sum), 0),
    [activeQuiz, quizAnswers],
  )

  const filteredTheory = useMemo(
    () =>
      theoryModules.filter((module) => {
        const byText =
          module.title.toLowerCase().includes(theoryQuery.toLowerCase()) ||
          module.summary.toLowerCase().includes(theoryQuery.toLowerCase())
        const byLevel = theoryLevel === 'All' || module.level === theoryLevel
        return byText && byLevel
      }),
    [theoryLevel, theoryQuery],
  )

  const activeTheory = useMemo(
    () => filteredTheory.find((module) => module.id === activeTheoryId) || filteredTheory[0] || null,
    [activeTheoryId, filteredTheory],
  )

  const filteredResources = useMemo(
    () =>
      resourceCatalog.filter((item) => {
        const byText = item.title.toLowerCase().includes(resourceQuery.toLowerCase())
        const byLevel = resourceLevel === 'All' || item.level === resourceLevel
        const byCategory = resourceCategory === 'All' || item.category === resourceCategory
        return byText && byLevel && byCategory
      }),
    [resourceCategory, resourceLevel, resourceQuery],
  )

  const progressStats = useMemo(() => {
    if (!userProgress) {
      return [
        { label: 'Concept Mastery', value: 30 },
        { label: 'Consistency', value: 25 },
        { label: 'Project Readiness', value: 20 },
      ]
    }

    const avgQuiz =
      userProgress.quizTotal > 0
        ? Math.round((userProgress.quizCorrect * 100) / userProgress.quizTotal)
        : 0

    return [
      {
        label: 'Concept Mastery',
        value: Math.min(98, 35 + userProgress.mentorSessions * 4 + userProgress.theoryDone.length * 6),
      },
      {
        label: 'Consistency',
        value: Math.min(95, 25 + userProgress.streak * 10),
      },
      {
        label: 'Project Readiness',
        value: Math.min(94, 22 + avgQuiz * 0.35 + userProgress.mentorSessions * 2),
      },
    ]
  }, [userProgress])

  const adaptivePlan = useMemo(() => {
    const totalHours = Math.max(1, weeklyHours) * Math.max(1, timelineWeeks)
    const phases = planBlueprint[level]

    return phases.map((phase, index) => ({
      phase,
      hours: Math.max(1, Math.round(totalHours * (index === 0 ? 0.37 : index === 1 ? 0.36 : 0.27))),
      schedule:
        index === 0
          ? `Week 1-${Math.max(1, Math.round(timelineWeeks * 0.35))}`
          : index === 1
          ? `Week ${Math.max(2, Math.round(timelineWeeks * 0.35) + 1)}-${Math.max(3, Math.round(timelineWeeks * 0.72))}`
          : `Week ${Math.max(3, Math.round(timelineWeeks * 0.72) + 1)}-${timelineWeeks}`,
    }))
  }, [level, timelineWeeks, weeklyHours])

  const completedTheorySet = useMemo(() => new Set(userProgress?.theoryDone || []), [userProgress?.theoryDone])

  const personalTrack = useMemo(
    () => [
      { title: 'Mentor Sessions', current: userProgress?.mentorSessions || 0, target: 12 },
      { title: 'Quiz Attempts', current: userProgress?.quizzesTaken || 0, target: 8 },
      { title: 'Theory Completed', current: userProgress?.theoryDone.length || 0, target: theoryModules.length },
      { title: 'Streak Days', current: userProgress?.streak || 0, target: 10 },
    ],
    [userProgress?.mentorSessions, userProgress?.quizzesTaken, userProgress?.theoryDone, userProgress?.streak],
  )
  const updateProgress = (updater, markActive = true) => {
    if (!currentUser) {
      return
    }

    setProgressByUser((previous) => {
      const base = previous[currentUser.id] || defaultProgress(currentUser.goal)
      let next = updater(base)

      if (markActive) {
        const today = dayKey()
        const nextDays = next.activeDays.includes(today) ? next.activeDays : [...next.activeDays, today]
        next = { ...next, activeDays: nextDays, streak: computeStreak(nextDays) }
      }

      return { ...previous, [currentUser.id]: next }
    })
  }

  const handleAuthSubmit = (event) => {
    event.preventDefault()
    setAuthError('')
    setAuthMessage('')

    const email = authForm.email.trim().toLowerCase()
    const password = authForm.password.trim()

    if (!email || !password) {
      setAuthError('Email and password are required.')
      return
    }

    if (authMode === 'signup') {
      if (!authForm.name.trim()) {
        setAuthError('Name is required.')
        return
      }
      if (users.some((user) => user.email.toLowerCase() === email)) {
        setAuthError('Email already exists. Please sign in.')
        return
      }

      const newUser = {
        id: typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : `user-${Date.now()}`,
        name: authForm.name.trim(),
        email,
        password,
        goal: authForm.goal.trim() || 'Confident Python Developer',
      }

      setUsers((previous) => [...previous, newUser])
      setActiveUserId(newUser.id)
      setProgressByUser((previous) => ({ ...previous, [newUser.id]: defaultProgress(newUser.goal) }))
      setAuthMessage('Account created. Redirected to dashboard.')
      window.setTimeout(() => {
        window.location.hash = 'dashboard'
      }, 60)
      return
    }

    const existing = users.find((user) => user.email.toLowerCase() === email && user.password === password)
    if (!existing) {
      setAuthError('Invalid credentials.')
      return
    }

    setActiveUserId(existing.id)
    setAuthMessage('Signed in. Redirected to dashboard.')
    window.setTimeout(() => {
      window.location.hash = 'dashboard'
    }, 60)
  }

  const handleAskMentor = (event) => {
    event.preventDefault()
    if (!isAuthed || isGenerating || !question.trim()) {
      return
    }

    const mentorResponse = buildTutorReply({ subject, style })

    setChatLog((previous) => [
      ...previous,
      { role: 'student', title: 'Your Question', text: question.trim(), time: getTimestamp() },
    ])

    setQuestion('')
    setIsGenerating(true)

    window.setTimeout(() => {
      setChatLog((previous) => [
        ...previous,
        {
          role: 'assistant',
          title: mentorResponse.title,
          text: mentorResponse.text,
          code: mentorResponse.code,
          time: getTimestamp(),
        },
      ])
      updateProgress((previous) => ({ ...previous, mentorSessions: previous.mentorSessions + 1 }), true)
      setIsGenerating(false)
    }, 600)
  }

  const handleQuizSubmit = (event) => {
    event.preventDefault()
    setQuizChecked(true)
    updateProgress(
      (previous) => ({
        ...previous,
        quizzesTaken: previous.quizzesTaken + 1,
        quizCorrect: previous.quizCorrect + quizScore,
        quizTotal: previous.quizTotal + activeQuiz.length,
      }),
      true,
    )
  }

  const handleMarkTheoryComplete = () => {
    if (!activeTheory) {
      return
    }

    updateProgress((previous) => {
      if (previous.theoryDone.includes(activeTheory.id)) {
        return previous
      }
      return { ...previous, theoryDone: [...previous.theoryDone, activeTheory.id] }
    }, true)
  }

  const handleSaveGoal = () => {
    if (!currentUser) {
      return
    }

    const nextGoal = goalRole.trim() || currentUser.goal
    setUsers((previous) => previous.map((user) => (user.id === currentUser.id ? { ...user, goal: nextGoal } : user)))
    updateProgress((previous) => ({ ...previous, goal: nextGoal }), false)
    setAuthMessage('Goal saved to your profile.')
  }

  const handleSignOut = () => {
    setActiveUserId(null)
    setAuthMessage('')
    setAuthError('')
    window.location.hash = 'auth'
  }

  const handleNoteChange = (nextValue) => {
    setStudyNote(nextValue)
    if (!currentUser) {
      return
    }
    setNotesByUser((previous) => ({ ...previous, [currentUser.id]: nextValue }))
  }

  return (
    <div className={`app-shell ${theme === 'dark' ? 'theme-dark' : 'theme-light'}`}>
      <header className="top-nav">
        <a href={isAuthed ? '#dashboard' : '#public-dashboard'} className="brand">
          <span className="brand-mark">Py</span>
          Mentor Studio
        </a>

        <nav className="top-links" aria-label="Primary">
          {(isAuthed ? privateNavItems : publicNavItems).map((item) => (
            <a key={item.label} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-right">
          <button
            type="button"
            className="theme-toggle"
            onClick={() => setTheme((previous) => (previous === 'light' ? 'dark' : 'light'))}
          >
            {theme === 'light' ? 'Dark' : 'Light'} Theme
          </button>

          {isAuthed ? (
            <div className="nav-user">
              <span>Hi, {currentUser.name}</span>
              <button type="button" className="nav-logout" onClick={handleSignOut}>
                Sign Out
              </button>
            </div>
          ) : (
            <a className="nav-cta" href="#auth">
              Sign In to Continue
            </a>
          )}
        </div>
      </header>

      <main>
        {!isAuthed ? (
          <>
            <section className="hero section public-dashboard" id="public-dashboard">
              <div className="hero-copy">
                <p className="eyebrow">Public Dashboard</p>
                <h1>Explore the platform first. Sign in to unlock all learning features.</h1>
                <p className="hero-text">
                  Students must sign in before using AI mentoring, theory modules, quizzes, planner,
                  resources, and personalized tracking.
                </p>
                <div className="hero-actions">
                  <a href="#auth" className="btn btn-primary">
                    Sign In / Sign Up
                  </a>
                  <a href="#public-features" className="btn btn-secondary">
                    View Features
                  </a>
                </div>
              </div>

              <div className="hero-panel">
                <h2>Platform Snapshot</h2>
                <div className="metric-grid">
                  {metricCards.map((metric) => (
                    <article key={metric.label} className="metric-card">
                      <p>{metric.label}</p>
                      <strong>{metric.value}</strong>
                      <span>{metric.trend}</span>
                    </article>
                  ))}
                </div>
                <div className="preview-lock">
                  <strong>Access Rule</strong>
                  <p>Sign in is required before feature usage.</p>
                </div>
              </div>
            </section>
            <section className="section" id="public-features">
              <div className="section-head">
                <p className="eyebrow">Feature Preview</p>
                <h2>Professional tooling for every student level</h2>
              </div>

              <div className="feature-grid">
                {featureHighlights.map((item) => (
                  <article key={item.title} className="feature-card">
                    <span className="chip">{item.chip}</span>
                    <h3>{item.title}</h3>
                    <p>{item.detail}</p>
                  </article>
                ))}
              </div>

              <div className="track-grid">
                {trackCards.map((track) => (
                  <article key={track.level} className="track-card">
                    <h3>{track.level} Track</h3>
                    <p>{track.summary}</p>
                    <ul>
                      {track.milestones.map((step) => (
                        <li key={step}>{step}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </section>

            <section className="section" id="auth">
              <div className="section-head">
                <p className="eyebrow">Authentication</p>
                <h2>Sign in first, then you will be redirected to your dashboard</h2>
              </div>

              <div className="auth-gate-layout">
                <article className="auth-copy">
                  <h3>Profile Benefits</h3>
                  <ul className="auth-tip-list">
                    <li>Auto redirect after sign in</li>
                    <li>Saved theory completion and quiz history</li>
                    <li>Personal study notes and streak tracking</li>
                    <li>Dark/light preference memory</li>
                  </ul>
                </article>

                <div className="auth-panel">
                  <div className="auth-tabs">
                    <button
                      type="button"
                      className={authMode === 'signin' ? 'active' : ''}
                      onClick={() => setAuthMode('signin')}
                    >
                      Sign In
                    </button>
                    <button
                      type="button"
                      className={authMode === 'signup' ? 'active' : ''}
                      onClick={() => setAuthMode('signup')}
                    >
                      Sign Up
                    </button>
                  </div>

                  <form className="auth-form" onSubmit={handleAuthSubmit}>
                    {authMode === 'signup' && (
                      <label>
                        Full Name
                        <input
                          value={authForm.name}
                          onChange={(event) =>
                            setAuthForm((previous) => ({ ...previous, name: event.target.value }))
                          }
                        />
                      </label>
                    )}

                    <label>
                      Email
                      <input
                        type="email"
                        value={authForm.email}
                        onChange={(event) =>
                          setAuthForm((previous) => ({ ...previous, email: event.target.value }))
                        }
                      />
                    </label>

                    <label>
                      Password
                      <input
                        type="password"
                        value={authForm.password}
                        onChange={(event) =>
                          setAuthForm((previous) => ({ ...previous, password: event.target.value }))
                        }
                      />
                    </label>

                    {authMode === 'signup' && (
                      <label>
                        Learning Goal
                        <input
                          value={authForm.goal}
                          onChange={(event) =>
                            setAuthForm((previous) => ({ ...previous, goal: event.target.value }))
                          }
                        />
                      </label>
                    )}

                    <button type="submit" className="btn btn-primary">
                      {authMode === 'signup' ? 'Create Account' : 'Sign In'}
                    </button>
                  </form>

                  {authMessage && <p className="auth-message">{authMessage}</p>}
                  {authError && <p className="auth-error">{authError}</p>}
                </div>
              </div>
            </section>
          </>
        ) : (
          <>
            <section className="section dashboard-overview" id="dashboard">
              <div className="section-head">
                <p className="eyebrow">Student Dashboard</p>
                <h2>Welcome back, {currentUser.name}</h2>
              </div>

              <div className="dashboard-grid">
                <article className="dashboard-card">
                  <h3>Progress Snapshot</h3>
                  <div className="progress-list">
                    {progressStats.map((item) => (
                      <div className="progress-row" key={item.label}>
                        <div className="progress-meta">
                          <span>{item.label}</span>
                          <strong>{Math.round(item.value)}%</strong>
                        </div>
                        <div className="progress-bar">
                          <span style={{ width: `${item.value}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </article>

                <article className="dashboard-card">
                  <h3>Quick Actions</h3>
                  <div className="quick-link-grid">
                    <a href="#workspace" className="quick-link">Mentor Session</a>
                    <a href="#theory" className="quick-link">Read Theory</a>
                    <a href="#quiz" className="quick-link">Take Quiz</a>
                    <a href="#planner" className="quick-link">Build Plan</a>
                  </div>
                </article>

                <article className="dashboard-card">
                  <h3>Account</h3>
                  <p>{currentUser.email}</p>
                  <p>Goal: {userProgress?.goal || currentUser.goal}</p>
                  <p>Streak: {userProgress?.streak || 0} days</p>
                </article>
              </div>
            </section>

            <section className="section workspace-section" id="workspace">
              <div className="section-head">
                <p className="eyebrow">Workspace</p>
                <h2>AI Tutor Console</h2>
              </div>

              <div className="workspace-grid">
                <form className="mentor-console" onSubmit={handleAskMentor}>
                  <div className="input-grid">
                    <label>
                      Subject
                      <select value={subject} onChange={(event) => setSubject(event.target.value)}>
                        {Object.keys(subjectMap).map((item) => (
                          <option key={item} value={item}>{item}</option>
                        ))}
                      </select>
                    </label>

                    <label>
                      Level
                      <select value={level} onChange={(event) => setLevel(event.target.value)}>
                        <option value="Beginner">Beginner</option>
                        <option value="Intermediate">Intermediate</option>
                        <option value="Pro">Pro</option>
                      </select>
                    </label>

                    <label>
                      Style
                      <select value={style} onChange={(event) => setStyle(event.target.value)}>
                        <option value="Hands-on">Hands-on</option>
                        <option value="Visual">Visual</option>
                        <option value="Exam-focused">Exam-focused</option>
                      </select>
                    </label>
                  </div>

                  <label className="question-field">
                    Ask Tutor
                    <textarea
                      rows={4}
                      value={question}
                      onChange={(event) => setQuestion(event.target.value)}
                    />
                  </label>

                  <button className="btn btn-primary" type="submit" disabled={isGenerating}>
                    {isGenerating ? 'Generating...' : 'Get Guidance'}
                  </button>
                </form>

                <aside className="progress-panel">
                  <h3>Live Profile</h3>
                  <div className="focus-card">
                    <p>Goal</p>
                    <h4>{userProgress?.goal || goalRole}</h4>
                  </div>
                  <div className="focus-card">
                    <p>Study Streak</p>
                    <h4>{userProgress?.streak || 0} days</h4>
                  </div>
                </aside>
              </div>
              <div className="chat-feed" aria-live="polite">
                {chatLog.map((entry, index) => (
                  <article key={`${entry.role}-${entry.time}-${index}`} className={`chat-card ${entry.role}`}>
                    <div className="chat-meta">
                      <strong>{entry.role === 'assistant' ? 'AI Mentor' : 'Student'}</strong>
                      <span>{entry.time}</span>
                    </div>
                    <h3>{entry.title}</h3>
                    <p>{entry.text}</p>
                    {entry.code && <pre>{entry.code}</pre>}
                  </article>
                ))}
              </div>

              <div className="study-note-panel">
                <h3>Study Notes</h3>
                <textarea
                  rows={4}
                  value={studyNote}
                  onChange={(event) => handleNoteChange(event.target.value)}
                  placeholder="Write your key takeaways..."
                />
              </div>
            </section>

            <section className="section" id="theory">
              <div className="section-head">
                <p className="eyebrow">Theory Hub</p>
                <h2>Concept Explanations</h2>
              </div>

              <div className="theory-controls">
                <label>
                  Search
                  <input value={theoryQuery} onChange={(event) => setTheoryQuery(event.target.value)} />
                </label>
                <label>
                  Level
                  <select value={theoryLevel} onChange={(event) => setTheoryLevel(event.target.value)}>
                    <option value="All">All</option>
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Pro">Pro</option>
                  </select>
                </label>
              </div>

              <div className="theory-layout">
                <div className="theory-list">
                  {filteredTheory.map((module) => (
                    <button
                      type="button"
                      key={module.id}
                      className={`theory-topic ${activeTheory?.id === module.id ? 'active' : ''}`}
                      onClick={() => setActiveTheoryId(module.id)}
                    >
                      <div>
                        <strong>{module.title}</strong>
                        <span>{module.level} • {module.readTime}</span>
                      </div>
                      {completedTheorySet.has(module.id) && <em>Completed</em>}
                    </button>
                  ))}
                </div>

                <article className="theory-detail">
                  {activeTheory ? (
                    <>
                      <p className="eyebrow">{activeTheory.level}</p>
                      <h3>{activeTheory.title}</h3>
                      <p>{activeTheory.summary}</p>
                      <div className="theory-copy">
                        <p>{activeTheory.explanation}</p>
                      </div>
                      <div className="theory-points">
                        <h4>Key Points</h4>
                        <ul>
                          {activeTheory.keyPoints.map((point) => (
                            <li key={point}>{point}</li>
                          ))}
                        </ul>
                      </div>
                      <pre>{activeTheory.code}</pre>
                      <button type="button" className="btn btn-primary" onClick={handleMarkTheoryComplete}>
                        {completedTheorySet.has(activeTheory.id) ? 'Completed' : 'Mark as Studied'}
                      </button>
                    </>
                  ) : (
                    <p className="empty-state">No theory module found.</p>
                  )}
                </article>
              </div>
            </section>

            <section className="section" id="quiz">
              <div className="section-head">
                <p className="eyebrow">Assessment</p>
                <h2>Quiz Lab</h2>
              </div>

              <form className="quiz-card" onSubmit={handleQuizSubmit}>
                <label className="quiz-filter">
                  Difficulty
                  <select
                    value={quizLevel}
                    onChange={(event) => {
                      setQuizLevel(event.target.value)
                      setQuizAnswers({})
                      setQuizChecked(false)
                    }}
                  >
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Pro">Pro</option>
                  </select>
                </label>

                <div className="quiz-grid">
                  {activeQuiz.map((item, questionIndex) => (
                    <article className="quiz-question" key={item.prompt}>
                      <h3>{questionIndex + 1}. {item.prompt}</h3>
                      <div className="option-grid">
                        {item.options.map((option) => (
                          <label key={option}>
                            <input
                              type="radio"
                              name={`question-${questionIndex}`}
                              checked={quizAnswers[questionIndex] === option}
                              onChange={() =>
                                setQuizAnswers((previous) => ({ ...previous, [questionIndex]: option }))
                              }
                            />
                            <span>{option}</span>
                          </label>
                        ))}
                      </div>
                      {quizChecked && (
                        <p className={quizAnswers[questionIndex] === item.answer ? 'feedback good' : 'feedback bad'}>
                          {item.insight}
                        </p>
                      )}
                    </article>
                  ))}
                </div>

                <button type="submit" className="btn btn-secondary">Check Answers</button>
                {quizChecked && (
                  <div className="score-card">
                    <strong>Score: {quizScore}/{activeQuiz.length}</strong>
                  </div>
                )}
              </form>
            </section>

            <section className="section" id="planner">
              <div className="section-head">
                <p className="eyebrow">Planner</p>
                <h2>Smart Study Plan</h2>
              </div>

              <div className="planner-panel">
                <div className="planner-controls">
                  <label>
                    Weekly Hours
                    <input
                      type="number"
                      min="1"
                      max="40"
                      value={weeklyHours}
                      onChange={(event) => setWeeklyHours(Number(event.target.value) || 1)}
                    />
                  </label>
                  <label>
                    Timeline Weeks
                    <input
                      type="number"
                      min="2"
                      max="52"
                      value={timelineWeeks}
                      onChange={(event) => setTimelineWeeks(Number(event.target.value) || 2)}
                    />
                  </label>
                  <label>
                    Goal
                    <input value={goalRole} onChange={(event) => setGoalRole(event.target.value)} />
                  </label>
                </div>

                <button type="button" className="btn btn-secondary planner-save-btn" onClick={handleSaveGoal}>
                  Save Goal to Profile
                </button>

                <div className="plan-grid">
                  {adaptivePlan.map((phase) => (
                    <article className="plan-card" key={phase.phase}>
                      <span>{phase.schedule}</span>
                      <h3>{phase.phase}</h3>
                      <strong>{phase.hours} focused hours</strong>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            <section className="section" id="resources">
              <div className="section-head">
                <p className="eyebrow">Resources</p>
                <h2>Resource Explorer</h2>
              </div>

              <div className="resource-controls">
                <label>
                  Search
                  <input value={resourceQuery} onChange={(event) => setResourceQuery(event.target.value)} />
                </label>
                <label>
                  Level
                  <select value={resourceLevel} onChange={(event) => setResourceLevel(event.target.value)}>
                    <option value="All">All</option>
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Pro">Pro</option>
                  </select>
                </label>
                <label>
                  Category
                  <select value={resourceCategory} onChange={(event) => setResourceCategory(event.target.value)}>
                    <option value="All">All</option>
                    <option value="Course">Course</option>
                    <option value="Guide">Guide</option>
                    <option value="Masterclass">Masterclass</option>
                    <option value="Practice">Practice</option>
                  </select>
                </label>
              </div>

              <div className="resource-grid">
                {filteredResources.map((item) => (
                  <article className="resource-card" key={item.title}>
                    <div className="resource-meta">
                      <span>{item.category}</span>
                      <span>{item.level}</span>
                    </div>
                    <h3>{item.title}</h3>
                    <strong>{item.duration}</strong>
                  </article>
                ))}
              </div>
            </section>

            <section className="section" id="progress">
              <div className="section-head">
                <p className="eyebrow">Personalized Track</p>
                <h2>{currentUser.name}&apos;s Journey</h2>
              </div>

              <div className="progress-track-grid">
                {personalTrack.map((item) => {
                  const percent = Math.min(100, Math.round((item.current / item.target) * 100))
                  return (
                    <article className="track-step-card" key={item.title}>
                      <p>{item.title}</p>
                      <strong>{item.current} / {item.target}</strong>
                      <div className="progress-bar"><span style={{ width: `${percent}%` }} /></div>
                      <small>{percent}% complete</small>
                    </article>
                  )
                })}
              </div>
            </section>
          </>
        )}
      </main>

      <footer className="footer">
        <p>Python Mentor Studio</p>
        <span>{isAuthed ? `Signed in as ${currentUser.name}` : 'Sign in required for feature access'}</span>
      </footer>
    </div>
  )
}

export default App
