'use client';

import { CallInterface } from '@/components/calls/CallInterface';
import { useWebRTC } from '@/hooks/useWebRTC';

export default function CallsPage() {
  const { callState, startCall, endCall, toggleAudio, toggleVideo } = useWebRTC();

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Audio & Video Calls</h1>
      <CallInterface
        callState={callState}
        onStartCall={startCall}
        onEndCall={endCall}
        onToggleAudio={toggleAudio}
        onToggleVideo={toggleVideo}
      />
    </div>
  );
}
