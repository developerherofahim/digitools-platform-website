import React, { useState } from 'react';
import AllProduct from './AllProducts/AllProduct';
import CartProduct from './CartProducts/CartProduct';

const Products = ({cart, setCart, price, setPrice }) => {

    const [selectedType, setSelectedType]= useState("product")

    return (
        <>
            <div className='flex justify-center'>
                <div className='inline-flex rounded-full p-1 border border-gray-200 bg-gray-200 items-center justify-center mx-auto'>
                    <button onClick={() =>setSelectedType('product')} className={`btn ${selectedType === 'product'? 'bg-linear-to-r from-[#4F39F6] to-[#9514FA]  text-white' : 'btn-ghost text-[#25065D]'} rounded-full flex-1 p-4 font-bold`}>Products</button>
                    <button onClick={() =>setSelectedType('cart')} className={`btn ${selectedType === 'cart'? 'bg-linear-to-r from-[#4F39F6] to-[#9514FA] text-white' : 'btn-ghost text-[#25065D]'} rounded-full flex-1 p-4 font-bold`}>Cart({cart.length})</button>
                </div>
            </div>
            <div>
                {
                    selectedType === 'product'
                    ? <AllProduct  price={price} setPrice={setPrice} cart={cart} setCart={setCart} />
                    : <CartProduct price={price} setPrice={setPrice} cart={cart} setCart={setCart} />
                }
            </div>
        </>
    );
};

export default Products;