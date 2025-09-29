function Home() {
  const books = [
    {
      title: "Atomic Habits",
      desc: "Panduan membentuk kebiasaan baik dan menghentikan kebiasaan buruk dengan langkah kecil yang konsisten.",
      price: "Rp. 120.000",
    },
    {
      title: "Deep Work",
      desc: "Buku tentang fokus mendalam untuk menghasilkan karya terbaik di tengah dunia penuh distraksi.",
      price: "Rp. 135.000",
    },
    {
      title: "Rich Dad Poor Dad",
      desc: "Pelajaran finansial dari dua sosok ayah yang mengajarkan cara cerdas mengelola uang.",
      price: "Rp. 110.000",
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="my-5">
        <div className="row p-4 pb-0 pe-lg-0 pt-lg-5 align-items-center rounded-3 border shadow-lg">
          <div className="col-lg-7 p-3 p-lg-5 pt-lg-3">
            <h1 className="display-4 fw-bold lh-1 text-body-emphasis">
              Temukan Buku Favoritmu di Bookstore
            </h1>
            <p className="lead">
              Koleksi buku terlengkap mulai dari novel, self-improvement,
              teknologi, hingga buku anak.
            </p>
            <div className="d-grid gap-2 d-md-flex justify-content-md-start mb-4 mb-lg-3">
              <button className="btn btn-primary btn-lg px-4 me-md-2 fw-bold">
                Belanja Sekarang
              </button>
              <button className="btn btn-outline-secondary btn-lg px-4">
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
              Rekomendasi buku terbaik pilihan pembaca.
            </p>
          </div>
        </div>
      </section>

      {/* Books Grid */}
      <div className="album py-5 bg-body-tertiary">
        <div className="container">
          <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-4">
            {books.map((book, i) => (
              <div className="col" key={i}>
                <div className="card h-100 d-flex flex-column shadow-sm">
                  <img
                    src={`https://picsum.photos/400/250?random=${i + 5}`}
                    className="card-img-top"
                    alt={book.title}
                  />
                  <div className="card-body d-flex flex-column">
                    <h5 className="card-title">{book.title}</h5>
                    <p className="card-text">{book.desc}</p>
                    {/* Bagian bawah selalu rata */}
                    <div className="mt-auto d-flex justify-content-between align-items-center">
                      <div className="btn-group">
                        <button className="btn btn-sm btn-outline-primary">
                          View
                        </button>
                        <button className="btn btn-sm btn-primary">Buy</button>
                      </div>
                      <small className="fw-bold text-dark">{book.price}</small>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;
