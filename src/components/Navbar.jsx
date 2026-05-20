import React, { useState } from 'react'
import { AiOutlineShoppingCart } from 'react-icons/ai'
import { CiHeart, CiSearch, CiUser } from 'react-icons/ci'

const menuItems = [
  {
    label: 'MEN',
    options: ['Tshirt', 'SweatShirt', 'Shirt', 'Polo Tshirt', 'Bottom Wear'],
  },
  {
    label: 'WOMEN',
    options: ['Tshirt', 'SweatShirt', 'Shirt', 'Polo Tshirt', 'Bottom Wear'],
  },
  {
    label: 'KIDS',
    options: ['BOYS', 'GIRLS'],
  },
  {
    label: 'UNISEX',
    options: ['Tshirt', 'SweatShirt', 'Shirt', 'Polo Tshirt'],
  },
  { label: 'BLOG' },
  { label: 'ABOUT US' },
]

function Navbar() {
  const [isAccountOpen, setIsAccountOpen] = useState(false)

  return (
    <nav className='navbar' aria-label='Main navigation'>
      <a className='brand' href='/' aria-label='Pockman home'>
        <img src='/logo.png' alt='Pockman' />
      </a>

      <div className='nav-row'>
        <div className='nav-links'>
          {menuItems.map((item) => (
            item.options ? (
              <details className='nav-dropdown' key={item.label}>
                <summary>
                  {item.label}
                  <span className='chevron'>v</span>
                </summary>
                <div className='dropdown-menu'>
                  {item.options.map((option) => (
                    <a href='/' key={option}>{option}</a>
                  ))}
                </div>
              </details>
            ) : (
              <a href='/' key={item.label}>{item.label}</a>
            )
          ))}
        </div>

        <form className='search-box'>
          <input type='search' placeholder='Search for...' aria-label='Search products' />
          <button type='submit' aria-label='Search'>
            <CiSearch />
          </button>
        </form>

        <div className='nav-actions' aria-label='Store actions'>
          <div
            className='account-wrap'
            onMouseEnter={() => setIsAccountOpen(true)}
            onMouseLeave={() => setIsAccountOpen(false)}
          >
            <button
              aria-expanded={isAccountOpen}
              aria-label='Account'
              onClick={() => setIsAccountOpen((current) => !current)}
              type='button'
            >
              <CiUser />
            </button>
            {isAccountOpen && <AccountPanel />}
          </div>
          <button aria-label='Wishlist' type='button'>
            <CiHeart />
          </button>
          <button aria-label='Cart'>
            <AiOutlineShoppingCart />
          </button>
        </div>
      </div>
    </nav>
  )
}

function AccountPanel() {
  return (
    <div className='account-panel'>
      <div className='account-tabs'>
        <button className='active' type='button'>LOGIN</button>
        <button type='button'>REGISTER</button>
      </div>

      <form className='login-form'>
        <label>
          Username or email *
          <input type='text' />
        </label>

        <label>
          Password *
          <span className='password-field'>
            <input type='password' />
            <span>⊙</span>
          </span>
        </label>

        <div className='login-options'>
          <label>
            <input type='checkbox' />
            Remember Me
          </label>
          <a href='/'>Lost password?</a>
        </div>

        <button className='login-submit' type='submit'>LOG IN</button>
        <button className='login-otp' type='button'>LOGIN WITH OTP</button>

        <label>
          Phone *
          <div className='phone-row'>
            <span>🇧🇩 BD +880⌄</span>
            <input type='tel' />
          </div>
        </label>

        <button className='login-otp' type='button'>LOGIN WITH OTP</button>
        <button className='login-otp' type='button'>LOGIN WITH PASSWORD</button>
      </form>
    </div>
  )
}

export default Navbar
