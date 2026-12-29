import { useState } from 'react'
import './App.css'
import Login from './Login'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, useGLTF } from '@react-three/drei'

function PoliceModel() {
  const { scene } = useGLTF('/low_poly_man_working_at_a_table_with_a_laptop/scene.gltf');
  return (
    <primitive object={scene} scale={0.4} position={[-2, -2, 0]} />
  )
}

function App() {
  const [showLogin, setShowLogin] = useState(true);
  const defaultCameraPos = [-3, 4, 2.8];
  const defaultAzimuth = Math.atan2(defaultCameraPos[0], defaultCameraPos[2]);
  const clampAngle = Math.PI / 14;

  return (
    <> 
    <div style={{ height: '100vh', width: '95%' , position: 'absolute', backgroundColor: '#242424'}}>
      <Canvas camera={{ position: [-3, 4, 2.8], fov: 50 }}>
        <ambientLight intensity={2} />
        <directionalLight position={[5, 5, 5]} />
        <PoliceModel />
        <OrbitControls
          enablePan={false}
          enableZoom={false}
          minPolarAngle={Math.PI / 2}
          maxPolarAngle={Math.PI / 2}
          minAzimuthAngle={defaultAzimuth - clampAngle}
          maxAzimuthAngle={defaultAzimuth + clampAngle}
          enableDamping={true}
        />
      </Canvas>   
    </div>  
    <div className="home-container">
      <img className='logo-center' src="E-Blotter_LogoText_White.png" alt=""/>
      <div className='asd'>
        <Login/>
      </div>
    </div>

    
    </>
  )
}

export default App
