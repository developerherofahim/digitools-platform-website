import { ShoppingCart } from 'lucide-react';
import React from 'react';

const NavBar = ({cart}) => {
    return (
        <div className="navbar px-6 lg:px-40">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex="-1"
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                        <li><a>Item 1</a></li>
                        <li>
                            <a>Parent</a>
                            <ul className="p-2">
                                <li><a>Submenu 1</a></li>
                                <li><a>Submenu 2</a></li>
                            </ul>
                        </li>
                        <li><a>Item 3</a></li>
                    </ul>
                </div>
                <h2 className='font-bold text-3xl bg-linear-to-r from-[#4F39F6] to-[#9514FA] bg-clip-text text-transparent'>DigiTools</h2>
            </div>
            <div className="navbar-center hidden xl:flex">
                <ul className='flex gap-6'>
                    <li><a href="/products">Products</a></li>
                    <li><a href="/features">Features</a></li>
                    <li><a href="/pricing">Pricing</a></li>
                    <li><a href="/testimonial">Testimonials</a></li>
                    <li><a href="/faq">FAQ</a></li>
                </ul>
            </div>
            <div className="navbar-end flex gap-6">
                <div className='flex gap-1 justify-center items-center btn btn-ghost'><ShoppingCart/> ({cart.length})</div>
                <a href='/login'>Login</a>
                <a href='/get-started' className="btn text-white hidden sm:flex bg-linear-to-r from-[#4F39F6] to-[#9514FA] rounded-full">Get Started</a>
            </div>
        </div>
    );
};

export default NavBar;