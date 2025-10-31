import React from "react";
import VideoList from "./components/VideoList";
import UploadForm from "./components/UploadForm";

function App() {
  return (
    <div>
      <h1>Teaching Videos</h1>
      <UploadForm />
      <VideoList />
    </div>
  );
}

export default App;