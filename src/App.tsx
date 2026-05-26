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
      <div
        className="relative w-full h-[screen] overflow-hidden"
        style={{ width: "100vw", height: "100vh" }}
      >
        <h1 className="absolute font-serif text-center z-50 text-[64px] font-bold text-white">
          You have to find the treasure key to escape the dungeon
        </h1>
        <Canvas
          shadows
          camera={{
            position: [0, 1, 5],
            fov: 50,
          }}
        >
          {/* Background */}
          <color attach="background" args={["#050505"]} />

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
      <div className="w-full h-[screen] relative">
        {contentProps.map((props, index) => (
          <Content
            key={index}
            title={props.title}
            content={props.content}
            picture={props.picture}
            background={props.background}
          />
        ))}
      </div>
    </>
  );
}
