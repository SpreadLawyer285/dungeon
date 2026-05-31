import React from "react";
import type { ButtonProps } from "../App";

const NextOrBack = (props: ButtonProps) => {
  return (
    <div>
      <button
        onClick={props.onClick}
        className={`
          absolute z-50 right-6
          ${
            props.text.toLowerCase() === "vissza"
              ? "top-4"
              : "bottom-4"
          }
          bg-black/40 border-white border-2 text-white px-4 py-2
        `}
      >
        {props.text}
      </button>
    </div>
  );
};

export default NextOrBack;