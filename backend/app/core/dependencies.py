from typing import Annotated
from fastapi import Depends

from app.services.yolo import YOLOService, yolo_service


def get_yolo_service():
    return yolo_service


DependsYOLO = Annotated[YOLOService, Depends(get_yolo_service)]
