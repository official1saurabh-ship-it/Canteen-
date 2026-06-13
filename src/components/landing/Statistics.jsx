import { useEffect, useRef, useState } from 'react'
import { Users, ShoppingBag, Heart, Building2 } from 'lucide-react'

const stats = [
  { icon: Users, value: 10, suffix: '+', label: 'Active Users' },
  { icon: ShoppingBag, value: 100, label: 'Orders Processed', multiplier: 1000 },
  { icon: Heart, value: 99, suffix: '%', label: 'Customer Satisfaction' },
  { icon: Building2, value: 10, suffix: '+', label: 'Institutions Served' },
]

function AnimatedCounter({ target, suffix, multiplier = 1 }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const counted = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !counted.current) {
          counted.current = true
          const realTarget = target * multiplier
          const duration = 2000
          const steps = 60
          const increment = realTarget / steps
          let current = 0
          const timer = setInterval(() => {
            current += increment
            if (current >= realTarget) {
              setCount(realTarget)
              clearInterval(timer)
            } else {
              setCount(Math.floor(current))
            }
          }, duration / steps)
        }
      },
      { threshold: 0.3 },
    )

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [target, multiplier])

  const displayValue = multiplier > 1 ? Math.floor(count / 1000) : count

  return (
    <div ref={ref}>
      <div className="text-4xl sm:text-5xl font-extrabold text-white">
        {displayValue}
        {suffix}
      </div>
    </div>
  )
}

export default function Statistics() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-r from-primary to-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {stats.map((stat) => (
            <div key={stat.label} className="space-y-2">
              <div className="flex justify-center">
                <div className="w-14 h-14 bg-white/15 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                  <stat.icon size={28} className="text-white" />
                </div>
              </div>
              <AnimatedCounter target={stat.value} suffix={stat.suffix} multiplier={stat.multiplier ?? 1} />
              <div className="text-white/80 text-base font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
