import { detectionTypes } from "../constants/detectionTypes";

export const drawDetections = (overlayCanvas, detections, detectType) => {
  if (!overlayCanvas) return;

  const ctx = overlayCanvas.getContext("2d");
  ctx.clearRect(0, 0, overlayCanvas.width, overlayCanvas.height);

  detections.forEach((detection) => {
    const { box, name, confidence } = detection;
    const color = detectionTypes[detectType]?.color || "red";

    ctx.strokeStyle =
      color === "red"
        ? "#ef4444"
        : color === "yellow"
        ? "#eab308"
        : color === "green"
        ? "#22c55e"
        : color === "blue"
        ? "#3b82f6"
        : "#a855f7";
    ctx.lineWidth = 3;
    ctx.strokeRect(box.x1, box.y1, box.x2 - box.x1, box.y2 - box.y1);

    ctx.fillStyle = ctx.strokeStyle;
    ctx.fillRect(box.x1, box.y1 - 25, 150, 25);
    ctx.fillStyle = "white";
    ctx.font = "14px Arial";
    ctx.fillText(
      `${name} (${Math.round(confidence * 100)}%)`,
      box.x1 + 5,
      box.y1 - 8
    );
  });
};

export const getThreatLevel = (detections) => {
  if (detections.length === 0) return "low";

  const maxConfidence = Math.max(...detections.map((d) => d.confidence));
  return maxConfidence > 0.8 ? "high" : "medium";
};
