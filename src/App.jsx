import './App.css'
import Batsman from './Batsman'
import Counter from './Counter'

function App() {
  const handleClick =()=>{
      alert('Button is clicked')
  }

  return (
    <>
      <h3>Vite + React</h3>
      <Counter></Counter>
      <Batsman></Batsman>
      <button onClick={handleClick}>Click Me</button>
    </>
  )
}

export default App
