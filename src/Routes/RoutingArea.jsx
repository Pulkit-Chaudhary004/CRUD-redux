import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Zepto from "../Zepto/Zepto"
import App from "../App"
import {Provider} from 'react-redux'
import store from "../Utility/Store"
import Dashboard from '../Dashboard/Dashboard'

const RoutingArea = () => {
    const ways = createBrowserRouter([
        {path:"/", element:<App />, children:[
            {path:"/", element:<Zepto /> },
            {path:"/dashboard", element:<Dashboard /> },
        ]}
    ])
  return (
   <Provider store={store}>

    <RouterProvider router={ways} />

    </Provider>
  )
}

export default RoutingArea