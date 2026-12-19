import React from "react";
import {
  ReactCompareSlider,
  ReactCompareSliderImage,
} from "react-compare-slider";

const beforeImg = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const afterImg = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
import CompareHandle from "./CompareHandle";
import { FormattedMessage } from "react-intl";

const CompareSlider = () => {
  return (
    <div className="w-full mx-auto rounded-2xl overflow-hidden">
      <div className="relative h-[500px] md:h-[650px] w-full">
        <div className="pointer-events-none absolute top-6 left-1/2 -translate-x-1/2 z-20">
          <div className="bg-black/30 border border-red-600 backdrop-blur-md text-white text-sm md:text-base px-4 py-2 rounded-full shadow-lg">
            <FormattedMessage id="compare-hint" />
          </div>
        </div>

        <ReactCompareSlider
          position={50}
          handle={<CompareHandle />}
          onlyHandleDraggable
          transition=".3s ease-out"
          className="h-full w-full"
          itemOne={
            <ReactCompareSliderImage
              src={beforeImg}
              alt=""
              className="h-full w-full object-cover"
            />
          }
          itemTwo={
            <ReactCompareSliderImage
              src={afterImg}
              alt=""
              className="h-full w-full object-cover"
            />
          }
        />
      </div>
    </div>
  );
};

export default CompareSlider;
