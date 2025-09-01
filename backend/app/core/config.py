from pydantic import BaseModel
from pydantic_settings import BaseSettings


class YOLOConfig(BaseModel):
    model_path: str = "./data/yolo11n.pt"
    fire_model_path: str = "./data/firedetect-11s.pt"


class Settings(BaseSettings):
    yolo: YOLOConfig = YOLOConfig()


settings = Settings()
