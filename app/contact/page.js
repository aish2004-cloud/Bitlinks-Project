import React from 'react'

const Contact = () => {
  return (
    <div className='min-h-screen bg-gray-50 py-16 px-6'>
      <div className='max-w-3xl mx-auto bg-white shadow-lg rounded-xl p-8'>
        <h1 className='text-3xl font-bold text-fuchsia-700 mb-6 text-center'>
            Contact Us
        </h1>
        <form className='space-y-6'>
         <div>
            <label className='block mb-2 font-medium'>
                Full Name
            </label>
            <input type='text' placeholder='Enter your name' className='w-full border border-gray-300 rounded-lg p-3
            focus:outline-none focus:ring-2 focus:ring-fuchsia-500'/>
         </div>
         <div>
           <label className='block mb-2 font-medium'>
             Email
            </label>
            <input type='email' placeholder='Enter your email' className='w-full border border-gray-300 rounded-lg p-3
            focus:outline-none focus:ring-2 focus:ring-fuchsia-500'/>
         </div>
         <div>
             <label className='block mb-2 font-medium'>
                Message
            </label>
            <textarea rows="4" placeholder='Write your message....' className='w-full border border-gray-300 rounded-lg p-3
            focus:outline-none focus:ring-2 focus:ring-fuchsia-500'></textarea>
            <button className='w-full bg-fuchsia-600 text-white py-3 rounded-lg hover:bg-fuchsia-700 transition font-bold'>
                Send Message
            </button>
         </div>
        </form>
      </div>
    </div>
  )
}

export default Contact
