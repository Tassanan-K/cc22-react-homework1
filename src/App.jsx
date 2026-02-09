import React, { useState, useEffect } from 'react'
import ProductItem from './components/ProductItem'
import ProductList from './components/ProductList'

function App() {
  const [products, setProducts] = useState([])
  const [products2, setProducts2] = useState([])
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
      setProducts2(data)
      setIsloading(false)
    })
  }
  
  const hdlClick = (evt) => {
    const  products2 = [...products]
    // console.log(products2)
    const result = products2.filter(item => item.category === evt.target.textContent)
    setProducts2(result)
    console.log(result)
  }
  
  const hdlClickAll = () => {
    setProducts2(products)
  }


  return (
    <div>
      <h1 className='text-2xl m-4 text-center'>Product Fetch and Filter</h1>
      <hr />
      <h3 className='m-4 text-center'>Current Category : All , Amount : {products2.length}</h3>

      <div className='flex justify-center'>
        <ProductList productCat2={productCat2} hdlClick={hdlClick} hdlClickAll={hdlClickAll}/>
      </div>

      <div className='flex flex-wrap justify-center'>
        {isLoading ? <p>Loading...</p> : products2.map(item => <ProductItem key={item.id} products2={item}/>)}
      </div>
    </div>
  )
}

export default App