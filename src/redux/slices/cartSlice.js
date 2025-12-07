import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    items: [],
    total: 0,
    deliveryFee: 0,
};

const calculateTotal = (items) => {
    const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const deliveryFee = subtotal > 0 ? (subtotal > 300 ? 0 : 30) : 0;
    const tax = subtotal * 0.05;
    const total = subtotal + deliveryFee + tax;

    return { subtotal, deliveryFee, tax, total };
};

const cartSlice = createSlice({
    name: 'cart',
    initialState: {
        ...initialState,
        ...calculateTotal([])
    },
    reducers: {
        addItem: (state, action) => {
            const item = action.payload;
            const existingItem = state.items.find(i => i.id === item.id);

            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                state.items.push({ ...item, quantity: 1 });
            }

            const totals = calculateTotal(state.items);
            Object.assign(state, totals);
        },
        removeItem: (state, action) => {
            const itemId = action.payload;
            const existingItem = state.items.find(i => i.id === itemId);

            if (existingItem && existingItem.quantity > 1) {
                existingItem.quantity -= 1;
            } else {
                state.items = state.items.filter(i => i.id !== itemId);
            }

            const totals = calculateTotal(state.items);
            Object.assign(state, totals);
        },
        clearItem: (state, action) => {
            const itemId = action.payload;
            state.items = state.items.filter(i => i.id !== itemId);

            const totals = calculateTotal(state.items);
            Object.assign(state, totals);
        },
        clearCart: (state) => {
            state.items = [];
            Object.assign(state, initialState);
        },
    },
});

export const { addItem, removeItem, clearItem, clearCart } = cartSlice.actions;
export default cartSlice.reducer;