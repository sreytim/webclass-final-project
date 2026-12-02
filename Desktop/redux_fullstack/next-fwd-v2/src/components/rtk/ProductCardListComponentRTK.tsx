
'use client'

import { removeFromCart } from '@/redux/features/cart/cartSlice';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import React from 'react'

export default function ProductCartListComponentRTK() {

    // Get dispatch to send actions to Redux
    const dispatch = useAppDispatch();

    // Get shopping cart data from Redux store
    const cart = useAppSelector((state) => state.cart);

    return (
        <section className="w-[600px] h-[700px] relative bg-white dark:bg-[#0A2025]">
            <div className="bg-white flex flex-col h-full absolute right-0 p-10 w-[450px]">

                <div className="flex items-center mb-3 justify-between">
                    <h2 className="text-[#191919] text-xl font-medium">
                        Shopping Cart ({cart.items.length})
                    </h2>
                </div>

                {/* Display cart products */}
                {cart.items.map(({ id, image, title, quantity, price }) => (
                    <div key={id} className="flex gap-2 mb-6 items-center">

                        <img width={120} height={100} src={image} alt={title} />

                        <div>
                            <h3 className="w-[216px] text-[#191919] text-sm">
                                {title}
                            </h3>

                            <p>
                                <span>{quantity} x </span>
                                <span className="font-semibold">
                                    ${price}
                                </span>
                            </p>
                        </div>

                        {/* Remove product from cart */}
                        <svg
                            onClick={() => dispatch(removeFromCart(id))}
                            className="cursor-pointer"
                            width={32}
                            height={32}
                            viewBox="0 0 24 24"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <circle
                                cx="12"
                                cy="12"
                                r="11"
                                stroke="#CCCCCC"
                            />
                            <path
                                d="M16 8L8 16M16 16L8 8"
                                stroke="#666666"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                            />
                        </svg>
                    </div>
                ))}

                {/* Cart summary */}
                <div className="mt-auto">
                    <div className="py-6 bg-white flex justify-between items-center">
                        <span>
                            {cart.totalQuantity} Products
                        </span>

                        <span className="font-semibold">
                            ${cart.totalAmount.toFixed(2)}
                        </span>
                    </div>
                </div>

            </div>
        </section>
    )
}
