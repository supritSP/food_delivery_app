import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Star, Clock, DollarSign, Tag } from 'lucide-react';
import MenuItem from '../components/MenuItem';
import { restaurants } from '../data/mockData';

const RestaurantDetails = () => {
    const { id } = useParams();
    const restaurant = restaurants.find(r => r.id === parseInt(id));

    if (!restaurant) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-gray-700">Restaurant not found</h2>
                    <p className="text-gray-500 mt-2">The restaurant you're looking for doesn't exist.</p>
                </div>
            </div>
        );
    }

    // Group menu items by category
    const menuByCategory = restaurant.menu.reduce((acc, item) => {
        if (!acc[item.category]) {
            acc[item.category] = [];
        }
        acc[item.category].push(item);
        return acc;
    }, {});

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Restaurant Header */}
            <div className="bg-white shadow-sm">
                <div className="container mx-auto px-4 py-6">
                    <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                        <img
                            src={restaurant.image}
                            alt={restaurant.name}
                            className="w-full md:w-64 h-48 md:h-48 rounded-xl object-cover"
                        />

                        <div className="flex-1">
                            <h1 className="text-3xl font-bold text-gray-900">{restaurant.name}</h1>
                            <p className="text-gray-600 mt-2">{restaurant.cuisines.join(', ')}</p>

                            <div className="flex flex-wrap gap-4 mt-4">
                                <div className="flex items-center space-x-2">
                                    <div className="flex items-center bg-green-600 text-white px-3 py-1 rounded-lg">
                                        <Star className="w-4 h-4 mr-1 fill-current" />
                                        <span className="font-bold">{restaurant.rating}</span>
                                    </div>
                                    <span className="text-gray-600">Ratings</span>
                                </div>

                                <div className="flex items-center space-x-2">
                                    <Clock className="w-5 h-5 text-gray-600" />
                                    <span className="text-gray-900 font-semibold">{restaurant.eta}</span>
                                    <span className="text-gray-600">Delivery Time</span>
                                </div>

                                <div className="flex items-center space-x-2">
                                    <DollarSign className="w-5 h-5 text-gray-600" />
                                    <span className="text-gray-900 font-semibold">₹{restaurant.costForTwo}</span>
                                    <span className="text-gray-600">Cost for two</span>
                                </div>
                            </div>

                            {restaurant.offer && (
                                <div className="mt-4 p-3 bg-orange-50 border border-orange-200 rounded-lg">
                                    <p className="text-swiggy-orange font-semibold">🎁 {restaurant.offer}</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Menu */}
            <div className="container mx-auto px-4 py-8">
                <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-sm overflow-hidden">
                    <div className="p-6 border-b border-gray-100">
                        <h2 className="text-2xl font-bold text-gray-900">Menu</h2>
                        <p className="text-gray-600 mt-1">
                            {restaurant.menu.length} items • {Object.keys(menuByCategory).length} categories
                        </p>
                    </div>

                    {Object.entries(menuByCategory).map(([category, items]) => (
                        <div key={category} className="border-b border-gray-100 last:border-b-0">
                            <div className="p-6 bg-gray-50">
                                <h3 className="text-xl font-bold text-gray-900">{category}</h3>
                                <p className="text-gray-600 mt-1">{items.length} items</p>
                            </div>

                            <div>
                                {items.map((item) => (
                                    <MenuItem key={item.id} item={item} />
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default RestaurantDetails;