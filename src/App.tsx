import './App.css'
import ButtonForm from './components/ButtonForm'
import FrameForm from './components/FrameForm'
import HomeForm from './components/HomeForm'
import TaskForm from './components/TaskForm'

function App() {
  return (
   <div
  className="
    flex flex-col gap-5 items-center
    lg:flex-row lg:justify-center lg:items-start
    p-4 
    pt-10
    flex-wrap
    w-full
    overflow-hidden
  "
>

      <ButtonForm />
      <TaskForm />
      <HomeForm />
      <FrameForm />
    </div>
  )
}

export default App
