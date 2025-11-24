import React from 'react'
import { useSelector } from 'react-redux';

const Bagsummary = () => {

  const bagItemId = useSelector(store => store.bag);
  const Items = useSelector(store => store.items)
  const finalItems = Items.filter(item => bagItemId.includes(item.id));

  const totalItem = bagItemId.length;
  const CONVENIENCE_FEES = 99;
  
  let totalMRP = 0;
  let totalDiscount = 0;

  finalItems.forEach(item => {
    totalMRP += item.original_price;
    totalDiscount += item.original_price - item.current_price;
  });

  let finalPayment = totalMRP - totalDiscount + CONVENIENCE_FEES;

  return (
    <div className="bg-white border rounded-md p-5 shadow-sm text-sm">

      <div className="font-bold text-gray-600 mb-4">
        PRICE DETAILS ({totalItem} Items)
      </div>

      <div className="space-y-3">

        <div className="flex justify-between">
          <span>Total MRP</span>
          <span>₹{totalMRP}</span>
        </div>

        <div className="flex justify-between">
          <span>Discount on MRP</span>
          <span className="text-green-600">-₹{totalDiscount}</span>
        </div>

        <div className="flex justify-between">
          <span>Convenience Fee</span>
          <span>₹{CONVENIENCE_FEES}</span>
        </div>

      </div>

      <hr className="my-4" />

      <div className="flex justify-between font-bold text-base">
        <span>Total Amount</span>
        <span>₹{finalPayment}</span>
      </div>

      <button className="w-full mt-5 bg-[#ff3f6c] text-white py-3 rounded-sm font-semibold tracking-wide">
        PLACE ORDER
      </button>

    </div>
  )
}

export default Bagsummary
