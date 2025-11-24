import React from 'react'
import Bagsummary from '../components/bagsummary'
import BagItem from '../components/BagItem'
import { useSelector } from 'react-redux'

const Bag = () => {

  const bagItems = useSelector(store => store.bag)
  const Items = useSelector(store => store.items)
  const finalItems = Items.filter(item => bagItems.includes(item.id))

  return (
    <main className="w-full px-4 py-6">
      <div className="
        max-w-6xl mx-auto 
        grid grid-cols-1 
        lg:grid-cols-[2fr_1fr] gap-6
      ">

        {/* LEFT: ITEMS */}
        <div className="space-y-4">
          {finalItems.map(item => (
            <BagItem key={item.id} item={item} />
          ))}
        </div>

        {/* RIGHT: SUMMARY */}
        <div className="lg:sticky lg:top-4">
          <Bagsummary />
        </div>

      </div>
    </main>
  )
}

export default Bag
