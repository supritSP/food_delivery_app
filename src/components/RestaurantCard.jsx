import { Star, Clock, Tag, MapPin, IndianRupee } from 'lucide-react';
import { Link } from 'react-router-dom';

const RestaurantCard = ({ restaurant }) => {
    return (
        <Link to={`/restaurant/${restaurant.id}`} className="block h-full">
            <div className="restaurant-card">
                {/* Restaurant Image */}
                <div className="relative h-48 overflow-hidden bg-gray-200">
                    <img
                        src={restaurant.image}
                        alt={restaurant.name}
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                        onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300' viewBox='0 0 400 300'%3E%3Crect width='400' height='300' fill='%23f3f4f6'/%3E%3Ctext x='50%25' y='50%25' font-family='Inter' font-size='16' text-anchor='middle' dy='.3em' fill='%239ca3af'%3E🍕 Restaurant Image%3C/text%3E%3C/svg%3E";
                        }}
                    />
                    {restaurant.offer && (
                        <div className="absolute top-3 left-3 offer-badge">
                            {restaurant.offer.split('|')[0].trim()}
                        </div>
                    )}
                </div>

                {/* Restaurant Info */}
                <div className="p-4">
                    <div className="flex justify-between items-start mb-2">
                        <h3 className="font-bold text-lg text-gray-900 truncate pr-2">{restaurant.name}</h3>
                        <div className="rating-badge">
                            <Star className="w-3 h-3 mr-1 fill-current" />
                            <span>{restaurant.rating}</span>
                        </div>
                    </div>

                    <div className="flex items-center text-gray-600 text-sm mb-3">
                        <Clock className="w-4 h-4 mr-1 flex-shrink-0" />
                        <span className="mr-2">{restaurant.eta}</span>
                        <span className="mx-1">•</span>
                        <IndianRupee className="w-4 h-4 mr-1 flex-shrink-0" />
                        <span>₹{restaurant.costForTwo} for two</span>
                    </div>

                    {/* Cuisines */}
                    <div className="mb-3">
                        <div className="flex flex-wrap">
                            {restaurant.cuisines.map((cuisine, index) => (
                                <span key={index} className="cuisine-tag">
                                    <Tag className="w-3 h-3 mr-1" />
                                    {cuisine}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Location & Delivery */}
                    <div className="pt-3 border-t border-gray-100">
                        <div className="flex items-center text-sm text-gray-600">
                            <MapPin className="w-4 h-4 mr-1 flex-shrink-0" />
                            <span className="font-medium text-gray-900 truncate mr-2">{restaurant.location}</span>
                            <span>•</span>
                            <span className="ml-2">
                                {restaurant.deliveryFee > 0 ? (
                                    <span>Delivery: ₹{restaurant.deliveryFee}</span>
                                ) : (
                                    <span className="text-green-600 font-medium">FREE Delivery</span>
                                )}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default RestaurantCard;