import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Fox } from "./Fox";
import Loader from "./Loader";

interface ThreeSceneProps {
  currentAnimation?: string;
}

export function ThreeScene({ currentAnimation }: ThreeSceneProps) {
  return (
    <div className="fixed right-1/2 lg:right-1/3 top-1/2 transform -translate-y-1/2 translate-x-1/2 lg:translate-x-1/2 w-[400px] h-[500px] z-50">
      <Canvas camera={{ position: [0, 0, 5], fov: 75, near: 0.1, far: 1000 }} className="w-full h-full rounded-3xl">
        <directionalLight position={[0, 0, 1]} intensity={2.5} />
        <ambientLight intensity={1} />
        <pointLight position={[5, 10, 0]} intensity={2} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={2} />

        <Suspense fallback={<Loader />}>
          <Fox
            currentAnimation={currentAnimation}
            position={[0.5, 0.35, 0]}
            rotation={[12.629, -0.6, 0]}
            scale={[0.5, 0.5, 0.5]}
          />
        </Suspense>
      </Canvas>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-700/50 px-6 py-3 rounded-full shadow-2xl">
          <div className="flex items-center space-x-2">
            <div className={`w-2 h-2 rounded-full transition-colors duration-300 ${
              currentAnimation === "idle" ? 'bg-emerald-400' : 'bg-blue-400'
            }`}></div>
            <span className="text-white text-sm font-medium">
              {currentAnimation === "idle" ? "Fox is resting" :
               currentAnimation === "walk" ? "Fox is walking" :
               currentAnimation === "hit" ? "Fox is attacking" :
               "Fox is active"}
            </span>
            <span className="text-lg">
              {currentAnimation === "idle" ? "🧘" :
               currentAnimation === "walk" ? "🚶" :
               currentAnimation === "hit" ? "⚔️" :
               "✨"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
