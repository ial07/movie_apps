import React from "react";

type TextTitleProps = {
  title: string;
  sizeMd?: "small" | "large";
};

const TextTitle: React.FC<TextTitleProps> = ({ title, sizeMd = "small" }) => {
  return (
    <h1 className={`font-bold text-white mb-4`}>
      <span className="inline md:hidden display-xs">{title}</span>
      <span
        className={`hidden md:inline ${
          sizeMd === "small" ? "display-lg" : "display-2xl"
        }`}
      >
        {title}
      </span>
    </h1>
  );
};

export default TextTitle;
