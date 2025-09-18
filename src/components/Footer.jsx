import { useSelector } from 'react-redux';
import { selectCount } from '../features/todosSlice.js';

export default function Footer() {
    const count = useSelector(selectCount);
    return <footer className="footer">Всего: {count}</footer>;
}
