import './App.css'
import ButtonForm from './components/ButtonForm'
import FrameForm from './components/FrameForm'
import HomeForm from './components/HomeForm'
import TaskForm from './components/TaskForm'

function App() {
  return (
    <div className="flex justify-center gap-5 p-4">
      <ButtonForm />
      <TaskForm />
      <HomeForm />
      <FrameForm />
    </div>
  )
}

export default App
