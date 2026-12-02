'use client'
import React, { useState } from 'react'


import { decrement, increment } from '@/redux/features/counter/counterSlice'
import { useAppDispatch, useAppSelector } from '@/redux/hooks'


export function CounterComponent() {
  // The `state` arg is correctly typed as `RootState` already
  const dispatch = useAppDispatch()

  // omit rendering logic

  return(
    <section  className='flex gap-4 mt-10'>
        <button className='bg-red-400 text-white border-red-300 border p-3 rounded-2xl'  onClick={()=>dispatch(decrement())}>
            - Decrement
        </button>
        <button className='bg-green-700 text-white border-green-500 border p-3 rounded-2xl'  onClick={()=>dispatch(increment())}>
            + Increment
        </button>
    </section>
  )
}