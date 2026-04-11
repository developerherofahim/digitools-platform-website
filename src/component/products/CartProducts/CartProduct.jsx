import React from 'react';
import SelectedCard from '../../UI/SelectedCard';

const CartProduct = ({ cart,setCart, price, setPrice }) => {

    const totalPrice = cart.reduce((total, item) => total + item.price, 0);

    return (
        <>
            {
                cart.length === 0
                    
                ? ( <div className='mt-10 py-50 bg-white shadow-sm space-y-6 flex flex-col justify-center items-center rounded-2xl'>Card is empty here</div>)
                : (
                        <div className='mt-10 p-10 bg-white shadow-sm space-y-6 flex flex-col rounded-2xl'>
                            <div >
                                <h2 className='text-2xl font-bold '>Your Cart</h2>
                            </div>

                            <div className='grid grid-cols-1 gap-4 items-center'>
                                {
                                    cart.map((singleCart, index) => {
                                        return <SelectedCard cart={cart} setCart={setCart} price={price} setPrice={setPrice} key={index} singleCart={singleCart}></SelectedCard>
                                    })
                                }
                            </div>
                            <div className='flex justify-between items-center'>
                                <span>Total</span>
                                <span>${totalPrice}</span>
                            </div>

                            <button className='btn bg-linear-to-r from-[#4F39F6] to-[#9514FA] text-white rounded-full'>Proceed To Checkout</button>

                        </div>
                    )
            }
        </>

    );
};

export default CartProduct;