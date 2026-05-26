import React from "react";

const Content = ({ title, content, picture, background }) => {
  return (
    <div
      className="absolute inset-0 flex flex-col items-center justify-center"
      style={{ background: background || "transparent" }}
    >
      {picture && <img src={picture} alt={title} className="mb-4" />}
      <h2 className="text-2xl font-bold">{title}</h2>
      <p className="text-center">{content}</p>
    </div>
  );
};

export default Content;
