import React from "react";

const CompareHandle = () => {
  return (
    <div className="relative h-full w-[2px] bg-white">
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className="
            bg-white rounded-full shadow-lg
            w-15 h-10 px-3 py-2
            flex items-center justify-center
            cursor-ew-resize
          "
        >
          <span className="text-gray-800 text-xl leading-none select-none">
            ⇆
          </span>
        </div>
      </div>
    </div>
  );
};

export default CompareHandle;
