import { createContext,useContext } from "react";
export const ToDoContext=createContext({

     todos: [{
     id:1,
     todo:"todo message",
     completed:false,
    }

],
    addtodo:(todo)=>{},
    deletetodo:(id)=>{},
     edittodo:(id,todo)=>{},
     toggletodo:(id)=>{}
})


export const UseTodo=()=>{
    return useContext(ToDoContext)
 }
 export const TodoProvider=ToDoContext.Provider