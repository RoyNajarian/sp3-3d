import { useGLTF } from "@react-three/drei"
import type { ThreeElements } from "@react-three/fiber"
import { useEffect } from "react"
import { Mesh } from 'three'

// Typage des props: On accepte les props de PrimitiveProps, en précisant qu'on ne veut "object" puisqu'on le redéfinit après avec object={ myModel.scene }
type DaytonaSp3Props = Omit<ThreeElements['primitive'], 'object'> // Mêmes props que <primitive> (position, rotation...), sauf "object" qu'on fournit nous-mêmes

function DaytonaSp3(props: DaytonaSp3Props) {
  const myModel = useGLTF('/models/daytona-sp3.glb')

  useEffect(() => {
    // traverse() parcourt TOUS ces objets, un par un, et appelle la fonction pour chacun ("child" = l'objet en cours)
    myModel.scene.traverse((child) => {
      // instanceof vérifie le type de l'objet : "child est-il un Mesh ?" → true ou false
      if (child instanceof Mesh) {
        // Array.isArray() répond à la question "est-ce un tableau ?" → true ou false
        if (Array.isArray(child.material)) {
          // On passe sur chaque matériau avec forEach
          child.material.forEach((material) => {
            // toneMapped = false : ce matériau ignore le "tone mapping" (voir explication plus bas)
            material.toneMapped = false // toneMapped = false : la voiture échappe au filtre global de Three.js et garde ses couleurs vives d'origine.
          })
        } 
        else {
          // Ce n'est pas une liste : il n'y a qu'un seul matériau, on le modifie directement
          child.material.toneMapped = false
        }
      }
    })
  }, [myModel])

  return <primitive {...props} object={myModel.scene} /> // Affiche la voiture avec toutes les props reçues
}

export default DaytonaSp3