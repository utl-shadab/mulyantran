"use client"

export function CompanyMarquee() {
  const companies = [
    "Interlock",
    "CloudWatch",
    "FeatherDev",
    "Spherule",
    "Boltshift",
    "FocalPoint",
    "Interlock",
    "CloudWatch",
    "FeatherDev",
    "Spherule",
  ]

  return (
    <section className="py-12 bg-mulyantaran-black border-y border-mulyantaran-light-gray/20 overflow-hidden">
      <div className="relative">
        <div className="flex animate-marquee">
          {companies.map((company, index) => (
            <div key={index} className="flex-shrink-0 mx-8 lg:mx-12 flex items-center">
              <span className="text-mulyantaran-text-gray text-lg font-medium whitespace-nowrap">{company}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
