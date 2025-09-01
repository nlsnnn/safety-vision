import { AlertTriangle, Shield } from "lucide-react";

const StatusPanel = ({ detections }) => {
  const hasActiveThreats = detections.length > 0;

  return (
    <div
      className={`rounded-xl p-4 border-2 ${
        hasActiveThreats
          ? "bg-red-900/30 border-red-500 animate-pulse"
          : "bg-green-900/30 border-green-500"
      }`}
    >
      <div className="flex items-center space-x-2 mb-2">
        {hasActiveThreats ? (
          <AlertTriangle className="w-5 h-5 text-red-400" />
        ) : (
          <Shield className="w-5 h-5 text-green-400" />
        )}
        <span className="font-semibold">
          {hasActiveThreats ? "⚠️ УГРОЗА ОБНАРУЖЕНА!" : "✅ Всё в порядке"}
        </span>
      </div>

      {hasActiveThreats && (
        <div className="space-y-2">
          {detections.map((detection, index) => (
            <div key={index} className="text-sm bg-black/20 rounded p-2">
              <div className="font-medium">{detection.name}</div>
              <div className="text-xs text-slate-300">
                Уверенность: {Math.round(detection.confidence * 100)}%
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default StatusPanel;
