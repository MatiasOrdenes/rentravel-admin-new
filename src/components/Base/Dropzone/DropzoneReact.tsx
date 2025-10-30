import React, { useRef, useEffect } from "react";
import { init } from "./dropzone";
import type { DropzoneProps } from "./index";

const DropzoneReact = (props: DropzoneProps) => {
  const dropzoneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (dropzoneRef.current) {
      init(dropzoneRef.current, props);
    }
  }, [dropzoneRef, props]);

  return (
    <div ref={dropzoneRef} className={props.className || "dropzone"}>
      {props.children}
    </div>
  );
};

export default DropzoneReact;