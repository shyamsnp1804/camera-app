import React, { useEffect, useRef } from "react";
import "animate.css";
import { Focus } from "lucide-react";

const App = () => {
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  const startCamera = async () => {
    try {
      if (!videoRef.current) return;
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      videoRef.current.srcObject = stream;
      streamRef.current = stream;
    } catch (error) {
      console.log(error.message);
    }
  };

  const clickImage = () => {
    try {
      if (!videoRef.current) return;

      const video = videoRef.current;

      const canvas = document.createElement("canvas");
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;

      const ctx = canvas.getContext("2d");

      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

      const url = canvas.toDataURL("image/png");

      const a = document.createElement("a");
      a.href = url;
      a.download = "sample.png";
      a.click();
    } catch (err) {
      console.log(err.message);
    }
  };

  useEffect(() => {
    startCamera();
  }, []);

  return (
    <div className="bg-slate-900 h-screen flex items-center justify-center">
      <div className="w-2xl rounded-2xl bg-slate-800 shadow-4xl p-12">
        <h1 className="text-4xl font-bold text-white text-center pb-4">
          My Camera App
        </h1>
        <video
          ref={videoRef}
          autoPlay
          className="w-full bg-black h-90 rounded-2xl p-5"
        />
        <div className="flex items-center justify-center pt-4">
          <button
            onClick={clickImage}
            className="bg-rose-500 rounded text-white p-4 flex items-center justify-center gap-2"
          >
            Click Image
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;
