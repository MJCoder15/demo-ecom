import { ShoppingBag } from "lucide-react"
import { Link } from "react-router"

const Navbar = () => {
    return (
        <>
            <nav className="bg-blue-600 text-white shadow-md sticky top-0 z-50">
                <div className=" mx-auto px-4 py-3 flex justify-between items-center">
                    <Link to="/" className="text-xl font-bold italic tracking-wide">
                        <ShoppingBag size={24} strokeWidth={2} />
                    </Link>
                    <div className="flex space-x-6 font-medium">
                        {/* <Link to="/" className="hover:text-gray-200 transition">Customers</Link> */}
                        <Link to="/orders" className="hover:text-gray-200 transition">Orders</Link>
                    </div>
                </div>
            </nav>
        </>
    )
}

export default Navbar