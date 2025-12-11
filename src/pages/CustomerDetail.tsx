import { useParams } from "react-router"
import { customers, orders } from "../data"
import { OrderCard } from "../components/OrderCard"
import { ArrowLeft } from "lucide-react"
import { useNavigate } from "react-router"

const CustomerDetail = () => {
    const { id } = useParams()
    const navigate = useNavigate()
    const customer = customers.find((c) => c.id === id)

    if (!customer) return <div className="max-w-6xl mx-auto p-4">Customer not found</div>

    const customerOrders = orders.filter((o) => o.customerId === id)

    return (
        <>
            <div className="max-w-4xl mx-auto p-4">
                <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6 flex flex-col items-center text-center mb-8">
                    <img
                        src={customer.avatar}
                        alt={customer.name}
                        className="w-24 h-24 rounded-full object-cover border-4 border-blue-50 mb-4"
                    />
                    <h1 className="text-2xl font-bold text-gray-900">{customer.name}</h1>
                    <p className="text-gray-500">{customer.email}</p>
                    <p className="text-gray-500">{customer.location}</p>

                    <div className="mt-8">
                        <button onClick={() => navigate('/')} className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition">
                            Back to Customers
                            <ArrowLeft className="mx-auto" size={20} strokeWidth={2} />
                        </button>
                    </div>
                </div>

                <h3 className="text-lg font-semibold text-gray-800 mb-4">Order History</h3>

                <div className="space-y-4">
                    {customerOrders.length > 0 ? (
                        customerOrders.map(order => (
                            <OrderCard key={order.id} order={order} />
                        ))
                    ) : (
                        <p className="text-gray-500">No orders placed yet.</p>
                    )}
                </div>


            </div>
        </>
    )
}
export default CustomerDetail