/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Volume2,
  Volume1,
  VolumeX,
  Maximize,
  Minimize,
  AlertTriangle,
  Loader2,
  RefreshCw,
} from 'lucide-react';

interface VibexLessonVideoPlayerProps {
  src: string;
  fallbackSrcs?: string[];
  poster?: string;
  onEnded?: () => void;
  className?: string;
}

export const VibexLessonVideoPlayer: React.FC<VibexLessonVideoPlayerProps> = ({
  src,
  fallbackSrcs = [],
  poster,
  onEnded,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  // Candidate sources (handles Windows double .mp4.mp4 seamlessly)
  const candidateSrcs = React.useMemo(() => {
    const list: string[] = [];
    if (src.endsWith('.mp4.mp4')) {
      list.push(src);
      list.push(src.replace(/\.mp4\.mp4$/, '.mp4'));
    } else if (src.endsWith('.mp4')) {
      list.push(src);
      list.push(`${src}.mp4`);
    } else {
      list.push(src);
      list.push(`${src}.mp4`);
    }
    if (fallbackSrcs && fallbackSrcs.length > 0) {
      list.push(...fallbackSrcs);
    }
    return Array.from(new Set(list));
  }, [src, fallbackSrcs]);

  const [currentSrcIndex, setCurrentSrcIndex] = useState(0);
  const activeSrc = candidateSrcs[currentSrcIndex] || src;

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isEnded, setIsEnded] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [isScrubbing, setIsScrubbing] = useState(false);

  const controlsTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Reset video state when src changes
  useEffect(() => {
    setCurrentSrcIndex(0);
    setIsLoading(true);
    setHasError(false);
    setIsPlaying(false);
    setIsEnded(false);
    setCurrentTime(0);
    setDuration(0);

    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.pause();
    }
  }, [src]);

  // Fullscreen change listener
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  // Controls auto-hide timer
  const resetControlsTimeout = useCallback(() => {
    setShowControls(true);
    if (controlsTimeoutRef.current) {
      clearTimeout(controlsTimeoutRef.current);
    }
    if (isPlaying && !isEnded) {
      controlsTimeoutRef.current = setTimeout(() => {
        setShowControls(false);
      }, 3000);
    }
  }, [isPlaying, isEnded]);

  const handleMouseMove = () => {
    resetControlsTimeout();
  };

  const handlePlayPause = () => {
    if (!videoRef.current) return;

    if (isPlaying) {
      videoRef.current.pause();
    } else {
      if (isEnded) {
        videoRef.current.currentTime = 0;
        setIsEnded(false);
      }
      videoRef.current.play().catch((err) => {
        console.error('Video playback failed:', err);
      });
    }
  };

  const handleReplay = () => {
    if (!videoRef.current) return;
    videoRef.current.currentTime = 0;
    videoRef.current.play().catch((err) => {
      console.error('Video playback failed:', err);
    });
    setIsPlaying(true);
    setIsEnded(false);
  };

  const handleMuteToggle = () => {
    if (!videoRef.current) return;
    const nextMuted = !isMuted;
    videoRef.current.muted = nextMuted;
    setIsMuted(nextMuted);
    if (nextMuted) {
      videoRef.current.volume = 0;
    } else {
      videoRef.current.volume = volume || 0.8;
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (videoRef.current) {
      videoRef.current.volume = val;
      videoRef.current.muted = val === 0;
      setIsMuted(val === 0);
    }
  };

  const handleFullscreenToggle = () => {
    if (!containerRef.current) return;

    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().catch((err) => {
        console.error('Error attempting to enable fullscreen:', err);
      });
    } else {
      document.exitFullscreen().catch((err) => {
        console.error('Error attempting to exit fullscreen:', err);
      });
    }
  };

  const handleTimeUpdate = () => {
    if (!videoRef.current || isScrubbing) return;
    setCurrentTime(videoRef.current.currentTime);
  };

  const handleLoadedMetadata = () => {
    if (!videoRef.current) return;
    setDuration(videoRef.current.duration || 0);
    setIsLoading(false);
  };

  const handleEnded = () => {
    setIsPlaying(false);
    setIsEnded(true);
    setShowControls(true);
    if (onEnded) onEnded();
  };

  const handleVideoError = () => {
    if (currentSrcIndex < candidateSrcs.length - 1) {
      setCurrentSrcIndex((prev) => prev + 1);
    } else {
      setIsLoading(false);
      setHasError(true);
    }
  };

  const handleRetry = () => {
    setHasError(false);
    setIsLoading(true);
    setCurrentSrcIndex(0);
    if (videoRef.current) {
      videoRef.current.load();
    }
  };

  // Seek bar scrub handling
  const seekToPosition = (clientX: number) => {
    if (!progressBarRef.current || !videoRef.current || !duration) return;
    const rect = progressBarRef.current.getBoundingClientRect();
    const pos = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const newTime = pos * duration;
    videoRef.current.currentTime = newTime;
    setCurrentTime(newTime);
  };

  const handleProgressBarClick = (e: React.MouseEvent<HTMLDivElement>) => {
    seekToPosition(e.clientX);
  };

  const handleProgressBarMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    setIsScrubbing(true);
    seekToPosition(e.clientX);

    const onMouseMove = (moveEvent: MouseEvent) => {
      seekToPosition(moveEvent.clientX);
    };

    const onMouseUp = () => {
      setIsScrubbing(false);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
  };

  const formatTime = (timeInSeconds: number) => {
    if (isNaN(timeInSeconds) || timeInSeconds < 0) return '0:00';
    const minutes = Math.floor(timeInSeconds / 60);
    const seconds = Math.floor(timeInSeconds % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  // Real media error UI: honest, real path, retry option
  if (hasError) {
    return (
      <div
        className={`w-full max-w-4xl aspect-video bg-[#0D0E17] rounded-3xl border border-[#303348] flex flex-col items-center justify-center p-8 text-center shadow-2xl relative overflow-hidden ${className}`}
      >
        <div className="w-16 h-16 rounded-2xl bg-[#FF8066]/10 border border-[#FF8066]/20 flex items-center justify-center mb-4 text-[#FF8066]">
          <AlertTriangle className="w-8 h-8" />
        </div>
        <h3 className="text-[#F6F4FF] font-extrabold text-lg sm:text-xl">
          Lesson Video Couldn't Be Loaded
        </h3>
        <p className="text-[#A9A8BA] text-sm mt-2 max-w-md leading-relaxed">
          The requested video media asset could not be opened by the player.
        </p>
        <div className="mt-3 px-4 py-2 rounded-xl bg-[#151725] border border-[#303348] text-left max-w-lg w-full">
          <span className="text-[11px] font-mono text-[#A99BFF] block uppercase tracking-wider mb-1">
            File Path Attempted
          </span>
          <span className="text-xs text-[#F6F4FF] font-mono break-all block selection:bg-[#FF8066]/30">
            {activeSrc}
          </span>
        </div>
        <button
          onClick={handleRetry}
          className="mt-6 px-6 py-2.5 rounded-xl bg-[#8067FF] hover:bg-[#6952E6] text-white font-bold text-xs flex items-center gap-2 shadow-lg shadow-[#8067FF]/25 transition-all hover:scale-[1.02]"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Retry Loading</span>
        </button>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className={`relative w-full max-w-5xl aspect-video max-h-[74vh] bg-[#0D0E17] rounded-3xl overflow-hidden border border-[#303348] group shadow-2xl select-none flex items-center justify-center ${className}`}
    >
      {/* Loading Spinner */}
      {isLoading && !hasError && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0D0E17]/90 z-20 backdrop-blur-sm">
          <Loader2 className="w-10 h-10 text-[#8067FF] animate-spin mb-3" />
          <span className="text-xs font-mono font-medium text-[#A9A8BA]">
            Loading video...
          </span>
        </div>
      )}

      {/* HTML5 Video Element */}
      <video
        key={activeSrc}
        ref={videoRef}
        src={activeSrc}
        poster={poster}
        playsInline
        preload="metadata"
        className="w-full h-full object-contain bg-black"
        onCanPlay={() => setIsLoading(false)}
        onLoadedMetadata={handleLoadedMetadata}
        onTimeUpdate={handleTimeUpdate}
        onError={handleVideoError}
        onEnded={handleEnded}
        onPause={() => setIsPlaying(false)}
        onPlay={() => setIsPlaying(true)}
        onClick={handlePlayPause}
      />

      {/* Big Central Overlay (Play / Pause / Replay) */}
      <div
        className={`absolute inset-0 flex items-center justify-center pointer-events-none transition-opacity duration-300 z-10 ${
          showControls || !isPlaying ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {!isLoading && (
          <button
            onClick={isEnded ? handleReplay : handlePlayPause}
            className="pointer-events-auto w-20 h-20 rounded-full bg-[#8067FF]/90 hover:bg-[#8067FF] text-white flex items-center justify-center backdrop-blur-md shadow-2xl shadow-[#8067FF]/40 hover:scale-110 transition-all border border-white/20 active:scale-95"
            aria-label={isEnded ? 'Replay' : isPlaying ? 'Pause' : 'Play'}
          >
            {isEnded ? (
              <RotateCcw className="w-8 h-8" />
            ) : isPlaying ? (
              <Pause className="w-8 h-8" />
            ) : (
              <Play className="w-8 h-8 ml-1" />
            )}
          </button>
        )}
      </div>

      {/* Modern Bottom Controls Bar */}
      <div
        className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-4 sm:p-6 flex flex-col gap-3 transition-opacity duration-300 z-10 ${
          showControls || !isPlaying ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Seek Bar */}
        <div
          ref={progressBarRef}
          onClick={handleProgressBarClick}
          onMouseDown={handleProgressBarMouseDown}
          className="relative w-full h-2 bg-white/20 hover:h-3 rounded-full cursor-pointer transition-all flex items-center group/scrub"
        >
          {/* Progress fill */}
          <div
            className="h-full bg-gradient-to-r from-[#8067FF] to-[#A99BFF] rounded-full relative"
            style={{ width: `${progressPercent}%` }}
          >
            {/* Scrub head */}
            <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-3.5 h-3.5 rounded-full bg-white shadow-md opacity-0 group-hover/scrub:opacity-100 transition-opacity" />
          </div>
        </div>

        {/* Controls Row */}
        <div className="flex items-center justify-between gap-4">
          {/* Left Controls: Play/Pause, Replay, Volume, Timestamp */}
          <div className="flex items-center gap-3">
            <button
              onClick={isEnded ? handleReplay : handlePlayPause}
              className="p-2 rounded-xl text-[#F6F4FF] hover:bg-white/10 transition-colors"
              title={isPlaying ? 'Pause (Space)' : 'Play (Space)'}
            >
              {isEnded ? (
                <RotateCcw className="w-5 h-5 text-[#8067FF]" />
              ) : isPlaying ? (
                <Pause className="w-5 h-5" />
              ) : (
                <Play className="w-5 h-5 fill-current" />
              )}
            </button>

            <button
              onClick={handleReplay}
              className="p-2 rounded-xl text-[#A9A8BA] hover:text-[#F6F4FF] hover:bg-white/10 transition-colors"
              title="Replay video"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            {/* Volume Toggle & Slider */}
            <div className="flex items-center gap-2 group/vol">
              <button
                onClick={handleMuteToggle}
                className="p-2 rounded-xl text-[#A9A8BA] hover:text-[#F6F4FF] hover:bg-white/10 transition-colors"
                title={isMuted ? 'Unmute' : 'Mute'}
              >
                {isMuted || volume === 0 ? (
                  <VolumeX className="w-5 h-5 text-[#FF8066]" />
                ) : volume < 0.5 ? (
                  <Volume1 className="w-5 h-5" />
                ) : (
                  <Volume2 className="w-5 h-5" />
                )}
              </button>

              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={isMuted ? 0 : volume}
                onChange={handleVolumeChange}
                className="w-16 sm:w-20 h-1 bg-white/20 accent-[#8067FF] rounded-lg cursor-pointer transition-opacity"
              />
            </div>

            {/* Time display */}
            <span className="text-xs font-mono text-[#F6F4FF] ml-1">
              {formatTime(currentTime)}{' '}
              <span className="text-[#A9A8BA]">/ {formatTime(duration)}</span>
            </span>
          </div>

          {/* Right Controls: Fullscreen */}
          <div className="flex items-center gap-2">
            <button
              onClick={handleFullscreenToggle}
              className="p-2 rounded-xl text-[#A9A8BA] hover:text-[#F6F4FF] hover:bg-white/10 transition-colors"
              title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
            >
              {isFullscreen ? (
                <Minimize className="w-5 h-5" />
              ) : (
                <Maximize className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
