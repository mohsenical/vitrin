import React from 'react'

function Brand({ src }) {
    return (
        <div className="flex justify-center items-center w-22 h-22 sm:w-28 sm:h-28 md:w-40 md:h-40  rounded-full overflow-hidden">
            <img src={src} alt="Brand" className="object-contain object-center" />
        </div>
    )
}

export default Brand
