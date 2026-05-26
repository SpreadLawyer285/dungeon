import { Canvas } from "@react-three/fiber";
import KeyModel from "./components/Key";
import Content from "./components/Content";

export type ContentProps = {
  title: string;
  content: string;
  picture: string;
  background?: string;
};

export default function App() {
  const contentProps: ContentProps[] = [
    {
      title: "Welcome to the Dungeon",
      content: "Explore the depths and find hidden treasures.",
      picture: "/images/dungeon.jpg",
      background: "rgba(0, 0, 0, 0.8)",
    },
    {
      title: "Beware of the Monsters",
      content: "Danger lurks around every corner. Stay alert!",
      picture: "/images/monster.png",
      background: "rgba(255, 0, 0, 0.8)",
    },
    {
      title: "Find the Key",
      content: "Unlock doors and discover new areas with the key.",
      picture: "/images/key.png",
      background: "rgba(255, 255, 0, 0.8)",
    },
  ];

  return (
    <>
      <div className="relative flex w-screen min-h-screen">
        <div className="absolute w-screen h-screen overflow-hidden">
  
          <img
            src=" /images/magnific__labyrinth-from-above-dark-theme__14937.png"
            className="w-full h-full object-cover"
          />

          <div
            className="absolute inset-0 backdrop-blur-2xl
                  [mask-image:radial-gradient(circle,transparent_20%,black_70%)]
                  [-webkit-mask-image:radial-gradient(circle,transparent_20%,black_70%)]">
          </div>

        </div>
        <div className="absolute flex flex-col align-middle justify-center z-50 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <h1 className="font-serif text-center z-50 text-[180px] font-bold text-transparent [-webkit-text-stroke:4px_white]">
            Labirintus
          </h1>
        </div>
        <div
          className="h-[screen] overflow-hidden relative"
          style={{ width: "100vw", height: "100vh" }}
        >
          <Canvas
            shadows
            camera={{
              position: [0, 1, 5],
              fov: 50,
            }}
          >
            {/* Ambient light */}
            <ambientLight intensity={1} />

            {/* Secondary light */}
            <pointLight position={[0, 0, 5]} intensity={100} color="#ffffff" />

            {/* Model */}
            <KeyModel />

            {/* Fog */}
            <fog attach="fog" args={["#000000", 5, 15]} />
          </Canvas>
        </div>
      </div>
    </>
  );
}
