'use client'
import React from 'react'

const AboutPage: React.FC = () => {
  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold text-blue-700 mb-4">About Us</h1>
      <p className="text-lg text-gray-700 leading-7 max-w-2xl mx-auto mb-6">
        Math Academy is dedicated to providing high-quality math education for students of all levels.
        We believe anyone can learn math with the right support and methods.
      </p>

      <img
        src="/img.jpeg"
        alt="About Math Academy"
        className="mx-auto rounded-lg shadow-lg max-w-full h-50 object-cover"
      />
    </div>
  )
}

export default AboutPage
