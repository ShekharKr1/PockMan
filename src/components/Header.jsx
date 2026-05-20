import React from 'react'

function Header() {
  return (
    <header className='site-header'>
      <div className='discount-strip'>
        <p>GET FLAT DISCOUNT ON ALL AVAILABLE ITEMS <button>Dismiss</button></p>
        <p>GET FLAT DISCOUNT ON ALL AVAILABLE ITEMS <button>Dismiss</button></p>
      </div>

      <div className='dispatch-strip'>
        <span>3-Day Dispatch</span>
        <span aria-hidden='true'>--</span>
      </div>
    </header>
  )
}

export default Header
