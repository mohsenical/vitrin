import React from 'react'

function EmptyBasket() {
    return (
        <div className='flex flex-col justify-center items-center gap-y-2 w-full py-8'>
            <img src='/Images/Basket/hand-basket.svg' className='w-[120px] h-[120px]' />
            <span className='text-[20px] font-bold text-gray-800'>سبد خرید شما خالی است!</span>
        </div>
    )
}

export default EmptyBasket
