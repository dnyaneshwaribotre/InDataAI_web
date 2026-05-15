const services = [
  {
    icon: "bi-robot",
    title: "WEB-DESIGN Development",
    desc: "Modern websites that convert. Fast, responsive, and brand-led experiences to grow conversions."
  },
  {
    icon: "bi-bar-chart-line",
    title: "AI-MACHINE Learning Solutions",
    desc: "Empower your business with intelligent, data-driven solutions. We build custom AI and ML models that automate processes and deliver powerful insights."
  },
  {
    icon: "bi-cloud-arrow-up",
    title: "MOBILE-APP Development",
    desc: "Native-quality mobile experiences—intuitive UX, smooth performance, and dependable post-launch support."
  },
  {
    icon: "bi-shield-check",
    title: "Cyber Security",
    desc: "Protect digital systems with intelligent monitoring."
  }
]

function Services() {
  return (
    <section className="py-5" id="services">
      <div className="container py-5">
        <div className="text-center mb-5">
          <h2 className="fw-bold">Our Services</h2>
          <p className="text-secondary">
            Modern technology solutions crafted for future-ready businesses.
          </p>
        </div>

        <div className="row g-4">
          {services.map((service, index) => (
            <div className="col-md-6 col-lg-3" key={index}>
              <div className="service-card h-100">
                <i className={`bi ${service.icon} display-5 text-info`}></i>
                <h4 className="mt-4">{service.title}</h4>
                <p className="text-secondary">{service.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services