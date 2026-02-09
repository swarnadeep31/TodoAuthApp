import { createContext, ReactNode, useState } from "react"

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: string;
  startTime?: string;
  endTime?: string;
  duration?: string;
  completed: boolean;
}



interface TaskContextType {
    tasks: Task[]
    addTask: (task: Task) => void
    toggleTask: (id: string)=> void
    deleteTask: (id: string) => void

}
export const TaskContext = createContext<TaskContextType | undefined>(undefined)

interface Props {
    children : ReactNode
}

export const TaskProvider = ({children}: Props)=>{
    const [tasks,setTasks] = useState<Task[]>([])

    const addTask = (task : Task ) => {
        setTasks(prev => [...prev,task])
    }
    
const toggleTask = (id: string) => {
    setTasks(prev => 
        prev.map(task => 
            task.id === id ? {...task, completed: !task.completed} : task
        )
    )
}

const deleteTask = (id: string) =>{
    setTasks(prev => prev.filter(task => task.id !== id))
}

return(
    <TaskContext.Provider value={{tasks,addTask,toggleTask,deleteTask}}>
        {children}
    </TaskContext.Provider>
)
}