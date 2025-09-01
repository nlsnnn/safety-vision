import { useState, useEffect } from "react";
import { useCamera } from "./hooks/useCamera";
import { getThreatLevel } from "./utils/detectionUtils";

import {
  Header,
  DetectionTypeSelector,
  VideoStream,
  StatusPanel,
  AlertHistory,
  Settings,
} from "./components";

function App() {
  const {
    videoRef,
    canvasRef,
    overlayCanvasRef,
    streamActive,
    isProcessing,
    captureFrame,
    toggleStream,
  } = useCamera();

  const [detections, setDetections] = useState([]);
  const [detectType, setDetectType] = useState("general");
  const [showSettings, setShowSettings] = useState(false);
  const [scanInterval, setScanInterval] = useState(2000);
  const [confidenceThreshold, setConfidenceThreshold] = useState(0.5);
  const [alertHistory, setAlertHistory] = useState([]);

  const handleDetection = (newDetections) => {
    setDetections(newDetections);

    if (newDetections.length > 0) {
      const alert = {
        id: Date.now(),
        time: new Date().toLocaleTimeString(),
        type: detectType,
        detections: newDetections,
        severity: Math.max(...newDetections.map((d) => d.confidence)),
      };
      setAlertHistory((prev) => [alert, ...prev.slice(0, 4)]);
    }
  };

  const handleToggleStream = () => {
    toggleStream();
    if (streamActive) {
      setDetections([]);
      setAlertHistory([]);
      if (overlayCanvasRef.current) {
        const ctx = overlayCanvasRef.current.getContext("2d");
        ctx.clearRect(
          0,
          0,
          overlayCanvasRef.current.width,
          overlayCanvasRef.current.height
        );
      }
    }
  };

  useEffect(() => {
    if (!streamActive) return;

    const interval = setInterval(() => {
      captureFrame(detectType, confidenceThreshold, handleDetection);
    }, scanInterval);

    return () => clearInterval(interval);
  }, [detectType, streamActive, scanInterval, confidenceThreshold]);

  const threatLevel = getThreatLevel(detections);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      <Header
        threatLevel={threatLevel}
        streamActive={streamActive}
        showSettings={showSettings}
        setShowSettings={setShowSettings}
      />

      <div className="max-w-6xl mx-auto p-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            <DetectionTypeSelector
              detectType={detectType}
              setDetectType={setDetectType}
            />

            <VideoStream
              videoRef={videoRef}
              overlayCanvasRef={overlayCanvasRef}
              streamActive={streamActive}
              isProcessing={isProcessing}
              toggleStream={handleToggleStream}
            />
          </div>

          <div className="space-y-4">
            <StatusPanel detections={detections} />

            <AlertHistory alertHistory={alertHistory} />

            <Settings
              showSettings={showSettings}
              scanInterval={scanInterval}
              setScanInterval={setScanInterval}
              confidenceThreshold={confidenceThreshold}
              setConfidenceThreshold={setConfidenceThreshold}
            />
          </div>
        </div>
      </div>

      <canvas ref={canvasRef} style={{ display: "none" }} />
    </div>
  );
}

export default App;
