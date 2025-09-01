import asyncio
import json
import io
from PIL import Image
from ultralytics import YOLO

from app.core.schemas import DetectTypes
from app.core.config import settings


types = {
    DetectTypes.vehicle: [i for i in range(1, 9)],
    DetectTypes.infra: [i for i in range(9, 14)],
    DetectTypes.animal: [i for i in range(14, 22)],
}


class YOLOService:
    def __init__(self):
        self._gen_model = YOLO(settings.yolo.model_path)
        self._fire_model = YOLO(settings.yolo.fire_model_path)

    async def get_predict_data(self, image_bytes: bytes, type_: DetectTypes):
        loop = asyncio.get_event_loop()
        if type_ == DetectTypes.fire:
            model = self._fire_model
        else:
            model = self._gen_model

        classes = types.get(type_)
        return await loop.run_in_executor(
            None, self._process_image, model, image_bytes, classes
        )

    def _process_image(self, model: YOLO, image_bytes: bytes, classes=None):
        """
        CPU/GPU-bound задача: детекция объектов
        """
        image = Image.open(io.BytesIO(image_bytes))
        print(f"{classes=}")
        print(f"{type(classes)=}")
        results = model.predict(image, verbose=False, classes=classes)

        if len(results) > 1:
            return

        return json.loads(results[0].to_json())


yolo_service = YOLOService()
