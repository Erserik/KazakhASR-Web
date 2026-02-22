from rest_framework import serializers

from .models import Transcription


class TranscriptionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Transcription
        fields = [
            "id",
            "audio_filename",
            "audio_size_bytes",
            "result_text",
            "stages_json",
            "processing_time_s",
            "source",
            "created_at",
        ]
