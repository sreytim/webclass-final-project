
'use client'

// Import the correct custom hook
import { useGetSingleProductByIdQuery } from '@/redux/services/ecommerce'
import React from 'react'

// Define the type of the component's props
type ProductIdType = {
    id: number;
}

export default function SingleProductCardComponent({ id }: ProductIdType) {

    const { data, isLoading, isError } = useGetSingleProductByIdQuery(id);

    if (isLoading) return <p>Loading...</p>;

    if (isError) return <p>Something went wrong!</p>;

    return (
        <div>
            ProductID: {id}
            <br />
            Product Title: {data?.title}
        </div>
    )
}
