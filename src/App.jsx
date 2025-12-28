import AppName from "./components/AppName";
import AddTodo from "./components/AddTodo";
import TodoItems from "./components/TodoItems";
import Todoitemcintextprovider from "./store/todo-items-store";
import "./App.css";

function App() {
  return (
    <Todoitemcintextprovider>
      <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 py-10 px-4 font-sans">
        <div className="max-w-4xl mx-auto bg-white/90 backdrop-blur-lg rounded-2xl shadow-2xl overflow-hidden p-6 md:p-10 border border-white/20">
          <AppName />
          <AddTodo />
          <div className="mt-8">
            <TodoItems />
          </div>
        </div>
      </div>
    </Todoitemcintextprovider>
  );
}
export default App;