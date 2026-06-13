import { ExternalLink, Download, Image, FileText, Volume2 } from 'lucide-react'
import LegalLayout from '../shared/LegalLayout'

const assets = [
  { icon: Image, title: 'Brand Assets', desc: 'Logos, icons, and color palette in various formats.', files: 'Logos, Icons, Color Palette' },
  { icon: FileText, title: 'Press Releases', desc: 'Official announcements and media statements.', files: 'PDF, DOCX' },
  { icon: Volume2, title: 'Brand Guidelines', desc: 'Usage guidelines for CanteenPro branding.', files: 'PDF' },
]

export default function PressKitPage() {
  return (
    <LegalLayout title="Press Kit">
      <div className="p-4 bg-bg-accent rounded-2xl border border-primary/10 mb-8 flex items-center gap-3">
        <ExternalLink size={16} className="text-primary shrink-0" />
        <p className="text-sm text-gray-700">
          Press assets are hosted on our backend.{' '}
          <a
            href="https://press.canteenpro.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary font-medium hover:underline"
          >
            Visit backend press kit
          </a>
        </p>
      </div>

      <p className="text-gray-600 mb-8">
        Resources for journalists, analysts, and content creators covering CanteenPro.
      </p>

      <div className="space-y-4">
        {assets.map((asset) => (
          <div
            key={asset.title}
            className="p-5 bg-white rounded-2xl border border-gray-100 shadow-sm hover:border-primary/20 transition-all"
          >
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                <asset.icon size={20} className="text-primary" />
              </div>
              <div className="min-w-0">
                <h3 className="text-base font-semibold text-text-dark">{asset.title}</h3>
                <p className="text-sm text-gray-500 mb-1">{asset.desc}</p>
                <p className="text-xs text-gray-400">{asset.files}</p>
              </div>
              <button className="shrink-0 ml-auto p-2.5 bg-primary/10 rounded-xl text-primary hover:bg-primary/20 transition-all">
                <Download size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 p-5 bg-gray-50 rounded-2xl border border-gray-100 text-center">
        <p className="text-sm text-gray-600 mb-3">Download the full press kit from our backend</p>
        <a
          href="https://press.canteenpro.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-primary to-dark-primary text-white text-sm font-semibold rounded-xl hover:from-dark-primary hover:to-darker transition-all shadow-lg shadow-primary/25"
        >
          Open Backend Press Kit <ExternalLink size={15} />
        </a>
      </div>
    </LegalLayout>
  )
}
