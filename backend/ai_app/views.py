import uuid
from datetime import datetime
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status

from .models import EmotionAnalysis, GeneratedResponse, Conversation, SimulatorSession
from .services.emotion import detect_emotions
from .services.response import generate_empathetic_responses
from .services.simulator import get_conversation_suggestions
from .services.emergency import check_emergency, simulate_conversation


@api_view(['POST'])
def detect_emotion_view(request):
    """POST /api/detect-emotion"""
    situation = request.data.get('situation', '').strip()
    if not situation:
        return Response({'error': 'Situation text is required'}, status=status.HTTP_400_BAD_REQUEST)

    try:
        result = detect_emotions(situation)

        # Save to MongoDB
        analysis = EmotionAnalysis(
            situation=situation,
            detected_emotions=result.get('detected_emotions', []),
            primary_emotion=result.get('primary_emotion', ''),
            intensity=result.get('intensity', 0.5),
            crisis_detected=result.get('crisis_level', 'none')
        )
        analysis.save()

        return Response({
            'id': str(analysis.id),
            **result
        })
    except Exception as e:
        return Response({'error': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


@api_view(['POST'])
def generate_response_view(request):
    """POST /api/generate-response"""
    situation = request.data.get('situation', '').strip()
    emotion_data = request.data.get('emotion_data', {})

    if not situation:
        return Response({'error': 'Situation text is required'}, status=status.HTTP_400_BAD_REQUEST)

    try:
        result = generate_empathetic_responses(situation, emotion_data)

        # Save to MongoDB
        gen_response = GeneratedResponse(
            situation=situation,
            emotion_analysis_id=request.data.get('emotion_id', ''),
            responses=[r['text'] for r in result.get('responses', [])],
            what_not_to_say=result.get('what_not_to_say', [])
        )
        gen_response.save()

        return Response({
            'id': str(gen_response.id),
            **result
        })
    except Exception as e:
        return Response({'error': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


@api_view(['POST'])
def conversation_helper_view(request):
    """POST /api/conversation-helper"""
    messages = request.data.get('messages', [])
    context = request.data.get('context', '')
    session_id = request.data.get('session_id', str(uuid.uuid4()))

    if not messages:
        return Response({'error': 'Messages are required'}, status=status.HTTP_400_BAD_REQUEST)

    try:
        result = get_conversation_suggestions(messages, context)

        # Save/update conversation in MongoDB
        try:
            convo = Conversation.objects.get(session_id=session_id)
        except Conversation.DoesNotExist:
            convo = Conversation(session_id=session_id, messages=[])

        convo.messages = messages
        convo.updated_at = datetime.utcnow()
        convo.save()

        return Response({
            'session_id': session_id,
            **result
        })
    except Exception as e:
        return Response({'error': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


@api_view(['POST'])
def emergency_check_view(request):
    """POST /api/emergency-check"""
    text = request.data.get('text', '').strip()
    if not text:
        return Response({'error': 'Text is required'}, status=status.HTTP_400_BAD_REQUEST)

    try:
        result = check_emergency(text)
        return Response(result)
    except Exception as e:
        return Response({'error': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


@api_view(['POST'])
def simulate_view(request):
    """POST /api/simulate"""
    action = request.data.get('action', 'reply')  # 'start' or 'reply'
    scenario = request.data.get('scenario', '')
    session_id = request.data.get('session_id', str(uuid.uuid4()))
    user_reply = request.data.get('user_reply', '')

    try:
        if action == 'start':
            # Start a new simulation
            session = SimulatorSession(
                session_id=session_id,
                scenario=scenario,
                messages=[],
                feedback_history=[]
            )

            # Generate opening message from simulated person
            from .services.ai_base import get_ai_response, parse_json_response
            opening_prompt = f"""You are playing a person in this emotional scenario: {scenario}

Start the conversation naturally as this person, expressing your emotional state.
Respond with ONLY this JSON:
{{"opening_message": "Your opening message as this person"}}"""

            resp = get_ai_response(
                messages=[{"role": "user", "content": opening_prompt}],
                temperature=0.8
            )
            try:
                data = parse_json_response(resp)
                opening = data.get('opening_message', "I just don't know what to do anymore...")
            except Exception:
                opening = "I just... I don't know how to feel right now."

            session.messages = [{'role': 'assistant', 'content': opening, 'timestamp': datetime.utcnow().isoformat()}]
            session.save()

            return Response({
                'session_id': session_id,
                'scenario': scenario,
                'opening_message': opening,
                'messages': session.messages
            })

        elif action == 'reply':
            try:
                session = SimulatorSession.objects.get(session_id=session_id)
            except SimulatorSession.DoesNotExist:
                return Response({'error': 'Session not found'}, status=status.HTTP_404_NOT_FOUND)

            result = simulate_conversation(session.scenario, session.messages, user_reply)

            # Update session
            session.messages.append({'role': 'user', 'content': user_reply, 'timestamp': datetime.utcnow().isoformat()})
            session.messages.append({
                'role': 'assistant',
                'content': result['simulated_response'],
                'timestamp': datetime.utcnow().isoformat()
            })
            session.feedback_history.append(result.get('feedback', {}))

            # Calculate overall score
            feedback_list = session.feedback_history
            if feedback_list:
                session.overall_score = sum(f.get('overall_score', 0) for f in feedback_list) / len(feedback_list)

            session.save()

            return Response({
                'session_id': session_id,
                'simulated_response': result['simulated_response'],
                'feedback': result.get('feedback', {}),
                'overall_score': session.overall_score,
                'messages': session.messages,
                'scenario_complete': result.get('scenario_complete', False)
            })

    except Exception as e:
        return Response({'error': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


@api_view(['GET'])
def health_check(request):
    return Response({'status': 'ok', 'message': 'Emotional Intelligence API is running'})
