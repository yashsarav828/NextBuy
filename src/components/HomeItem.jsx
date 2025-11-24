import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { bagSliceAction } from '../store/bagslice';
import { GrAddCircle } from "react-icons/gr";
import { AiFillDelete } from "react-icons/ai";

const Homeitems = ({ item }) => {

  const bagItems =useSelector(store=> store.bag);
  const element = bagItems.indexOf(item.id) >=  0;
  console.log(item.id,element)
  const dispatch = useDispatch()

  const handleAddToBag = ()=>{
      dispatch(bagSliceAction.addToBag(item.id))
  }

  const handleToRemove= ()=>{
    dispatch(bagSliceAction.removeFromBag(item.id))
  }

  return (
    <div className="w-[250px] m-[10px]">
      <img className="w-full" src={`https://next-buy-backend.onrender.com${item.image}`} alt="item image" />

      <div className="text-xs font-bold">
        {item.rating.stars} ⭐ | {item.rating.count}
      </div>

      <div className="mt-[15px] text-base font-bold leading-none text-[#282c3f] mb-[6px] overflow-hidden overflow-ellipsis whitespace-nowrap">
        {item.company}
      </div>

      <div className="text-[#535766] text-sm leading-none mb-0 mt-0 overflow-hidden overflow-ellipsis whitespace-nowrap font-normal">
        {item.items_name}
      </div>

      <div className="mt-[10px] text-sm leading-4 text-[#282c3f] whitespace-nowrap">
        <span className="text-sm font-bold text-[#282c3f]">
          Rs {item.current_price}
        </span>
        <span className="line-through text-[#7e818c] font-normal ml-[5px] text-xs">
          Rs {item.original_price}
        </span>
        <span className="text-[#ff905a] font-normal text-xs ml-[5px]">
          ({item.discount_percentage}% OFF)
        </span>
      </div>
       
       {element?<button className="mt-2 text-lg w-full bg-red-600 border-none py-[5px] px-4 rounded-[10px] cursor-pointer flex items-center justify-center gap-1 " onClick={handleToRemove} >
        <AiFillDelete /> Remove
      </button>:<button className="mt-2 text-lg w-full bg-green-600 border-none py-[5px] px-4 rounded-[10px] flex items-center justify-center gap-1 cursor-pointer" onClick={handleAddToBag}>
        <GrAddCircle />   Add to Bag
      </button>}
      
       
      
      
    </div>
  )
}

export default Homeitems