import React from 'react'

function Card({ username = "Guest User", btnText = "Read More" }) {
  return (
    <div style={{ width: '300px', border: '1px solid #ccc', padding: '16px', borderRadius: '8px' }}>
    
      <img 
        src="https://unsplash.com" 
        alt={username} 
        style={{ width: '100%', height: '200px', objectFit: 'cover' }}
      />
      <h3>{username}</h3>
      <button>{btnText}</button>
    </div>
  )
}

export default Card
