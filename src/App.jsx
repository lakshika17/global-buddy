import { useMemo, useState } from 'react'
import './App.css'

const screens = [
  { id: 'landing', label: 'Landing' },
  { id: 'signup', label: 'Signup' },
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'guidance', label: 'Guidance' },
  { id: 'community', label: 'Community' },
  { id: 'referrals', label: 'Referrals' },
  { id: 'profile', label: 'Profile' },
]

const topicOptions = ['SSN', 'OPT', 'Taxes', 'H1B', 'Green Card', 'Referrals']
const statusOptions = ['F1 Student', 'OPT', 'H1B', 'Green Card', 'Other']

const guidanceCategories = [
  {
    id: 'ssn',
    title: 'SSN',
    description: 'Apply with confidence using verified, step-by-step guidance.',
    documents: ['Passport', 'I-94', 'I-20 or approval notice', 'Local address proof'],
    steps: [
      { id: 'ssn-step-1', label: 'Check eligibility and locate your SSA office' },
      { id: 'ssn-step-2', label: 'Prepare documents and complete the SS-5 form' },
      { id: 'ssn-step-3', label: 'Attend appointment and track mail delivery' },
    ],
    deadline: 'Apply within 10 days of work authorization start date.',
  },
  {
    id: 'opt',
    title: 'OPT',
    description: 'Organize your timeline and avoid missed USCIS deadlines.',
    documents: ['I-20 with OPT recommendation', 'Passport', 'I-94', 'Photo ID'],
    steps: [
      { id: 'opt-step-1', label: 'Request OPT I-20 from your school' },
      { id: 'opt-step-2', label: 'Submit I-765 and track receipt notice' },
      { id: 'opt-step-3', label: 'Report employment in SEVIS within 10 days' },
    ],
    deadline: 'File up to 90 days before program end date.',
  },
  {
    id: 'tax',
    title: 'Tax Filing',
    description: 'Know which forms apply to your visa status.',
    documents: ['W-2 or 1099', 'I-20 or DS-2019', 'Prior tax return'],
    steps: [
      { id: 'tax-step-1', label: 'Confirm residency status and required forms' },
      { id: 'tax-step-2', label: 'Collect income and scholarship documents' },
      { id: 'tax-step-3', label: 'Submit federal and state returns' },
    ],
    deadline: 'April 15 federal deadline (varies by state).',
  },
  {
    id: 'h1b',
    title: 'H1B',
    description: 'Understand the lottery timeline and required filings.',
    documents: ['Passport', 'Degree transcripts', 'Employer offer letter'],
    steps: [
      { id: 'h1b-step-1', label: 'Confirm employer sponsorship and role details' },
      { id: 'h1b-step-2', label: 'Prepare LCA and petition package' },
      { id: 'h1b-step-3', label: 'Track receipt notice and next steps' },
    ],
    deadline: 'Lottery registration typically opens in March.',
  },
  {
    id: 'gc',
    title: 'Green Card',
    description: 'Track your priority date and filing milestones.',
    documents: ['I-140 approval', 'Passport', 'Employment history'],
    steps: [
      { id: 'gc-step-1', label: 'Review visa bulletin and priority date' },
      { id: 'gc-step-2', label: 'Gather civil documents and medical exam' },
      { id: 'gc-step-3', label: 'Prepare adjustment of status packet' },
    ],
    deadline: 'Monitor visa bulletin monthly for filing windows.',
  },
  {
    id: 'banking',
    title: 'Banking',
    description: 'Set up accounts and build credit safely.',
    documents: ['Passport', 'Proof of address', 'SSN or ITIN'],
    steps: [
      { id: 'bank-step-1', label: 'Compare student and newcomer-friendly banks' },
      { id: 'bank-step-2', label: 'Open checking and savings accounts' },
      { id: 'bank-step-3', label: 'Apply for a secured credit card' },
    ],
    deadline: 'Open accounts within your first 30 days.',
  },
  {
    id: 'housing',
    title: 'Housing',
    description: 'Find safe housing and understand lease terms.',
    documents: ['Photo ID', 'Proof of income', 'Credit or guarantor info'],
    steps: [
      { id: 'housing-step-1', label: 'Shortlist neighborhoods with transit access' },
      { id: 'housing-step-2', label: 'Review lease terms and deposits' },
      { id: 'housing-step-3', label: 'Schedule move-in checklist and utilities' },
    ],
    deadline: 'Secure housing 2 to 4 weeks before move-in.',
  },
  {
    id: 'dl',
    title: "Driver's License",
    description: 'Prepare for DMV requirements and appointments.',
    documents: ['Passport', 'I-94', 'Proof of address', 'SSN or denial letter'],
    steps: [
      { id: 'dl-step-1', label: 'Gather documents and book a DMV slot' },
      { id: 'dl-step-2', label: 'Pass knowledge test and vision screening' },
      { id: 'dl-step-3', label: 'Schedule road test and receive temporary ID' },
    ],
    deadline: 'DMV appointments fill quickly, book early.',
  },
]

const communityPosts = [
  {
    id: 1,
    tag: 'SSN Help',
    title: 'SSN appointment timeline for F1 students?',
    preview: 'I was told to wait 10 days after CPT. How long did it take you?',
    comments: 24,
    badge: 'Verified Student',
  },
  {
    id: 2,
    tag: 'Tax Filing',
    title: 'Nonresident vs resident status confusion',
    preview: 'Can someone explain the substantial presence test in plain language?',
    comments: 18,
    badge: 'CPA Verified',
  },
  {
    id: 3,
    tag: 'H1B Discussion',
    title: 'Employer asking about premium processing',
    preview: 'Is it worth paying extra for premium processing in FY 2026?',
    comments: 11,
    badge: 'Experience Based',
  },
  {
    id: 4,
    tag: 'Housing',
    title: 'Lease addendum for newcomers',
    preview: 'What clauses should I pay attention to before signing?',
    comments: 29,
    badge: 'Community Leader',
  },
]

const referralCards = [
  {
    id: 1,
    company: 'Atlas Health',
    role: 'Data Analyst',
    location: 'Chicago, IL',
    visaFriendly: true,
    referralAvailable: true,
  },
  {
    id: 2,
    company: 'Harbor Grid',
    role: 'Product Designer',
    location: 'Remote',
    visaFriendly: false,
    referralAvailable: true,
  },
  {
    id: 3,
    company: 'Northwind Labs',
    role: 'Software Engineer',
    location: 'Seattle, WA',
    visaFriendly: true,
    referralAvailable: false,
  },
]

const journeyTasks = [
  { id: 'ssn-step-1', label: 'Apply for SSN' },
  { id: 'tax-step-1', label: 'File tax return' },
  { id: 'opt-step-1', label: 'Prepare OPT documents' },
  { id: 'h1b-step-1', label: 'Learn H1B process' },
]

function App() {
  const [activeScreen, setActiveScreen] = useState('landing')
  const [formData, setFormData] = useState({
    name: '',
    country: '',
    status: '',
    organization: '',
  })
  const [topics, setTopics] = useState([])
  const [formErrors, setFormErrors] = useState({})
  const [formStatus, setFormStatus] = useState('')
  const [checklistState, setChecklistState] = useState({})

  const completedCount = useMemo(() => {
    return journeyTasks.filter((task) => checklistState[task.id]).length
  }, [checklistState])

  const progressPercent = Math.round((completedCount / journeyTasks.length) * 100)

  const toggleChecklist = (id) => {
    setChecklistState((prev) => ({
      ...prev,
      [id]: !prev[id],
    }))
  }

  const updateField = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const toggleTopic = (topic) => {
    setTopics((prev) =>
      prev.includes(topic) ? prev.filter((item) => item !== topic) : [...prev, topic]
    )
  }

  const validateForm = () => {
    const nextErrors = {}
    if (!formData.name.trim()) nextErrors.name = 'Name is required.'
    if (!formData.country.trim()) nextErrors.country = 'Country is required.'
    if (!formData.status.trim()) nextErrors.status = 'Select a current status.'
    return nextErrors
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validateForm()
    setFormErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      setFormStatus('Please review the highlighted fields.')
      return
    }
    setFormStatus('Profile saved. Your dashboard is ready.')
    setActiveScreen('dashboard')
  }

  const statusLabel = formData.status || 'F1 Student'
  const userName = formData.name || 'Global Buddy member'

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-mark">GB</span>
          <div>
            <div className="brand-name">Global Buddy</div>
            <div className="brand-tagline">Here to help you feel a little more at home</div>
          </div>
        </div>
        <nav className="nav">
          {screens.map((screen) => (
            <button
              key={screen.id}
              type="button"
              className={`nav-link ${activeScreen === screen.id ? 'active' : ''}`}
              onClick={() => setActiveScreen(screen.id)}
            >
              {screen.label}
            </button>
          ))}
        </nav>
        <div className="sidebar-foot">
          <div className="trust-card">
            <div className="trust-title">Trusted guidance</div>
            <p>Experience-based answers verified by the community.</p>
          </div>
        </div>
      </aside>

      <main className="content">
        {activeScreen === 'landing' && (
          <section className="screen">
            <div className="hero">
              <div className="hero-copy">
                <p className="eyebrow">Global Buddy</p>
                <h1>Your trusted guide for life in a new country</h1>
                <p className="subtext">
                  Get step-by-step help for SSN, OPT, taxes, H1B, Green Card, housing,
                  banking, and referrals.
                </p>
                <div className="cta-row">
                  <button
                    className="primary"
                    type="button"
                    onClick={() => setActiveScreen('signup')}
                  >
                    Get Started
                  </button>
                  <button
                    className="secondary"
                    type="button"
                    onClick={() => setActiveScreen('community')}
                  >
                    Explore Community
                  </button>
                </div>
              </div>
              <div className="hero-panel">
                <div className="stat-card">
                  <div className="stat-value">8</div>
                  <div className="stat-label">Major processes covered</div>
                </div>
                <div className="stat-card">
                  <div className="stat-value">92%</div>
                  <div className="stat-label">Users feel more confident</div>
                </div>
              </div>
            </div>

            <div className="grid four">
              {[
                {
                  title: 'Trusted Guidance',
                  text: 'Verified steps from people who already went through it.',
                },
                {
                  title: 'Step-by-Step Checklists',
                  text: 'Track the exact tasks and documents you still need.',
                },
                {
                  title: 'Community Discussions',
                  text: 'Ask, learn, and share advice in structured forums.',
                },
                {
                  title: 'Referral Support',
                  text: 'Get warm introductions with visa-friendly insights.',
                },
              ].map((card, index) => (
                <article
                  key={card.title}
                  className="card"
                  style={{ '--delay': `${0.1 + index * 0.07}s` }}
                >
                  <h3>{card.title}</h3>
                  <p>{card.text}</p>
                </article>
              ))}
            </div>
          </section>
        )}

        {activeScreen === 'signup' && (
          <section className="screen">
            <header className="screen-header">
              <div>
                <h2>Signup / Onboarding</h2>
                <p>Set your profile so we can personalize your journey.</p>
              </div>
              <span className="status-pill">Secure onboarding</span>
            </header>

            <form className="form" onSubmit={handleSubmit}>
              <div className="form-grid">
                <label>
                  Name
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(event) => updateField('name', event.target.value)}
                    className={formErrors.name ? 'invalid' : ''}
                    placeholder="Amina Karim"
                  />
                  {formErrors.name && <span className="error">{formErrors.name}</span>}
                </label>

                <label>
                  Country
                  <input
                    type="text"
                    value={formData.country}
                    onChange={(event) => updateField('country', event.target.value)}
                    className={formErrors.country ? 'invalid' : ''}
                    placeholder="Nigeria"
                  />
                  {formErrors.country && (
                    <span className="error">{formErrors.country}</span>
                  )}
                </label>

                <label>
                  University or company
                  <input
                    type="text"
                    value={formData.organization}
                    onChange={(event) => updateField('organization', event.target.value)}
                    placeholder="University of Illinois"
                  />
                </label>
              </div>

              <div className="form-block">
                <div className="label-row">
                  <span>Current status</span>
                  {formErrors.status && <span className="error">{formErrors.status}</span>}
                </div>
                <div className="pill-row">
                  {statusOptions.map((option) => (
                    <button
                      key={option}
                      type="button"
                      className={`pill ${formData.status === option ? 'active' : ''}`}
                      onClick={() => updateField('status', option)}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-block">
                <div className="label-row">
                  <span>Topics interested in</span>
                  <span className="muted">{topics.length} selected</span>
                </div>
                <div className="pill-row">
                  {topicOptions.map((topic) => (
                    <button
                      key={topic}
                      type="button"
                      className={`pill ${topics.includes(topic) ? 'active' : ''}`}
                      onClick={() => toggleTopic(topic)}
                    >
                      {topic}
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-actions">
                <button className="primary" type="submit">
                  Create my profile
                </button>
                <button className="ghost" type="button" onClick={() => setActiveScreen('landing')}>
                  Back to landing
                </button>
              </div>
              {formStatus && <p className="form-status">{formStatus}</p>}
            </form>
          </section>
        )}

        {activeScreen === 'dashboard' && (
          <section className="screen">
            <header className="screen-header">
              <div>
                <h2>Welcome back, {userName}</h2>
                <p>Stay on top of your immigration and life setup journey.</p>
              </div>
              <span className="status-pill">{statusLabel}</span>
            </header>

            <div className="grid two">
              <article className="card highlight">
                <h3>Your setup journey</h3>
                <p className="muted">{completedCount} of {journeyTasks.length} steps complete</p>
                <div className="progress">
                  <div className="progress-bar" style={{ width: `${progressPercent}%` }}></div>
                </div>
                <div className="task-list">
                  {journeyTasks.map((task) => (
                    <label key={task.id} className="task">
                      <input
                        type="checkbox"
                        checked={!!checklistState[task.id]}
                        onChange={() => toggleChecklist(task.id)}
                      />
                      <span>{task.label}</span>
                    </label>
                  ))}
                </div>
              </article>

              <article className="card">
                <h3>Reminders</h3>
                <div className="reminders">
                  {[
                    'Apply for SSN',
                    'File tax return',
                    'Prepare OPT documents',
                    'Learn H1B process',
                  ].map((item) => (
                    <div key={item} className="reminder">
                      <div>
                        <div className="reminder-title">{item}</div>
                        <div className="muted">Suggested this week</div>
                      </div>
                      <button
                        className="link"
                        type="button"
                        onClick={() => setActiveScreen('guidance')}
                      >
                        View checklist
                      </button>
                    </div>
                  ))}
                </div>
              </article>
            </div>

            <div className="card">
              <h3>Quick links</h3>
              <div className="pill-row">
                {[
                  { label: 'Checklists', target: 'guidance' },
                  { label: 'Community', target: 'community' },
                  { label: 'Referrals', target: 'referrals' },
                ].map((link) => (
                  <button
                    key={link.label}
                    type="button"
                    className="pill"
                    onClick={() => setActiveScreen(link.target)}
                  >
                    {link.label}
                  </button>
                ))}
              </div>
            </div>
          </section>
        )}

        {activeScreen === 'guidance' && (
          <section className="screen">
            <header className="screen-header">
              <div>
                <h2>Guidance & Checklists</h2>
                <p>Step-by-step roadmaps with document lists and deadlines.</p>
              </div>
              <button className="secondary" type="button" onClick={() => setActiveScreen('dashboard')}>
                Back to dashboard
              </button>
            </header>

            <div className="grid two">
              {guidanceCategories.map((category, index) => (
                <article
                  key={category.id}
                  className="card"
                  style={{ '--delay': `${0.1 + index * 0.05}s` }}
                >
                  <div className="card-header">
                    <h3>{category.title}</h3>
                    <span className="badge">Checklist</span>
                  </div>
                  <p>{category.description}</p>
                  <div className="list-block">
                    <div className="label">Required documents</div>
                    <ul>
                      {category.documents.map((doc) => (
                        <li key={doc}>{doc}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="list-block">
                    <div className="label">Step-by-step</div>
                    <div className="task-list">
                      {category.steps.map((step) => (
                        <label key={step.id} className="task">
                          <input
                            type="checkbox"
                            checked={!!checklistState[step.id]}
                            onChange={() => toggleChecklist(step.id)}
                          />
                          <span>{step.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                  <div className="deadline">{category.deadline}</div>
                </article>
              ))}
            </div>
          </section>
        )}

        {activeScreen === 'community' && (
          <section className="screen">
            <header className="screen-header">
              <div>
                <h2>Community Discussions</h2>
                <p>Topic-based board with verified, experience-based guidance.</p>
              </div>
              <button className="secondary" type="button" onClick={() => setActiveScreen('signup')}>
                Join the community
              </button>
            </header>

            <div className="category-row">
              {[
                'SSN Help',
                'OPT Questions',
                'Tax Filing',
                'H1B Discussion',
                'Green Card Journey',
                'Housing',
                'Referrals',
                'General Help',
              ].map((category) => (
                <span key={category} className="category-pill">
                  {category}
                </span>
              ))}
            </div>

            <div className="grid two">
              {communityPosts.map((post, index) => (
                <article
                  key={post.id}
                  className="card"
                  style={{ '--delay': `${0.1 + index * 0.06}s` }}
                >
                  <div className="card-header">
                    <span className="tag">{post.tag}</span>
                    <span className="badge">{post.badge}</span>
                  </div>
                  <h3>{post.title}</h3>
                  <p>{post.preview}</p>
                  <div className="meta-row">
                    <span>{post.comments} comments</span>
                    <button className="link" type="button">
                      View thread
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {activeScreen === 'referrals' && (
          <section className="screen">
            <header className="screen-header">
              <div>
                <h2>Referrals</h2>
                <p>Request warm intros for roles that match your visa status.</p>
              </div>
              <span className="status-pill">Updated today</span>
            </header>

            <div className="grid three">
              {referralCards.map((role, index) => (
                <article
                  key={role.id}
                  className="card"
                  style={{ '--delay': `${0.1 + index * 0.05}s` }}
                >
                  <h3>{role.company}</h3>
                  <p className="muted">{role.role}</p>
                  <div className="list-block">
                    <div className="label">Location</div>
                    <div>{role.location}</div>
                  </div>
                  <div className="list-block">
                    <div className="label">Visa-friendly</div>
                    <div>{role.visaFriendly ? 'Yes' : 'No'}</div>
                  </div>
                  <div className="list-block">
                    <div className="label">Referral available</div>
                    <div>{role.referralAvailable ? 'Yes' : 'No'}</div>
                  </div>
                  <button className="primary" type="button">
                    Request Referral
                  </button>
                </article>
              ))}
            </div>
          </section>
        )}

        {activeScreen === 'profile' && (
          <section className="screen">
            <header className="screen-header">
              <div>
                <h2>Profile</h2>
                <p>Keep your profile and saved guidance in one place.</p>
              </div>
              <button className="secondary" type="button" onClick={() => setActiveScreen('signup')}>
                Edit profile
              </button>
            </header>

            <div className="grid two">
              <article className="card">
                <h3>{userName}</h3>
                <div className="profile-row">
                  <span className="label">Country</span>
                  <span>{formData.country || 'India'}</span>
                </div>
                <div className="profile-row">
                  <span className="label">Current status</span>
                  <span>{statusLabel}</span>
                </div>
                <div className="profile-row">
                  <span className="label">University / company</span>
                  <span>{formData.organization || 'Stanford University'}</span>
                </div>
              </article>

              <article className="card">
                <h3>Followed topics</h3>
                <div className="pill-row">
                  {(topics.length ? topics : ['SSN', 'OPT', 'Taxes']).map((topic) => (
                    <span key={topic} className="pill static">
                      {topic}
                    </span>
                  ))}
                </div>
                <div className="divider"></div>
                <h3>Saved checklists</h3>
                <ul>
                  <li>SSN application tracker</li>
                  <li>OPT document bundle</li>
                  <li>First-year tax filing</li>
                </ul>
              </article>
            </div>

            <div className="card">
              <h3>Community contributions</h3>
              <div className="contrib-grid">
                <div>
                  <div className="stat-value">12</div>
                  <div className="muted">Answers shared</div>
                </div>
                <div>
                  <div className="stat-value">3</div>
                  <div className="muted">Referrals offered</div>
                </div>
                <div>
                  <div className="stat-value">5</div>
                  <div className="muted">Checklists saved</div>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  )
}

export default App
