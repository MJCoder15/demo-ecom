// import { useState } from 'react'
import { Routes, Route } from 'react-router'
import './App.css'
import Navbar from './components/Navbar'
import CustomerList from './pages/CustomerList'
import OrdersPage from './pages/OrdersPage'
import CustomerDetail from './pages/CustomerDetail'
import OrderDetail from './pages/OrderDetail'


function App() {

  return (
    <>
      <div className="min-h-screen  bg-gray-50 flex flex-col font-sans">
        <Navbar />
        <div className="flex-1">
          <Routes>
            <Route path="/" element={<CustomerList />} />
            <Route path="/customer/:id" element={<CustomerDetail />} />
            <Route path="/orders" element={<OrdersPage />} />
            <Route path="/order/:id" element={<OrderDetail />} />

          </Routes>
        </div>
      </div>
    </>
  )
}

export default App
