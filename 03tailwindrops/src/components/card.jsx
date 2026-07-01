import React from 'react'

function Card({ username = "Guest User", btnText = "Read More" }) {
  return (
    
    <div className="relative h-[400px] w-[300px] min-h-[400px] min-w-[300px] rounded-md overflow-hidden m-4 shadow-lg bg-gray-800">
      
    
      <img
        src="https://picsum.photos"
        alt={username}
        className="absolute inset-0 z-0 h-full w-full object-cover"
        onError={(e) => {
          console.log(;
        }}
      />
      
      {}
      <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent z-10"></div>
      
      {}
      <div className="absolute bottom-4 left-4 text-left z-20">
        <h1 className="text-lg font-semibold text-white">{username}</h1>
        <p className="mt-2 text-sm text-gray-300">
          Lorem ipsum dolor sit amet consectetur adipisicing elit.
        </p>
        <button className="mt-2 inline-flex cursor-pointer items-center text-sm font-semibold text-white bg-black/50 px-3 py-1.5 rounded transition hover:bg-black/70">
          {btnText} →
        </button>
      </div>
    </div>
  )
}

export default Card
