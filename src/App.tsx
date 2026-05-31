import { Canvas } from "@react-three/fiber";
import KeyModel from "./components/Key";
import Content from "./components/Content";
import NextOrBack from "./components/NextOrBack";
import { useEffect, useState } from "react";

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
  const [language, setLanguage] = useState<"hu" | "en">("hu");

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  const t = {
    hu: {
      title: "Labirintus",
      next: "Tovább",
      back: "Vissza",
      download: "Útmutató letöltése",
      finalTitle: "Labirintus játék",
      finalDesc:
        "Ez a játék egy izgalmas kaland, ahol a játékos egy labirintusban találja magát, és a célja, hogy megtalálja a kincses termeket és kijusson a labirintusból. A játék során különböző kihívásokkal és akadályokkal kell szembenézni, miközben felfedezi a labirintus rejtett titkait.",
      langBtn: "English",
    },
    en: {
      title: "Maze",
      next: "Next",
      back: "Back",
      download: "Download Guide",
      finalTitle: "Maze Game",
      finalDesc:
        "This is an exciting adventure where the player finds themselves inside a maze. The goal is to find all treasure rooms and escape the maze while facing various challenges.",
      langBtn: "Magyar",
    },
  };

  const contentProps: ContentProps[] = language === "hu"
    ? [
        {
          title: "A játék célja",
          content:
            "A játékos feladata a labirintusban található összes kincses terem felfedezése, majd valamelyik kijáraton keresztül a kijutás. A játék időre is játszható, így fontos a gyors és hatékony tájékozódás.",
          background:
            "url('/images/magnific__golden-coin-only-black-background__72774.png') no-repeat center / cover",
        },
        {
          title: "Labirintus térkép betöltése",
          content: "A pálya egy szöveges fájlban található...",
          picture:
            "/images/magnific__blurry-picture-of-a-dungeon-map__72772.png",
          codePicture: "/images/map_generator.png",
          background: "rgba(0,0,0,0.8)",
        },
        {
          title: "Mozgás WASD billentyűkkel",
          content:
            "A játékos irányítása billentyűzetről történik. A W északra, A nyugatra, S délre, D keletre mozgat.",
          picture: "/images/magnific__controller__72775.png",
          codePicture: "/images/move.png",
          background: "rgba(0,0,0,0.8)",
        },
        {
          title: "Fedett térképes játékmód",
          content:
            "A játékos kezdetben nem látja a teljes pályát, csak a bejárt területeket.",
          background:
            "url('/images/magnific__covered-dungeon-map-just-a-part-of-it-discovered__72776.png') no-repeat center / cover",
        },
        {
          title: "Térképszerkesztő program",
          content:
            "A rendszerhez külön labirintus szerkesztő is tartozik új pályák készítéséhez.",
          picture:
            "/images/magnific_map-designer-cursor-over-_jS8qORYLD0.png",
          codePicture: "/images/map_editor.png",
          background: "rgba(0,0,0,0.8)",
        },
        {
          title: "Játék vége",
          content:
            "A játék akkor ér véget, amikor minden kincses terem megvan és a játékos kijut.",
          background:
            "url('/images/magnific_victory-title-after-escap_xgoHOGmjfW.png') no-repeat center / cover",
        },
      ]
    : [
        {
          title: "Game Objective",
          content:
            "The player must explore all treasure rooms in the maze and escape through an exit. The game can also be played against time.",
          background:
            "url('/images/magnific__golden-coin-only-black-background__72774.png') no-repeat center / cover",
        },
        {
          title: "Loading the Maze Map",
          content: "The map is stored in a text file...",
          picture:
            "/images/magnific__blurry-picture-of-a-dungeon-map__72772.png",
          codePicture: "/images/map_generator.png",
          background: "rgba(0,0,0,0.8)",
        },
        {
          title: "Movement with WASD",
          content:
            "The player is controlled with keyboard: W up, A left, S down, D right.",
          picture: "/images/magnific__controller__72775.png",
          codePicture: "/images/move.png",
          background: "rgba(0,0,0,0.8)",
        },
        {
          title: "Fog of War Mode",
          content:
            "Only previously explored areas are visible to the player.",
          background:
            "url('/images/magnific__covered-dungeon-map-just-a-part-of-it-discovered__72776.png') no-repeat center / cover",
        },
        {
          title: "Map Editor",
          content:
            "A built-in editor allows creating and modifying maze maps.",
          picture:
            "/images/magnific_map-designer-cursor-over-_jS8qORYLD0.png",
          codePicture: "/images/map_editor.png",
          background: "rgba(0,0,0,0.8)",
        },
        {
          title: "Game Over",
          content:
            "The game ends when all treasure rooms are found and the player escapes.",
          background:
            "url('/images/magnific_victory-title-after-escap_xgoHOGmjfW.png') no-repeat center / cover",
        },
      ];

  return (
    <>
      {/* HERO */}
      <div className="relative flex w-screen min-h-screen">

        {/* language switch */}
        <button
          onClick={() =>
            setLanguage((prev) => (prev === "hu" ? "en" : "hu"))
          }
          className="absolute z-50 bottom-18 right-6 bg-black/40 border-white border-2 text-white px-4 py-2"
        >
          {t[language].langBtn}
        </button>

        <NextOrBack
          text={t[language].next}
          onClick={() =>
            window.scrollBy({
              top: window.innerHeight,
              behavior: "smooth",
            })
          }
        />

        {/* background */}
        <div className="absolute w-screen h-screen overflow-hidden">
          <img
            src="/images/magnific__labyrinth-dark-theme__14939.png"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 backdrop-blur-2xl mask-[radial-gradient(circle,transparent_20%,black_70%)] [-webkit-mask-image:radial-gradient(circle,transparent_20%,black_70%)]" />
        </div>

        {/* title */}
        <div className="absolute flex flex-col justify-center z-50 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <h1 className="font-serif text-center text-[200px] font-bold text-transparent [-webkit-text-stroke:4px_white]">
            {t[language].title}
          </h1>
        </div>

        {/* 3D */}
        <div className="relative w-screen h-screen overflow-hidden">
          <Canvas
            shadows
            camera={{ position: [0, 1, 5], fov: 50 }}
          >
            <ambientLight intensity={1} />
            <pointLight position={[0, 0, 5]} intensity={100} />
            <KeyModel />
            <fog attach="fog" args={["#000000", 5, 15]} />
          </Canvas>
        </div>
      </div>

      {/* CONTENT */}
      <div>
        {contentProps.map((props, i) => (
          <Content key={i} {...props} />
        ))}
      </div>

      {/* FINAL */}
      <div className="relative flex flex-col items-center justify-center w-screen h-screen">
        <NextOrBack
          text={t[language].back}
          onClick={() =>
            window.scrollBy({
              top: -window.innerHeight,
              behavior: "smooth",
            })
          }
        />

        <div className="border-2 p-10 flex flex-col items-center justify-center gap-4 text-center text-white border-white w-1/2 h-1/2">
          <h2 className="text-5xl font-bold mb-8">
            {t[language].finalTitle}
          </h2>

          <p>{t[language].finalDesc}</p>

          <a
            className="p-4 border-2 border-gray-500 hover:border-white"
            href="/LABIRINTUS JÁTÉK.docx"
            download
          >
            {t[language].download}
          </a>
        </div>
      </div>
    </>
  );
}