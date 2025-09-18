import { createSlice, nanoid } from '@reduxjs/toolkit';

const todosSlice = createSlice({
    name: 'todos',
    initialState: { items: [] },
    reducers: {
        addTodo: {
            reducer(state, action) {
                state.items.push(action.payload);
            },
            // формируем объект todo заранее
            prepare(text) {
                return { payload: { id: nanoid(), text: text.trim() } };
            },
        },
    },
});

export const { addTodo } = todosSlice.actions;
export default todosSlice.reducer;

// Селекторы (удобно переиспользовать)
export const selectTodos = (s) => s.todos.items;
export const selectCount = (s) => s.todos.items.length;
