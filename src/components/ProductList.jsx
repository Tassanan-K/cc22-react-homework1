import React from 'react'

function ProductList({ productCat2, hdlClick, hdlClickAll }) {
    // console.log(btnName)
    return (
        <div>
            <div>
                {productCat2.map(item => <button className='border w-40 h-10 rounded-2xl bg-blue-950 text-amber-50 m-3 ' onClick={hdlClick}>{item}</button>)}

                <button className='border w-40 h-10 rounded-2xl bg-blue-950 text-amber-50 mt-3' onClick={hdlClickAll}>Show all products</button>
            </div>

        </div>
    )
}



export default ProductList