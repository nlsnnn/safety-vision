from fastapi import UploadFile
from app.core.dependencies import DependsYOLO
from app.core.schemas import DetectTypes


class PredictService:
    @staticmethod
    async def predict_image(image: UploadFile, type: DetectTypes, yolo: DependsYOLO):
        image_bytes = await image.read()
        predict_data = await yolo.get_predict_data(image_bytes, type_=type)
        return predict_data
