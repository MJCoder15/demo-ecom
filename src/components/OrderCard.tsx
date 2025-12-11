import type { Order } from "../data"

export const OrderCard = ({ order }: { order: Order }) => {

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(price)
    }

    const statusColors = {
        Delivered: 'bg-green-100 text-green-700',
        Processing: 'bg-yellow-100 text-yellow-700',
        Shipped: 'bg-blue-100 text-blue-700',
    }
    return (
        <>
            <div className="bg-white mt-2 rounded-lg shadow-sm border border-gray-100 p-4 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-2">
                    <div className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                        Order ID: {order.id}
                    </div>
                    <div className="text-xs text-gray-500">
                        {order.date}
                    </div>
                </div>

                <div className="flex justify-between items-center">
                    <div>
                        <h4 className="font-medium text-gray-900 text-lg">{order.productName}</h4>
                        <span className="text-lg font-bold text-gray-900 mt-1 block">
                            {formatPrice(order.price)}
                        </span>
                    </div>

                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${statusColors[order.status]}`}>
                        {order.status}
                    </span>
                </div>
            </div>
        </>
    )
}
