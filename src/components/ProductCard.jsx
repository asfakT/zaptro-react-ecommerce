import React from 'react'
import { IoCartOutline } from 'react-icons/io5';
import { useNavigate } from 'react-router-dom';
// import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {

    const navigate = useNavigate();

    const { addToCart, cartItem } = useCart()
    console.log(cartItem);

    return (
        <div className='border relative border-gray-100 rounded-2xl cursor-pointer hover:scale-105 hover:shadow-2xl transition-all p-2 h-max'>
            <div onClick={() => navigate(`/products/${product.id}`)}>
                <img src={product.image} alt="" className='bg-gray-100 aspect-square' />
                <h1 className='line-clamp-2 p-1 font-semibold'>{product.title}</h1>
                <p className='my-1 text-lg text-gray-800 font-bold'>${product.price}</p>
            </div>
            <div className='flex gap-4 mt-4'>
                <button onClick={() => addToCart(product)} className='px-6 flex gap-2 py-2 text-lg bg-red-500 text-white rounded-md'><IoCartOutline className='w-6 h-6' /> Add to Cart</button>
            </div>        
        </div>
    )
}

export default ProductCard