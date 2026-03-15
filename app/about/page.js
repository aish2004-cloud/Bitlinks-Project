import React from 'react'

const About = () => {
  return (
    <div className='min-h-screen bg-gray-50 py-16 px-6'>
        <div className='max-w-4xl mx-auto text-center'>
            <h1 className='text-4xl font-bold text-fuchsia-700 mb-6'>
                About BitLinks
            </h1>
            <p className='text-gray-600 text-lg mb-6'>
                BitLinks is a simple and powerful URL shortener built to make link
                sharing fast and easy. We do not track users or ask for unneccessary 
                login details.
            </p>
            <p className='text-gray-600 text-lg mb-6'>
                Our goal is to provide a claen, secure and reliable link shortening Service for
                everyone.
            </p>
            <div className='mt-8'>
            <h2 className='text-2xl font-semibold text-fuchsia-600 mb-4'>
               Why Choose Us?
            </h2>
            <ul className='space-y-3 text-gray-600'>
                <li>✓ No login required</li>
                <li>✓ Fast link generation</li>
                <li>✓ Simple and clean interface</li>
                <li>✓ Free to use</li>
            </ul>
            </div>
        </div>
      
    </div>
  )
}

export default About
