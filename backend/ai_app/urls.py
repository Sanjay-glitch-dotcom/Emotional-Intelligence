from django.urls import path
from . import views

urlpatterns = [
    path('health/', views.health_check, name='health'),
    path('detect-emotion/', views.detect_emotion_view, name='detect-emotion'),
    path('generate-response/', views.generate_response_view, name='generate-response'),
    path('conversation-helper/', views.conversation_helper_view, name='conversation-helper'),
    path('emergency-check/', views.emergency_check_view, name='emergency-check'),
    path('simulate/', views.simulate_view, name='simulate'),
]
