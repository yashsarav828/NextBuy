import React, { useEffect ,useState} from 'react'
import Homeitems from '../components/HomeItem'
import { useDispatch, useSelector } from 'react-redux'
import { itemsAction } from '../store/itemSlice'
import LoadingSpinner from "../components/loadingSpinner"

const Home = () => {
   
const [loading, setloading] = useState(false)
const items = useSelector(store => store.items)
console.log("ITEMS LENGTH:", items.length)
const dispatch = useDispatch()

  useEffect(() => {
    
  async function fetchdata() {
      setloading(true)
      const res = await fetch("https://next-buy-backend.onrender.com/items");
      const items = await res.json();
      dispatch(itemsAction.addInitialItems(items.items));
      setloading(false)
      
  }
    fetchdata()
  }, [])

  if (loading) return <LoadingSpinner />;
  
    return (
  <div
  className="
    grid gap-4 place-items-center

    w-full mx-auto my-10
    sm:w-[95%] sm:grid-cols-2
    lg:w-[90%] lg:grid-cols-3
    xl:grid-cols-4
  "
>



   {items.map(item => (
  <Homeitems item={item} key={item.id} />
))}</div>
  )
}

export default Home