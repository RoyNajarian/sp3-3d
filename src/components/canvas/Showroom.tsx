import { useGLTF } from "@react-three/drei"
import type { ThreeElements } from "@react-three/fiber"

// Typage des props: On accepte les props de PrimitiveProps, en précisant qu'on ne veut "object" puisqu'on le redéfinit après avec object={ myModel.scene }
type ShowroomProps = Omit<ThreeElements['primitive'], 'object'> // Mêmes props que <primitive> (position, rotation...), sauf "object" qu'on fournit nous-mêmes

function Showroom({ ...props }: ShowroomProps) {
    const { scene } = useGLTF("/models/showroom.glb")

    return <primitive object={scene} {...props} /> // Affiche la voiture avec toutes les props reçues
}

export default Showroom