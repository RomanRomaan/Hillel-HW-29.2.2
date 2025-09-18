import AddTodo from './components/AddTodo.jsx';
import TodoList from './components/TodoList.jsx';
import Footer from './components/Footer.jsx';
import './index.css';

export default function App() {
  return (
    <div className="card">
      <h1>TODO</h1>
      <AddTodo />
      <h2>TODOS</h2>
      <TodoList />
      <Footer />
    </div>
  );
}
