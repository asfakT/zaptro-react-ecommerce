import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Breadcrums from '../components/Breadcrums';
import Loading from "../assets/Loading4.webm";
import { useCart } from '../context/CartContext';
import { IoCartOutline } from 'react-icons/io5';

const SingleProduct = () => {
    const { id } = useParams();
    const [singleProduct, setSingleProduct] = useState(null);
    const { addToCart } = useCart()

    const getSingleProduct = async () => {
        try {
            const res = await axios.get(
                `https://fakestoreapi.com/products/${id}`
            );
            setSingleProduct(res.data);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        getSingleProduct();
    }, [id]);

    const originalPrice = singleProduct
        ? Math.round(singleProduct.price * 1.2)
        : 0;

    return (
        <div>
            {singleProduct ? (
                <div className='px-4 pb-4 md:px-0'>
                    <Breadcrums title={singleProduct.title} />

                    <div className='max-w-6xl mx-auto md:p-6 grid grid-cols-1 md:grid-cols-2 gap-10'>
                        <div>
                            <img
                                src={singleProduct.image}
                                alt={singleProduct.title}
                                className='rounded-2xl w-full object-cover'
                            />
                        </div>

                        <div className='flex flex-col gap-6'>
                            <h1 className='md:text-3xl text-xl font-bold'>
                                {singleProduct.title}
                            </h1>

                            <p className='text-gray-700'>
                                {singleProduct.category.toUpperCase()}
                            </p>

                            <p className='text-xl text-red-500 font-bold'>
                                ${singleProduct.price}
                                <span className='line-through text-gray-500 ml-3'>
                                    ${originalPrice}
                                </span>
                            </p>

                            <p className='text-gray-600'>
                                {singleProduct.description}
                            </p>

                            <div className='flex items-center gap-4'>
                                <label>Quantity:</label>
                                <input
                                    type="number"
                                    min={1}
                                    defaultValue={1}
                                    className='w-20 border rounded px-3 py-1'
                                />
                            </div>

                            <div className='flex gap-4 mt-4'>
                                <button onClick={() => addToCart(singleProduct)}
                                    className='px-6 flex gap-2 py-2 text-lg bg-red-500 text-white rounded-md'>
                                    <IoCartOutline className='w-6 h-6' /> Add to Cart</button>
                            </div>
                        </div>
                    </div>
                </div>
            ) : (
                <div className='flex items-center justify-center h-screen'>
                    <video muted autoPlay loop>
                        <source src={Loading} type='video/webm' />
                    </video>
                </div>
            )}
        </div>
    );
};

export default SingleProduct;
