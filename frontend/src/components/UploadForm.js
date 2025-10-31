import React, { useState } from "react";
import { getUploadUrl } from "../api";

function UploadForm() {
  const [file, setFile] = useState(null);

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return;
    const res = await getUploadUrl(file.name);
    const uploadUrl = res.url;
    await fetch(uploadUrl, {
      method: "PUT",
      body: file,
      headers: {
        "Content-Type": file.type,
      },
    });
    alert("Upload successful!");
  };

  return (
    <form onSubmit={handleUpload}>
      <input type="file" accept="video/mp4" onChange={e => setFile(e.target.files[0])} />
      <button type="submit">Upload Video</button>
    </form>
  );
}

export default UploadForm;