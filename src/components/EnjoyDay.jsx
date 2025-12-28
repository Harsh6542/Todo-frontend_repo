import { useContext } from "react";
import styles from "./EnjoyDay.module.css"
import {TodoitemContext} from "../store/todo-items-store";
const EnjoyDay = () => {

    const contextobj = useContext(TodoitemContext);
    const todoitems = contextobj.todoitems;

    if (todoitems.length === 0) {
        return <h2 className={styles.noTask}>No Task..Enjoy Your Day</h2>
    }

}
export default EnjoyDay