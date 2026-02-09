import React from 'react'

function ProductList({ btnName, hdlClick }) {
    // console.log(btnName)
    return (
        <div>
            <div>
                <button className='border w-40 h-10 rounded-2xl bg-blue-950 text-amber-50 mt-3' onClick={hdlClick}>
                    {btnName}
                </button>
            </div>
        </div>
    )
}



export default ProductList