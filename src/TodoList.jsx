import React, { useState } from 'react';

const TodoList = () => {
    const [todos, setTodos] = useState([]);
    const [inputValue, setInputValue] = useState('');
    const [filter, setFilter] = useState('all');

    const addTodo = (e) => {
        e.preventDefault();
        if (inputValue.trim()) {
            const newTodo = {
                id: Date.now(),
                text: inputValue,
                completed: false,
                createdAt: new Date().toISOString()
            };
            setTodos([...todos, newTodo]);
            setInputValue('');
        }
    };

    const toggleTodo = (id) => {
        setTodos(todos.map(todo =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        ));
    };

    const deleteTodo = (id) => {
        setTodos(todos.filter(todo => todo.id !== id));
    };

    const clearCompleted = () => {
        setTodos(todos.filter(todo => !todo.completed));
    };

    const filteredTodos = todos.filter(todo => {
        if (filter === 'active') return !todo.completed;
        if (filter === 'completed') return todo.completed;
        return true;
    });

    const remainingCount = todos.filter(todo => !todo.completed).length;

    return (
        <div className="max-w-md mx-auto my-10 p-6 bg-white rounded-lg shadow-md">
            <h1 className="text-3xl font-bold text-center text-indigo-600 mb-6">Todo List</h1>

            {/* Input and Add Button */}
            <form onSubmit={addTodo} className="flex mb-6">
                <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    placeholder="What needs to be done?"
                />
                <button
                    type="submit"
                    className="px-4 py-2 bg-indigo-600 text-white rounded-r-lg hover:bg-indigo-700 transition-colors"
                >
                    Add
                </button>
            </form>

            {/* Filter Buttons */}
            <div className="mb-4 flex space-x-2">
                <button
                    onClick={() => setFilter('all')}
                    className={`px-3 py-1 rounded ${filter === 'all' ? 'bg-indigo-600 text-white' : 'bg-gray-200'}`}
                >
                    All
                </button>
                <button
                    onClick={() => setFilter('active')}
                    className={`px-3 py-1 rounded ${filter === 'active' ? 'bg-indigo-600 text-white' : 'bg-gray-200'}`}
                >
                    Active
                </button>
                <button
                    onClick={() => setFilter('completed')}
                    className={`px-3 py-1 rounded ${filter === 'completed' ? 'bg-indigo-600 text-white' : 'bg-gray-200'}`}
                >
                    Completed
                </button>
            </div>

            {/* Todo List */}
            <ul className="space-y-2">
                {filteredTodos.length ? (
                    filteredTodos.map(todo => (
                        <li
                            key={todo.id}
                            className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50"
                        >
                            <div className="flex items-center">
                                <input
                                    type="checkbox"
                                    checked={todo.completed}
                                    onChange={() => toggleTodo(todo.id)}
                                    className="h-5 w-5 text-indigo-600 rounded focus:ring-indigo-500 mr-3"
                                />
                                <span
                                    className={`${todo.completed ? 'line-through text-gray-400' : 'text-gray-800'}`}
                                >
                                    {todo.text}
                                </span>
                            </div>
                            <button
                                onClick={() => deleteTodo(todo.id)}
                                className="text-red-500 hover:text-red-700"
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-5 w-5"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3m-4 0h14"
                                    />
                                </svg>
                            </button>
                        </li>
                    ))
                ) : (
                    <p className="text-center text-gray-500 py-4">No tasks found</p>
                )}
            </ul>

            {/* Footer */}
            {todos.length > 0 && (
                <div className="mt-4 flex justify-between items-center text-sm text-gray-500">
                    <span>{remainingCount} {remainingCount === 1 ? 'item' : 'items'} left</span>
                    <button
                        onClick={clearCompleted}
                        className="text-indigo-600 hover:text-indigo-800"
                    >
                        Clear completed
                    </button>
                </div>
            )}
        </div>
    );
};

export default TodoList;

