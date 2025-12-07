import { Plus, Minus, Leaf } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { addItem, removeItem } from '../redux/slices/cartSlice';
import { useSelector } from 'react-redux';

const MenuItem = ({ item }) => {
    const dispatch = useDispatch();
    const cartItems = useSelector((state) => state.cart.items);
    const cartItem = cartItems.find(i => i.id === item.id);
    const quantity = cartItem ? cartItem.quantity : 0;

    return (
        <div className="flex items-center justify-between p-4 border-b border-gray-100 hover:bg-gray-50 transition-colors">
            <div className="flex-1">
                <div className="flex items-start">
                    {/* Veg/Non-Veg Indicator */}
                    <div className={`w-4 h-4 border-2 rounded-sm mr-3 mt-1 ${item.isVeg
                        ? 'border-green-600 text-green-600'
                        : 'border-red-600 text-red-600'
                        }`}>
                        {item.isVeg && <div className="w-2 h-2 bg-green-600 rounded-sm m-auto" />}
                        {!item.isVeg && <div className="w-2 h-2 bg-red-600 rounded-sm m-auto" />}
                    </div>

                    <div className="flex-1">
                        <h4 className="font-semibold text-gray-900">{item.name}</h4>
                        <p className="text-gray-600 text-sm mt-1">₹{item.price}</p>
                        <p className="text-gray-500 text-sm mt-2">{item.description}</p>
                    </div>
                </div>
            </div>

            <div className="flex items-center space-x-4">
                {/* Item Image */}
                <div className="relative w-24 h-24 rounded-lg overflow-hidden">
                    <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                    />

                    {/* Add to Cart Button */}
                    {quantity === 0 ? (
                        <button
                            onClick={() => dispatch(addItem(item))}
                            className="absolute bottom-2 left-1/2 transform -translate-x-1/2 bg-white text-swiggy-orange font-bold px-4 py-1 rounded-lg shadow-md hover:shadow-lg transition-shadow"
                        >
                            ADD
                        </button>
                    ) : (
                        <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 bg-swiggy-orange text-white px-3 py-1 rounded-lg shadow-md flex items-center space-x-3">
                            <button
                                onClick={() => dispatch(removeItem(item.id))}
                                className="hover:bg-orange-600 rounded p-1"
                            >
                                <Minus className="w-4 h-4" />
                            </button>
                            <span className="font-bold">{quantity}</span>
                            <button
                                onClick={() => dispatch(addItem(item))}
                                className="hover:bg-orange-600 rounded p-1"
                            >
                                <Plus className="w-4 h-4" />
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default MenuItem;