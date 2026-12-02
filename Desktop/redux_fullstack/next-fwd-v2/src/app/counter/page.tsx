'use client'
import { CounterComponent } from '@/components/counter/CounterComponent'
import CounterResult from '@/components/counter/CounterResult'
import { useAppDispatch, useAppSelector } from '@/redux/hooks'


export default function Counter() {
  // The `state` arg is correctly typed as `RootState` already
  const count = useAppSelector(state => state.counter.value)
  const dispatch = useAppDispatch()

  // omit rendering logic
  return(
    <section className='p-10 m-10 gap-4'>
        <div className='m-13 '>
            <CounterResult/>
        </div>
        <div>
            <CounterComponent/>
        </div>

    </section>
  )
}