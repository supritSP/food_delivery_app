import { useSelector } from 'react-redux';
import RestaurantCard from '../components/RestaurantCard';
import SearchBar from '../components/SearchBar';
import TagFilter from '../components/TagFilter';
import SortFilter from '../components/SortFilter';
import ShimmerUI from '../components/ShimmerUI';

const Home = () => {
    const { filteredRestaurants, loading } = useSelector((state) => state.restaurants);

    if (loading) {
        return <ShimmerUI />;
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="container mx-auto px-4 py-6">
                {/* Hero Section */}
                <div className="mb-8 text-center">
                    <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-3">
                        Craving something delicious?
                    </h1>
                    <p className="text-gray-600 text-lg">
                        Order from your favorite restaurants and get it delivered to your doorstep
                    </p>
                </div>

                {/* Search Bar */}
                <div className="mb-6">
                    <SearchBar />
                </div>

                {/* Tag Filters */}
                <div className="mb-6">
                    <TagFilter />
                </div>

                {/* Sort Filters */}
                <div className="mb-6">
                    <SortFilter />
                </div>

                {/* Restaurant Count */}
                <div className="mb-8">
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900">
                                {filteredRestaurants.length} restaurants
                            </h2>
                            <p className="text-gray-600 mt-1">
                                {filteredRestaurants.length === 0
                                    ? 'No restaurants found. Try a different search or filter.'
                                    : 'Order your favorite food from these restaurants'}
                            </p>
                        </div>
                        <div className="hidden md:block text-sm text-gray-500">
                            Sorted by: {filteredRestaurants.length > 0 ? 'Relevance' : 'None'}
                        </div>
                    </div>
                </div>

                {/* Restaurant Grid */}
                {filteredRestaurants.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {filteredRestaurants.map((restaurant) => (
                            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-16 bg-white rounded-2xl shadow-sm border border-gray-100">
                        <div className="text-8xl mb-6">🍽️</div>
                        <h3 className="text-2xl font-bold text-gray-700 mb-3">
                            No restaurants found
                        </h3>
                        <p className="text-gray-500 max-w-md mx-auto mb-8">
                            We couldn't find any restaurants matching your search. Try adjusting your filters or search for something else.
                        </p>
                        <button
                            onClick={() => window.location.reload()}
                            className="btn-primary"
                        >
                            Clear All Filters
                        </button>
                    </div>
                )}

                {/* Safety Message */}
                <div className="mt-12 pt-8 border-t border-gray-200">
                    <div className="max-w-3xl mx-auto text-center">
                        <h3 className="text-lg font-bold text-gray-900 mb-2">🍃 Safety Standards</h3>
                        <p className="text-gray-600 text-sm">
                            All restaurants follow strict safety and hygiene measures. Your food is prepared and delivered with care.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;