const Settings = ({
  showSettings,
  scanInterval,
  setScanInterval,
  confidenceThreshold,
  setConfidenceThreshold,
}) => {
  if (!showSettings) return null;

  return (
    <div className="bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-slate-700">
      <h3 className="font-semibold mb-3">Настройки</h3>
      <div className="space-y-3">
        <div>
          <label className="block text-sm font-medium mb-1">
            Интервал сканирования: {scanInterval / 1000}с
          </label>
          <input
            type="range"
            min="1000"
            max="5000"
            step="500"
            value={scanInterval}
            onChange={(e) => setScanInterval(Number(e.target.value))}
            className="w-full"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">
            Порог уверенности: {Math.round(confidenceThreshold * 100)}%
          </label>
          <input
            type="range"
            min="0.1"
            max="0.9"
            step="0.1"
            value={confidenceThreshold}
            onChange={(e) => setConfidenceThreshold(Number(e.target.value))}
            className="w-full"
          />
        </div>
      </div>
    </div>
  );
};

export default Settings;
