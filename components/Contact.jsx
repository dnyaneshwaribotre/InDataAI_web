function Contact() {
  return (
    <section className="py-5 section-dark" id="contact">
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="contact-card">
              <h2 className="fw-bold mb-4 text-center">Let's Build Something Smart</h2>

              <form>
                <div className="row g-3">
                  <div className="col-md-6">
                    <input type="text" className="form-control" placeholder="Your Name" />
                  </div>

                  <div className="col-md-6">
                    <input type="email" className="form-control" placeholder="Email Address" />
                  </div>

                  <div className="col-12">
                    <textarea rows="5" className="form-control" placeholder="Your Message"></textarea>
                  </div>

                  <div className="col-12 text-center">
                    <button className="btn btn-primary btn-lg rounded-pill px-5">
                      Send Message
                    </button>
                  </div>
                </div>
              </form>

            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact