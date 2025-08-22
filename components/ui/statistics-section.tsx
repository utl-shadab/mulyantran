"use client"

import { useEffect, useState } from "react"

export function StatisticsSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    const element = document.getElementById("statistics-section")
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  const stats = [
    {
      value: "$5.2B+",
      label: "Total Trading Volume",
      description: "Cumulative volume processed through our platform",
    },
    {
      value: "150K+",
      label: "Active Users",
      description: "Traders actively using our arbitrage tools",
    },
    {
      value: "15%",
      label: "Avg. Monthly Return",
      description: "Average monthly returns for our users",
    },
    {
      value: "99.9%",
      label: "Success Rate",
      description: "Platform uptime and trade execution rate",
    },
  ]

  return (
    <section id="statistics-section" className="py-20 bg-mulyantaran-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`bg-mulyantaran-dark-gray rounded-2xl p-8 text-center border border-mulyantaran-light-gray/20 hover:border-mulyantaran-gold/30 transition-all duration-300 ${
                isVisible ? "animate-fade-in-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="text-4xl lg:text-5xl font-bold text-mulyantaran-gold mb-4">{stat.value}</div>
              <div className="text-lg font-semibold text-mulyantaran-white mb-2">{stat.label}</div>
              <div className="text-sm text-mulyantaran-text-gray">{stat.description}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
