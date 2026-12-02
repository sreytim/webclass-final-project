import ProductCardComponent from '@/components/cart/ProductCardComponent'
import ProductCartListComponent from '@/components/cart/ProductCartListComponent'
import React from 'react'

export default function CardPage() {
  return (
    <div className='container flex gap-3 mx-auto'>
        <ProductCardComponent/>
        {/* Display the updated state */}
        <ProductCartListComponent/>
    </div>
  )
}
