from django.contrib import admin

from .models import Transcription


@admin.register(Transcription)
class TranscriptionAdmin(admin.ModelAdmin):
    list_display = ["audio_filename", "source", "processing_time_s", "created_at"]
    list_filter = ["source", "created_at"]
    readonly_fields = ["created_at"]
