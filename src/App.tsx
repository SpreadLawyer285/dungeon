import { Canvas } from "@react-three/fiber";
import KeyModel from "./components/Key";
import Content from "./components/Content";
import NextOrBack from "./components/NextOrBack";
import { useEffect } from "react";

export type ContentProps = {
  title: string;
  content: string;
  picture?: string;
  background: string;
  codePicture?: string;
};

export type ButtonProps = {
  text: string;
  onClick: () => void;
};

export default function App() {


  useEffect(() => {
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);


  const contentProps: ContentProps[] = [
    {
      title: "A játék célja",
      content:
        "A játékos feladata a labirintusban található összes kincses terem felfedezése, majd valamelyik kijáraton keresztül a kijutás. A játék időre is játszható, így fontos a gyors és hatékony tájékozódás.",

      background: "url('/images/magnific__golden-coin-only-black-background__72774.png') no-repeat center / cover",
    },
    {
      title: "Labirintus térkép betöltése",
      content: "A pálya egy szöveges fájlban található...",
      picture: "/images/magnific__blurry-picture-of-a-dungeon-map__72772.png",
      codePicture: "/images/map_generator.png",
      background: "rgba(0,0,0,0.8)"
    },
    {
      title: "Mozgás WASD billentyűkkel",
      content:
        "A játékos irányítása billentyűzetről történik. A W billentyű északra, az A nyugatra, az S délre, a D pedig keletre mozgatja a karaktert a járatokon belül.",
      picture: "/images/magnific__controller__72775.png",
      codePicture: "/images/move.png",
      background: "rgba(0, 0, 0, 0.8)",
    },
    {
      title: "Fedett térképes játékmód",
      content:
        "Ebben a módban a játékos kezdetben nem látja a teljes pályát. Csak azok a területek jelennek meg, amelyeket már korábban bejárt, így sokkal nehezebb a tájékozódás.",
      background: "url('/images/magnific__covered-dungeon-map-just-a-part-of-it-discovered__72776.png') no-repeat center / cover",
    },
    {
      title: "Térképszerkesztő program",
      content:
        "A rendszerhez külön labirintus szerkesztő is készíthető, amely lehetővé teszi új pályák létrehozását, meglévő térképek módosítását és mentését szöveges állományba.",
      picture: "/images/magnific_map-designer-cursor-over-_jS8qORYLD0.png",
      codePicture: "/images/map_editor.png",
      background: "rgba(0, 0, 0, 0.8)",
    },
    {
      title: "Játék vége",
      content:
        "A játék akkor ér véget, amikor a játékos az összes kincses termet felfedezte és sikeresen kijutott valamelyik bejáraton keresztül a labirintusból.",
      background: "url('/images/magnific_victory-title-after-escap_xgoHOGmjfW.png') no-repeat center / cover",
    },
  ];

  return (
    <>
      <div className="relative flex w-screen min-h-screen">
        <button className="absolute z-50 bottom-18 right-6 bg-black/40 border-white border-2 text-white px-4 py-2">
          English
        </button>
        <NextOrBack
          text="Tovább"
          onClick={() => {
            window.scrollBy({
              top: window.innerHeight,
              behavior: "smooth",
            });
          }}
        />
        <div className="absolute w-screen h-screen overflow-hidden">
  
          <img
            src="/images/magnific__labyrinth-dark-theme__14939.png"
            className="w-full h-full object-cover"
          />

          <div
            className="absolute inset-0 backdrop-blur-2xl
                  [mask-image:radial-gradient(circle,transparent_20%,black_70%)]
                  [-webkit-mask-image:radial-gradient(circle,transparent_20%,black_70%)]">
          </div>

        </div>
        <div className="absolute flex flex-col align-middle justify-center z-50 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <h1 className="font-serif text-center z-50 text-[200px] font-bold text-transparent [-webkit-text-stroke:4px_white]">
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
      <div>
        {contentProps.map((props, index) => (
          <Content key={index} {...props} />
        ))}
      </div>
    </>
  );
}
