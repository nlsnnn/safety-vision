from fastapi import APIRouter, UploadFile

from app.core.dependencies import DependsYOLO
from app.api.predict.service import PredictService
from app.core.schemas.enum import DetectTypes


router = APIRouter(tags=["Predict"])


@router.post("/image")
async def predict_image(image: UploadFile, type: DetectTypes, yolo: DependsYOLO):
    data = await PredictService.predict_image(image, type, yolo)
    return {
        "total": len(data),
        "items": data,
    }
