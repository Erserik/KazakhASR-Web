import time

from rest_framework import status
from rest_framework.decorators import api_view, parser_classes
from rest_framework.parsers import MultiPartParser
from rest_framework.response import Response

from .asr_client import check_health, transcribe_audio
from .models import Transcription
from .serializers import TranscriptionSerializer

ALLOWED_EXTENSIONS = {".wav", ".mp3", ".flac", ".ogg", ".m4a", ".webm"}
MAX_FILE_SIZE = 50 * 1024 * 1024  # 50 MB


@api_view(["POST"])
@parser_classes([MultiPartParser])
def transcribe(request):
    audio_file = request.FILES.get("file")
    if not audio_file:
        return Response(
            {"error": "No audio file provided."}, status=status.HTTP_400_BAD_REQUEST
        )

    # Validate extension
    filename = audio_file.name.lower()
    ext = "." + filename.rsplit(".", 1)[-1] if "." in filename else ""
    if ext not in ALLOWED_EXTENSIONS:
        return Response(
            {"error": f"Unsupported file type '{ext}'. Allowed: {', '.join(sorted(ALLOWED_EXTENSIONS))}"},
            status=status.HTTP_400_BAD_REQUEST,
        )

    # Validate size
    if audio_file.size > MAX_FILE_SIZE:
        return Response(
            {"error": f"File too large ({audio_file.size} bytes). Max: {MAX_FILE_SIZE} bytes."},
            status=status.HTTP_400_BAD_REQUEST,
        )

    source = request.data.get("source", "upload")

    start = time.time()
    try:
        result = transcribe_audio(audio_file, audio_file.name)
    except Exception as e:
        return Response(
            {"error": f"ASR API error: {str(e)}"},
            status=status.HTTP_502_BAD_GATEWAY,
        )
    elapsed = round(time.time() - start, 2)

    # Save to DB
    transcription = Transcription.objects.create(
        audio_filename=audio_file.name,
        audio_size_bytes=audio_file.size,
        result_text=result.get("text", ""),
        stages_json=result.get("stages", []),
        processing_time_s=elapsed,
        source=source,
    )

    serializer = TranscriptionSerializer(transcription)
    return Response(serializer.data, status=status.HTTP_201_CREATED)


@api_view(["GET"])
def health(request):
    try:
        data = check_health()
        return Response({"status": "ok", "asr": data})
    except Exception as e:
        return Response(
            {"status": "error", "detail": str(e)},
            status=status.HTTP_502_BAD_GATEWAY,
        )


@api_view(["GET"])
def history(request):
    transcriptions = Transcription.objects.all()[:20]
    serializer = TranscriptionSerializer(transcriptions, many=True)
    return Response(serializer.data)
