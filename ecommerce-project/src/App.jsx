import { Routes, Route} from 'react-router'
import { HomePage } from './pages/home/HomePage'
import { CheckoutPage } from './pages/checkout/CheckoutPage'
import { OrdersPage } from './pages/orders/OrdersPage'
import { Tracking } from './pages/Tracking'
import { ErrorPage } from './pages/ErrorPage'
import './App.css'
import axios from 'axios'
import { useEffect, useState } from 'react'

function App() {
  const [cart, setCart]=useState([]);

  useEffect(()=>{
    const fetchAppData = async ()=>{
      const response = await axios.get('/api/cart-items?expand=product');
      setCart(response.data);
    }
    fetchAppData();
  },[])

  return (
    <Routes>
      <Route index element={<HomePage cart={cart} />} /> {/* index is same as path="/" */}
      <Route path="checkout" element={<CheckoutPage cart={cart} />} />
      <Route path="orders" element={<OrdersPage cart={cart} />} />
      <Route path="tracking" element={<Tracking />} />
      <Route path="*" element={<ErrorPage />} />
    </Routes>
  )
}

export default App
