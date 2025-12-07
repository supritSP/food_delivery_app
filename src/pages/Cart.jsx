import { useSelector, useDispatch } from 'react-redux';
import { ShoppingCart, Trash2, Plus, Minus, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { addItem, removeItem, clearItem, clearCart } from '../redux/slices/cartSlice';

const Cart = () => {
    const dispatch = useDispatch();
    const { items, subtotal, deliveryFee, tax, total } = useSelector((state) => state.cart);

    if (items.length === 0) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <ShoppingCart className="w-24 h-24 text-gray-300 mx-auto mb-6" />
                    <h2 className="text-2xl font-bold text-gray-700 mb-2">Your cart is empty</h2>
                    <p className="text-gray-500 mb-6">Add delicious food from restaurants to get started!</p>
                    <Link
                        to="/"
                        className="inline-flex items-center px-6 py-3 bg-swiggy-orange text-white rounded-lg font-semibold hover:bg-orange-600 transition-colors"
                    >
                        <ArrowLeft className="w-5 h-5 mr-2" />
                        Explore Restaurants
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="container mx-auto px-4 py-8">
                <div className="max-w-6xl mx-auto">
                    <div className="flex items-center justify-between mb-8">
                        <h1 className="text-3xl font-bold text-gray-900">Your Cart ({items.length} items)</h1>
                        <button
                            onClick={() => dispatch(clearCart())}
                            className="text-red-600 hover:text-red-700 font-semibold flex items-center"
                        >
                            <Trash2 className="w-5 h-5 mr-2" />
                            Clear Cart
                        </button>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Cart Items */}
                        <div className="lg:col-span-2 space-y-4">
                            {items.map((item) => (
                                <div key={item.id} className="bg-white rounded-xl shadow-sm p-6">
                                    <div className="flex items-start">
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            className="w-24 h-24 rounded-lg object-cover"
                                        />

                                        <div className="flex-1 ml-6">
                                            <div className="flex justify-between">
                                                <div>
                                                    <h3 className="text-lg font-semibold text-gray-900">{item.name}</h3>
                                                    <p className="text-gray-600 text-sm mt-1">{item.description}</p>
                                                    <p className="text-swiggy-orange font-bold text-lg mt-2">₹{item.price}</p>
                                                </div>

                                                <button
                                                    onClick={() => dispatch(clearItem(item.id))}
                                                    className="text-gray-400 hover:text-red-600"
                                                >
                                                    <Trash2 className="w-5 h-5" />
                                                </button>
                                            </div>

                                            <div className="flex items-center justify-between mt-4">
                                                <div className={`w-5 h-5 border-2 rounded-sm ${item.isVeg
                                                    ? 'border-green-600'
                                                    : 'border-red-600'
                                                    }`}>
                                                    {item.isVeg && <div className="w-3 h-3 bg-green-600 rounded-sm m-auto" />}
                                                    {!item.isVeg && <div className="w-3 h-3 bg-red-600 rounded-sm m-auto" />}
                                                </div>

                                                <div className="flex items-center space-x-4">
                                                    <button
                                                        onClick={() => dispatch(removeItem(item.id))}
                                                        className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100"
                                                    >
                                                        <Minus className="w-4 h-4" />
                                                    </button>
                                                    <span className="text-lg font-bold text-gray-900">{item.quantity}</span>
                                                    <button
                                                        onClick={() => dispatch(addItem(item))}
                                                        className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100"
                                                    >
                                                        <Plus className="w-4 h-4" />
                                                    </button>
                                                </div>

                                                <div className="text-lg font-bold text-gray-900">
                                                    ₹{item.price * item.quantity}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Order Summary */}
                        <div className="lg:col-span-1">
                            <div className="bg-white rounded-xl shadow-sm p-6 sticky top-24">
                                <h2 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>

                                <div className="space-y-4">
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Subtotal</span>
                                        <span className="font-semibold">₹{subtotal}</span>
                                    </div>

                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Delivery Fee</span>
                                        <span className={`font-semibold ${deliveryFee === 0 ? 'text-green-600' : ''}`}>
                                            {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
                                        </span>
                                    </div>

                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Tax (5%)</span>
                                        <span className="font-semibold">₹{tax.toFixed(2)}</span>
                                    </div>

                                    <div className="border-t border-gray-200 pt-4">
                                        <div className="flex justify-between text-lg font-bold text-gray-900">
                                            <span>Total</span>
                                            <span>₹{total.toFixed(2)}</span>
                                        </div>
                                    </div>

                                    <div className="pt-4">
                                        <p className="text-green-600 text-sm mb-4">
                                            {total > 300
                                                ? '🎉 Yay! You get FREE delivery!'
                                                : `Add ₹${(301 - subtotal).toFixed(0)} more for FREE delivery!`}
                                        </p>

                                        <button className="w-full py-3 bg-swiggy-orange text-white rounded-lg font-bold hover:bg-orange-600 transition-colors">
                                            Proceed to Checkout
                                        </button>

                                        <Link
                                            to="/"
                                            className="w-full mt-3 py-3 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors flex items-center justify-center"
                                        >
                                            <ArrowLeft className="w-5 h-5 mr-2" />
                                            Continue Shopping
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;