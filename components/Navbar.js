import Link from 'next/link'
import React from 'react'


const Navbar = () => {
  return (
    <nav className='h-18 bg-fuchsia-700 flex justify-between px-3 items-center text-white'>
       <div className='logo font-bold text-lg'>
          <Link href="/"><li>BitLinks</li></Link>
        </div>
        <ul className='flex justify-center gap-4 items-center'>
          <Link href="/"><li>Home</li></Link>
          <Link href="/about"><li>About</li></Link>
          <Link href="/shorten"><li>Shorten</li></Link>
          <Link href="/contact"><li>Contact Us</li></Link>
          <li className='flex gap-3'>
         <Link href="/shorten"><button className='bg-fuchsia-500 rounded-lg shadow-lg p-3 py-1 font-bold'>Try Now</button></Link>
         <Link href="/github"><button className='bg-fuchsia-500 rounded-lg shadow-lg p-3 py-1 font-bold'>Github</button></Link>
            </li>
        </ul>
    </nav>
 
  )
}

export default Navbar
