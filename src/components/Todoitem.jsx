import { useContext, useState, useRef } from "react";
import { TodoitemContext } from "../store/todo-items-store";

function TodoItem({ todoName, todoDate, id, completed, priority }) {
  const { delItem, markComplete, editItem } = useContext(TodoitemContext);
  const [isEditing, setIsEditing] = useState(false);
  const todoNameInput = useRef();
  const dueDateInput = useRef();
  const priorityInput = useRef();

  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete the task: "${todoName}"?`)) {
      delItem(id);
    }
  };

  const handleSave = () => {
    const newTask = todoNameInput.current.value;
    const newDate = dueDateInput.current.value;
    const newPriority = priorityInput.current.value;
    if (newTask && newDate) {
      editItem(id, newTask, newDate, newPriority);
      setIsEditing(false);
    }
  };

  if (isEditing) {
    return (
      <div className="grid grid-cols-[1fr_auto_auto_auto_auto] gap-4 items-center p-4 rounded-xl border shadow-sm bg-indigo-50 border-indigo-200">
        <input
          ref={todoNameInput}
          defaultValue={todoName}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <input
          ref={dueDateInput}
          type="date"
          defaultValue={todoDate ? new Date(todoDate).toISOString().split('T')[0] : ''}
          className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <select
          ref={priorityInput}
          defaultValue={priority || 'Low'}
          className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>
        <button onClick={handleSave} className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-lg shadow-md transition-all">
          Save
        </button>
        <button onClick={() => setIsEditing(false)} className="bg-gray-400 hover:bg-gray-500 text-white font-bold py-2 px-4 rounded-lg shadow-md transition-all">
          Cancel
        </button>
      </div>
    );
  }

  const getPriorityColor = (p) => {
    if (p === 'High') return 'bg-red-100 text-red-700 border-red-200';
    if (p === 'Medium') return 'bg-yellow-100 text-yellow-700 border-yellow-200';
    return 'bg-green-100 text-green-700 border-green-200';
  };

  const isOverdue = !completed && new Date(todoDate) < new Date().setHours(0, 0, 0, 0);

  return (
    <div className={`grid grid-cols-[1fr_auto_auto_auto_auto_auto] gap-4 items-center p-4 rounded-xl border shadow-sm transition-all duration-300 ${completed ? 'bg-gray-50 border-gray-200 opacity-75' : 'bg-gradient-to-r from-purple-50 to-pink-50 border-purple-100 hover:shadow-md hover:scale-[1.01]'}`}>
      <div className={`text-gray-800 font-bold text-lg truncate pl-2 ${completed ? 'line-through text-gray-400' : ''}`}>
        {todoName}
      </div>
      <div className={`text-sm font-semibold px-4 py-2 rounded-lg shadow-sm border whitespace-nowrap ${completed ? 'bg-gray-100 text-gray-400 border-gray-200' : isOverdue ? 'bg-red-100 text-red-600 border-red-200' : 'text-purple-600 bg-white border-purple-100'}`}>
        {new Date(todoDate).toLocaleDateString()}
      </div>
      <div className={`text-xs font-bold px-3 py-1 rounded-full border uppercase tracking-wide text-center ${completed ? 'bg-gray-100 text-gray-400 border-gray-200' : getPriorityColor(priority)}`}>
        {priority || 'Low'}
      </div>
      <div>
        {!completed && (
          <button
            type="button"
            onClick={() => markComplete(id)}
            className="bg-gradient-to-r from-blue-400 to-cyan-500 hover:from-blue-500 hover:to-cyan-600 text-white font-bold py-2 px-4 rounded-lg shadow-md shadow-blue-200 transition-all duration-200 ease-in-out transform hover:-translate-y-0.5 active:scale-95"
          >
            Done
          </button>
        )}
      </div>
      <div>
        {!completed && (
          <button
            type="button"
            onClick={() => setIsEditing(true)}
            className="bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-white font-bold py-2 px-4 rounded-lg shadow-md shadow-yellow-200 transition-all duration-200 ease-in-out transform hover:-translate-y-0.5 active:scale-95"
          >
            Edit
          </button>
        )}
      </div>
      <div>
        <button
          type="button"
          onClick={handleDelete}
          className={`font-bold py-2 px-6 rounded-lg shadow-md transition-all duration-200 ease-in-out transform hover:-translate-y-0.5 active:scale-95 ${completed ? 'bg-gray-300 text-white hover:bg-gray-400 shadow-none' : 'bg-gradient-to-r from-red-400 to-rose-500 hover:from-red-500 hover:to-rose-600 text-white shadow-red-200'}`}
        >
          Delete
        </button>
      </div>
    </div>
  );
}
export default TodoItem;