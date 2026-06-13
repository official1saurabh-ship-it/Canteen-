import { ExternalLink, Calendar, ArrowRight } from 'lucide-react'
import LegalLayout from '../shared/LegalLayout'

const posts = [
  { title: '5 Ways Digital Canteen Management Boosts Employee Satisfaction', date: 'June 8, 2026', category: 'Productivity', author: 'CanteenPro Team' },
  { title: 'How to Reduce Food Waste in Your Corporate Canteen', date: 'June 1, 2026', category: 'Best Practices', author: 'CanteenPro Team' },
  { title: 'The Future of Contactless Payments in Cafeterias', date: 'May 25, 2026', category: 'Technology', author: 'CanteenPro Team' },
  { title: 'Case Study: How XYZ Corp Saved 30% on Canteen Costs', date: 'May 18, 2026', category: 'Case Study', author: 'CanteenPro Team' },
  { title: 'Top Features to Look for in a Canteen Management Platform', date: 'May 10, 2026', category: 'Guides', author: 'CanteenPro Team' },
]

export default function BlogPage() {
  return (
    <LegalLayout title="Blog">
      <div className="p-4 bg-bg-accent rounded-2xl border border-primary/10 mb-8 flex items-center gap-3">
        <ExternalLink size={16} className="text-primary shrink-0" />
        <p className="text-sm text-gray-700">
          Blog articles are published on our backend CMS.{' '}
          <a
            href="https://blog.canteenpro.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary font-medium hover:underline"
          >
            Visit backend blog
          </a>
        </p>
      </div>

      <p className="text-gray-600 mb-8">
        Insights, tips, and stories from the CanteenPro team.
      </p>

      <div className="space-y-5">
        {posts.map((post) => (
          <a
            key={post.title}
            href="#"
            className="block p-5 bg-white rounded-2xl border border-gray-100 shadow-sm hover:border-primary/20 hover:shadow-md transition-all group"
          >
            <div className="flex items-center gap-2 text-xs text-gray-400 mb-2">
              <span className="px-2 py-0.5 bg-primary/10 text-primary rounded-full font-medium">{post.category}</span>
              <span className="flex items-center gap-1"><Calendar size={12} /> {post.date}</span>
            </div>
            <h3 className="text-base font-semibold text-text-dark mb-1 group-hover:text-primary transition-colors">
              {post.title}
            </h3>
            <p className="text-xs text-gray-500">By {post.author}</p>
            <div className="mt-3 flex items-center gap-1 text-xs font-medium text-primary opacity-0 group-hover:opacity-100 transition-all">
              Read more <ArrowRight size={13} />
            </div>
          </a>
        ))}
      </div>

      <div className="mt-10 p-5 bg-gray-50 rounded-2xl border border-gray-100 text-center">
        <p className="text-sm text-gray-600 mb-3">Browse all articles on our backend blog</p>
        <a
          href="https://blog.canteenpro.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-primary to-dark-primary text-white text-sm font-semibold rounded-xl hover:from-dark-primary hover:to-darker transition-all shadow-lg shadow-primary/25"
        >
          Open Backend Blog <ExternalLink size={15} />
        </a>
      </div>
    </LegalLayout>
  )
}
