import "./contactus_footer.css";
import React from "react";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faFacebookF,
    faInstagram,
    faWhatsapp
} from "@fortawesome/free-brands-svg-icons";

const ContactUsFooter = () => {
    return (
        <>
            {/* Contact Us Section */}
            <section className="contact-section" id="contact">

                <div className="contact-heading">
                    <h2>Contact Us</h2>
                    <span></span>
                    <p>We would love to hear from you. Get in touch with us!</p>
                </div>

                <div className="contact-container">

                    <div className="contact-info">
                        <h3>Let's Connect</h3>

                        <p>
                            Have a question or need help finding your next
                            favourite book? Feel free to contact us.
                        </p>

                        <div className="contact-details-grid">

                            <div className="contact-detail">
                                <i className="fas fa-envelope"></i>
                                <h4>Email</h4>
                                <p>booknest@gmail.com</p>
                            </div>

                            <div className="contact-detail">
                                <i className="fas fa-phone"></i>
                                <h4>Phone</h4>
                                <p>+92 300 1234567</p>
                            </div>

                            <div className="contact-detail">
                                <i className="fas fa-map-marker-alt"></i>
                                <h4>Location</h4>
                                <p>Lahore, Pakistan</p>
                            </div>

                            <div className="contact-detail">
                                <i className="fas fa-clock"></i>
                                <h4>Working Hours</h4>
                                <p>Monday - Saturday</p>
                                <p>9:00 AM - 6:00 PM</p>
                            </div>

                        </div>
                    </div>

                    <form className="contact-form">
                        <h3>Send Us a Message</h3>

                        <input
                            type="text"
                            placeholder="Your Name"
                            required
                        />

                        <input
                            type="email"
                            placeholder="Your Email"
                            required
                        />

                        <input
                            type="text"
                            placeholder="Subject"
                            required
                        />

                        <textarea
                            rows="5"
                            placeholder="Your Message"
                            required
                        ></textarea>

                        <button type="submit">Send Message</button>
                    </form>

                </div>
            </section>

            {/* Footer */}
            <footer className="booknest-footer">

                <div className="footer-container">

                    {/* About */}
                    <div className="footer-about">
                        <h2>
                            <i className="fas fa-book-open"></i> BookNest
                        </h2>

                        <p>
                            Your perfect destination for discovering amazing
                            books and exploring new worlds through reading.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="footer-links">
                        <h3>Quick Links</h3>

                        <a href="#home">Home</a>
                        <a href="#about">About Us</a>
                        <a href="#collections">Collections</a>
                        <a href="#collections">Books</a>
                        <a href="#contact">Contact</a>
                    </div>

                    {/* Follow Us */}
                    <div className="footer-social">
                        <h3>Follow Us</h3>

                        <div className="social-icons">

                            <a href="#" aria-label="Facebook">
                                <FontAwesomeIcon icon={faFacebookF} />
                            </a>

                            <a href="#" aria-label="Instagram">
                                <FontAwesomeIcon icon={faInstagram} />
                            </a>

                            <a href="#" aria-label="WhatsApp">
                                <FontAwesomeIcon icon={faWhatsapp} />
                            </a>

                        </div>

                        <p>
                            Discover your next chapter with BookNest.
                        </p>
                    </div>

                </div>

                {/* Copyright */}
                <div className="footer-bottom">
                    <p>© 2026 BookNest. All Rights Reserved.</p>
                </div>

            </footer>
        </>
    );
};

export default ContactUsFooter;