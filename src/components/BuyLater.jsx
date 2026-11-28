import React, { useContext } from 'react'
import MyContext from './MyContext'

const BuyLater = () => {

    const {cart}= useContext(MyContext)

  return (
    <div>
      Total Add to Cart Items: {cart}
    </div>
  )
}

export default BuyLater
