import { Plus } from 'lucide-react'
import './App.css'
import Banner from './component/banner/Banner'
import NavBar from './component/navbar/NavBar'
import { Suspense, useState } from 'react'
import Products from './component/products/Products'
import StartedWay from './component/StartedWay/StartedWay'
import PricingCard from './component/PricingCard/PricingCard'
import Footer from './component/footer/Footer'



const fetchProducts = async () => {
  const res = await fetch('/product.json');
  return res.json();
}

const fetchPriceCard = async () => {
  const res = await fetch('/plan.json');
  return res.json();
}


function App() {

  const [cart, setCart] = useState([])
  const [price, setPrice] = useState(0)

  const promiseProduct = fetchProducts();
  const promisePriceCard = fetchPriceCard();

  return (
    <>
      <section>
        <NavBar cart={cart} />
        <hr className='line border border-gray-400 opacity-20' />
      </section>
      <section className='banner'>
        <Banner />
      </section>
      <section className='min-h-50 mt-15 bg-linear-to-r from-[#4F39F6] to-[#9514FA] px-6 lg:px-50 py-15'>
        <div className='flex lg:py-15 justify-between item-center lg:px-30'>
          <div className='flex flex-col gap-4 justify-center items-center'>
            <h1 className='text-white text-4xl lg:text-6xl font-bold text-center'>50K+</h1>
            <p className='text-white text-xl sm:text-2xl font-medium opacity-80 text-center' >Active User</p>
          </div>
          <div className="divider divider-horizontal text-white before:bg-white after:bg-white opacity-30"></div>

          <div className='flex flex-col gap-4 justify-center items-center'>
            <h1 className='text-white text-4xl lg:text-6xl font-bold text-center'>200+</h1>
            <p className='text-white text-xl sm:text-2xl font-medium opacity-80 text-center'>Premium Tools</p>
          </div>
          <div className="divider divider-horizontal text-white before:bg-white after:bg-white opacity-30"></div>
          <div className='flex flex-col gap-4 justify-center items-center'>
            <h1 className='text-white text-4xl lg:text-6xl font-bold text-center'>4.9</h1>
            <p className='text-white text-xl sm:text-2xl font-medium opacity-80 text-center'>Rating</p>
          </div>
        </div>
      </section>
      <section className='my-30 mx-auto space-y-4'>
        <h2 className='text-center text-4xl sm:text-5xl font-extrabold text-[#101727]'>Premium Digital Tools</h2>
        <p className='text-[16px] text-center font-normal text-[#627382]'>Choose from our curated collection of premium digital products designed <br />to boost your productivity and creativity.</p>
        <div className='px-6 md:px-15 lg:px-40 mt-10 mx-auto'>
          <Suspense fallback={
            <div className='flex justify-center items-center'>
              <span className="loading loading-spinner loading-xl"></span>
            </div>
          }>
            <Products price={price} setPrice={setPrice} cart={cart} setCart={setCart} promiseProduct={promiseProduct} ></Products>
          </Suspense>
        </div>
      </section>

      <section className='py-30 mx-auto space-y-4 bg-[#F9FAFC]'>
        <h2 className='text-center text-4xl sm:text-5xl font-extrabold text-[#101727]'>Get Started In 3 Steps</h2>
        <p className='text-[16px] text-center font-normal text-[#627382]'>Start using premium digital tools in minutes, not hours.</p>
        <div className='px-6 md:px-15 lg:px-40 mt-10 mx-auto'>
          <StartedWay></StartedWay>
        </div>
      </section>
      <section className='py-30 mx-auto space-y-4 '>
        <h2 className='text-center text-4xl sm:text-5xl font-extrabold text-[#040914]'>Simple, Transparent Pricing</h2>
        <p className='text-[16px] text-center font-normal text-[#627382]'>Start using premium digital tools in minutes, not hours.</p>
        <div className='px-6 md:px-15 lg:px-40 mt-10 mx-auto'>
          <Suspense fallback={
            <div className='flex justify-center items-center'>
              <span className="loading loading-spinner loading-xl"></span>
            </div>
          }>
            <PricingCard promisePriceCard={promisePriceCard}></PricingCard>
          </Suspense>
        </div>

      </section>
      <section className='py-30 mx-auto space-y-10 bg-linear-to-r from-[#4F39F6] to-[#9514FA]'>
        <div className='flex flex-col gap-4'>
          <h2 className='text-center text-4xl sm:text-5xl font-extrabold text-white'>Ready to Transform Your Workflow?</h2>
          <p className='text-[16px] text-center font-normal text-white'>Join thousands of professionals who are already using Digitools to work smarter.<br />Start y our free trial today.</p>
        </div>
        <div className='flex flex-col gap-4'>
          <div className='flex justify-center items-center gap-4'>
            <button className='btn bg-white font-semibold rounded-full  text-[#9514FA]'>Get Started</button>
            <button className='btn btn-outline font-semibold rounded-full text-white'>View Pricing</button>
          </div>
          <p className='text-[16px] text-center font-normal text-white'>14-day free trial • No credit card required • Cancel anytime</p>
        </div>

      </section>
      <section className='py-30 mx-auto space-y-10 bg-[#101727]'>
        <Footer/>

      </section>
    </>
  )
}

export default App
