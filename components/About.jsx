function About() {
  return (
    <section className="py-5 section-dark" id="about">
      <div className="container py-5">
        <div className="row align-items-center g-5">
          <div className="col-lg-6">
            <img
              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop"
              className="img-fluid rounded-4 shadow-lg"
              alt="AI"
            />
          </div>

          <div className="col-lg-6">
            <h2 className="fw-bold mb-4">About InDataAI</h2>
            <p className="text-secondary fs-5">
              Inspired by the modern design and innovation-focused approach of InDataAI,
              this responsive React website showcases AI solutions, digital transformation,
              analytics, and automation services for enterprises and startups.
            </p>

            <div className="row mt-4">
              <div className="col-6">
                <div className="info-box">
                  <h3>120+</h3>
                  <p>Projects Delivered</p>
                </div>
              </div>

              <div className="col-6">
                <div className="info-box">
                  <h3>98%</h3>
                  <p>Client Satisfaction</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About