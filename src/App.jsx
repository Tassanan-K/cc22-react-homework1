import React, { useState, useEffect } from 'react'
import ProductItem from './components/ProductItem'
import ProductList from './components/ProductList'

function App() {
  const [products, setProducts] = useState([])
  // const [products2, setProducts2] = useState([])
  const [isLoading, setIsloading] = useState(true)
    // console.log(category)
  const productCat = products.map(item => item.category)
  const productCat2 = [...new Set(productCat)]
  // console.log(products2)
  // console.log(productCat2)

  useEffect (() => {
    hdlFetch()
  },[])
  // console.log('use effect')
  
  const hdlFetch = () => {
    fetch('https://fakestoreapi.com/products')
    .then((resp) => resp.json())
    .then((data) => {
      // console.log(data),
      setProducts(data)
      setIsloading(false)
    })
  }
  
  const hdlClick = (evt) => {
    // const  products2 = [...products]
    // console.log(products2)
    const result = products.filter(item => item.category === evt.target.textContent)
    console.log('result', result)
    setProducts(result)
  }
  
  const hdlClickAll = () => {
    setProducts()
  }


  return (
    <div>
      <h1 className='text-2xl m-4 text-center'>Product Fetch and Filter</h1>
      <hr />
      <h3 className='m-4 text-center'>Current Category : All , Amount : {products.length}</h3>

      <div className='flex justify-center gap-8'>
        {productCat2.map((item) => 
        <ProductList key={item.id} btnName={item} hdlClick={hdlClick}/>
      )}
      <button className='border w-40 h-10 rounded-2xl bg-blue-950 text-amber-50 mt-3' onClick={hdlClickAll}>Show all products</button>
      </div>

      <div>
        {isLoading ? <p>Loading...</p> : products.map(item => <ProductItem key={item.id} products={item}/>)}
      </div>

      {/* <div className=''>
          {products.map((item) => 
      <ProductItem key={item.id} products={item}/>
      )}
      </div> */}
    </div>
  )
}

export default App