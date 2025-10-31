export async function fetchVideos() {
  const res = await fetch("/api/videos");
  return res.json();
}

export async function getUploadUrl(filename) {
  const res = await fetch("/api/upload-url", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ filename }),
  });
  return res.json();
}