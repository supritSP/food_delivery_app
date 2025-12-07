import { useDispatch, useSelector } from 'react-redux';
import { setSortBy } from '../redux/slices/restaurantSlice';
import { Filter } from 'lucide-react';

const SortFilter = () => {
    const dispatch = useDispatch();
    const sortBy = useSelector((state) => state.restaurants.sortBy);

    return (
        <div className="flex items-center justify-between mb-6 p-4 bg-white rounded-lg shadow-sm">
            <div className="flex items-center space-x-2">
                <Filter className="w-5 h-5 text-gray-600" />
                <span className="font-semibold text-gray-700">Sort By:</span>
            </div>
            <div className="flex space-x-3">
                {[
                    { value: 'rating', label: 'Rating: High to Low' },
                    { value: 'eta', label: 'Delivery Time' },
                    { value: 'cost', label: 'Cost: Low to High' },
                ].map((option) => (
                    <button
                        key={option.value}
                        onClick={() => dispatch(setSortBy(option.value))}
                        className={`px-4 py-2 rounded-lg transition-colors ${sortBy === option.value
                            ? 'bg-swiggy-orange text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                    >
                        {option.label}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default SortFilter;