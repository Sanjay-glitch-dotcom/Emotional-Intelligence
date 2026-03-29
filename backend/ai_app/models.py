from mongoengine import Document, StringField, ListField, DateTimeField, DictField, FloatField
from datetime import datetime


class EmotionAnalysis(Document):
    situation = StringField(required=True)
    detected_emotions = ListField(StringField())
    primary_emotion = StringField()
    intensity = FloatField(default=0.5)
    crisis_detected = StringField(default='none')  # none, moderate, high
    created_at = DateTimeField(default=datetime.utcnow)

    meta = {'collection': 'emotion_analyses', 'ordering': ['-created_at']}


class GeneratedResponse(Document):
    situation = StringField(required=True)
    emotion_analysis_id = StringField()
    responses = ListField(StringField())
    what_not_to_say = ListField(DictField())  # [{text, reason}]
    created_at = DateTimeField(default=datetime.utcnow)

    meta = {'collection': 'generated_responses', 'ordering': ['-created_at']}


class Conversation(Document):
    session_id = StringField(required=True)
    messages = ListField(DictField())  # [{role, content, timestamp}]
    created_at = DateTimeField(default=datetime.utcnow)
    updated_at = DateTimeField(default=datetime.utcnow)

    meta = {'collection': 'conversations', 'ordering': ['-updated_at']}


class SimulatorSession(Document):
    session_id = StringField(required=True)
    scenario = StringField()
    messages = ListField(DictField())
    feedback_history = ListField(DictField())
    overall_score = FloatField(default=0.0)
    created_at = DateTimeField(default=datetime.utcnow)

    meta = {'collection': 'simulator_sessions', 'ordering': ['-created_at']}
