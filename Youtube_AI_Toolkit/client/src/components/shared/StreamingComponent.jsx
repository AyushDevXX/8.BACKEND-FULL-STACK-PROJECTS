import React, { useEffect, useState } from "react";

const StreamingComponent = ({ text, speed = 15 }) => {
  const [displayed, setDisplayed] = useState("");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < text.length) {
      const timeout = setTimeout(() => {
        setDisplayed(displayed + text.charAt(index));
        setIndex(index + 1);
      }, speed);

      return () => clearTimeout(timeout);
    }
  }, [index, text, displayed, speed]);

  return (
    <p className="text-white font-semibold text-lg font-mono whitespace-pre-wrap">
      {displayed}
      <span className="inline-block w-1 h-6 bg-gray-800 animate-blink ml-1 align-bottom"></span>

      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        .animate-blink {
          animation: blink 1s step-start infinite;
        }
      `}</style>
    </p>
  );
};

export default StreamingComponent;
