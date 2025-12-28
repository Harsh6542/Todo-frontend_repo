import { createContext, useCallback, useEffect, useReducer } from "react";
import { addItemToserver, deleteFromServer, getItemFromServer, updateAtServer, editAtServer, deleteCompletedFromServer } from "../services/additemservice";

export const TodoitemContext = createContext({
    todoItems: [],
    addNewItem: () => { },
    delItem: () => { },
    markComplete: () => { },
    editItem: () => { },
    deleteCompletedItems: () => { }
});

const todoItemReducer = (currTodoItem, action) => {
    let newtodoitem = currTodoItem;
    if (action.type === "NEW_ITEM") {
        newtodoitem = [...currTodoItem, { todoname: action.payload.newitem, dueDate: action.payload.duedate, id: action.payload.id, completed: action.payload.completed, priority: action.payload.priority }];
    }
    else if (action.type === "DELETE_ITEM") {
        newtodoitem = currTodoItem.filter((item) => item.id !== action.payload.id);

    } else if (action.type === "LOAD_ITEMS") {
        const items = Array.isArray(action.payload.items) ? action.payload.items : [];
        newtodoitem = items.map((item) => ({
            todoname: item.task,
            dueDate: item.duedate,
            id: item._id,
            completed: item.iscompleted,
            priority: item.priority
        }));
    } else if (action.type === "MARK_COMPLETED") {
        newtodoitem = currTodoItem.map((item) =>
            item.id === action.payload.id ? { ...item, completed: true } : item
        );
    } else if (action.type === "EDIT_ITEM") {
        newtodoitem = currTodoItem.map((item) =>
            item.id === action.payload.id ? { ...item, todoname: action.payload.task, dueDate: action.payload.duedate, priority: action.payload.priority } : item
        );
    } else if (action.type === "DELETE_COMPLETED") {
        newtodoitem = currTodoItem.filter((item) => !item.completed);
    }
    return newtodoitem;
}

const Todoitemcintextprovider = ({ children }) => {
    // const [todoitems, settodoitems] = useState([]);
    const [todoitems, dispatchTodoItems] = useReducer(todoItemReducer, []);

    useEffect(() => {
        getItemFromServer().then(initialItems => {
            dispatchTodoItems({
                type: "LOAD_ITEMS",
                payload: {
                    items: initialItems
                }
            });
        })
    }, [])


    const addNewItem = async (newitem, duedate, priority) => {
        const item = await addItemToserver(newitem, duedate, priority);
        const newItemAction = {
            type: "NEW_ITEM",
            payload: {
                newitem: item.task,
                duedate: item.duedate,
                id: item.id,
                completed: item.completed,
                priority: item.priority
            }
        };

        dispatchTodoItems(newItemAction);

    }

    const delItem = useCallback(async (id) => {
        const delitemfromserver_id = await deleteFromServer(id);
        const deleteItemAction = {
            type: "DELETE_ITEM",
            payload: {
                id: delitemfromserver_id,

            },
        };
        dispatchTodoItems(deleteItemAction);

    }, [dispatchTodoItems]);

    const markComplete = useCallback(async (id) => {
        const updatedItem = await updateAtServer(id);
        dispatchTodoItems({
            type: "MARK_COMPLETED",
            payload: {
                id: updatedItem.id
            }
        });
    }, [dispatchTodoItems]);

    const editItem = useCallback(async (id, task, duedate, priority) => {
        const updatedItem = await editAtServer(id, task, duedate, priority);
        dispatchTodoItems({
            type: "EDIT_ITEM",
            payload: {
                id: updatedItem.id,
                task: updatedItem.task,
                duedate: updatedItem.duedate,
                priority: updatedItem.priority
            }
        });
    }, [dispatchTodoItems]);

    const deleteCompletedItems = useCallback(async () => {
        await deleteCompletedFromServer();
        dispatchTodoItems({
            type: "DELETE_COMPLETED"
        });
    }, [dispatchTodoItems]);

    return <TodoitemContext.Provider
        value={{
            todoitems: todoitems,
            addNewItem: addNewItem,
            delItem: delItem,
            markComplete: markComplete,
            editItem: editItem,
            deleteCompletedItems: deleteCompletedItems,
        }}>

        {children}
    </TodoitemContext.Provider>
}
export default Todoitemcintextprovider;
