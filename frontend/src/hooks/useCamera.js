import { useState, useRef, useEffect } from "react";
import { apiClient } from "../api/client";
import { drawDetections } from "../utils/detectionUtils";

export const useCamera = () => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const overlayCanvasRef = useRef(null);
  const [streamActive, setStreamActive] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    if (streamActive) {
      navigator.mediaDevices
        .getUserMedia({
          video: {
            width: { ideal: 640 },
            height: { ideal: 480 },
          },
        })
        .then((stream) => {
          videoRef.current.srcObject = stream;
          videoRef.current.onloadedmetadata = () => {
            const video = videoRef.current;
            const overlay = overlayCanvasRef.current;
            overlay.width = video.videoWidth;
            overlay.height = video.videoHeight;
          };
        })
        .catch((error) => {
          console.error("Ошибка доступа к камере:", error);
          setStreamActive(false);
        });
    } else {
      if (videoRef.current?.srcObject) {
        videoRef.current.srcObject.getTracks().forEach((track) => track.stop());
        videoRef.current.srcObject = null;
      }
    }
  }, [streamActive]);

  const captureFrame = async (detectType, confidenceThreshold, onDetection) => {
    if (!streamActive || isProcessing) return;

    setIsProcessing(true);
    const canvas = canvasRef.current;
    const video = videoRef.current;

    if (!video || video.videoWidth === 0) {
      setIsProcessing(false);
      return;
    }

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0);

    canvas.toBlob(
      async (blob) => {
        const formData = new FormData();
        formData.append("image", blob, "frame.jpg");

        try {
          const res = await apiClient.post(
            `/image?type=${detectType}`,
            formData,
            {
              headers: { "Content-Type": "multipart/form-data" },
            }
          );

          const filteredDetections = res.data.items.filter(
            (item) => item.confidence >= confidenceThreshold
          );

          drawDetections(
            overlayCanvasRef.current,
            filteredDetections,
            detectType
          );
          onDetection(filteredDetections);
        } catch (e) {
          console.error("Ошибка обработки изображения:", e);
        } finally {
          setIsProcessing(false);
        }
      },
      "image/jpeg",
      0.8
    );
  };

  const toggleStream = () => {
    setStreamActive(!streamActive);
  };

  return {
    videoRef,
    canvasRef,
    overlayCanvasRef,
    streamActive,
    isProcessing,
    captureFrame,
    toggleStream,
  };
};
