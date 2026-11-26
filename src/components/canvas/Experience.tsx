import { OrbitControls } from '@react-three/drei'
import DaytonaSp3 from './DaytonaSp3'
import Showroom from './Showroom'
import { Environment } from '@react-three/drei'

function Experience() {
  return (
    <>
      <OrbitControls target={[0, 1, 0]} minPolarAngle={Math.PI / 2.5} maxPolarAngle={Math.PI / 2 + 0.15} minDistance={5} maxDistance={7} enablePan={false} />

      <ambientLight intensity={1} />
      <directionalLight position={[3, 5, 2]} intensity={2} />

      <Showroom />
      <DaytonaSp3 position={[0, 0.02, 0.12]} />
      <color attach="background" args={['#b4b4b4']} />
      <Environment files="/models/showroom.hdr" />
    </>
  )
}

export default Experience
