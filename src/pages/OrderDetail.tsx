import { useParams, useNavigate } from "react-router"
import { orders } from "../data"
import { ArrowLeft } from "lucide-react"

const OrderDetail = () => {
    const { id } = useParams()
    const navigate = useNavigate()
    const order = orders.find((o) => o.id === id)

    if (!order) return <div className="max-w-6xl mx-auto p-4">Order not found</div>

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(price)
    }

    const statusColors = {
        Delivered: 'bg-green-100 text-green-700',
        Processing: 'bg-yellow-100 text-yellow-700',
        Shipped: 'bg-blue-100 text-blue-700',
    }

    return (
        <div className="max-w-6xl mx-auto p-4 md:p-6">

            {/* Main Product Card */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 md:p-8">
                    {/* Product Image Section */}
                    <div className="flex items-center justify-center bg-gray-50 rounded-lg p-4">
                        <img
                            src={order.imageUrl}
                            alt={order.productName}
                            className="w-full max-w-md h-auto object-contain rounded-lg"
                        />
                    </div>

                    {/* Product Details Section */}
                    <div className="flex flex-col">

                        <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                            Order ID: {order.id}
                        </div>


                        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                            {order.productName}
                        </h1>


                        <div className="mb-4">
                            <span className="text-3xl md:text-4xl font-bold text-gray-900">
                                {formatPrice(order.price)}
                            </span>
                        </div>

                        
                        <div className="mb-6">
                            <span className={`inline-block px-4 py-2 rounded-full text-sm font-bold uppercase ${statusColors[order.status]}`}>
                                {order.status}
                            </span>
                        </div>

                        
                        <div className="mb-6 pb-6 border-b border-gray-200">
                            <div className="text-sm text-gray-600 mb-1">Order Date</div>
                            <div className="text-base font-medium text-gray-900">{order.date}</div>
                        </div>

                        <div className="mb-6">
                            <h3 className="text-sm font-semibold text-gray-700 mb-2">Order Information</h3>
                            <ul className="space-y-2 text-sm text-gray-600">
                                <li className="flex items-center">
                                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                                    Order placed on {order.date}
                                </li>
                                <li className="flex items-center">
                                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                                    Status: {order.status}
                                </li>
                                <li>
                                    {/* Product Description Section */}
                                    <div className="border-t border-gray-200 p-6 md:p-8 bg-gray-50">
                                        <h2 className="text-xl font-bold text-gray-900 mb-4">Product Description</h2>
                                        <p className="text-gray-700 leading-relaxed text-base">
                                            {order.productDescription}
                                        </p>
                                    </div>
                                </li>
                            </ul>

                            <button
                                onClick={() => navigate('/orders')}
                                className="mt-2 mx-auto flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
                            >
                                <ArrowLeft size={20} />
                                <span className="text-sm font-medium">Back to Orders</span>
                            </button>
                        </div>
                    </div>
                </div>



            </div>
        </div>
    )
}

export default OrderDetail