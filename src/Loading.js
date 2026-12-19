import React from "react";
import "./Loading.css";

const Loading = () => {
  return (
    <div className="loading-wrapper">
      <svg className="loading-spinner" viewBox="25 25 50 50">
        <circle className="loading-circle" r="20" cy="50" cx="50" />
      </svg>
    </div>
  );
};

export default Loading;
