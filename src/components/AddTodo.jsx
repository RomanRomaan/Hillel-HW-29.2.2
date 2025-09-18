import { useDispatch } from 'react-redux';
import { useState } from 'react';
import { addTodo } from '../features/todosSlice.js';

export default function AddTodo() {
    const dispatch = useDispatch();
    const [text, setText] = useState('');

    function onSubmit(e) {
        e.preventDefault();
        const value = text.trim();
        if (!value) return;
        dispatch(addTodo(value));
        setText('');
    }

    return (
        <form onSubmit={onSubmit} className="add">
            <input
                className="input"
                placeholder="Новая задача…"
                value={text}
                onChange={(e) => setText(e.target.value)}
            />
            <button className="btn" type="submit" disabled={!text.trim()}>
                Добавить
            </button>
        </form>
    );
}
