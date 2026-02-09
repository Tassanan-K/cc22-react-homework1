import React from 'react'

function ProductItem({products2}) {
  // console.log(products.category)
  return (
    <div className="m-8">
      <div className="shadow text-center mx-auto p-4 flex flex-col gap-4 rounded-2xl bg-blue-50 max-w-120 m-h-200">
          <img src={products2.image} className='mx-auto object-fill max-w-full max-h-60'/>
          <h1 className='text-4 font-bold bg-blue-950 text-amber-50 p-2 border-0 rounded-2xl h-15'>{products2.title}</h1>
          <div className='m-full border-2 border-blue-100 rounded-2xl'>
          <h4 className='text-16 font-bold'>Description</h4>
          <div className='line-clamp-3 hover:line-clamp-none'>
          <p>{products2.description}</p>
          </div>
          </div>
          <p className="text-gray-600">Price : {products2.price}</p>
          <p><button className='p-2 bg-black text-white cursor-pointer w-30 rounded-4xl'>Add to Cart</button></p>
      </div>
    </div>
  )
}

export default ProductItem