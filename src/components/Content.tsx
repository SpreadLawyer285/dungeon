import React, { useEffect, useState } from "react";
import type { ContentProps } from "../App";
import NextOrBack from "./NextOrBack";

const Content = (props: ContentProps) => {
  const [isCodeOpen, setIsCodeOpen] = useState(false);

  useEffect(() => {
    if (!isCodeOpen) return;

    const preventScroll = (e: Event) => {
      e.preventDefault();
    };

    window.addEventListener("wheel", preventScroll, { passive: false });
    window.addEventListener("touchmove", preventScroll, { passive: false });

    return () => {
      window.removeEventListener("wheel", preventScroll);
      window.removeEventListener("touchmove", preventScroll);
    };
  }, [isCodeOpen]);

  const hasSplitLayout = props.picture && props.codePicture;

  return (
    <>
      <div
        className="relative w-screen h-screen overflow-hidden"
        style={{
          background: props.background || "transparent",
        }}
      >
        {hasSplitLayout ? (
          <div className="h-full flex">
            {/* Bal oldal */}
            <div
              className="relative basis-2/3 flex items-center justify-center bg-cover bg-center"
              style={{
                backgroundImage: `url(${props.picture})`,
              }}
            >
              <div className="absolute inset-0 bg-black/60" />

              <div className="relative z-10 max-w-3xl p-10 backdrop-blur-lg bg-black/30 border border-white/20">
                <h2 className="text-5xl text-white font-bold mb-8">
                  {props.title}
                </h2>

                <p className="text-white text-xl leading-relaxed">
                  {props.content}
                </p>
              </div>
            </div>

            {/* Jobb oldal */}
            <div className="basis-1/3 flex items-center justify-center">
              <div
                onClick={() => setIsCodeOpen(true)}
                className="
                  bg-white
                  p-4
                  shadow-2xl
                  rotate-[10deg]
                  cursor-pointer
                  transition-all
                  duration-300
                  hover:scale-105
                  hover:rotate-[5deg]
                "
              >
                <img
                  src={props.codePicture}
                  alt="Code preview"
                  className="w-[300px] object-contain"
                />

                <div className="mt-4 text-center text-black font-semibold">
                  Kattints a nagyításhoz
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="relative w-full h-full flex items-center justify-center">
            {props.picture && (
              <img
                src={props.picture}
                alt={props.title}
                className="mb-4 basis-1/3 object-contain max-h-[70vh]"
              />
            )}

            <div className="flex flex-col items-center justify-center text-center text-white basis-2/3 px-20 z-10">
              <div className="px-15 py-10 border-white border-2 backdrop-blur-2xl bg-black/20">
                <h2 className="text-5xl text-white font-bold">
                  {props.title}
                </h2>

                <br />

                <p className="text-white text-2xl break-words">
                  {props.content}
                </p>
              </div>
            </div>
          </div>
        )}

        {!isCodeOpen && (
          <>
            <NextOrBack
              text="Tovább"
              onClick={() => {
                window.scrollBy({
                  top: window.innerHeight,
                  behavior: "smooth",
                });
              }}
            />

            <NextOrBack
              text="Vissza"
              onClick={() => {
                window.scrollBy({
                  top: -window.innerHeight,
                  behavior: "smooth",
                });
              }}
            />
          </>
        )}
      </div>

      {/* Fullscreen polaroid */}
      {isCodeOpen && (
        <div className="fixed inset-0 z-[9999] bg-black/80 flex items-center justify-center">
          <button
            onClick={() => setIsCodeOpen(false)}
            className="
              absolute
              top-6
              right-8
              text-white
              text-6xl
              font-light
              cursor-pointer
              hover:scale-110
              transition
            "
          >
            ×
          </button>

          <div
            className="
              bg-white
              p-6
              shadow-2xl
              rotate-[-3deg]
              animate-slideUp
            "
          >
            <img
              src={props.codePicture}
              alt="Code"
              className="
                max-w-[85vw]
                max-h-[80vh]
                object-contain
              "
            />
          </div>
        </div>
      )}
    </>
  );
};

export default Content;