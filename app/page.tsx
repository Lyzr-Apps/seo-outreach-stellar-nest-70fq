import dynamic from 'next/dynamic'

export const revalidate = 0

const SEOOutreachApp = dynamic(() => import('@/components/SEOOutreachApp'), {
  ssr: false,
  loading: () => (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-10 h-10 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
        <p className="text-slate-400 text-sm">Loading SEO Outreach & Backlink Builder...</p>
      </div>
    </div>
  ),
})

export default function Page() {
  return <SEOOutreachApp />
}
