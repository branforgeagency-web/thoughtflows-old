import React, { useEffect, useRef, useState } from 'react';
import './CinematicHero.css';
import { mediaUrl } from '../config/media';
import NewYearHeroDecor, { SHOW_NEWYEAR_DECOR } from './NewYearHeroDecor';
const homevideo = mediaUrl('images/hero-video.mp4');

const MAX_RELOAD_ATTEMPTS = 3;
const STALL_PLAY_THRESHOLD_MS = 4000;
const STALL_RELOAD_THRESHOLD_MS = 7500;

const CinematicHero = () => {
  const wrapperRef = useRef(null);
  const videoRef = useRef(null);
  const isInViewRef = useRef(true);
  const lastProgressRef = useRef({ time: 0, at: Date.now() });
  const reloadAttemptsRef = useRef(0);
  const pendingResumeTimeRef = useRef(null);
  const retryTimerRef = useRef(null);
  const [videoReady, setVideoReady] = useState(false);

  const startVideoPlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    video.defaultMuted = true;
    video.muted = true;
    if (video.paused || video.ended) {
      video.play().catch(() => {});
    }
  };

  const recoverVideo = () => {
    const video = videoRef.current;
    if (!video || reloadAttemptsRef.current >= MAX_RELOAD_ATTEMPTS) return;
    reloadAttemptsRef.current += 1;
    pendingResumeTimeRef.current =
      Number.isFinite(video.currentTime) && video.currentTime > 0
        ? video.currentTime
        : null;
    video.load();
    startVideoPlayback();
  };

  useEffect(() => {
    const video = videoRef.current;
    const wrapper = wrapperRef.current;
    if (!video) return undefined;

    startVideoPlayback();
    // If the video was already cached and playing before React attached handlers
    if (!video.paused && video.readyState >= 2) {
      setVideoReady(true);
    }

    const handleVisibilityOrFocus = () => {
      if (document.visibilityState === 'visible' && isInViewRef.current) {
        lastProgressRef.current.at = Date.now();
        startVideoPlayback();
      }
    };

    const handleOnline = () => {
      reloadAttemptsRef.current = 0;
      if (document.visibilityState === 'visible' && isInViewRef.current) {
        if (video.error || video.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) {
          recoverVideo();
        } else {
          startVideoPlayback();
        }
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityOrFocus);
    window.addEventListener('pageshow', handleVisibilityOrFocus);
    window.addEventListener('focus', handleVisibilityOrFocus);
    window.addEventListener('online', handleOnline);

    let observer;
    if (wrapper && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        ([entry]) => {
          isInViewRef.current = entry.isIntersecting;
          if (entry.isIntersecting && document.visibilityState === 'visible') {
            lastProgressRef.current.at = Date.now();
            startVideoPlayback();
          }
        },
        { threshold: 0.05 }
      );
      observer.observe(wrapper);
    }

    const watchdog = setInterval(() => {
      if (document.visibilityState !== 'visible' || !isInViewRef.current) return;

      if (video.paused || video.ended) {
        startVideoPlayback();
        return;
      }

      const elapsed = Date.now() - lastProgressRef.current.at;
      if (video.readyState >= 2 && elapsed >= STALL_RELOAD_THRESHOLD_MS) {
        lastProgressRef.current.at = Date.now();
        recoverVideo();
      } else if (elapsed >= STALL_PLAY_THRESHOLD_MS) {
        video.play().catch(() => {});
      }
    }, 2500);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityOrFocus);
      window.removeEventListener('pageshow', handleVisibilityOrFocus);
      window.removeEventListener('focus', handleVisibilityOrFocus);
      window.removeEventListener('online', handleOnline);
      if (observer) observer.disconnect();
      clearInterval(watchdog);
      if (retryTimerRef.current) clearTimeout(retryTimerRef.current);
    };
  }, []);

  const handleLoadedMetadata = () => {
    const video = videoRef.current;
    if (!video) return;
    const resumeAt = pendingResumeTimeRef.current;
    if (
      resumeAt !== null &&
      Number.isFinite(video.duration) &&
      resumeAt < video.duration - 0.5
    ) {
      video.currentTime = resumeAt;
    }
    pendingResumeTimeRef.current = null;
    startVideoPlayback();
  };

  const handlePlaying = () => {
    lastProgressRef.current = {
      time: videoRef.current ? videoRef.current.currentTime : 0,
      at: Date.now(),
    };
    setVideoReady(true);
  };

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video) return;
    if (Math.abs(video.currentTime - lastProgressRef.current.time) > 0.05) {
      lastProgressRef.current = { time: video.currentTime, at: Date.now() };
      reloadAttemptsRef.current = 0;
      if (!videoReady) setVideoReady(true);
    }
  };

  const handlePause = () => {
    if (document.visibilityState === 'visible' && isInViewRef.current) {
      setTimeout(startVideoPlayback, 150);
    }
  };

  const handleEnded = () => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = 0;
    startVideoPlayback();
  };

  const handleError = () => {
    if (reloadAttemptsRef.current >= MAX_RELOAD_ATTEMPTS) return;
    const delay = 1500 * (reloadAttemptsRef.current + 1);
    if (retryTimerRef.current) clearTimeout(retryTimerRef.current);
    retryTimerRef.current = setTimeout(recoverVideo, delay);
  };

  return (
    <div
      ref={wrapperRef}
      className="cinematic-hero-wrapper"
      role="region"
      aria-label="Hero Section"
    >
      {/* =========================================================================
          HERO UNDERLAYER (Video, Navigation & Footer)
          ========================================================================= */}
      <div className="hero-underlayer">
        {/* Background Video */}
        <video
          ref={videoRef}
          className={`hero-media-video ${videoReady ? 'is-ready' : ''}`}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onLoadedMetadata={handleLoadedMetadata}
          onLoadedData={startVideoPlayback}
          onCanPlay={startVideoPlayback}
          onCanPlayThrough={startVideoPlayback}
          onPlaying={handlePlaying}
          onTimeUpdate={handleTimeUpdate}
          onPause={handlePause}
          onEnded={handleEnded}
          onError={handleError}
        >
          <source src={homevideo} type="video/mp4" />
        </video>

        {/* Dark Gradient Overlay */}
        <div
          className={`hero-gradient-overlay${SHOW_NEWYEAR_DECOR ? ' hero-gradient-overlay--night' : ''}`}
          aria-hidden="true"
        />

        {/* New Year 2027 midnight fireworks show and offer tag (hero only) */}
        <NewYearHeroDecor />

        {/* Bottom Minimal Footer Row */}
        <div className="hero-footer-row">
          <div className="hero-footer-tagline">
            NO.1 MEDICAL CODING TRAINING
          </div>
        </div>
      </div>
    </div>
  );
};

export default CinematicHero;
