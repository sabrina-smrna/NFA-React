import { useState } from "react";
import booksData from "../Utils/books";

function Book() {
  const [books, setBooks] = useState(booksData);
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [price, setPrice] = useState("");

  const addBook = (e) => {
    e.preventDefault();
    const newBook = {
      id: books.length + 1,
      title,
      desc,
      price,
      img: `https://picsum.photos/300/200?random=${books.length + 10}`,
    };
    setBooks([...books, newBook]);
    setTitle("");
    setDesc("");
    setPrice("");
  };

  return (
    <div className="container my-5">
      <h2 className="text-center mb-4">All Books</h2>

      {/* Form Tambah Buku */}
      <form className="mb-4" onSubmit={addBook}>
        <div className="row g-2">
          <div className="col-md-3">
            <input
              type="text"
              className="form-control"
              placeholder="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>
          <div className="col-md-4">
            <input
              type="text"
              className="form-control"
              placeholder="Description"
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              required
            />
          </div>
          <div className="col-md-3">
            <input
              type="text"
              className="form-control"
              placeholder="Price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
            />
          </div>
          <div className="col-md-2">
            <button type="submit" className="btn btn-success w-100">
              Add Book
            </button>
          </div>
        </div>
      </form>

      {/* Grid Buku */}
      <div className="row row-cols-1 row-cols-md-3 g-4">
        {books.map((book) => (
          <div className="col" key={book.id}>
            <div className="card h-100 shadow-sm d-flex flex-column">
              <img src={book.img} className="card-img-top" alt={book.title} />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{book.title}</h5>
                <p className="card-text">{book.desc}</p>
                <div className="mt-auto d-flex justify-content-between align-items-center">
                  <span className="fw-bold">{book.price}</span>
                  <button className="btn btn-primary btn-sm">Buy</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Book;
