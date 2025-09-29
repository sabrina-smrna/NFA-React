function Contact() {
  return (
    <section className="container py-5">
      <div className="text-center mb-5">
        <h2 className="fw-bold">Contact Us</h2>
        <p className="text-muted">
          Punya pertanyaan? Hubungi kami melalui form berikut.
        </p>
      </div>
      <div className="row">
        <div className="col-md-6">
          <form>
            <div className="mb-3">
              <label htmlFor="name" className="form-label">
                Nama
              </label>
              <input type="text" className="form-control" id="name" />
            </div>
            <div className="mb-3">
              <label htmlFor="email" className="form-label">
                Email
              </label>
              <input type="email" className="form-control" id="email" />
            </div>
            <div className="mb-3">
              <label htmlFor="message" className="form-label">
                Pesan
              </label>
              <textarea className="form-control" id="message" rows="4"></textarea>
            </div>
            <button type="submit" className="btn btn-primary">
              Kirim
            </button>
          </form>
        </div>
        <div className="col-md-6">
          <h5 className="fw-bold">Alamat Kami</h5>
          <p>Jl. Mawar No. 123, Depok, Indonesia</p>
          <p>Email: info@bookstore.com</p>
          <p>Telp: +62 812 3456 7890</p>
        </div>
      </div>
    </section>
  );
}

export default Contact;
