import React, { useEffect, useState } from "react";
import VideoPlayer from "./VideoPlayer";
import { fetchVideos } from "../api";

function VideoList() {
  const [videos, setVideos] = useState([]);

  useEffect(() => {
    fetchVideos().then(setVideos);
  }, []);

  return (
    <div>
      <h2>All Videos</h2>
      {videos.map((video) => (
        <div key={video.id}>
          <h3>{video.title}</h3>
          <p>{video.description}</p>
          <VideoPlayer src={video.s3_url} />
        </div>
      ))}
    </div>
  );
}

export default VideoList;