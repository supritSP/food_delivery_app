import { useDispatch, useSelector } from 'react-redux';
import { filterByTag } from '../redux/slices/restaurantSlice';
import { tags } from '../data/mockData';

const TagFilter = () => {
    const dispatch = useDispatch();
    const selectedTag = useSelector((state) => state.restaurants.selectedTag);

    return (
        <div className="overflow-x-auto py-4">
            <div className="flex space-x-3 min-w-max">
                {tags.map((tag) => (
                    <button
                        key={tag}
                        onClick={() => dispatch(filterByTag(tag))}
                        className={`px-4 py-2 rounded-full whitespace-nowrap transition-all ${selectedTag === tag
                            ? 'bg-swiggy-orange text-white shadow-md'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                    >
                        {tag}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default TagFilter;