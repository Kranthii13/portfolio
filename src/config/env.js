const readEnv = (key, fallback = '') => {
  const val = import.meta.env?.[key]
  return typeof val === 'string' && val.trim() ? val.trim() : fallback
}

const readOptionalEnv = (key, fallback = null) => {
  const val = import.meta.env?.[key]
  return typeof val === 'string' && val.trim() ? val.trim() : fallback
}

export const SITE_LINKS = {
  email: readEnv('VITE_CONTACT_EMAIL', 'kranthikumarss28@gmail.com'),
  phone: readEnv('VITE_CONTACT_PHONE', '+91 6304273921'),
  phoneHref: readEnv('VITE_CONTACT_PHONE_HREF', '+916304273921'),
  github: readEnv('VITE_GITHUB_URL', 'https://github.com/Kranthii13'),
  linkedin: readEnv('VITE_LINKEDIN_URL', 'https://linkedin.com/in/kranthi-bachali13'),
  resumePath: readEnv('VITE_RESUME_URL', '/Kranthi_Bachali_Resume.pdf')
}

export const PROJECT_URLS = {
  lifeflow: {
    repo: readEnv('VITE_REPO_LIFEFLOW', 'https://github.com/Kranthii13/LifeFlow-FE'),
    demo: readOptionalEnv('VITE_DEMO_LIFEFLOW', null)
  },
  aiService: {
    repo: readEnv('VITE_REPO_AI_SERVICE', 'https://github.com/Kranthii13/AI-Service'),
    demo: readOptionalEnv('VITE_DEMO_AI_SERVICE', null)
  },
  apiGateway: {
    repo: readEnv('VITE_REPO_API_GATEWAY', 'https://github.com/Kranthii13/Api-Gateway'),
    demo: readOptionalEnv('VITE_DEMO_API_GATEWAY', null)
  },
  userService: {
    repo: readEnv('VITE_REPO_USER_SERVICE', 'https://github.com/Kranthii13/User-Service'),
    demo: readOptionalEnv('VITE_DEMO_USER_SERVICE', null)
  },
  financeService: {
    repo: readEnv('VITE_REPO_FINANCE_SERVICE', 'https://github.com/Kranthii13/Finance-Service'),
    demo: readOptionalEnv('VITE_DEMO_FINANCE_SERVICE', null)
  },
  financeDashboard: {
    repo: readEnv('VITE_REPO_FINANCE_DASHBOARD', 'https://github.com/Kranthii13/Finance-pro-dashboard'),
    demo: readOptionalEnv('VITE_DEMO_FINANCE_DASHBOARD', null)
  },
  communicationService: {
    repo: readEnv('VITE_REPO_COMMUNICATION_SERVICE', 'https://github.com/Kranthii13/Communication-Service'),
    demo: readOptionalEnv('VITE_DEMO_COMMUNICATION_SERVICE', null)
  },
  dataExtraction: {
    repo: readEnv('VITE_REPO_DATA_EXTRACTION', 'https://github.com/Kranthii13/data-extraction-service'),
    demo: readOptionalEnv('VITE_DEMO_DATA_EXTRACTION', null)
  },
  focusflow: {
    repo: readEnv('VITE_REPO_FOCUSFLOW', 'https://github.com/Kranthii13/focusflow'),
    demo: readOptionalEnv('VITE_DEMO_FOCUSFLOW', 'https://focusflow-peach-ten.vercel.app/')
  }
}
