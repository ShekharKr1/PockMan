import React from 'react'

function Footer() {
  return (
    <footer className='footer'>
      <div className='footer-inner'>
        <div className='footer-brand'>
          <img src='/Footer Pockman.png' alt='Pockman' />
        </div>

        <div className='footer-column'>
          <h3>USEFUL LINKS</h3>
          <a href='/'>About us</a>
          <a href='/'>Contact us</a>
          <a href='/'>Shop</a>
        </div>

        <div className='footer-column'>
          <h3>TERMS AND CONDITIONS</h3>
          <a href='/'>Privacy & Cookie policy</a>
          <a href='/'>Terms of use</a>
          <a href='/'>Shipping & Return Policy</a>
        </div>

        <div className='footer-column'>
          <h3>GET IN TOUCH</h3>
          <p>+91 9971 874 676</p>
          <p>support@pockman.in</p>
          <p>Mon - Fri 10am to 5pm</p>
        </div>

        <div className='social-row' aria-label='Social links'>
          <a className='facebook' href='/' aria-label='Facebook'>f</a>
          <a className='youtube' href='/' aria-label='YouTube'>▶</a>
          <a className='instagram' href='/' aria-label='Instagram'>◎</a>
        </div>
      </div>

      <p className='copyright'>© 2025 www.pockman.in. All rights reserved.</p>
    </footer>
  )
}

export default Footer
