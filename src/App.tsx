import { Canvas } from '@react-three/fiber'
import Experience from './components/canvas/Experience'
import './App.css'

function App() {
  return (
    <>
      <div className="canvas-container">
        <Canvas camera={{ position: [2, 2, 5.5], fov: 50 }}>
          <Experience />
        </Canvas>
      </div>
    </>
  )
}

export default App
