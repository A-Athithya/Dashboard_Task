import React, { useRef, useEffect } from "react";

function RenderTracker() {
  const renderCount = useRef(0);
  useEffect(() => {
    renderCount.current += 1;
  });

  return (
    <p className="render-count">Component rendered {renderCount.current} times</p>
  );
}

export default RenderTracker;
