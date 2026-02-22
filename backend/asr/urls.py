from django.urls import path

from . import views

urlpatterns = [
    path("transcribe/", views.transcribe, name="transcribe"),
    path("health/", views.health, name="health"),
    path("history/", views.history, name="history"),
]
