function App() {
  return (
    <>
      <div className="container">
        {/* Header */}
        <header className="d-flex flex-wrap align-items-center justify-content-center justify-content-md-between py-3 mb-4 border-bottom">
          <div className="col-md-3 mb-2 mb-md-0">
            <a
              href="/"
              className="d-inline-flex align-items-center link-body-emphasis text-decoration-none"
            >
              <i
                className="fa-sharp duotone fa-solid fa-book-open-reader"
                style={{ color: "#5b83c8", fontSize: "35px" }}
                aria-hidden="true"
              />
              <span className="ms-2 fs-4 fw-bold">Bookstore</span>
            </a>
          </div>

          <ul className="nav col-12 col-md-auto mb-2 justify-content-center mb-md-0">
            <li>
              <a href="#home" className="nav-link px-2 link-secondary">
                Home
              </a>
            </li>
            <li>
              <a href="#team" className="nav-link px-2">
                Team
              </a>
            </li>
            <li>
              <a href="#contact" className="nav-link px-2">
                Contact
              </a>
            </li>
          </ul>

          <div className="col-md-3 text-end">
            <button type="button" className="btn btn-outline-primary me-2">
              Login
            </button>
            <button type="button" className="btn btn-primary">
              Sign-up
            </button>
          </div>
        </header>

        {/* Hero / Home */}
        <section id="home" className="my-5">
          <div className="row p-4 pb-0 pe-lg-0 pt-lg-5 align-items-center rounded-3 border shadow-lg">
            <div className="col-lg-7 p-3 p-lg-5 pt-lg-3">
              <h1 className="display-4 fw-bold lh-1 text-body-emphasis">
                Temukan Buku Favoritmu di Bookstore
              </h1>
              <p className="lead">
                Koleksi buku terlengkap mulai dari novel, self-improvement,
                teknologi, hingga buku anak. Nikmati pengalaman membaca yang
                lebih menyenangkan bersama kami.
              </p>
              <div className="d-grid gap-2 d-md-flex justify-content-md-start mb-4 mb-lg-3">
                <button
                  type="button"
                  className="btn btn-primary btn-lg px-4 me-md-2 fw-bold"
                >
                  Belanja Sekarang
                </button>
                <button
                  type="button"
                  className="btn btn-outline-secondary btn-lg px-4"
                >
                  Lihat Detail
                </button>
              </div>
            </div>

            <div className="col-lg-4 offset-lg-1 p-0 overflow-hidden shadow-lg">
              <img
                className="rounded-lg-3"
                src="https://picsum.photos/720/600?random=1"
                alt="Book showcase"
                width="720"
              />
            </div>
          </div>
        </section>

        {/* Best Seller */}
        <section className="py-5 text-center container">
          <div className="row py-lg-5">
            <div className="col-lg-6 col-md-8 mx-auto">
              <h1 className="fw-light">Best Seller</h1>
              <p className="lead text-body-secondary">
                Rekomendasi buku terbaik yang paling banyak dicari oleh
                pembaca. Pilihan tepat untuk menambah wawasan dan hiburanmu.
              </p>
            </div>
          </div>
        </section>

        {/* Album Grid */}
        <div className="album py-5 bg-body-tertiary">
          <div className="container">
            <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-3">
              {[
                {
                  title: "Atomic Habits",
                  desc: "Panduan membentuk kebiasaan baik dan menghentikan kebiasaan buruk dengan langkah kecil yang konsisten.",
                  price: "Rp. 120.000"
                },
                {
                  title: "Deep Work",
                  desc: "Buku tentang fokus mendalam untuk menghasilkan karya terbaik di tengah dunia penuh distraksi.",
                  price: "Rp. 135.000"
                },
                {
                  title: "Rich Dad Poor Dad",
                  desc: "Pelajaran finansial dari dua sosok ayah yang mengajarkan cara cerdas mengelola uang.",
                  price: "Rp. 110.000"
                },
                {
                  title: "The Psychology of Money",
                  desc: "Kisah dan wawasan menarik tentang bagaimana manusia memandang dan memperlakukan uang.",
                  price: "Rp. 140.000"
                },
                {
                  title: "Ikigai",
                  desc: "Rahasia hidup panjang dan bahagia dari masyarakat Jepang dengan menemukan makna hidup.",
                  price: "Rp. 95.000"
                },
                {
                  title: "Start With Why",
                  desc: "Bagaimana pemimpin hebat menginspirasi tindakan dengan menemukan alasan mendasar dalam hidup.",
                  price: "Rp. 125.000"
                }
              ].map((book, index) => (
                <div className="col" key={index}>
                  <div className="card shadow-sm">
                    <img
                      src={`https://picsum.photos/300/200?random=${index + 2}`}
                      className="bd-placeholder-img card-img-top"
                      alt={book.title}
                    />
                    <div className="card-body">
                      <h5 className="card-title">{book.title}</h5>
                      <p className="card-text">{book.desc}</p>
                      <div className="d-flex justify-content-between align-items-center">
                        <div className="btn-group">
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-secondary"
                          >
                            View
                          </button>
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-secondary"
                          >
                            Buy
                          </button>
                        </div>
                        <small className="text-body-secondary">{book.price}</small>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Team Section */}
        <section id="team" className="container py-5">
          <div className="text-center mb-5">
            <h2 className="fw-bold">Meet Our Team</h2>
            <p className="text-muted">
              Tim di balik kesuksesan Bookstore yang selalu berusaha memberikan
              pelayanan terbaik.
            </p>
          </div>
          <div className="row text-center">
            {["Sabrina", "Ayu", "Budi"].map((name, i) => (
              <div className="col-md-4 mb-4" key={i}>
                <div className="card shadow-sm">
                  <img
                    src={`https://picsum.photos/300/300?random=${i + 20}`}
                    className="card-img-top"
                    alt={name}
                  />
                  <div className="card-body">
                    <h5 className="card-title">{name}</h5>
                    <p className="card-text text-muted">
                      {i === 0
                        ? "CEO & Founder"
                        : i === 1
                        ? "Marketing Manager"
                        : "Web Developer"}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="container py-5">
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

        {/* Footer */}
        <div className="b-example-divider"></div>
        <div className="container">
          <footer className="py-3 my-4">
            <ul className="nav justify-content-center border-bottom pb-3 mb-3">
              <li className="nav-item">
                <a href="#home" className="nav-link px-2 text-body-secondary">
                  Home
                </a>
              </li>
              <li className="nav-item">
                <a href="#team" className="nav-link px-2 text-body-secondary">
                  Team
                </a>
              </li>
              <li className="nav-item">
                <a href="#contact" className="nav-link px-2 text-body-secondary">
                  Contact
                </a>
              </li>
            </ul>
            <p className="text-center text-body-secondary">
              &copy; 2025 NF Academy Bookstore
            </p>
          </footer>
        </div>
      </div>
    </>
  );
}

export default App;
