import { useState } from "react";
import "./App.css";
import UnderConstruction from "./Components/UnderConstruction";
import introVideo from "./assets/intro.mp4";

function App() {
  const [showVideo, setShowVideo] = useState(true);

  // When the video ends, hide the video and show the page
  const handleVideoEnd = () => {
    setShowVideo(false);
  };

  return (
    <>
      {showVideo ? (
        <div className="video-container">
          <video
            src={introVideo}
            autoPlay
            muted
            onEnded={handleVideoEnd}
            className="intro-video"
          />
        </div>
      ) : (
        <UnderConstruction />
      )}
    </>
  );
}

export default App;
