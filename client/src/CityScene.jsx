
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Text } from '@react-three/drei'
import './CityScene.css'


const districts = [
  { name: 'DYNAMIC PROGRAMMING', position: [0, 0, -24], color: '#2386a8', progress: 200 },
  { name: 'GRAPH DISTRICT', position: [21, 0, -12], color: '#7654b5', progress: 80 },
  { name: 'STRING DISTRICT', position: [21, 0, 12], color: '#b34f8c', progress: 30 },
  { name: 'NUMBER THEORY', position: [0, 0, 24], color: '#b78339', progress: 120 },
  { name: 'GREEDY DISTRICT', position: [-21, 0, 12], color: '#438c68', progress: 15 },
  { name: 'ALGORITHM DISTRICT', position: [-21, 0, -12], color: '#397cba', progress: 50 },
]


// Our construction formula
function calculateDistrictHeight(progress) {
  return Math.min(6 + 3.7 * Math.sqrt(progress), 80)
}

// A simple 3D building

function Building({
  position,
  height,
  color,
  width = 2.8,
  style = 'standard',
}) {
  const floorHeight = 3
  const floors = Math.max(1, Math.floor(height / floorHeight))
  const actualHeight = floors * floorHeight

  // Different architectural structures
  const baseHeight =
    style === 'stepped' ? actualHeight * 0.7 : actualHeight

  const upperHeight = actualHeight - baseHeight

  return (
    <group position={position}>

      {/* Main building structure */}
      <mesh
        position={[0, baseHeight / 2, 0]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[width, baseHeight, width]} />
        <meshStandardMaterial color={color} roughness={0.55} />
      </mesh>

      {/* Narrow upper section for stepped buildings */}
      {style === 'stepped' && (
        <mesh
          position={[0, baseHeight + upperHeight / 2, 0]}
          castShadow
        >
          <boxGeometry
            args={[width * 0.65, upperHeight, width * 0.65]}
          />
          <meshStandardMaterial color={color} roughness={0.5} />
        </mesh>
      )}

      {/* Visible floor divisions */}
      {Array.from({ length: floors - 1 }, (_, index) => (
        <mesh
          key={index}
          position={[0, (index + 1) * floorHeight, 0]}
        >
          <boxGeometry args={[width + 0.12, 0.12, width + 0.12]} />
          <meshStandardMaterial color="#a8b6c8" />
        </mesh>
      ))}

      {/* Rooftop structure */}
      <mesh
        position={[0, actualHeight + 0.35, 0]}
        castShadow
      >
        <boxGeometry
          args={[
            width * (style === 'stepped' ? 0.45 : 0.55),
            0.7,
            width * (style === 'stepped' ? 0.45 : 0.55),
          ]}
        />
        <meshStandardMaterial color="#a8b6c8" />
      </mesh>

      {/* Antenna for landmark-style towers */}
      {style === 'tower' && (
        <mesh position={[0, actualHeight + 1.4, 0]}>
          <cylinderGeometry args={[0.08, 0.08, 1.5, 8]} />
          <meshStandardMaterial color="#e4c76a" />
        </mesh>
      )}

    </group>
  )
}

// One district and its buildings
function District({ district }) {
  const landmarkHeight = calculateDistrictHeight(district.progress)

  
const buildings = [
  { x: -5, z: -4, scale: 0.55, style: 'standard', width: 2.8 },
  { x: 0, z: -5, scale: 0.7, style: 'stepped', width: 3.2 },
  { x: 5, z: -4, scale: 0.45, style: 'standard', width: 2.5 },
  { x: -5, z: 2, scale: 0.65, style: 'tower', width: 2.8 },
  { x: 0, z: 3, scale: 1, style: 'stepped', width: 3.5 },
  { x: 5, z: 2, scale: 0.5, style: 'standard', width: 2.6 },
]


  return (
    <group position={district.position}>
      {/* District ground */}
      <mesh position={[0, 0.15, 0]} receiveShadow>
        <cylinderGeometry args={[9, 9, 0.3, 48]} />
        <meshStandardMaterial color="#18283a" />
      </mesh>

      {/* District border */}
      <mesh position={[0, 0.32, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[8.7, 9, 48]} />
        <meshBasicMaterial color={district.color} />
      </mesh>

      {/* Buildings */}
      {buildings.map((building, index) => (
     
<Building
  key={index}
  position={[building.x, 0.3, building.z]}
  height={landmarkHeight * building.scale}
  color={district.color}
  width={building.width}
  style={building.style}
/>

      ))}

      {/* District name */}
      <Text
        position={[0, 1, 10.5]}
        fontSize={1.15}
        color="white"
        anchorX="center"
        anchorY="middle"
      >
        {district.name}
      </Text>
    </group>
  )
}

// Main city
function City() {
  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={1.2} />
      <directionalLight position={[20, 35, 15]} intensity={2} castShadow />

      {/* Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, 0]} receiveShadow>
        <planeGeometry args={[120, 120]} />
        <meshStandardMaterial color="#101923" />
      </mesh>

      {/* Roads connecting the hub to districts */}
      {districts.map((district, index) => {
        const angle = Math.atan2(district.position[2], district.position[0])

        return (
          <mesh
            key={index}
            position={[
              Math.cos(angle) * 11,
              0.05,
              Math.sin(angle) * 11,
            ]}
            rotation={[0, -angle, 0]}
          >
            <boxGeometry args={[3, 0.12, 23]} />
            <meshStandardMaterial color="#303b48" />
          </mesh>
        )
      })}

      {/* Central hub */}
      <mesh position={[0, 0.5, 0]}>
        <cylinderGeometry args={[8, 8, 1, 64]} />
        <meshStandardMaterial color="#263d53" />
      </mesh>

      <mesh position={[0, 1.05, 0]}>
        <cylinderGeometry args={[5, 5, 0.15, 64]} />
        <meshStandardMaterial color="#38a6bb" />
      </mesh>

      <Text
        position={[0, 2, 0]}
        fontSize={1.5}
        color="white"
        anchorX="center"
      >
        CODEVERSE
      </Text>

      {/* Six districts */}
      {districts.map((district) => (
        <District key={district.name} district={district} />
      ))}

      {/* Camera controls */}
      <OrbitControls
        makeDefault
        minDistance={18}
        maxDistance={100}
        maxPolarAngle={Math.PI / 2.05}
      />
    </>
  )
}

export default function CityScene() {
  return (
    <div className="city-scene">
      <Canvas camera={{ position: [48, 42, 48], fov: 50 }} shadows>
        <City />
      </Canvas>
    </div>
  )
}
