import { Todotypes } from "../types/todo"

interface ToDoSummaryProps{
    todos:Todotypes[],
    deleteAllCompleted: ()=>void;
}
const ToDoSummary = ({todos, deleteAllCompleted}:ToDoSummaryProps) => {
    const completedTodos=todos.filter(todo=>todo.completed)
  return (
    <div className="space-y-2 text-center">
      <p className="text-sm font-medium" >{completedTodos.length}/{todos.length} todos completed</p>
      {completedTodos.length >0 &&(
        <button onClick={deleteAllCompleted} className="text-red-500 hover:underline text-sm font-medium">
            Delete All Completed
        </button>
      )}
    </div>
  )
}

export default ToDoSummary
