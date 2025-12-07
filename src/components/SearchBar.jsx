import { useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { searchRestaurants } from '../redux/slices/restaurantSlice';
import { useDebounce } from '../hooks/useDebounce';

const SearchBar = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const dispatch = useDispatch();

    // Debounce search term with 300ms delay
    const debouncedSearchTerm = useDebounce(searchTerm, 300);

    useEffect(() => {
        dispatch(searchRestaurants(debouncedSearchTerm));
    }, [debouncedSearchTerm, dispatch]);

    return (
        <div className="relative max-w-2xl mx-auto mb-8">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
                type="text"
                placeholder="Search restaurants by name, cuisine, or dish..."
                className="w-full pl-12 pr-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-swiggy-orange focus:border-transparent shadow-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
            {searchTerm && (
                <button
                    onClick={() => setSearchTerm('')}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                    Clear
                </button>
            )}
        </div>
    );
};

export default SearchBar;