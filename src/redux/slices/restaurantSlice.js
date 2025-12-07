import { createSlice, createSelector } from '@reduxjs/toolkit';
import { restaurants } from '../../data/mockData';

const initialState = {
    restaurants: restaurants,
    filteredRestaurants: restaurants,
    selectedTag: 'All',
    sortBy: 'rating',
    loading: false,
};

const restaurantSlice = createSlice({
    name: 'restaurants',
    initialState,
    reducers: {
        setFilteredRestaurants: (state, action) => {
            state.filteredRestaurants = action.payload;
        },
        setSelectedTag: (state, action) => {
            state.selectedTag = action.payload;
        },
        setSortBy: (state, action) => {
            state.sortBy = action.payload;
            // Apply sorting immediately
            const sorted = [...state.filteredRestaurants].sort((a, b) => {
                switch (action.payload) {
                    case 'rating':
                        return b.rating - a.rating;
                    case 'eta':
                        const getEtaNum = (eta) => parseInt(eta.split('-')[0]);
                        return getEtaNum(a.eta) - getEtaNum(b.eta);
                    case 'cost':
                        return a.costForTwo - b.costForTwo;
                    default:
                        return 0;
                }
            });
            state.filteredRestaurants = sorted;
        },
        filterByTag: (state, action) => {
            const tag = action.payload;
            state.selectedTag = tag;

            if (tag === 'All') {
                state.filteredRestaurants = state.restaurants;
            } else {
                state.filteredRestaurants = state.restaurants.filter(restaurant =>
                    restaurant.tags.includes(tag) || restaurant.cuisines.includes(tag)
                );
            }

            // Apply current sort after filtering
            restaurantSlice.caseReducers.setSortBy(state, { payload: state.sortBy });
        },
        searchRestaurants: (state, action) => {
            const searchTerm = action.payload.toLowerCase();

            if (!searchTerm) {
                state.filteredRestaurants = state.restaurants;
            } else {
                state.filteredRestaurants = state.restaurants.filter(restaurant =>
                    restaurant.name.toLowerCase().includes(searchTerm) ||
                    restaurant.tags.some(tag => tag.toLowerCase().includes(searchTerm)) ||
                    restaurant.cuisines.some(cuisine => cuisine.toLowerCase().includes(searchTerm))
                );
            }

            // Apply current sort after searching
            restaurantSlice.caseReducers.setSortBy(state, { payload: state.sortBy });
        },
    },
});

export const {
    setFilteredRestaurants,
    setSelectedTag,
    setSortBy,
    filterByTag,
    searchRestaurants,
} = restaurantSlice.actions;

export default restaurantSlice.reducer;