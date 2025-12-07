import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ShoppingCart, MapPin, Menu, X } from 'lucide-react';
import { useSelector } from 'react-redux';

const Navbar = () => {
    const [search, setSearch] = useState('');
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const navigate = useNavigate();
    const cartItems = useSelector((state) => state.cart.items);
    const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

    const handleSearch = (e) => {
        if (e.key === 'Enter' && search.trim()) {
            navigate(`/?search=${encodeURIComponent(search.trim())}`);
            setSearch('');
        }
    };

    return (
        <nav className="sticky top-0 z-50 bg-white shadow-md border-b border-gray-200">
            <div className="container mx-auto px-4 py-3">
                <div className="flex items-center justify-between">
                    {/* Logo and Mobile Menu Button */}
                    <div className="flex items-center space-x-4">
                        <button
                            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                        >
                            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>

                        <Link to="/" className="flex items-center space-x-2">
                            <div className="w-10 h-10 swiggy-gradient rounded-full flex items-center justify-center shadow-md">
                                <span className="text-white font-extrabold text-xl">S</span>
                            </div>
                            <span className="text-2xl font-extrabold text-gray-900 hidden md:inline swiggy-text-gradient">Swiggy</span>
                        </Link>
                    </div>

                    {/* Location - Desktop */}
                    <div className="hidden md:flex items-center space-x-2 px-4 py-2 rounded-lg border border-gray-300 bg-white">
                        <MapPin className="w-5 h-5 text-swiggy-orange flex-shrink-0" />
                        <div>
                            <p className="text-xs text-gray-500">Delivery to</p>
                            <p className="font-bold text-gray-900">Connaught Place, Delhi</p>
                        </div>
                    </div>

                    {/* Search Bar - Desktop */}
                    <div className="hidden md:block flex-1 max-w-xl mx-4">
                        <div className="relative">
                            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                            <input
                                type="text"
                                placeholder="Search for restaurants or cuisines..."
                                className="input-primary pl-12"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                onKeyDown={handleSearch}
                            />
                        </div>
                    </div>

                    {/* Cart */}
                    <Link to="/cart" className="relative">
                        <div className="flex items-center space-x-2 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors group">
                            <div className="relative">
                                <ShoppingCart className="w-6 h-6 text-gray-700 group-hover:text-swiggy-orange transition-colors" />
                                {itemCount > 0 && (
                                    <span className="absolute -top-2 -right-2 bg-swiggy-orange text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center shadow-sm">
                                        {itemCount}
                                    </span>
                                )}
                            </div>
                            <span className="font-bold text-gray-900 hidden md:inline">Cart</span>
                        </div>
                    </Link>
                </div>

                {/* Mobile Search Bar */}
                <div className="mt-3 md:hidden">
                    <div className="relative">
                        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <input
                            type="text"
                            placeholder="Search restaurants..."
                            className="input-primary pl-12"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            onKeyDown={handleSearch}
                        />
                    </div>
                </div>

                {/* Mobile Menu */}
                {isMenuOpen && (
                    <div className="md:hidden mt-3 pt-3 border-t border-gray-200">
                        <div className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-gray-50 mb-3">
                            <MapPin className="w-5 h-5 text-swiggy-orange flex-shrink-0" />
                            <div>
                                <p className="text-xs text-gray-500">Delivery to</p>
                                <p className="font-bold text-gray-900">Connaught Place, Delhi</p>
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Link
                                to="/"
                                className="block px-4 py-3 rounded-lg hover:bg-gray-50 font-medium text-gray-700"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                🏠 Home
                            </Link>
                            <Link
                                to="/cart"
                                className="block px-4 py-3 rounded-lg hover:bg-gray-50 font-medium text-gray-700"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                🛒 Cart ({itemCount})
                            </Link>
                            <button className="block w-full text-left px-4 py-3 rounded-lg hover:bg-gray-50 font-medium text-gray-700">
                                👤 Account
                            </button>
                            <button className="block w-full text-left px-4 py-3 rounded-lg hover:bg-gray-50 font-medium text-gray-700">
                                ❓ Help
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;