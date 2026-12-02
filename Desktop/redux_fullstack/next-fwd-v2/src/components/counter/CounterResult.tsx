'use client'
import { useAppSelector } from '@/redux/hooks'
import React from 'react'

export default function CounterResult() {
      const count = useAppSelector(state => state.counter.value) //catch value of the updated state
  return (
    <h1 className='text-2xl font-bold'>
        Counter: {count}
    </h1>
  )
}
