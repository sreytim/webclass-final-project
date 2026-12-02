import SingleProductCardComponent from '@/components/rtk/SingleProductCardComponent';
import React from 'react'


export default async function SingleProductPage({
    params
}: {
    params: Promise<{ id: string }>
}) {

    // Extract id from URL parameters
    const { id } = await params;

    return (
        <SingleProductCardComponent id={Number(id)} />
    )
}