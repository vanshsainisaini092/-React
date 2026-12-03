import { useState,useEffect } from 'react'
import { TodoProvider } from './context'
import './App.css'
import TodoForm from './Componant/TodoForm';
import TodoItem from './Componant/TodoItem';

function App() {
  const [todos, setTodos] = useState([]);

  // for add
  const addtodo=(todo)=>{
    setTodos((prev)=>[{id:Date.now(),...todo},...prev])
  }

  // for edit 
   const edittodo=(id,todo)=>{
    setTodos((prev)=>prev.map((prevtodo)=> (prevtodo.id===id ?todo:prevtodo)))
   }

  //  for delete

  const deletetodo=(id)=>{
    setTodos((prev)=>prev.filter((prevtodo)=>prevtodo.id!==id))
  }

  // for toggle

  const toggletodo=(id)=>{
    setTodos((prev)=> prev.map((prevtodo)=>(prevtodo.id===id ? {...prevtodo,completed:!prevtodo.completed}:prevtodo)))
  }

  // used for local data upload

useEffect(()=>{
    const todos=JSON.parse(localStorage.getItem("todos"))
  
    if(todos && todos.length>0){
       setTodos(todos)
    }
  },[])

  useEffect(()=>{
    localStorage.setItem("todos",JSON.stringify(todos))
  },[todos])



  return (
    <TodoProvider value={{todos,addtodo,deletetodo,toggletodo,edittodo}}>
      <div className='bg-[#172842] min-h-screen py-7 px-9'>
        <div className='w-full max-w-2xl ms-auto shadow-md rounded-lg px-4 py-3 text-white'>

          <h1 className='text-2xl font-bold text-center mb-8 mt-2 '>Manage Your Todos</h1>
          <div className='mb-4'>
            {/* todo goes here */}
            <TodoForm/>
          </div>
          <div className='flex flex-wrap gap-y-3'>
            {/* loop and add todo here */}

{todos.map((todo)=>(
  <div key={todo.id}
  className='w-full'>
   
<TodoItem todo={todo}/>
</div> 
))}
<TodoItem/>
          </div>
        </div>
      </div>

    </TodoProvider>
  )
}
export default App;
