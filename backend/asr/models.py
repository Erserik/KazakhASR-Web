from django.db import models


class Transcription(models.Model):
    class Source(models.TextChoices):
        UPLOAD = "upload", "File Upload"
        MICROPHONE = "microphone", "Microphone"

    audio_filename = models.CharField(max_length=255)
    audio_size_bytes = models.PositiveIntegerField()
    result_text = models.TextField(blank=True, default="")
    stages_json = models.JSONField(default=list, blank=True)
    processing_time_s = models.FloatField(null=True, blank=True)
    source = models.CharField(
        max_length=20, choices=Source.choices, default=Source.UPLOAD
    )
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return f"{self.audio_filename} — {self.created_at:%Y-%m-%d %H:%M}"
