function Hero() {
  return (
    <section className="hero-section d-flex align-items-center">
      <div className="container">
        <div className="row align-items-center g-5">
          <div className="col-lg-6">
            <span className="badge bg-info-subtle text-info mb-3 px-3 py-2 rounded-pill">
              AI Powered Business Solutions
            </span>

            <h1 className="display-3 fw-bold hero-title">
              Transform Your Business With Smart AI Solutions
            </h1>

            <p className="lead text-light-emphasis my-4">
              InDataAI helps companies automate workflows, analyze data, and
              build scalable AI-driven products with modern technology.
            </p>

            <div className="d-flex flex-wrap gap-3">
              <button className="btn btn-primary btn-lg rounded-pill px-4">
                Explore Services
              </button>

              <button className="btn btn-outline-light btn-lg rounded-pill px-4">
                Book Demo
              </button>
            </div>
          </div>

          <div className="col-lg-6 text-center">
            <div className="hero-card mx-auto">
              <i className="bi bi-cpu-fill display-1 text-info"></i>
              <h3 className="mt-4">AI + Analytics + Innovation</h3>
              <p className="text-secondary">
                Empowering businesses through intelligent automation and data insights.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero