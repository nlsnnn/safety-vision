import { Eye } from "lucide-react";
import { detectionTypes } from "../constants/detectionTypes";

const DetectionTypeSelector = ({ detectType, setDetectType }) => {
  return (
    <div className="bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-slate-700">
      <h3 className="font-semibold mb-3 flex items-center space-x-2">
        <Eye className="w-5 h-5 text-blue-400" />
        <span>Тип мониторинга</span>
      </h3>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
        {Object.entries(detectionTypes).map(([key, type]) => (
          <button
            key={key}
            onClick={() => setDetectType(key)}
            className={`p-3 rounded-lg border-2 transition-all text-sm font-medium ${
              detectType === key
                ? "border-blue-500 bg-blue-500/20 text-blue-300"
                : "border-slate-600 hover:border-slate-500 bg-slate-700/50"
            }`}
          >
            <div className="text-xl mb-1">{type.icon}</div>
            <div>{type.label}</div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default DetectionTypeSelector;
