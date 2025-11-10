'use client';

import React, { useRef, useEffect } from 'react';
import { Button } from '@/components/ui/Button';
import {
  PhoneIcon,
  PhoneXMarkIcon,
  MicrophoneIcon,
  VideoCameraIcon,
  VideoCameraSlashIcon,
} from '@heroicons/react/24/solid';
import { CallState } from '@/types';

interface CallInterfaceProps {
  callState: CallState;
  onStartCall: (type: 'audio' | 'video') => void;
  onEndCall: () => void;
  onToggleAudio: () => void;
  onToggleVideo: () => void;
}

export const CallInterface: React.FC<CallInterfaceProps> = ({
  callState,
  onStartCall,
  onEndCall,
  onToggleAudio,
  onToggleVideo,
}) => {
  const localVideoRef = useRef<HTMLVideoElement>(null);
  const remoteVideoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (localVideoRef.current && callState.localStream) {
      localVideoRef.current.srcObject = callState.localStream;
    }
  }, [callState.localStream]);

  useEffect(() => {
    if (remoteVideoRef.current && callState.remoteStream) {
      remoteVideoRef.current.srcObject = callState.remoteStream;
    }
  }, [callState.remoteStream]);

  const isCallActive = callState.activeCall?.status === 'connected' || callState.activeCall?.status === 'calling';

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Audio & Video Calls</h2>

      {!isCallActive ? (
        <div className="space-y-4">
          <div className="text-center py-8">
            <p className="text-gray-600 mb-6">Start a new call</p>
            <div className="flex justify-center gap-4">
              <Button
                onClick={() => onStartCall('audio')}
                variant="primary"
                className="flex items-center gap-2"
              >
                <PhoneIcon className="h-5 w-5" />
                Audio Call
              </Button>
              <Button
                onClick={() => onStartCall('video')}
                variant="primary"
                className="flex items-center gap-2"
              >
                <VideoCameraIcon className="h-5 w-5" />
                Video Call
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Call Status */}
          <div className="text-center mb-4">
            <p className="text-lg font-semibold text-gray-900">
              {callState.activeCall?.status === 'calling' ? 'Calling...' : 'Connected'}
            </p>
            {callState.activeCall?.participants.receiver && (
              <p className="text-sm text-gray-600">
                {'name' in callState.activeCall.participants.receiver
                  ? callState.activeCall.participants.receiver.name
                  : 'Unknown'}
              </p>
            )}
          </div>

          {/* Video Streams */}
          {callState.activeCall?.type === 'video' && (
            <div className="relative bg-gray-900 rounded-lg overflow-hidden" style={{ height: '400px' }}>
              {/* Remote Video */}
              <video
                ref={remoteVideoRef}
                autoPlay
                playsInline
                className="w-full h-full object-cover"
              />

              {/* Local Video (Picture-in-Picture) */}
              <div className="absolute top-4 right-4 w-32 h-24 bg-gray-800 rounded-lg overflow-hidden border-2 border-white">
                <video
                  ref={localVideoRef}
                  autoPlay
                  playsInline
                  muted
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          )}

          {/* Audio Only */}
          {callState.activeCall?.type === 'audio' && (
            <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg p-12 text-center">
              <div className="text-white">
                <PhoneIcon className="h-16 w-16 mx-auto mb-4" />
                <p className="text-xl font-semibold">Audio Call in Progress</p>
              </div>
            </div>
          )}

          {/* Call Controls */}
          <div className="flex justify-center gap-4 pt-4">
            <Button
              onClick={onToggleAudio}
              variant={callState.isAudioEnabled ? 'secondary' : 'danger'}
              className="flex items-center gap-2"
            >
              <MicrophoneIcon className="h-5 w-5" />
              {callState.isAudioEnabled ? 'Mute' : 'Unmute'}
            </Button>

            {callState.activeCall?.type === 'video' && (
              <Button
                onClick={onToggleVideo}
                variant={callState.isVideoEnabled ? 'secondary' : 'danger'}
                className="flex items-center gap-2"
              >
                {callState.isVideoEnabled ? (
                  <>
                    <VideoCameraIcon className="h-5 w-5" />
                    Disable Video
                  </>
                ) : (
                  <>
                    <VideoCameraSlashIcon className="h-5 w-5" />
                    Enable Video
                  </>
                )}
              </Button>
            )}

            <Button
              onClick={onEndCall}
              variant="danger"
              className="flex items-center gap-2"
            >
              <PhoneXMarkIcon className="h-5 w-5" />
              End Call
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};
