import { createSlice } from '@reduxjs/toolkit';

const searchSlice = createSlice({
    name: 'search',
    initialState: {
        searchTerm: '',
        isSearching: false,
    },
    reducers: {
        setSearchTerm: (state, action) => {
            state.searchTerm = action.payload;
        },
        setIsSearching: (state, action) => {
            state.isSearching = action.payload;
        },
    },
});

export const { setSearchTerm, setIsSearching } = searchSlice.actions;
export default searchSlice.reducer;