function Team() {
  const members = [
    { name: "Sabrina", role: "CEO & Founder" },
    { name: "Ayu", role: "Marketing Manager" },
    { name: "Budi", role: "Web Developer" },
  ];

  return (
    <section className="container py-5">
      <div className="text-center mb-5">
        <h2 className="fw-bold">Meet Our Team</h2>
        <p className="text-muted">
          Tim di balik kesuksesan Bookstore yang selalu berusaha memberikan
          pelayanan terbaik.
        </p>
      </div>
      <div className="row text-center">
        {members.map((m, i) => (
          <div className="col-md-4 mb-4" key={i}>
            <div className="card shadow-sm">
              <img
                src={`https://picsum.photos/300/300?random=${i + 20}`}
                className="card-img-top"
                alt={m.name}
              />
              <div className="card-body">
                <h5 className="card-title">{m.name}</h5>
                <p className="card-text text-muted">{m.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Team;
