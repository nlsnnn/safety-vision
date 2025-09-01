import { AlertTriangle } from "lucide-react";
import { detectionTypes } from "../constants/detectionTypes";

const AlertHistory = ({ alertHistory }) => {
  if (alertHistory.length === 0) return null;

  return (
    <div className="bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-slate-700">
      <h3 className="font-semibold mb-3 flex items-center space-x-2">
        <AlertTriangle className="w-5 h-5 text-orange-400" />
        <span>Последние оповещения</span>
      </h3>
      <div className="space-y-2 max-h-64 overflow-y-auto">
        {alertHistory.map((alert) => (
          <div key={alert.id} className="text-xs bg-slate-700/50 rounded p-2">
            <div className="flex justify-between items-center mb-1">
              <span className="font-medium">
                {detectionTypes[alert.type].label}
              </span>
              <span className="text-slate-400">{alert.time}</span>
            </div>
            <div className="text-slate-300">
              {alert.detections.map((d) => d.name).join(", ")}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AlertHistory;
