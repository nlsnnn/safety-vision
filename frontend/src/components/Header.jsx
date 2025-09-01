import { Shield, Settings } from "lucide-react";

const Header = ({
  threatLevel,
  streamActive,
  showSettings,
  setShowSettings,
}) => {
  return (
    <div className="bg-slate-800/50 backdrop-blur border-b border-slate-700">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Shield className="w-8 h-8 text-blue-400" />
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              SafetyVision
            </h1>
          </div>

          <div className="flex items-center space-x-4">
            <div
              className={`flex items-center space-x-2 px-3 py-1 rounded-full text-sm font-medium ${
                threatLevel === "high"
                  ? "bg-red-600"
                  : threatLevel === "medium"
                  ? "bg-yellow-600"
                  : streamActive
                  ? "bg-green-600"
                  : "bg-slate-600"
              }`}
            >
              <div
                className={`w-2 h-2 rounded-full ${
                  threatLevel === "high"
                    ? "bg-red-200 animate-pulse"
                    : threatLevel === "medium"
                    ? "bg-yellow-200 animate-pulse"
                    : streamActive
                    ? "bg-green-200"
                    : "bg-slate-400"
                }`}
              />
              {threatLevel === "high"
                ? "ВЫСОКАЯ УГРОЗА"
                : threatLevel === "medium"
                ? "УГРОЗА ОБНАРУЖЕНА"
                : streamActive
                ? "МОНИТОРИНГ АКТИВЕН"
                : "СИСТЕМА ОСТАНОВЛЕНА"}
            </div>

            <button
              onClick={() => setShowSettings(!showSettings)}
              className="p-2 rounded-lg hover:bg-slate-700 transition-colors"
            >
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
