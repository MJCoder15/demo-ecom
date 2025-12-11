import { useNavigate } from "react-router"
import { customers } from "../data"

const CustomerList = () => {
  const navigate = useNavigate()
  return (
    <>
      <div className="max-w-6xl mx-auto p-4">
        
        <h2 className="text-xl font-semibold mb-4 text-gray-800">Top Customers</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {customers.map((c) => (
            <div
              key={c.id}
              onClick={() => navigate(`/customer/${c.id}`)}
              className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer border border-gray-100 flex items-center space-x-4"
            >
              <img
                src={c.avatar}
                alt={c.name}
                className="w-12 h-12 rounded-full object-cover border border-gray-200"
              />
              <div>
                <h3 className="font-semibold text-gray-900">{c.name}</h3>
                <p className="text-sm text-gray-500">{c.email}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

export default CustomerList