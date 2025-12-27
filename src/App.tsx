
import ToDoForm from "./components/ToDoForm"
import ToDoList from "./components/ToDoList"
import ToDoSummary from "./components/ToDoSummary"
import useTodoHook from "./hooks/useTodoHook"
const App = () => {
  const{toDos, addToDo,setToDoCompleted, deleteToDo, deleteAllCompleted}=useTodoHook();
  return (
    <>
    <main className=" py-10 h-screen space-y-5 overflow-y-auto">
      <h1 className="font-bold text-3xl text-center">Your ToDo's</h1>
      <div className="max-w-lg mx-auto  bg-slate-100 rounded-md p-5 space-y-6">
       <ToDoForm onSubmit={addToDo}/>
        <ToDoList todos={toDos} onCompleteChange={setToDoCompleted} onDelete={deleteToDo}/>
      </div>
      <ToDoSummary todos={toDos} deleteAllCompleted={deleteAllCompleted}/>
    </main >
    </>
  )
}

export default App
