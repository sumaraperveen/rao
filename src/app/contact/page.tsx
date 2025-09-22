'use client'
import React from 'react'

const ContactPage: React.FC = () => {
  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold text-blue-700 mb-4">Contact Us</h1>
      <p className="text-lg text-gray-700 leading-7 max-w-2xl mx-auto mb-6">
        Have questions? Reach out to us via email or visit our academy in person.
        We are always here to help you succeed in mathematics.
      </p>

      <img
        src="/my.jpeg"
        alt="Contact Math Academy"
        className="mx-auto rounded-lg shadow-lg max-w-full h-50 object-cover"
      />
    </div>
  )
}

export default ContactPage
