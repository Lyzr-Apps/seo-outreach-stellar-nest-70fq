'use client'

import React, { useState, useCallback } from 'react'
import { callAIAgent } from '@/lib/aiAgent'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Label } from '@/components/ui/label'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Switch } from '@/components/ui/switch'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Checkbox } from '@/components/ui/checkbox'

import {
  FiSearch,
  FiGlobe,
  FiTarget,
  FiUsers,
  FiTrendingUp,
  FiLink,
  FiMessageSquare,
  FiClock,
  FiCheckCircle,
  FiAlertCircle,
  FiRefreshCw,
  FiCopy,
  FiExternalLink,
  FiZap,
  FiLayers,
  FiBookOpen,
  FiAnchor,
  FiActivity
} from 'react-icons/fi'

// --- Constants ---
const SEO_RESEARCH_AGENT_ID = '69a04108cda89b2424504197'
const OUTREACH_CONTENT_AGENT_ID = '69a040f263ea1b2a091a1dc4'

const THEME_VARS = {
  '--background': '222.2 84% 4.9%',
  '--foreground': '210 40% 98%',
  '--card': '217.2 32.6% 17.5%',
  '--card-foreground': '210 40% 98%',
  '--primary': '217.2 91.2% 59.8%',
  '--primary-foreground': '222.2 84% 4.9%',
  '--secondary': '217.2 32.6% 17.5%',
  '--secondary-foreground': '210 40% 98%',
  '--muted': '217.2 32.6% 17.5%',
  '--muted-foreground': '215 20.2% 65.1%',
  '--accent': '217.2 32.6% 17.5%',
  '--accent-foreground': '210 40% 98%',
  '--destructive': '0 62.8% 30.6%',
  '--destructive-foreground': '210 40% 98%',
  '--border': '217.2 32.6% 17.5%',
  '--input': '217.2 32.6% 17.5%',
  '--ring': '224.3 76.3% 48%',
  '--radius': '0.75rem',
} as React.CSSProperties

// --- TypeScript Interfaces ---
interface BusinessOverview {
  name?: string
  description?: string
  niche?: string
  products_services?: string
  value_proposition?: string
  target_audience?: string
}

interface KeywordAnalysis {
  primary_keywords?: string
  secondary_keywords?: string
  long_tail_keywords?: string
}

interface SEOResearchData {
  business_overview?: BusinessOverview
  keyword_analysis?: KeywordAnalysis
  competitor_analysis?: string
  content_gaps?: string
  backlink_opportunities?: string
  recommended_platforms?: string
  outreach_strategy?: string
}

interface OutreachContentData {
  platform?: string
  content_pieces?: string
  strategy_notes?: string
  anchor_text_suggestions?: string
  engagement_tips?: string
  posting_schedule?: string
}

// --- Platform Options ---
const PLATFORM_OPTIONS = [
  { id: 'reddit', label: 'Reddit' },
  { id: 'quora', label: 'Quora' },
  { id: 'forums', label: 'Forums' },
  { id: 'blog_comments', label: 'Blog Comments' },
]

// --- Sample Data ---
const SAMPLE_SEO_DATA: SEOResearchData = {
  business_overview: {
    name: 'TechFlow Analytics',
    description: 'TechFlow Analytics is a cloud-based business intelligence platform that provides real-time data visualization, predictive analytics, and automated reporting for mid-market SaaS companies.',
    niche: 'Business Intelligence & Data Analytics SaaS',
    products_services: '- **Real-time Dashboard Builder**: Drag-and-drop interface for creating custom dashboards\n- **Predictive Analytics Engine**: ML-powered forecasting for revenue and churn\n- **Automated Report Generator**: Scheduled reports with customizable templates\n- **Data Integration Hub**: 200+ connectors for popular business tools',
    value_proposition: 'TechFlow makes enterprise-grade analytics accessible to growing SaaS companies, reducing time-to-insight from weeks to minutes with zero-code setup.',
    target_audience: 'SaaS founders, product managers, data analysts, and growth teams at companies with 50-500 employees looking for affordable yet powerful analytics solutions.',
  },
  keyword_analysis: {
    primary_keywords: 'business intelligence software, SaaS analytics platform, real-time dashboard tools, data visualization for SaaS',
    secondary_keywords: 'predictive analytics SaaS, automated reporting tools, cloud BI platform, self-service analytics, no-code analytics',
    long_tail_keywords: 'best analytics platform for growing SaaS companies, affordable business intelligence for startups, how to create real-time dashboards without coding, predictive churn analytics for SaaS',
  },
  competitor_analysis: '## Key Competitors\n\n**1. Mixpanel** - Strong in product analytics but limited in business-wide BI. Pricing becomes steep at scale.\n\n**2. Metabase** - Open-source alternative with good community support, but lacks predictive capabilities.\n\n**3. Looker (Google)** - Enterprise-focused, complex setup. Not ideal for mid-market.\n\n**4. Amplitude** - Product analytics leader but narrow scope compared to full BI.\n\n### Competitive Advantages\n- Faster setup time (hours vs weeks)\n- More affordable for mid-market segment\n- Built-in predictive analytics (competitors charge extra)\n- Superior automated reporting features',
  content_gaps: '## Identified Content Gaps\n\n- **Educational content** on predictive analytics for non-technical audiences\n- **Comparison guides** (TechFlow vs Mixpanel, vs Metabase, etc.)\n- **Case studies** showing ROI for mid-market SaaS companies\n- **How-to guides** for building dashboards and reports\n- **Industry benchmarks** and data-driven insights for SaaS metrics\n- **Integration tutorials** for popular tools (HubSpot, Stripe, Salesforce)',
  backlink_opportunities: '## High-Value Backlink Opportunities\n\n1. **SaaS review platforms**: G2, Capterra, TrustRadius - submit for review listings\n2. **Data analytics blogs**: Towards Data Science, Analytics Vidhya, KDnuggets\n3. **SaaS communities**: IndieHackers, SaaStr, SaaS subreddit\n4. **Business publications**: TechCrunch (startup features), Forbes (contributor posts)\n5. **Partner integrations**: Co-marketing with integration partners (HubSpot, Stripe)\n6. **Educational platforms**: Guest lectures, webinar partnerships with analytics courses\n7. **Open source contributions**: Contribute to Metabase or similar projects with attribution',
  recommended_platforms: '## Recommended Outreach Platforms\n\n- **Reddit**: r/SaaS, r/analytics, r/startups, r/dataisbeautiful - high engagement, technical audience\n- **Quora**: Answer questions about analytics tools, BI platforms, SaaS metrics\n- **IndieHackers**: Share growth stories, analytics tips, product updates\n- **Hacker News**: Technical deep-dives, launch announcements\n- **LinkedIn**: Thought leadership posts, industry insights, case study sharing',
  outreach_strategy: '## Recommended Outreach Strategy\n\n### Phase 1: Foundation (Weeks 1-4)\n- Set up profiles on all recommended platforms\n- Create a content calendar with 3-5 posts per week\n- Begin answering questions on Quora and Reddit\n\n### Phase 2: Authority Building (Weeks 5-12)\n- Publish 2 in-depth comparison guides per month\n- Launch a data-driven industry report\n- Begin guest posting on analytics blogs\n\n### Phase 3: Scale (Months 4-6)\n- Automate social listening for relevant discussions\n- Build relationships with key community influencers\n- Launch a referral program with existing customers\n\n### Key Metrics to Track\n- Referring domains growth\n- Organic traffic from target keywords\n- Community engagement rates\n- Backlink quality scores',
}

const SAMPLE_OUTREACH_DATA: OutreachContentData = {
  platform: 'Reddit, Quora, Forums, Blog Comments',
  content_pieces: '## Reddit Posts\n\n### Post 1: r/SaaS - Value-First Discussion\n**Title**: "We analyzed 500 SaaS dashboards - here are the 5 metrics that actually predict churn"\n\n**Body**: After working with hundreds of SaaS companies on their analytics, we noticed a pattern. Most teams track MRR and DAU, but the real churn predictors are...\n\n1. **Feature adoption velocity** - How quickly users adopt core features in their first 14 days\n2. **Support ticket sentiment trend** - Not volume, but sentiment direction\n3. **Integration depth** - Users with 3+ integrations churn 60% less\n4. **Dashboard creation rate** - Active dashboard builders are 4x more likely to renew\n5. **Team invite rate** - Solo users churn 3x more than team accounts\n\nWe built these insights into our predictive model at TechFlow Analytics. Happy to share the full methodology.\n\n---\n\n### Post 2: r/analytics - Tutorial Style\n**Title**: "Guide: Building a real-time SaaS metrics dashboard (no code required)"\n\n**Body**: Step-by-step walkthrough of connecting your data sources and creating meaningful visualizations...\n\n---\n\n## Quora Answers\n\n### Question: "What is the best analytics tool for a growing SaaS startup?"\n\n**Answer**: Great question! The answer depends on your stage and needs. Here is my framework for choosing...\n\nFor early-stage (seed to Series A), you want something that is quick to set up, affordable, and grows with you. Tools like Mixpanel are great for product analytics specifically, but if you need business-wide intelligence, consider platforms that combine dashboards, reporting, and predictive analytics in one place.\n\nAt TechFlow, we focused on making enterprise-grade analytics accessible to mid-market companies...',
  strategy_notes: '## Strategy Notes\n\n- **Reddit**: Never lead with promotion. Provide genuine value first, mention the product naturally only when relevant. Aim for a 10:1 value-to-mention ratio.\n- **Quora**: Write comprehensive, well-structured answers. Include data points and personal experience. Link to detailed resources naturally.\n- **Forums**: Become a regular contributor before sharing anything promotional. Build reputation through helpful responses.\n- **Blog Comments**: Add meaningful insights to existing conversations. Reference your content only when it adds genuine value to the discussion.\n\n### Tone Guidelines\n- Conversational, not corporate\n- Data-driven, cite specific numbers\n- Humble and helpful, never salesy\n- Acknowledge competitors fairly',
  anchor_text_suggestions: '## Recommended Anchor Texts\n\n### Brand Anchors\n- TechFlow Analytics\n- TechFlow dashboard builder\n- TechFlow predictive analytics\n\n### Generic Anchors (Natural)\n- real-time analytics platform\n- SaaS metrics dashboard\n- predictive churn analytics tool\n- no-code BI platform\n\n### Long-tail Anchors\n- how to build a SaaS dashboard without coding\n- predictive analytics for growing startups\n- automated reporting for SaaS teams\n\n### Contextual Anchors\n- we wrote about this in detail here\n- our team published a guide on this\n- check out this free dashboard template',
  engagement_tips: '## Engagement Best Practices\n\n1. **Respond within 2 hours** to comments on your posts to boost visibility\n2. **Ask follow-up questions** to keep conversations going\n3. **Share behind-the-scenes data** - people love transparency about your own metrics\n4. **Create polls and surveys** to drive interactive engagement\n5. **Cross-reference discussions** - link relevant Reddit threads in Quora answers and vice versa\n6. **Use visuals** - screenshots, charts, and infographics get 2-3x more engagement\n7. **Track what works** - maintain a spreadsheet of post performance by platform, topic, and format\n8. **Build relationships** with power users and moderators in key communities',
  posting_schedule: '## Recommended Posting Schedule\n\n### Weekly Cadence\n\n| Day | Platform | Content Type | Time (EST) |\n|-----|----------|-------------|------------|\n| Monday | Reddit | Value post in r/SaaS | 10:00 AM |\n| Tuesday | Quora | Answer 2-3 questions | 11:00 AM |\n| Wednesday | Reddit | Tutorial in r/analytics | 10:00 AM |\n| Thursday | Forums | Helpful responses (3-5) | 2:00 PM |\n| Friday | Blog Comments | Engage on 5 relevant posts | 9:00 AM |\n\n### Monthly Goals\n- 8-10 Reddit posts/comments with meaningful engagement\n- 12-15 Quora answers ranking in top 3\n- 15-20 forum contributions building authority\n- 20+ blog comments driving referral traffic\n\n### Quarterly Milestones\n- 50+ new referring domains\n- 30% increase in organic traffic\n- 5+ high-authority backlinks (DA 50+)',
}

// --- Markdown Renderer ---
function formatInline(text: string) {
  const parts = text.split(/\*\*(.*?)\*\*/g)
  if (parts.length === 1) return text
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="font-semibold text-blue-300">
        {part}
      </strong>
    ) : (
      <span key={i}>{part}</span>
    )
  )
}

function renderMarkdown(text: string) {
  if (!text) return null
  return (
    <div className="space-y-1.5">
      {text.split('\n').map((line, i) => {
        if (line.startsWith('### '))
          return (
            <h4 key={i} className="font-semibold text-sm mt-3 mb-1 text-slate-200">
              {line.slice(4)}
            </h4>
          )
        if (line.startsWith('## '))
          return (
            <h3 key={i} className="font-semibold text-base mt-4 mb-1.5 text-slate-100">
              {line.slice(3)}
            </h3>
          )
        if (line.startsWith('# '))
          return (
            <h2 key={i} className="font-bold text-lg mt-4 mb-2 text-white">
              {line.slice(2)}
            </h2>
          )
        if (line.startsWith('- ') || line.startsWith('* '))
          return (
            <li key={i} className="ml-4 list-disc text-sm text-slate-300">
              {formatInline(line.slice(2))}
            </li>
          )
        if (/^\d+\.\s/.test(line))
          return (
            <li key={i} className="ml-4 list-decimal text-sm text-slate-300">
              {formatInline(line.replace(/^\d+\.\s/, ''))}
            </li>
          )
        if (line.startsWith('|') && line.includes('|')) {
          const cells = line.split('|').filter(c => c.trim() !== '')
          if (cells.every(c => /^[-:\s]+$/.test(c))) return null
          return (
            <div key={i} className="flex gap-2 text-xs text-slate-300">
              {cells.map((cell, ci) => (
                <span key={ci} className="flex-1 px-2 py-1 bg-slate-800/50 rounded">
                  {formatInline(cell.trim())}
                </span>
              ))}
            </div>
          )
        }
        if (!line.trim()) return <div key={i} className="h-1.5" />
        return (
          <p key={i} className="text-sm text-slate-300 leading-relaxed">
            {formatInline(line)}
          </p>
        )
      })}
    </div>
  )
}

// --- Safe JSON Parser ---
function safeParseResult(raw: unknown): Record<string, unknown> {
  if (!raw) return {}
  if (typeof raw === 'string') {
    try {
      const parsed = JSON.parse(raw)
      return typeof parsed === 'object' && parsed !== null ? parsed : {}
    } catch {
      return {}
    }
  }
  if (typeof raw === 'object') return raw as Record<string, unknown>
  return {}
}

// --- Step Progress Component ---
function StepProgress({ currentStep, step1Done, step2Done }: {
  currentStep: number
  step1Done: boolean
  step2Done: boolean
}) {
  return (
    <div className="flex items-center justify-center gap-0 w-full max-w-lg mx-auto">
      <div className="flex flex-col items-center gap-2">
        <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-500 ${step1Done ? 'bg-emerald-500 border-emerald-500 text-white' : currentStep === 1 ? 'border-blue-500 bg-blue-500/20 text-blue-400 animate-pulse' : 'border-slate-600 text-slate-500'}`}>
          {step1Done ? <FiCheckCircle className="w-5 h-5" /> : <span className="text-sm font-bold">1</span>}
        </div>
        <span className={`text-xs font-medium ${step1Done ? 'text-emerald-400' : currentStep === 1 ? 'text-blue-400' : 'text-slate-500'}`}>
          Analyzing Website
        </span>
      </div>
      <div className={`w-24 h-0.5 mb-6 transition-all duration-500 ${step1Done ? 'bg-emerald-500' : 'bg-slate-700'}`} />
      <div className="flex flex-col items-center gap-2">
        <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-500 ${step2Done ? 'bg-emerald-500 border-emerald-500 text-white' : currentStep === 2 ? 'border-blue-500 bg-blue-500/20 text-blue-400 animate-pulse' : 'border-slate-600 text-slate-500'}`}>
          {step2Done ? <FiCheckCircle className="w-5 h-5" /> : <span className="text-sm font-bold">2</span>}
        </div>
        <span className={`text-xs font-medium ${step2Done ? 'text-emerald-400' : currentStep === 2 ? 'text-blue-400' : 'text-slate-500'}`}>
          Generating Content
        </span>
      </div>
    </div>
  )
}

// --- Business Overview Grid ---
function BusinessOverviewGrid({ data }: { data: BusinessOverview }) {
  const items = [
    { icon: <FiGlobe className="w-4 h-4" />, label: 'Business Name', value: data?.name },
    { icon: <FiLayers className="w-4 h-4" />, label: 'Niche', value: data?.niche },
    { icon: <FiUsers className="w-4 h-4" />, label: 'Target Audience', value: data?.target_audience },
  ]
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {items.map((item, idx) => (
          <div key={idx} className="bg-slate-800/60 rounded-lg p-3 border border-slate-700/50">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-blue-400">{item.icon}</span>
              <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">{item.label}</span>
            </div>
            <p className="text-sm text-slate-200">{item.value ?? 'N/A'}</p>
          </div>
        ))}
      </div>
      {data?.description && (
        <div className="bg-slate-800/60 rounded-lg p-3 border border-slate-700/50">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-blue-400"><FiBookOpen className="w-4 h-4" /></span>
            <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Description</span>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed">{data.description}</p>
        </div>
      )}
      {data?.products_services && (
        <div className="bg-slate-800/60 rounded-lg p-3 border border-slate-700/50">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-blue-400"><FiZap className="w-4 h-4" /></span>
            <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Products & Services</span>
          </div>
          {renderMarkdown(data.products_services)}
        </div>
      )}
      {data?.value_proposition && (
        <div className="bg-slate-800/60 rounded-lg p-3 border border-slate-700/50">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-emerald-400"><FiTarget className="w-4 h-4" /></span>
            <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Value Proposition</span>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed">{data.value_proposition}</p>
        </div>
      )}
    </div>
  )
}

// --- Keyword Columns ---
function KeywordColumns({ data }: { data: KeywordAnalysis }) {
  const cols = [
    { label: 'Primary Keywords', value: data?.primary_keywords, color: 'blue' },
    { label: 'Secondary Keywords', value: data?.secondary_keywords, color: 'purple' },
    { label: 'Long-Tail Keywords', value: data?.long_tail_keywords, color: 'emerald' },
  ]
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {cols.map((col, idx) => (
        <div key={idx} className="bg-slate-800/60 rounded-lg p-4 border border-slate-700/50">
          <h4 className={`text-sm font-semibold mb-3 ${col.color === 'blue' ? 'text-blue-400' : col.color === 'purple' ? 'text-purple-400' : 'text-emerald-400'}`}>
            {col.label}
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {(col.value ?? '').split(',').filter(k => k.trim()).map((keyword, ki) => (
              <Badge key={ki} variant="secondary" className={`text-xs ${col.color === 'blue' ? 'bg-blue-500/10 text-blue-300 border-blue-500/20' : col.color === 'purple' ? 'bg-purple-500/10 text-purple-300 border-purple-500/20' : 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20'} border`}>
                {keyword.trim()}
              </Badge>
            ))}
            {!(col.value ?? '').trim() && (
              <span className="text-xs text-slate-500">No keywords available</span>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

// --- Content Section Card ---
function ContentSectionCard({ icon, title, content, accentColor }: {
  icon: React.ReactNode
  title: string
  content: string | undefined
  accentColor: string
}) {
  if (!content) return null
  return (
    <Card className="bg-slate-800/40 border-slate-700/50 shadow-lg">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-base">
          <span className={accentColor}>{icon}</span>
          <span className="text-slate-100">{title}</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {renderMarkdown(content)}
      </CardContent>
    </Card>
  )
}

// --- Agent Status Panel ---
function AgentStatusPanel({ activeAgentId }: { activeAgentId: string | null }) {
  const agents = [
    { id: SEO_RESEARCH_AGENT_ID, name: 'SEO Research Analyst', purpose: 'Analyzes websites for SEO opportunities' },
    { id: OUTREACH_CONTENT_AGENT_ID, name: 'Outreach Content Generator', purpose: 'Generates strategic outreach content' },
  ]
  return (
    <Card className="bg-slate-800/40 border-slate-700/50">
      <CardHeader className="pb-3">
        <CardTitle className="text-sm flex items-center gap-2 text-slate-300">
          <FiActivity className="w-4 h-4 text-blue-400" />
          AI Agents
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {agents.map(agent => (
          <div key={agent.id} className="flex items-center gap-3 text-xs">
            <div className={`w-2 h-2 rounded-full flex-shrink-0 ${activeAgentId === agent.id ? 'bg-blue-400 animate-pulse' : 'bg-slate-600'}`} />
            <div className="min-w-0">
              <span className={`font-medium ${activeAgentId === agent.id ? 'text-blue-300' : 'text-slate-400'}`}>
                {agent.name}
              </span>
              <span className="text-slate-500 ml-2 hidden sm:inline">{agent.purpose}</span>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

// --- ErrorBoundary ---
class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; error: string }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props)
    this.state = { hasError: false, error: '' }
  }
  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error: error.message }
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-slate-950 text-slate-100">
          <div className="text-center p-8 max-w-md">
            <FiAlertCircle className="w-12 h-12 text-red-400 mx-auto mb-4" />
            <h2 className="text-xl font-semibold mb-2">Something went wrong</h2>
            <p className="text-slate-400 mb-4 text-sm">{this.state.error}</p>
            <button
              onClick={() => this.setState({ hasError: false, error: '' })}
              className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm hover:bg-blue-500 transition-colors"
            >
              Try again
            </button>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}

// --- Main Page ---
export default function Page() {
  // Form state
  const [url, setUrl] = useState('')
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>(['reddit', 'quora'])
  const [showSample, setShowSample] = useState(false)

  // Processing state
  const [loading, setLoading] = useState(false)
  const [currentStep, setCurrentStep] = useState(0)
  const [step1Done, setStep1Done] = useState(false)
  const [step2Done, setStep2Done] = useState(false)
  const [activeAgentId, setActiveAgentId] = useState<string | null>(null)

  // Results state
  const [seoData, setSeoData] = useState<SEOResearchData | null>(null)
  const [outreachData, setOutreachData] = useState<OutreachContentData | null>(null)
  const [error, setError] = useState<string | null>(null)

  // Toggle platform
  const togglePlatform = useCallback((platformId: string) => {
    setSelectedPlatforms(prev =>
      prev.includes(platformId)
        ? prev.filter(p => p !== platformId)
        : [...prev, platformId]
    )
  }, [])

  // Validate URL
  const isValidUrl = (input: string): boolean => {
    if (!input.trim()) return false
    try {
      const testUrl = input.startsWith('http') ? input : `https://${input}`
      new URL(testUrl)
      return true
    } catch {
      return false
    }
  }

  // Copy text to clipboard
  const copyToClipboard = useCallback(async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      // silent fail
    }
  }, [])

  // Main analysis handler
  const handleAnalyze = useCallback(async () => {
    if (!isValidUrl(url)) {
      setError('Please enter a valid website URL (e.g., https://example.com)')
      return
    }

    if (selectedPlatforms.length === 0) {
      setError('Please select at least one platform for outreach content')
      return
    }

    setError(null)
    setLoading(true)
    setCurrentStep(1)
    setStep1Done(false)
    setStep2Done(false)
    setSeoData(null)
    setOutreachData(null)

    const targetUrl = url.startsWith('http') ? url : `https://${url}`

    // Step 1: SEO Research
    setActiveAgentId(SEO_RESEARCH_AGENT_ID)
    const seoMessage = `Analyze this website for SEO outreach opportunities: ${targetUrl}`
    const seoResult = await callAIAgent(seoMessage, SEO_RESEARCH_AGENT_ID)

    if (!seoResult.success) {
      setError(seoResult.error ?? 'SEO analysis failed. Please try again.')
      setLoading(false)
      setCurrentStep(0)
      setActiveAgentId(null)
      return
    }

    const rawSeo = safeParseResult(seoResult?.response?.result)
    const parsedSeo = rawSeo as SEOResearchData
    setSeoData(parsedSeo)
    setStep1Done(true)
    setCurrentStep(2)

    // Step 2: Outreach Content
    setActiveAgentId(OUTREACH_CONTENT_AGENT_ID)
    const platformNames = selectedPlatforms.map(
      pid => PLATFORM_OPTIONS.find(p => p.id === pid)?.label ?? pid
    ).join(', ')

    const bo = parsedSeo?.business_overview
    const ka = parsedSeo?.keyword_analysis

    const outreachMessage = `Based on this SEO analysis, generate outreach content for the following platforms: ${platformNames}. Business: ${bo?.name ?? 'Unknown'} - ${bo?.description ?? ''}. Niche: ${bo?.niche ?? ''}. Keywords: ${ka?.primary_keywords ?? ''}. Target audience: ${bo?.target_audience ?? ''}. Backlink opportunities: ${parsedSeo?.backlink_opportunities ?? ''}. Recommended platforms: ${parsedSeo?.recommended_platforms ?? ''}. Website URL: ${targetUrl}`

    const outreachResult = await callAIAgent(outreachMessage, OUTREACH_CONTENT_AGENT_ID)

    if (!outreachResult.success) {
      setError(outreachResult.error ?? 'Outreach content generation failed. Please try again.')
      setLoading(false)
      setActiveAgentId(null)
      return
    }

    const rawOutreach = safeParseResult(outreachResult?.response?.result)
    const parsedOutreach = rawOutreach as OutreachContentData
    setOutreachData(parsedOutreach)
    setStep2Done(true)

    setLoading(false)
    setCurrentStep(0)
    setActiveAgentId(null)
  }, [url, selectedPlatforms])

  // Determine display data
  const displaySeo = showSample ? SAMPLE_SEO_DATA : seoData
  const displayOutreach = showSample ? SAMPLE_OUTREACH_DATA : outreachData
  const hasResults = displaySeo !== null || displayOutreach !== null

  return (
    <ErrorBoundary>
      <div style={THEME_VARS} className="min-h-screen bg-slate-950 text-slate-100">
        {/* Header */}
        <header className="relative overflow-hidden border-b border-slate-800/50">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 via-transparent to-purple-600/5" />
          <div className="relative max-w-6xl mx-auto px-4 py-8">
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-lg shadow-blue-500/20">
                    <FiLink className="w-5 h-5 text-white" />
                  </div>
                  <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
                    SEO Outreach & Backlink Builder
                  </h1>
                </div>
                <p className="text-slate-400 text-sm md:text-base max-w-xl">
                  AI-powered SEO research and strategic outreach content generation.
                  Analyze any website and generate platform-specific backlink content.
                </p>
              </div>
              <div className="flex items-center gap-2 mt-1">
                <Label htmlFor="sample-toggle" className="text-xs text-slate-400 cursor-pointer">
                  Sample Data
                </Label>
                <Switch
                  id="sample-toggle"
                  checked={showSample}
                  onCheckedChange={setShowSample}
                />
              </div>
            </div>
          </div>
        </header>

        <main className="max-w-6xl mx-auto px-4 py-6 space-y-6">
          {/* URL Input Section */}
          <Card className="bg-slate-900/80 border-slate-700/50 shadow-xl">
            <CardContent className="p-6">
              <div className="space-y-5">
                {/* URL Input */}
                <div>
                  <Label htmlFor="url-input" className="text-sm text-slate-300 mb-2 block font-medium">
                    Website URL
                  </Label>
                  <div className="flex gap-3">
                    <div className="relative flex-1">
                      <FiGlobe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                      <Input
                        id="url-input"
                        type="url"
                        placeholder="Enter your website URL (e.g., https://example.com)"
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        className="pl-10 bg-slate-800 border-slate-600 text-slate-100 placeholder:text-slate-500 h-12 text-base focus:border-blue-500 focus:ring-blue-500/20"
                        disabled={loading}
                      />
                    </div>
                    <Button
                      onClick={handleAnalyze}
                      disabled={loading || !url.trim()}
                      size="lg"
                      className="bg-blue-600 hover:bg-blue-500 text-white h-12 px-6 shadow-lg shadow-blue-600/20 transition-all duration-300 hover:shadow-blue-500/30"
                    >
                      {loading ? (
                        <>
                          <FiRefreshCw className="w-4 h-4 animate-spin" />
                          <span className="hidden sm:inline ml-2">Processing...</span>
                        </>
                      ) : (
                        <>
                          <FiSearch className="w-4 h-4" />
                          <span className="hidden sm:inline ml-2">Analyze & Generate</span>
                        </>
                      )}
                    </Button>
                  </div>
                </div>

                {/* Platform Selection */}
                <div>
                  <Label className="text-sm text-slate-300 mb-3 block font-medium">
                    Target Platforms
                  </Label>
                  <div className="flex flex-wrap gap-4">
                    {PLATFORM_OPTIONS.map(platform => (
                      <div key={platform.id} className="flex items-center gap-2">
                        <Checkbox
                          id={`platform-${platform.id}`}
                          checked={selectedPlatforms.includes(platform.id)}
                          onCheckedChange={() => togglePlatform(platform.id)}
                          disabled={loading}
                          className="border-slate-500 data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600"
                        />
                        <Label
                          htmlFor={`platform-${platform.id}`}
                          className="text-sm text-slate-300 cursor-pointer"
                        >
                          {platform.label}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Error Display */}
                {error && (
                  <div className="flex items-start gap-3 p-4 rounded-lg bg-red-500/10 border border-red-500/20">
                    <FiAlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <p className="text-sm text-red-300">{error}</p>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => { setError(null); handleAnalyze() }}
                        className="mt-2 text-red-300 hover:text-red-200 hover:bg-red-500/10 p-0 h-auto"
                      >
                        <FiRefreshCw className="w-3 h-3 mr-1.5" />
                        Retry
                      </Button>
                    </div>
                  </div>
                )}

                {/* Step Progress */}
                {loading && (
                  <div className="pt-2">
                    <StepProgress currentStep={currentStep} step1Done={step1Done} step2Done={step2Done} />
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Empty State */}
          {!hasResults && !loading && (
            <div className="text-center py-16">
              <div className="w-16 h-16 rounded-2xl bg-slate-800 flex items-center justify-center mx-auto mb-4">
                <FiSearch className="w-8 h-8 text-slate-500" />
              </div>
              <h3 className="text-lg font-medium text-slate-300 mb-2">Ready to analyze your website</h3>
              <p className="text-sm text-slate-500 max-w-md mx-auto">
                Enter a website URL above and select your target platforms.
                Our AI agents will analyze SEO opportunities and generate strategic outreach content.
              </p>
              <p className="text-xs text-slate-600 mt-4">
                Toggle "Sample Data" in the top right to preview the interface with example results.
              </p>
            </div>
          )}

          {/* Results Section */}
          {hasResults && (
            <Tabs defaultValue="seo-research" className="space-y-4">
              <TabsList className="bg-slate-800/80 border border-slate-700/50 p-1">
                <TabsTrigger value="seo-research" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white text-slate-400">
                  <FiTrendingUp className="w-4 h-4 mr-2" />
                  SEO Research
                </TabsTrigger>
                <TabsTrigger value="outreach-content" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white text-slate-400">
                  <FiMessageSquare className="w-4 h-4 mr-2" />
                  Outreach Content
                </TabsTrigger>
              </TabsList>

              {/* Tab 1: SEO Research */}
              <TabsContent value="seo-research">
                {displaySeo ? (
                  <ScrollArea className="h-auto">
                    <div className="space-y-5">
                      {/* Business Overview */}
                      <Card className="bg-slate-900/60 border-slate-700/50 shadow-lg">
                        <CardHeader className="pb-3">
                          <CardTitle className="flex items-center gap-2 text-lg">
                            <FiGlobe className="w-5 h-5 text-blue-400" />
                            <span>Business Overview</span>
                          </CardTitle>
                          {displaySeo?.business_overview?.name && (
                            <CardDescription className="text-slate-400">
                              {displaySeo.business_overview.name}
                            </CardDescription>
                          )}
                        </CardHeader>
                        <CardContent>
                          <BusinessOverviewGrid data={displaySeo?.business_overview ?? {}} />
                        </CardContent>
                      </Card>

                      {/* Keyword Analysis */}
                      <Card className="bg-slate-900/60 border-slate-700/50 shadow-lg">
                        <CardHeader className="pb-3">
                          <CardTitle className="flex items-center gap-2 text-lg">
                            <FiSearch className="w-5 h-5 text-purple-400" />
                            <span>Keyword Analysis</span>
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <KeywordColumns data={displaySeo?.keyword_analysis ?? {}} />
                        </CardContent>
                      </Card>

                      {/* Competitor Analysis */}
                      <ContentSectionCard
                        icon={<FiTarget className="w-5 h-5" />}
                        title="Competitor Analysis"
                        content={displaySeo?.competitor_analysis}
                        accentColor="text-orange-400"
                      />

                      {/* Content Gaps */}
                      <ContentSectionCard
                        icon={<FiLayers className="w-5 h-5" />}
                        title="Content Gaps"
                        content={displaySeo?.content_gaps}
                        accentColor="text-yellow-400"
                      />

                      {/* Backlink Opportunities */}
                      <ContentSectionCard
                        icon={<FiLink className="w-5 h-5" />}
                        title="Backlink Opportunities"
                        content={displaySeo?.backlink_opportunities}
                        accentColor="text-emerald-400"
                      />

                      {/* Recommended Platforms */}
                      <ContentSectionCard
                        icon={<FiExternalLink className="w-5 h-5" />}
                        title="Recommended Platforms"
                        content={displaySeo?.recommended_platforms}
                        accentColor="text-cyan-400"
                      />

                      {/* Outreach Strategy */}
                      <ContentSectionCard
                        icon={<FiTrendingUp className="w-5 h-5" />}
                        title="Outreach Strategy"
                        content={displaySeo?.outreach_strategy}
                        accentColor="text-blue-400"
                      />
                    </div>
                  </ScrollArea>
                ) : (
                  <div className="text-center py-12">
                    <FiTrendingUp className="w-10 h-10 text-slate-600 mx-auto mb-3" />
                    <p className="text-slate-500 text-sm">SEO research results will appear here after analysis.</p>
                  </div>
                )}
              </TabsContent>

              {/* Tab 2: Outreach Content */}
              <TabsContent value="outreach-content">
                {displayOutreach ? (
                  <ScrollArea className="h-auto">
                    <div className="space-y-5">
                      {/* Platform Header */}
                      {displayOutreach?.platform && (
                        <Card className="bg-slate-900/60 border-slate-700/50 shadow-lg">
                          <CardContent className="p-5">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                                <FiMessageSquare className="w-5 h-5 text-white" />
                              </div>
                              <div>
                                <h3 className="text-base font-semibold text-slate-100">Target Platforms</h3>
                                <p className="text-sm text-slate-400">{displayOutreach.platform}</p>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      )}

                      {/* Content Pieces */}
                      {displayOutreach?.content_pieces && (
                        <Card className="bg-slate-900/60 border-slate-700/50 shadow-lg">
                          <CardHeader className="pb-3">
                            <div className="flex items-center justify-between">
                              <CardTitle className="flex items-center gap-2 text-lg">
                                <FiBookOpen className="w-5 h-5 text-blue-400" />
                                <span>Content Pieces</span>
                              </CardTitle>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => copyToClipboard(displayOutreach?.content_pieces ?? '')}
                                className="text-slate-400 hover:text-slate-200 hover:bg-slate-700"
                              >
                                <FiCopy className="w-3.5 h-3.5 mr-1.5" />
                                Copy All
                              </Button>
                            </div>
                          </CardHeader>
                          <CardContent>
                            {renderMarkdown(displayOutreach.content_pieces)}
                          </CardContent>
                        </Card>
                      )}

                      {/* Strategy Notes */}
                      <ContentSectionCard
                        icon={<FiTarget className="w-5 h-5" />}
                        title="Strategy Notes"
                        content={displayOutreach?.strategy_notes}
                        accentColor="text-emerald-400"
                      />

                      {/* Anchor Text Suggestions */}
                      {displayOutreach?.anchor_text_suggestions && (
                        <Card className="bg-slate-900/60 border-slate-700/50 shadow-lg">
                          <CardHeader className="pb-3">
                            <CardTitle className="flex items-center gap-2 text-lg">
                              <FiAnchor className="w-5 h-5 text-cyan-400" />
                              <span>Anchor Text Suggestions</span>
                            </CardTitle>
                          </CardHeader>
                          <CardContent>
                            {renderMarkdown(displayOutreach.anchor_text_suggestions)}
                          </CardContent>
                        </Card>
                      )}

                      {/* Engagement Tips */}
                      <ContentSectionCard
                        icon={<FiUsers className="w-5 h-5" />}
                        title="Engagement Tips"
                        content={displayOutreach?.engagement_tips}
                        accentColor="text-yellow-400"
                      />

                      {/* Posting Schedule */}
                      {displayOutreach?.posting_schedule && (
                        <Card className="bg-slate-900/60 border-slate-700/50 shadow-lg">
                          <CardHeader className="pb-3">
                            <CardTitle className="flex items-center gap-2 text-lg">
                              <FiClock className="w-5 h-5 text-purple-400" />
                              <span>Posting Schedule</span>
                            </CardTitle>
                          </CardHeader>
                          <CardContent>
                            {renderMarkdown(displayOutreach.posting_schedule)}
                          </CardContent>
                        </Card>
                      )}
                    </div>
                  </ScrollArea>
                ) : (
                  <div className="text-center py-12">
                    <FiMessageSquare className="w-10 h-10 text-slate-600 mx-auto mb-3" />
                    <p className="text-slate-500 text-sm">Outreach content will appear here after generation.</p>
                  </div>
                )}
              </TabsContent>
            </Tabs>
          )}

          {/* Agent Status Panel */}
          <AgentStatusPanel activeAgentId={activeAgentId} />
        </main>

        {/* Footer */}
        <footer className="border-t border-slate-800/50 mt-8">
          <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
            <p className="text-xs text-slate-600">SEO Outreach & Backlink Builder -- Powered by AI Agents</p>
            <div className="flex items-center gap-1 text-xs text-slate-600">
              <FiZap className="w-3 h-3" />
              <span>2 AI Agents</span>
            </div>
          </div>
        </footer>
      </div>
    </ErrorBoundary>
  )
}
