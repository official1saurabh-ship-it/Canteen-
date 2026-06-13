import { ExternalLink, MapPin, Briefcase, Clock } from 'lucide-react'
import LegalLayout from '../shared/LegalLayout'

const positions = [
  { title: 'Senior Full Stack Developer', type: 'Full-time', location: 'Lucknow, UP', dept: 'Engineering' },
  { title: 'Product Manager', type: 'Full-time', location: 'Lucknow, UP', dept: 'Product' },
  { title: 'UX Designer', type: 'Full-time', location: 'Remote', dept: 'Design' },
  { title: 'Customer Success Manager', type: 'Full-time', location: 'Lucknow, UP', dept: 'Support' },
  { title: 'Sales Executive', type: 'Full-time', location: 'Lucknow, UP', dept: 'Sales' },
]

export default function CareersPage() {
  return (
    <LegalLayout title="Careers">
      <div className="p-4 bg-bg-accent rounded-2xl border border-primary/10 mb-8 flex items-center gap-3">
        <ExternalLink size={16} className="text-primary shrink-0" />
        <p className="text-sm text-gray-700">
          Job listings are managed on our backend.{' '}
          <a
            href="https://careers.canteenpro.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary font-medium hover:underline"
          >
            Visit backend careers portal
          </a>
        </p>
      </div>

      <p className="text-gray-600 mb-8">
        Join us in building the future of canteen management. We're always looking
        for talented individuals who share our passion.
      </p>

      <div className="space-y-4">
        {positions.map((pos) => (
          <div
            key={pos.title}
            className="p-5 bg-white rounded-2xl border border-gray-100 shadow-sm hover:border-primary/20 hover:shadow-md transition-all"
          >
            <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
              <h3 className="text-base font-semibold text-text-dark">{pos.title}</h3>
              <span className="text-xs font-medium px-2.5 py-1 bg-primary/10 text-primary rounded-full">
                {pos.type}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500">
              <span className="flex items-center gap-1"><Briefcase size={13} /> {pos.dept}</span>
              <span className="flex items-center gap-1"><MapPin size={13} /> {pos.location}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 p-5 bg-gray-50 rounded-2xl border border-gray-100 text-center">
        <p className="text-sm text-gray-600 mb-3">View all open positions on our backend portal</p>
        <a
          href="https://careers.canteenpro.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-primary to-dark-primary text-white text-sm font-semibold rounded-xl hover:from-dark-primary hover:to-darker transition-all shadow-lg shadow-primary/25"
        >
          Open Backend Careers <ExternalLink size={15} />
        </a>
      </div>
    </LegalLayout>
  )
}
