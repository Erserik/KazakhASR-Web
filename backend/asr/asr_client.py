import requests
from django.conf import settings


def transcribe_audio(file, filename: str) -> dict:
    """Send audio file to the ASR API and return the JSON response."""
    url = f"{settings.ASR_API_URL}/transcribe"
    headers = {"ngrok-skip-browser-warning": "true"}
    files = {"file": (filename, file, "audio/mpeg")}
    response = requests.post(url, files=files, headers=headers, timeout=120)
    response.raise_for_status()
    return response.json()


def check_health() -> dict:
    """Check ASR API health status."""
    url = f"{settings.ASR_API_URL}/health"
    headers = {"ngrok-skip-browser-warning": "true"}
    response = requests.get(url, headers=headers, timeout=10)
    response.raise_for_status()
    return response.json()
