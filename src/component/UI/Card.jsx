import { Check } from 'lucide-react';
import React, { useState } from 'react';
import { toast } from 'react-toastify';

const Card = ({product, cart, setCart, price, setPrice,}) => {

    const [isSelected, setIsSelected]= useState(false)

    const handleToAddCart = ()=>{
       setCart([...cart, product])
       setPrice(price + product.price)
       setIsSelected(true)
       toast.success(`${product.name} is selected`)
    }

    return (
        <div className="card w-96 bg-base-100 shadow-sm h-full grow rounded-2xl">
            <div className="card-body gap-4">
                <div className='flex justify-between items-start'>
                    <div className='px-2 py-2 inline-flex bg-white rounded-full border-2 border-gray-200'><img src={product.icon} alt={product.name} /></div>
                    <span className="badge text-[14px] badge-warning rounded-full">{product.tag}</span>
                </div>
                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-bold">{product.name}</h2>
                    <p>{product.description}</p>
                    <span className="text-xl">${product.price}/{product.period}</span>
                </div>
                <ul className="flex flex-col text-xs">
                    <li className='flex gap-2'>
                        <Check className='text-[#30B868]'/>
                        <span className='text-[16px] font-medium text-[#627382]'>{product.features[0]}</span>
                    </li>
                    <li className='flex gap-2'>
                        <Check className='text-[#30B868]'/>
                        <span className='text-[16px] font-medium text-[#627382]' >{product.features[1]}</span>
                    </li>
                    <li className='flex gap-2'>
                        <Check className='text-[#30B868]'/>
                        <span className='text-[16px] font-medium text-[#627382]' >{product.features[2]}</span>
                    </li>
                </ul>
                <div>
                    <button onClick={handleToAddCart} className={` ${!isSelected? 'btn bg-linear-to-r from-[#4F39F6] to-[#9514FA] btn-block rounded-full text-white': 'btn btn-disabled btn-block rounded-full'}`} disabled={isSelected}>{isSelected? 'Added To Cart' : 'Buy Now'}</button>
                </div>
            </div>
        </div>
    );
};

export default Card;