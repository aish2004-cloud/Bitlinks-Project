import Image from "next/image";
import { Poppins } from "next/font/google";
import Link from "next/link";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"], 
  variable: "--font-poppins",

});

export default function Home() {
  return (
    <main className="bg-fuchsia-100">
      <section className="grid grid-cols-2 h-[50vh]">
        <div className=" flex flex-col gap-4 items-center justify-center">
          <p className={`text-3xl font-bold ${poppins.className}`}>
          The best URL shortener in the Market
          </p>
          <p className="px-45 text-center">
            We are the most straightfoward URL Shortener in the World. Most of the url 
            shortener will track you or ask you to give your details for login. We 
            understand your needs and hence we have created this URL shortener.  
            </p>
            <div className="flex gap-3 justify-start">
             <Link href="/shorten"><button className='bg-fuchsia-500 rounded-lg shadow-lg p-3 py-1 font-bold text-white'>Try Now</button></Link>
             <Link href="/github"><button className='bg-fuchsia-500 rounded-lg shadow-lg p-3 py-1 font-bold text-white'>Github</button></Link>
         </div>
        </div>
        <div className=" flex justify-start relative">
          <Image className="mix-blend-darken" alt="an Image of a vector" src={"/vector.png"} fill={true}/>

        </div>
        
      </section>
    </main>
  );
}