import { useContext } from "react";
import { TodoitemContext } from "../store/todo-items-store";
import TodoItem from "./TodoItem";

const TodoItems = () => {
  const { todoitems, deleteCompletedItems } = useContext(TodoitemContext);

  if (todoitems.length === 0) {
    return <p className="text-center text-gray-500 mt-10 text-lg italic">No tasks yet. Add one above!</p>
  }

  const priorityOrder = { High: 3, Medium: 2, Low: 1 };

  const sortedItems = [...todoitems].sort((a, b) => {
    if (a.completed !== b.completed) {
      return Number(a.completed) - Number(b.completed);
    }
    const priorityA = priorityOrder[a.priority] || 1;
    const priorityB = priorityOrder[b.priority] || 1;
    return priorityB - priorityA;
  });

  return (
    <div className="flex flex-col gap-3">
      {sortedItems.map((item) => (
        <TodoItem
          key={item.id}
          id={item.id}
          todoDate={item.dueDate}
          todoName={item.todoname}
          completed={item.completed}
          priority={item.priority}
        />
      ))}
      {todoitems.some(item => item.completed) && (
        <div className="flex justify-end mt-4">
          <button
            onClick={deleteCompletedItems}
            className="bg-red-100 hover:bg-red-200 text-red-600 font-bold py-2 px-4 rounded-lg transition-colors text-sm shadow-sm"
          >
            Clear Completed
          </button>
        </div>
      )}
    </div>
  );
};
export default TodoItems;