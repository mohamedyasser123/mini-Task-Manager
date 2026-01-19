import { Children, createContext, useEffect, useReducer } from "react";
import { taskReducer } from "./TaskReducer";
import { fetchTasks } from "../service/Api";

export const TaskContext = createContext();
export const TaskProvider = ({ children }) => {
    const [tasks, dispatch] = useReducer(taskReducer, []);
    useEffect(() => {
        const getTasks = async () => {
            const data = await fetchTasks();
            dispatch({ type: "SET_TASKS", payload: data })
        }
        getTasks();
    }, []);

    return (
        <TaskContext.Provider value={{ dispatch, tasks }}>
            {children}

        </TaskContext.Provider>
    )
}
