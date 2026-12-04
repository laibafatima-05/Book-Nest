
import { useState } from 'react'
import './App.css'

import Navbar from './components/Navbar'
import Hero from './components/Hero.jsx'
import About from './components/About'
import Collections from './components/Collections'
import ContactUsFooter from "./components/contactus_footer";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebookF, faInstagram, faWhatsapp } from '@fortawesome/free-brands-svg-icons';

function App() {

  const [searchTerm, setSearchTerm] = useState("")

  const [wishlist, setWishlist] = useState(() => {
    return JSON.parse(localStorage.getItem("wishlist")) || []
  })

  const [cart, setCart] = useState(() => {
    return JSON.parse(localStorage.getItem("cart")) || []
  })

  const updateWishlist = (updatedWishlist) => {
    setWishlist(updatedWishlist)
    localStorage.setItem("wishlist", JSON.stringify(updatedWishlist))
  }

  const updateCart = (updatedCart) => {
    setCart(updatedCart)
    localStorage.setItem("cart", JSON.stringify(updatedCart))
  }

  const addToCart = (book) => {

    const existingBook = cart.find(
      (item) => item.name === book.name
    )

    let updatedCart

    if (existingBook) {

      updatedCart = cart.map((item) =>
        item.name === book.name
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )

    } else {

      updatedCart = [
        ...cart,
        { ...book, quantity: 1 }
      ]

    }

    updateCart(updatedCart)

  }

  return (
    <>
    <div id="home">
      <Navbar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        wishlist={wishlist}
        updateWishlist={updateWishlist}
        cart={cart}
        updateCart={updateCart}
      />

      <Hero />
      </div>

     <div id="about">
      <About />
      </div>

      <div id="collections">
      <Collections
        searchTerm={searchTerm}
        wishlist={wishlist}
        updateWishlist={updateWishlist}
        cart={cart}
        updateCart={updateCart}
        addToCart={addToCart}
      />
      </div>
      <ContactUsFooter />
    </>
  )
}

export default App
