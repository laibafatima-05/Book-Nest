
import { useState } from "react";
import "./Collections.css";

import Book1 from "../images/Book1.jpg";
import Book2 from "../images/Book2.jpg";
import Book3 from "../images/Book3.jpg";
import Book4 from "../images/Book4.jpg";
import Book5 from "../images/Book5.jpg";
import Book6 from "../images/Book6.jpg";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHeart,
  faCartPlus
} from "@fortawesome/free-solid-svg-icons";

function Collections({
  searchTerm = "",
  wishlist = [],
  updateWishlist,
  addToCart
}) {

  const [selectedCategory, setSelectedCategory] = useState("All Books");
  const [addedBooks, setAddedBooks] = useState([]);

  const books = [
    { image: Book1, name: "In Between the Lines", category: "Mystery & Fiction", price: 850 },
    { image: Book2, name: "The Silent Promise", category: "Literary Fiction", price: 750 },
    { image: Book3, name: "Echoes of Her Voice", category: "Contemporary Fiction", price: 900 },
    { image: Book4, name: "The Second Chance", category: "Inspirational Fiction", price: 800 },
    { image: Book5, name: "Quiet Your Mind", category: "Self-Development", price: 950 },
    { image: Book6, name: "The Wild Within", category: "Personal Growth", price: 700 }
  ];

  const categories = [
    "All Books",
    ...new Set(books.map((book) => book.category))
  ];

  const filteredBooks = books.filter((book) => {

    const matchesSearch = book.name
      .toLowerCase()
      .includes(searchTerm.trim().toLowerCase());

    const matchesCategory =
      selectedCategory === "All Books" ||
      book.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const toggleWishlist = (book) => {

    const exists = wishlist.some(
      (item) => item.name === book.name
    );

    const updatedWishlist = exists
      ? wishlist.filter((item) => item.name !== book.name)
      : [...wishlist, book];

    updateWishlist(updatedWishlist);
  };

  const handleAddToCart = (book) => {
    addToCart(book);

    setAddedBooks((prev) =>
      prev.includes(book.name)
        ? prev
        : [...prev, book.name]
    );
  };

  return (
    <section id="collections" className="collections-section py-3">

      <div className="container">

        <div className="text-center mb-4">
          <h2 className="section-heading">
            Explore Our Collections
          </h2>

          <p className="section-description">
            Discover your next favourite read from our handpicked collection.
          </p>
        </div>

        <div className="d-flex flex-wrap justify-content-center gap-2 mb-4">

          {categories.map((category) => (

            <button
              key={category}
              type="button"
              className={`category-btn ${
                selectedCategory === category ? "active" : ""
              }`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>

          ))}

        </div>

        <div className="row g-4">

          {filteredBooks.length > 0 ? (

            filteredBooks.map((book) => (

              <div className="col-lg-4 col-md-6" key={book.name}>

                <div className="card book-card h-100">

                  <div className="book-image-wrapper">

                    <img
                      src={book.image}
                      className="card-img-top"
                      alt={book.name}
                    />

                    <button
                      type="button"
                      className={`wishlist-btn ${
                        wishlist.some((item) => item.name === book.name)
                          ? "active"
                          : ""
                      }`}
                      onClick={() => toggleWishlist(book)}
                      aria-label="Add to wishlist"
                    >
                      <FontAwesomeIcon icon={faHeart} />
                    </button>

                  </div>

                  <div className="card-body text-center">

                    <h5>{book.name}</h5>

                    <p>{book.category}</p>

                    <h6 className="book-price">
                      Rs. {book.price}
                    </h6>

                    <button
                      type="button"
                      className={`add-cart-btn ${
                        addedBooks.includes(book.name) ? "added" : ""
                      }`}
                      onClick={() => handleAddToCart(book)}
                    >
                      <FontAwesomeIcon icon={faCartPlus} />

                      {addedBooks.includes(book.name)
                        ? " Added to Cart ✓"
                        : " Add to Cart"}
                    </button>

                  </div>

                </div>

              </div>

            ))

          ) : (

            <div className="col-12 text-center py-5">

              <h4>No Books Found</h4>

              <p>Try searching for another book.</p>

              <button
                className="category-btn"
                onClick={() => {
                  setSelectedCategory("All Books");
                }}
              >
                Show All Books
              </button>

            </div>

          )}

        </div>

      </div>

    </section>
  );
}

export default Collections;
