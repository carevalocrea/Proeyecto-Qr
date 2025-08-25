import React from "react";

interface Props extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  text: string;
}

export default function Button({ text, ...props }: Props) {
  return (
    <button
      {...props}
      className="rounded hover:bg-blue-900 disabled:bg-gray-600"
    >
      {text}
    </button>
  );
}
