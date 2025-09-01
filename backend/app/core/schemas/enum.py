from enum import Enum


class DetectTypes(Enum):
    general: str = "general"
    fire: str = "fire"
    vehicle: str = "vehicle"
    animal: str = "animal"
    infra: str = "infrastructure"
