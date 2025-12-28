import { useContext, useRef } from "react";
import { TodoitemContext } from "../store/todo-items-store";

function AddTodo() {
  const { addNewItem } = useContext(TodoitemContext);
  const todoNameElement = useRef();
  const dueDateElement = useRef();
  const priorityElement = useRef();

  const handleNewItem = (event) => {
    event.preventDefault();
    const todoName = todoNameElement.current.value;
    const dueDate = dueDateElement.current.value;
    const priority = priorityElement.current.value;
    if (todoName && dueDate) {
      addNewItem(todoName, dueDate, priority);
      todoNameElement.current.value = "";
      dueDateElement.current.value = "";
      priorityElement.current.value = "Low";
    }
  };

  return (
    <form onSubmit={handleNewItem} className="grid grid-cols-1 md:grid-cols-[1fr_auto_auto_auto] gap-4 mb-8 items-end bg-indigo-50 p-5 rounded-2xl shadow-inner border border-indigo-100">
      <div className="w-full">
        <label htmlFor="todo" className="block text-xs font-bold text-indigo-500 uppercase tracking-wider mb-1 ml-1">Task</label>
        <input
          id="todo"
          type="text"
          ref={todoNameElement}
          placeholder="What needs to be done?"
          className="w-full px-5 py-3 bg-white border-0 rounded-xl shadow-sm text-gray-700 placeholder-gray-400 focus:ring-4 focus:ring-indigo-200 focus:outline-none transition-all font-medium"
        />
      </div>
      <div className="w-full md:w-48">
        <label htmlFor="date" className="block text-xs font-bold text-indigo-500 uppercase tracking-wider mb-1 ml-1">Due Date</label>
        <input
          id="date"
          type="date"
          ref={dueDateElement}
          className="w-full px-5 py-3 bg-white border-0 rounded-xl shadow-sm text-gray-700 focus:ring-4 focus:ring-indigo-200 focus:outline-none transition-all font-medium cursor-pointer"
        />
      </div>
      <div className="w-full md:w-32">
        <label htmlFor="priority" className="block text-xs font-bold text-indigo-500 uppercase tracking-wider mb-1 ml-1">Priority</label>
        <select
          id="priority"
          ref={priorityElement}
          className="w-full px-5 py-3 bg-white border-0 rounded-xl shadow-sm text-gray-700 focus:ring-4 focus:ring-indigo-200 focus:outline-none transition-all font-medium cursor-pointer"
        >
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>
      </div>
      <div>
        <button
          type="submit"
          className="w-full md:w-auto bg-gradient-to-r from-green-400 to-emerald-500 hover:from-green-500 hover:to-emerald-600 text-white font-bold py-3 px-8 rounded-xl shadow-lg shadow-green-200 transition-all duration-200 ease-in-out transform hover:-translate-y-1 active:scale-95"
        >
          Add
        </button>
      </div>
    </form>
  );
}
export default AddTodo;