
import { useState } from 'react'
import './Navbar.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faBookOpen,
  faMagnifyingGlass,
  faHeart,
  faCartShopping,
  faBars,
  faXmark,
  faPlus,
  faMinus,
  faTrash
} from '@fortawesome/free-solid-svg-icons'

function Navbar({
  searchTerm,
  setSearchTerm,
  wishlist = [],
  updateWishlist,
  cart = [],
  updateCart
}) {

  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [wishlistOpen, setWishlistOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)

  const navLinks = [
    { name: 'Home', link: '#home' },
    { name: 'About Us', link: '#about' },
    { name: 'Collections', link: '#collections' },
    { name: 'Books', link: '#books' },
    { name: 'Contact', link: '#contact' }
  ]

  const updateQuantity = (bookName, change) => {
    const updatedCart = cart.map(item =>
      item.name === bookName
        ? { ...item, quantity: item.quantity + change }
        : item
    ).filter(item => item.quantity > 0)

    updateCart(updatedCart)
  }

  const removeBook = (bookName) => {
    updateCart(cart.filter(item => item.name !== bookName))
  }

  const totalPrice = cart.reduce(
    (total, item) => total + Number(item.price) * item.quantity,
    0
  )

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  )

  return (
    <nav className="navbar navbar-expand-lg book-navbar">
      <div className="container-fluid">

        <a className="navbar-brand fw-bold" href="#home">
          <FontAwesomeIcon icon={faBookOpen} className="me-2" />
          BookNest
        </a>

        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <FontAwesomeIcon icon={menuOpen ? faXmark : faBars} />
        </button>

        <div className={`collapse navbar-collapse ${menuOpen ? 'show' : ''}`}>

          <ul className="navbar-nav mx-auto gap-lg-3">
            {navLinks.map(item => (
              <li className="nav-item" key={item.name}>
                <a
                  className="nav-link"
                  href={item.link}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>

          <div className="d-flex align-items-center gap-3 pb-3 pb-lg-0 position-relative">

            {/* Search */}

            {searchOpen && (
              <div className="search-box position-relative">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search books..."
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                />

                {searchTerm.trim() !== "" && (
                  <div className="search-suggestions">
                    {[
                      "In Between the Lines",
                      "The Silent Promise",
                      "Echoes of Her Voice",
                      "The Second Chance",
                      "Quiet Your Mind",
                      "The Wild Within"
                    ].filter(book =>
                      book.toLowerCase().includes(searchTerm.toLowerCase())
                    ).map(book => (
                      <div
                        key={book}
                        className="suggestion-item"
                        onClick={() => {
                          setSearchTerm(book)
                          setSearchOpen(false)
                          document.getElementById('collections')?.scrollIntoView({
                            behavior: 'smooth'
                          })
                        }}
                      >
                        {book}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            <button
              className="navbar-icon"
              onClick={() => setSearchOpen(!searchOpen)}
              aria-label="Search"
            >
              <FontAwesomeIcon icon={faMagnifyingGlass} />
            </button>

            {/* Wishlist Icon */}

            <button
              className="navbar-icon position-relative"
              onClick={() => {
                setWishlistOpen(!wishlistOpen)
                setCartOpen(false)
              }}
              aria-label="Wishlist"
            >
              <FontAwesomeIcon icon={faHeart} />

              {wishlist.length > 0 && (
                <span className="wishlist-count">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Cart Icon */}

            <button
              className="navbar-icon position-relative"
              onClick={() => {
                setCartOpen(!cartOpen)
                setWishlistOpen(false)
              }}
              aria-label="Cart"
            >
              <FontAwesomeIcon icon={faCartShopping} />

              {totalItems > 0 && (
                <span className="wishlist-count">
                  {totalItems}
                </span>
              )}
            </button>

            {/* Wishlist Modal */}

            {wishlistOpen && (
              <div
                className="wishlist-overlay"
                onClick={() => setWishlistOpen(false)}
              >
                <div
                  className="wishlist-modal"
                  onClick={e => e.stopPropagation()}
                >
                  <div className="wishlist-modal-header">
                    <h4>My Wishlist</h4>

                    <button
                      className="wishlist-close"
                      onClick={() => setWishlistOpen(false)}
                    >
                      <FontAwesomeIcon icon={faXmark} />
                    </button>
                  </div>

                  {wishlist.length > 0 ? (
                    <div className="wishlist-modal-items">
                      {wishlist.map(book => (
                        <div className="wishlist-modal-item" key={book.name}>
                          <img src={book.image} alt={book.name} />

                          <div>
                            <h6>{book.name}</h6>
                            <p>{book.category}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="wishlist-empty">
                      <FontAwesomeIcon icon={faHeart} />
                      <h5>Your Wishlist is Empty</h5>
                      <p>Add your favourite books here!</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Cart Modal */}

            {cartOpen && (
              <div
                className="cart-overlay"
                onClick={() => setCartOpen(false)}
              >
                <div
                  className="cart-modal"
                  onClick={e => e.stopPropagation()}
                >

                  <div className="cart-modal-header">
                    <h4>My Cart ({totalItems})</h4>

                    <button
                      className="wishlist-close"
                      onClick={() => setCartOpen(false)}
                    >
                      <FontAwesomeIcon icon={faXmark} />
                    </button>
                  </div>

                  {cart.length > 0 ? (
                    <>
                      <div className="cart-modal-items">

                        {cart.map(book => (
                          <div className="cart-modal-item" key={book.name}>

                            <img src={book.image} alt={book.name} />

                            <div className="cart-book-details flex-grow-1">
                              <h6>{book.name}</h6>

                              <p>Rs. {book.price}</p>

                              <div className="cart-quantity">
                                <button
                                  onClick={() => updateQuantity(book.name, -1)}
                                >
                                  <FontAwesomeIcon icon={faMinus} />
                                </button>

                                <span>{book.quantity}</span>

                                <button
                                  onClick={() => updateQuantity(book.name, 1)}
                                >
                                  <FontAwesomeIcon icon={faPlus} />
                                </button>
                              </div>
                            </div>

                            <button
                              className="cart-remove"
                              onClick={() => removeBook(book.name)}
                            >
                              <FontAwesomeIcon icon={faTrash} />
                            </button>

                          </div>
                        ))}

                      </div>

                      <div className="cart-footer">

                        <div className="cart-subtotal">
                          <span>Subtotal</span>
                          <strong>Rs. {totalPrice.toLocaleString()}</strong>
                        </div>

                        <button
                          className="checkout-btn"
                          onClick={() => {
                            setCartOpen(false)
                            document.getElementById('contact')?.scrollIntoView({
                              behavior: 'smooth'
                            })
                          }}
                        >
                          Proceed to Checkout
                        </button>

                      </div>
                    </>
                  ) : (
                    <div className="cart-empty">
                      <FontAwesomeIcon icon={faCartShopping} />
                      <h5>Your Cart is Empty</h5>
                      <p>Add some books to your cart!</p>
                    </div>
                  )}

                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
