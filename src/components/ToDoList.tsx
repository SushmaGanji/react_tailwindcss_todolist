import { Todotypes } from "../types/todo"
import ToDoItem from "./ToDoItem";

interface ToDoListProps{
    todos:Todotypes[];
    onCompleteChange: (id:number, completed:boolean)=>void;
    onDelete:(id:number)=>void;
}
const ToDoList = ({todos, onCompleteChange,onDelete}:ToDoListProps) => {
    const todosSorted=todos.sort((a,b)=>{
        if(a.completed===b.completed)
        {
            return b.id-a.id;
        }
        return a.completed ? 1 : -1
    })
  return (
    <>
   <div className="space-y-4">
{todosSorted.map((ToDoListItem)=>(
<ToDoItem  key={ToDoListItem.id} todo={ToDoListItem} onCompleteChange={onCompleteChange} onDelete={onDelete}/>
))}

        </div>
        {
            todos.length==0 &&(
                <p className="text-center text-sm text-gray-400">No ToDos yet. Add a new one above.</p>
            )
        }
        
</>
  )
}

export default ToDoList
