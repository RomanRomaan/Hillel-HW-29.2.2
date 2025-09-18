import { useSelector } from 'react-redux';
import { selectTodos } from '../features/todosSlice.js';

export default function TodoList() {
    const todos = useSelector(selectTodos);
    return (
        <ul className="list">
            {todos.map((t) => (
                <li key={t.id} className="item">{t.text}</li>
            ))}
        </ul>
    );
}
