import React from "react";

function VideoPlayer({ src }) {
  if (!src) return null;
  return (
    <video width="480" height="320" controls>
      <source src={src} type="video/mp4" />
      Your browser does not support the video tag.
    </video>
  );
}

export default VideoPlayer;