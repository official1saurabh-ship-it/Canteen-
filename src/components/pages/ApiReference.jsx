import { ExternalLink, Code, Server, Shield, Zap } from 'lucide-react'
import LegalLayout from '../shared/LegalLayout'

const endpoints = [
  { method: 'GET', path: '/api/v1/orders', desc: 'Retrieve all orders with filters and pagination.' },
  { method: 'POST', path: '/api/v1/orders', desc: 'Create a new order with items and payment details.' },
  { method: 'GET', path: '/api/v1/orders/:id', desc: 'Get a single order by its unique identifier.' },
  { method: 'PUT', path: '/api/v1/orders/:id', desc: 'Update order status, items, or payment info.' },
  { method: 'DELETE', path: '/api/v1/orders/:id', desc: 'Cancel and remove an order from the system.' },
  { method: 'GET', path: '/api/v1/menu', desc: 'List all menu items with categories and pricing.' },
  { method: 'POST', path: '/api/v1/menu', desc: 'Add a new menu item with description and price.' },
  { method: 'GET', path: '/api/v1/inventory', desc: 'View current inventory stock levels and alerts.' },
  { method: 'GET', path: '/api/v1/reports/sales', desc: 'Generate sales report for a date range.' },
  { method: 'POST', path: '/api/v1/auth/login', desc: 'Authenticate user and receive access token.' },
]

export default function ApiReference() {
  return (
    <LegalLayout title="API Reference">
      <div className="p-4 bg-bg-accent rounded-2xl border border-primary/10 mb-8 flex items-center gap-3">
        <ExternalLink size={16} className="text-primary shrink-0" />
        <p className="text-sm text-gray-700">
          This page connects to our backend API server.{' '}
          <a
            href="https://api.canteenpro.com/docs"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary font-medium hover:underline"
          >
            Visit backend API docs
          </a>
        </p>
      </div>

      <div className="flex flex-wrap gap-3 mb-8">
        {[{ icon: Code, label: 'REST API' }, { icon: Server, label: 'Base URL: https://api.canteenpro.com' }, { icon: Shield, label: 'Auth: Bearer Token' }, { icon: Zap, label: 'Rate Limit: 1000/hr' }].map((item) => (
          <div key={item.label} className="flex items-center gap-2 px-3 py-2 bg-gray-50 rounded-xl text-xs text-gray-600 border border-gray-100">
            <item.icon size={14} className="text-primary" />
            {item.label}
          </div>
        ))}
      </div>

      <div className="space-y-2">
        {endpoints.map((ep) => (
          <div
            key={ep.path}
            className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl border border-gray-100 hover:border-primary/20 hover:bg-primary/[0.02] transition-all"
          >
            <span
              className={`shrink-0 px-2 py-0.5 text-xs font-bold rounded-md text-white ${
                ep.method === 'GET' ? 'bg-green-500' :
                ep.method === 'POST' ? 'bg-blue-500' :
                ep.method === 'PUT' ? 'bg-orange-500' :
                'bg-red-500'
              }`}
            >
              {ep.method}
            </span>
            <div className="min-w-0">
              <code className="text-sm font-mono text-text-dark block break-all">{ep.path}</code>
              <p className="text-xs text-gray-500 mt-0.5">{ep.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 p-5 bg-gray-50 rounded-2xl border border-gray-100 text-center">
        <p className="text-sm text-gray-600 mb-3">Full API documentation is hosted on our backend server</p>
        <a
          href="https://api.canteenpro.com/docs"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-primary to-dark-primary text-white text-sm font-semibold rounded-xl hover:from-dark-primary hover:to-darker transition-all shadow-lg shadow-primary/25"
        >
          Open Backend API Docs <ExternalLink size={15} />
        </a>
      </div>
    </LegalLayout>
  )
}
