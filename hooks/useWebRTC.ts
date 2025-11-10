'use client';

import { useState, useRef, useCallback } from 'react';
import { CallState, Call, User, Contact } from '@/types';

export const useWebRTC = () => {
  const [callState, setCallState] = useState<CallState>({
    activeCall: null,
    localStream: null,
    remoteStream: null,
    isAudioEnabled: true,
    isVideoEnabled: true,
  });

  const peerConnection = useRef<RTCPeerConnection | null>(null);

  const initializePeerConnection = useCallback(() => {
    const configuration: RTCConfiguration = {
      iceServers: [
        { urls: 'stun:stun.l.google.com:19302' },
        { urls: 'stun:stun1.l.google.com:19302' },
      ],
    };

    peerConnection.current = new RTCPeerConnection(configuration);

    peerConnection.current.ontrack = (event) => {
      setCallState((prev) => ({
        ...prev,
        remoteStream: event.streams[0],
      }));
    };

    peerConnection.current.onicecandidate = (event) => {
      if (event.candidate) {
        // Send ICE candidate to remote peer via signaling server
        console.log('ICE candidate:', event.candidate);
      }
    };

    peerConnection.current.onconnectionstatechange = () => {
      console.log('Connection state:', peerConnection.current?.connectionState);
    };
  }, []);

  const startCall = async (type: 'audio' | 'video', receiver?: User | Contact) => {
    try {
      const constraints: MediaStreamConstraints = {
        audio: true,
        video: type === 'video',
      };

      const stream = await navigator.mediaDevices.getUserMedia(constraints);
      
      setCallState((prev) => ({
        ...prev,
        localStream: stream,
        activeCall: {
          id: Date.now().toString(),
          type,
          status: 'calling',
          participants: {
            caller: {
              id: '1',
              email: 'user@example.com',
              name: 'Current User',
              role: 'agent',
            },
            receiver: receiver || {
              id: '2',
              email: 'demo@example.com',
              name: 'Demo User',
              role: 'agent',
            },
          },
          startedAt: new Date().toISOString(),
        },
        isAudioEnabled: true,
        isVideoEnabled: type === 'video',
      }));

      initializePeerConnection();

      // Add local stream to peer connection
      stream.getTracks().forEach((track) => {
        peerConnection.current?.addTrack(track, stream);
      });

      // Create and send offer
      const offer = await peerConnection.current?.createOffer();
      await peerConnection.current?.setLocalDescription(offer);

      // In a real app, send offer to remote peer via signaling server
      console.log('Offer created:', offer);

      // Simulate call being answered after 2 seconds
      setTimeout(() => {
        setCallState((prev) => ({
          ...prev,
          activeCall: prev.activeCall
            ? { ...prev.activeCall, status: 'connected' }
            : null,
        }));
      }, 2000);

    } catch (error) {
      console.error('Error starting call:', error);
      alert('Failed to start call. Please check your camera/microphone permissions.');
    }
  };

  const endCall = useCallback(() => {
    // Stop all tracks
    callState.localStream?.getTracks().forEach((track) => track.stop());
    callState.remoteStream?.getTracks().forEach((track) => track.stop());

    // Close peer connection
    peerConnection.current?.close();
    peerConnection.current = null;

    setCallState({
      activeCall: null,
      localStream: null,
      remoteStream: null,
      isAudioEnabled: true,
      isVideoEnabled: true,
    });
  }, [callState.localStream, callState.remoteStream]);

  const toggleAudio = useCallback(() => {
    if (callState.localStream) {
      const audioTrack = callState.localStream.getAudioTracks()[0];
      if (audioTrack) {
        audioTrack.enabled = !audioTrack.enabled;
        setCallState((prev) => ({
          ...prev,
          isAudioEnabled: audioTrack.enabled,
        }));
      }
    }
  }, [callState.localStream]);

  const toggleVideo = useCallback(() => {
    if (callState.localStream) {
      const videoTrack = callState.localStream.getVideoTracks()[0];
      if (videoTrack) {
        videoTrack.enabled = !videoTrack.enabled;
        setCallState((prev) => ({
          ...prev,
          isVideoEnabled: videoTrack.enabled,
        }));
      }
    }
  }, [callState.localStream]);

  return {
    callState,
    startCall,
    endCall,
    toggleAudio,
    toggleVideo,
  };
};
