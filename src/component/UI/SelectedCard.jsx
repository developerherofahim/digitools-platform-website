import React from 'react';
import { toast } from 'react-toastify';

const SelectedCard = ({ singleCart, cart, setCart }) => {

    const handleDeleteSelectedCard=(singleCart)=>{
        console.log(singleCart)

        const filteredCard= cart.filter((SelectedCart) => SelectedCart.name !== singleCart.name);
        setCart(filteredCard);
        toast(`${singleCart.name} is removed from Cart`)
    }

    return (
        <>
            <div className='flex justify-between items-center p-5 bg-white shadow-sm rounded-xl'>
                <div className='flex gap-4 items-center'>
                    <div className='w-12 h-12 object-contain p-2 flex justify-center items-center bg-white rounded-full border-2 border-gray-200'><img className='w-10 h-10 object-contain' src={singleCart.icon} alt={singleCart.name} /></div>
                    <div className='flex flex-col gap-2'>
                        <h3 className='text-[20px] font-bold'>{singleCart.name}</h3>
                        <span className="text-xl">${singleCart.price}</span>
                    </div>
                </div>
                <div>
                    <button onClick={()=>handleDeleteSelectedCard(singleCart)} className='btn btn-ghost rounded-full'>Remove</button>
                </div>
            </div>

        </>
    )
};

export default SelectedCard;