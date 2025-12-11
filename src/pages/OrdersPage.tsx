import { orders } from "../data"
import { OrderCard } from "../components/OrderCard"
import { Link } from "react-router"
import { useNavigate } from "react-router"
import { ArrowLeft } from "lucide-react"

const OrdersPage = () => {
    const navigate = useNavigate()
    return (
        <>
            <div className="max-w-4xl mx-auto p-4">
                <h2 className="text-xl font-semibold mb-4 text-gray-800">All Orders</h2>
                <button 
                onClick={() => navigate('/')} 
                className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition">
                    Back to Customers
                    <ArrowLeft className="mx-auto" size={20} />
                </button>
                <div className="space-y-3">
                    {orders.map(order => (
                        <Link to={`/order/${order.id}`} key={order.id}>    
                            <OrderCard key={order.id} order={order}  />
                        </Link>
                    ))}
                </div>
            </div>
        </>
    )
}

export default OrdersPage