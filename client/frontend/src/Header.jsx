import React from 'react'
import { Link } from 'react-router-dom'

const Header = () => {
  return (
    <div className='container'>
        <div className='left'>
           <h1>Web Development</h1>
        </div>
        <div className='right'>
            <ul>
                <li><Link to="/home">Home</Link></li>
                <li><Link to="/about">About</Link></li>
                <li>Contacts</li>
                <li>Services</li>
            </ul>
        </div>
    </div>
  )
}

export default Header