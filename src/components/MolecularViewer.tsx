import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

interface MolecularViewerProps {
  molecule: {
    atoms: Array<{ element: string; x: number; y: number; z: number }>
    bonds: Array<{ from: number; to: number; type: 'single' | 'double' | 'triple' }>
  }
  showQuantumProperties?: boolean
}

export function MolecularViewer({ molecule, showQuantumProperties = false }: MolecularViewerProps) {
  const mountRef = useRef<HTMLDivElement>(null)
  const sceneRef = useRef<THREE.Scene>()
  const rendererRef = useRef<THREE.WebGLRenderer>()
  const [isRotating, setIsRotating] = useState(true)

  useEffect(() => {
    if (!mountRef.current) return

    // Scene setup
    const scene = new THREE.Scene()
    scene.background = new THREE.Color(0xf8fafc)
    
    const camera = new THREE.PerspectiveCamera(75, mountRef.current.clientWidth / mountRef.current.clientHeight, 0.1, 1000)
    const renderer = new THREE.WebGLRenderer({ antialias: true })
    renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight)
    mountRef.current.appendChild(renderer.domElement)

    sceneRef.current = scene
    rendererRef.current = renderer

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6)
    scene.add(ambientLight)
    
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8)
    directionalLight.position.set(10, 10, 5)
    scene.add(directionalLight)

    // Color mapping for elements
    const elementColors: { [key: string]: number } = {
      'H': 0xffffff, 'C': 0x909090, 'N': 0x3050f8, 'O': 0xff0d0d,
      'F': 0x90e050, 'P': 0xff8000, 'S': 0xffff30, 'Cl': 0x1ff01f
    }

    // Create atoms
    molecule.atoms.forEach((atom, index) => {
      const radius = atom.element === 'H' ? 0.3 : atom.element === 'C' ? 0.4 : 0.5
      const geometry = new THREE.SphereGeometry(radius, 32, 32)
      const material = new THREE.MeshPhongMaterial({ 
        color: elementColors[atom.element] || 0xff69b4,
        transparent: showQuantumProperties,
        opacity: showQuantumProperties ? 0.8 : 1.0
      })
      
      const atomMesh = new THREE.Mesh(geometry, material)
      atomMesh.position.set(atom.x, atom.y, atom.z)
      atomMesh.userData = { atomIndex: index, element: atom.element }
      
      if (showQuantumProperties) {
        // Add quantum orbital visualization
        const orbitalGeometry = new THREE.SphereGeometry(radius * 2, 16, 16)
        const orbitalMaterial = new THREE.MeshBasicMaterial({
          color: 0x00ffff,
          transparent: true,
          opacity: 0.1,
          wireframe: true
        })
        const orbital = new THREE.Mesh(orbitalGeometry, orbitalMaterial)
        orbital.position.copy(atomMesh.position)
        scene.add(orbital)
      }
      
      scene.add(atomMesh)
    })

    // Create bonds
    molecule.bonds.forEach(bond => {
      const atom1 = molecule.atoms[bond.from]
      const atom2 = molecule.atoms[bond.to]
      
      const start = new THREE.Vector3(atom1.x, atom1.y, atom1.z)
      const end = new THREE.Vector3(atom2.x, atom2.y, atom2.z)
      const direction = end.clone().sub(start)
      const distance = direction.length()
      
      const geometry = new THREE.CylinderGeometry(0.05, 0.05, distance)
      const material = new THREE.MeshPhongMaterial({ color: 0x808080 })
      const bondMesh = new THREE.Mesh(geometry, material)
      
      bondMesh.position.copy(start.clone().add(direction.clone().multiplyScalar(0.5)))
      bondMesh.lookAt(end)
      bondMesh.rotateX(Math.PI / 2)
      
      scene.add(bondMesh)
    })

    camera.position.set(5, 5, 5)
    camera.lookAt(0, 0, 0)

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate)
      
      if (isRotating) {
        scene.rotation.y += 0.005
      }
      
      renderer.render(scene, camera)
    }
    animate()

    // Handle resize
    const handleResize = () => {
      if (mountRef.current && camera && renderer) {
        camera.aspect = mountRef.current.clientWidth / mountRef.current.clientHeight
        camera.updateProjectionMatrix()
        renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight)
      }
    }
    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement)
      }
      renderer.dispose()
    }
  }, [molecule, showQuantumProperties, isRotating])

  return (
    <div className="relative w-full h-full">
      <div ref={mountRef} className="w-full h-full molecular-visualization rounded-lg" />
      <div className="absolute top-4 right-4 space-x-2">
        <button
          onClick={() => setIsRotating(!isRotating)}
          className="px-3 py-1 bg-primary text-primary-foreground rounded-md text-sm hover:bg-primary/90 transition-colors"
        >
          {isRotating ? 'Pause' : 'Rotate'}
        </button>
      </div>
    </div>
  )
}