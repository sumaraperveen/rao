'use client'
import React from 'react'

const HomePage: React.FC = () => {
  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold text-black-700 mb-4">Welcome to Math Academy</h1>
      <p className="text-lg text-blue-600 mb-8">Master math with expert guidance.</p>

      <img
        src="/math.jpeg"
        alt="Math Academy Home"
        className="mx-auto rounded-lg shadow-lg max-w-full h-50 object-cover"
      />
    </div>
  )
}

export default HomePage
