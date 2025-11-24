import React from 'react'
import { useDispatch } from 'react-redux'
import { bagSliceAction } from '../store/bagslice'
import { MdDelete } from "react-icons/md";

const BagItem = ({ item }) => {

  const dispatch = useDispatch()

  const handleRemoveItem = () => {
    dispatch(bagSliceAction.removeFromBag(item.id))
  }

  return (

    <div className="flex bg-white border rounded-md p-3 relative shadow-sm">

      {/* IMAGE */}
      <div className="w-28 h-36 bg-[#fff2df] flex-shrink-0 rounded">
        <img
          className="w-full h-full object-cover"
          src={`https://next-buy-backend.onrender.com${item.image}`}
          alt=""
        />
      </div>

      {/* CONTENT */}
      <div className="ml-4 flex flex-col flex-grow">

        <div className="font-semibold">{item.company}</div>
        <div className="text-gray-600">{item.item_name}</div>

        <div className="mt-1 space-x-2 text-sm">
          <span className="font-bold text-gray-800">Rs {item.current_price}</span>
          <span className="line-through text-gray-500">Rs {item.original_price}</span>
          <span className="text-[#03a685]">{item.discount_percentage}% OFF</span>
        </div>

        <div className="text-sm pt-2">
          <span className="font-semibold">{item.return_period} days</span> return available
        </div>

        <div className="text-xs text-gray-700 mt-1">
          Delivery by <span className="text-[#03a685]">{item.delivery_date}</span>
        </div>

      </div>

      <MdDelete
        onClick={handleRemoveItem}
        className="absolute top-3 right-3 text-2xl cursor-pointer text-gray-600 hover:text-red-500"
      />

    </div>
  )
}

export default BagItem
