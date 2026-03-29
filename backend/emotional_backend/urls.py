from django.urls import path, include

urlpatterns = [
    path('api/', include('ai_app.urls')),
]
