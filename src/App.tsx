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

  const contentProps: ContentProps[] =
  language === "hu"
    ? [
        {
          title: "A játék célja",
          content:
            "A játékos feladata a labirintusban található összes kincses terem felfedezése, majd valamelyik kijáraton keresztül a kijutás. A játék időre is játszható, így fontos a gyors és hatékony tájékozódás. A labirintus bejárása során folyamatosan figyelni kell a járatok irányára és a lehetséges mozgási útvonalakra, mivel csak a járatokon belül lehet haladni.",
          background:
            "url('/images/magnific__golden-coin-only-black-background__72774.png') no-repeat center / cover",
        },
        {
          title: "Labirintus térkép betöltése",
          content:
            "A pálya egy szöveges fájlban található, amely egy m*n karakterből álló rácsot határoz meg. A program induláskor betölti ezt a fájlt, amely tartalmazza a labirintus szerkezetét. A felhasználónak lehetősége van kiválasztani a betöltendő térképfájlt is. A térkép alapját különböző karakterek adják, amelyek a járatokat és termeket jelölik.",
          picture:
            "/images/magnific__blurry-picture-of-a-dungeon-map__72772.png",
          codePicture: "/images/map_generator.png",
          background: "rgba(0,0,0,0.8)",
        },
        {
          title: "Mozgás WASD billentyűkkel",
          content:
            "A játékos irányítása billentyűzetről történik. A W billentyű északra, az A nyugatra, az S délre, a D pedig keletre mozgatja a karaktert. A program minden lépésnél kijelzi, hogy az adott pozícióból milyen irányokba lehet továbbhaladni, figyelembe véve a járatok szerkezetét és csatlakozásait.",
          picture: "/images/magnific__controller__72775.png",
          codePicture: "/images/move.png",
          background: "rgba(0, 0, 0, 0.8)",
        },
        {
          title: "Fedett térképes játékmód",
          content:
            "Ebben a módban a játékos induláskor nem látja a teljes labirintust. A térkép csak azon részei jelennek meg, amelyeket már korábban bejárt. Ez jelentősen növeli a játék nehézségét, mivel a tájékozódás korlátozott információk alapján történik.",
          background:
            "url('/images/magnific__covered-dungeon-map-just-a-part-of-it-discovered__72776.png') no-repeat center / cover",
        },
        {
          title: "Térképszerkesztő program",
          content:
            "A rendszerhez külön térképszerkesztő program is tartozik, amely lehetővé teszi új labirintusok létrehozását, meglévő pályák módosítását és mentését. A szerkesztő segít a konzisztens pályák létrehozásában, és biztosítja, hogy a térkép teljesíthető legyen.",
          picture:
            "/images/magnific_map-designer-cursor-over-_jS8qORYLD0.png",
          codePicture: "/images/map_editor.png",
          background: "rgba(0, 0, 0, 0.8)",
        },
        {
          title: "Játék vége",
          content:
            "A játék akkor ér véget, amikor a játékos az összes kincses termet felfedezte, majd sikeresen kijutott a labirintusból valamelyik kijáraton keresztül. A cél teljesítése feltétele a pálya bejárása és a kijutás megtalálása.",
          background:
            "url('/images/magnific_victory-title-after-escap_xgoHOGmjfW.png') no-repeat center / cover",
        },
      ]
        : [
        {
          title: "Game Objective",
          content:
            "The player's task is to explore all treasure rooms inside the maze and escape through one of the exits. The game can also be played against time, requiring fast and efficient navigation. Players must carefully follow corridor directions, as movement is only possible within valid paths.",
          background:
            "url('/images/magnific__golden-coin-only-black-background__72774.png') no-repeat center / cover",
        },
        {
          title: "Loading the Maze Map",
          content:
            "The maze is defined by a text file consisting of an m×n character grid. At startup, the program loads this file, which contains the full structure of the labyrinth. The user can also select which map file to load. Different characters represent corridors and rooms within the maze.",
          picture:
            "/images/magnific__blurry-picture-of-a-dungeon-map__72772.png",
          codePicture: "/images/map_generator.png",
          background: "rgba(0,0,0,0.8)",
        },
        {
          title: "Movement with WASD Keys",
          content:
            "The player is controlled using the keyboard. W moves north, A west, S south, and D east. At every step, the program displays possible movement directions based on the corridor structure and valid connections.",
          picture: "/images/magnific__controller__72775.png",
          codePicture: "/images/move.png",
          background: "rgba(0, 0, 0, 0.8)",
        },
        {
          title: "Fog of War Mode",
          content:
            "In this mode the player does not see the entire map at the beginning. Only previously visited areas become visible, significantly increasing difficulty as navigation relies on limited information.",
          background:
            "url('/images/magnific__covered-dungeon-map-just-a-part-of-it-discovered__72776.png') no-repeat center / cover",
        },
        {
          title: "Map Editor",
          content:
            "A dedicated map editor is available for creating new mazes and modifying existing ones. It helps ensure consistency and guarantees that generated maps remain solvable.",
          picture:
            "/images/magnific_map-designer-cursor-over-_jS8qORYLD0.png",
          codePicture: "/images/map_editor.png",
          background: "rgba(0,0,0,0.8)",
        },
        {
          title: "Game Over",
          content:
            "The game ends when the player has discovered all treasure rooms and successfully exits the maze through one of the available exits. Completion requires full exploration and successful escape.",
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