import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './routes/App.jsx'
import {RouterProvider, createBrowserRouter} from 'react-router-dom'
import Home from './routes/home.jsx'
import Bag from './routes/Bag.jsx'
import {Provider} from 'react-redux'
import store from './store/index.js'

const router = createBrowserRouter([{
  path: "/",
  element: <App/>,
  children:[{
    path: '/NextBuy',
    element: <Home/>,
  },
{
 path: '/bag',
    element: <Bag/>, 
}]
}])

createRoot(document.getElementById('root')).render(
  
    <Provider store= {store}>
    <RouterProvider router={router}/>
    </Provider>
  
)
