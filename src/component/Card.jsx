import React from 'react'

const Card = ({productName,category, price, pImage, color1, color2, color3}) => {
  return (
    <article>
          <img className='w-[500px]'
            src={pImage}
            alt="PRODUCT-IMAGE" 
          /> 
          <div className=" mt-4 space-y-3">
            <h1 className="font-semibold text-xl">{productName}</h1>
            <span className="text-gray-400 text-sm">{category}</span>
            <p className="font-bold">{price}</p>
            <div className="space-x-2">
              <button className="rounded-md border-[.5px] border-gray-400 w-6 text-sm h-fit">
                M
              </button>
              <button className=" rounded-md border-[.5px] border-gray-400 text-sm  w-6 h-fit">
                L
              </button>
              <button className=" rounded-md border-[.5px] border-gray-400 text-sm  w-6 h-fit">
                XL
              </button>
            </div>
            <div className="space-x-2 mt">
              <button className={color1}></button>
              <button className={color2}></button>
              <button className={color3}></button>
            </div>
          </div>
          
        </article>
  )
}

export default Card;
