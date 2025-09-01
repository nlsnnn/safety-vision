import { Camera, CameraOff } from "lucide-react";

const VideoStream = ({
  videoRef,
  overlayCanvasRef,
  streamActive,
  isProcessing,
  toggleStream,
}) => {
  return (
    <div className="bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-slate-700">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold flex items-center space-x-2">
          <Camera className="w-5 h-5 text-blue-400" />
          <span>Видео поток</span>
        </h3>
        <button
          onClick={toggleStream}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all ${
            streamActive
              ? "bg-red-600 hover:bg-red-700 text-white"
              : "bg-green-600 hover:bg-green-700 text-white"
          }`}
        >
          {streamActive ? (
            <CameraOff className="w-4 h-4" />
          ) : (
            <Camera className="w-4 h-4" />
          )}
          <span>{streamActive ? "Остановить" : "Запустить"}</span>
        </button>
      </div>

      <div className="relative bg-black rounded-lg overflow-hidden">
        {streamActive ? (
          <>
            <video
              ref={videoRef}
              autoPlay
              muted
              playsInline
              className="w-full h-auto"
            />
            <canvas
              ref={overlayCanvasRef}
              className="absolute top-0 left-0 w-full h-full pointer-events-none"
            />
            {isProcessing && (
              <div className="absolute top-2 right-2 bg-blue-600 text-white px-2 py-1 rounded text-xs">
                Обработка...
              </div>
            )}
          </>
        ) : (
          <div className="aspect-video flex items-center justify-center text-slate-400">
            <div className="text-center">
              <CameraOff className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <p>Нажмите "Запустить" для активации мониторинга</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default VideoStream;
