import React from 'react'
import Navigation from './Navigation'
import './Contact.css';
const Contact = () => {
  return (
    <>
    <Navigation />
  <header class="hero">
    <h1>Contact Us</h1>
    <p>We’d love to hear from you — let’s talk!</p>
  </header>

  <div class="container">
  
    <section class="card contact-section">
      <h2> Message Us </h2>
      <form action="#" method="POST" class="contact-form">
        <input type="text" name="name" placeholder="Your Name" required />
        <input type="email" name="email" placeholder="Your Email" required />
        <textarea name="message" placeholder="Your Message" required></textarea>
        <button type="submit">Send Message</button>
      </form>
    </section>

   
    <section class="card info-section">
      <h2>Get in Touch</h2>
      <div class="info-block">
        <i class="fas fa-map-marker-alt"></i>
        <strong>Address:</strong>
       Baneshwor, Kathmandu
      </div>

      <div class="info-block">
        <i class="fas fa-phone-alt"></i>
        <strong>Phone:</strong>
       01- 8383838
      </div>

      <div class="info-block">
        <i class="fas fa-envelope"></i>
        <strong>Email:</strong>
        spiceverse@gmail.com
      </div>

  

    </section>
  </div>
    </>
  )
}

export default Contact
