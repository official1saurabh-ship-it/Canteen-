import { ExternalLink, CheckCircle, XCircle, AlertTriangle, RefreshCw } from 'lucide-react'
import LegalLayout from '../shared/LegalLayout'

const services = [
  { name: 'Web Platform', status: 'operational', uptime: '99.99%' },
  { name: 'API Services', status: 'operational', uptime: '99.97%' },
  { name: 'Payment Gateway', status: 'operational', uptime: '99.95%' },
  { name: 'Database', status: 'operational', uptime: '99.99%' },
  { name: 'Email Notifications', status: 'degraded', uptime: '98.50%' },
  { name: 'Mobile App', status: 'operational', uptime: '99.90%' },
]

const incidents = [
  { date: 'June 10, 2026', title: 'Email delivery delays', status: 'resolved', desc: 'Email notifications were delayed by approximately 15 minutes due to a third-party provider issue.' },
  { date: 'June 5, 2026', title: 'Scheduled maintenance', status: 'completed', desc: 'Platform was unavailable for 2 hours during scheduled database upgrade.' },
  { date: 'May 28, 2026', title: 'Payment gateway interruption', status: 'resolved', desc: 'Intermittent payment failures for 25 minutes due to upstream provider issue.' },
]

export default function StatusPage() {
  return (
    <LegalLayout title="System Status">
      <div className="p-4 bg-bg-accent rounded-2xl border border-primary/10 mb-8 flex items-center gap-3">
        <ExternalLink size={16} className="text-primary shrink-0" />
        <p className="text-sm text-gray-700">
          Real-time status data is served from our backend monitoring service.{' '}
          <a
            href="https://status.canteenpro.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary font-medium hover:underline"
          >
            Visit backend status page
          </a>
        </p>
      </div>

      <div className="flex items-center gap-3 mb-8 p-4 bg-green-50 rounded-2xl border border-green-200">
        <CheckCircle size={20} className="text-green-600 shrink-0" />
        <div>
          <p className="text-sm font-semibold text-green-800">All Systems Operational</p>
          <p className="text-xs text-green-600">Last checked: just now</p>
        </div>
        <button className="ml-auto shrink-0 p-2 bg-white rounded-lg border border-green-200 text-green-600 hover:bg-green-100 transition-all">
          <RefreshCw size={14} />
        </button>
      </div>

      <div className="space-y-3 mb-10">
        {services.map((svc) => (
          <div
            key={svc.name}
            className="flex items-center justify-between p-4 bg-white rounded-xl border border-gray-100 shadow-sm"
          >
            <div className="flex items-center gap-3">
              {svc.status === 'operational' ? (
                <CheckCircle size={18} className="text-green-500 shrink-0" />
              ) : (
                <AlertTriangle size={18} className="text-yellow-500 shrink-0" />
              )}
              <span className="text-sm font-medium text-text-dark">{svc.name}</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-xs text-gray-400">{svc.uptime} uptime</span>
              <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                svc.status === 'operational'
                  ? 'bg-green-100 text-green-700'
                  : 'bg-yellow-100 text-yellow-700'
              }`}>
                {svc.status === 'operational' ? 'Operational' : 'Degraded'}
              </span>
            </div>
          </div>
        ))}
      </div>

      <h3 className="text-lg font-semibold text-text-dark mb-4">Recent Incidents</h3>
      <div className="space-y-4">
        {incidents.map((inc) => (
          <div key={inc.title} className="p-4 bg-gray-50 rounded-xl border border-gray-100">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-gray-400">{inc.date}</span>
              <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                inc.status === 'resolved' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
              }`}>
                {inc.status === 'resolved' ? 'Resolved' : 'Completed'}
              </span>
            </div>
            <p className="text-sm font-semibold text-text-dark">{inc.title}</p>
            <p className="text-xs text-gray-500 mt-1">{inc.desc}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 p-5 bg-gray-50 rounded-2xl border border-gray-100 text-center">
        <p className="text-sm text-gray-600 mb-3">Live status is monitored from our backend</p>
        <a
          href="https://status.canteenpro.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-primary to-dark-primary text-white text-sm font-semibold rounded-xl hover:from-dark-primary hover:to-darker transition-all shadow-lg shadow-primary/25"
        >
          Open Backend Status Page <ExternalLink size={15} />
        </a>
      </div>
    </LegalLayout>
  )
}
