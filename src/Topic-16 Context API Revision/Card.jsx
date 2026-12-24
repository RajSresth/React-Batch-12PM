import {useContext} from 'react'
import "./card.css"
import ProductContext from './context/ProductContext'

const Card = () => {
    const obj = useContext(ProductContext);
    // const {name,price,image} = useContext(ProductContext)
  
  return (
    <div className='card'>
        <div className='profile'>
            <img src={obj.image} alt="" />
        </div>
        <div className='info'>
            <div>{obj.name}</div>
            <div>{obj.price}</div>
        </div>
    </div>
  )
}

export default Card