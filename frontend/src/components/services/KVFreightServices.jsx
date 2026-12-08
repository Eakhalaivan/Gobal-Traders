import { useEffect, useRef } from "react";
import ServiceStrip from "./ServiceStrip";
import "../../styles/KVFreightServices.css";

const VIDEO_1080P =
  "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/409763c0-95f4-49d3-a601-dc564d55072b.mp4";
const VIDEO_720P =
  "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/b3718419-7a0a-478d-bfb0-0ff8bef7f3f7.mp4";
const POSTER_URL =
  "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/2307e4bf-be39-42b4-b579-e168aeccabf0.jpg";

const A_VIEWPORTS = 2.4;

function clamp(v, min, max) {
  return Math.min(max, Math.max(min, v));
}

function KVFreightServices() {
  const trackRef = useRef(null);
  const videoRef = useRef(null);
  const giantLettersRef = useRef(null);
  const stripRef = useRef(null);
  const readoutRef = useRef(null);
  const cardRefs = useRef([]);

  useEffect(() => {
    const track = trackRef.current;
    const video = videoRef.current;
    const giantLetters = giantLettersRef.current;
    const strip = stripRef.current;
    const readout = readoutRef.current;

    if (!track || !video || !giantLetters || !strip || !readout) return;

    let vw = window.innerWidth;
    let vh = window.innerHeight;
    let bViewports = 1.6;
    let stripWidth = 1800;
    let lettersWidth = 1600;
    let curTime = 0;
    let targetTime = 0;
    let pendingSeek = false;
    let activeSrc = "";

    let lastScrollY = window.scrollY;
    let lastStamp = performance.now();
    let smoothedSpeed = 0;
    let smoothedLocalScroll = 0;
    let cardOffsets = [];
    let rafId = 0;

    const selectVideoSource = () => {
      const nextSrc = vw <= 900 ? VIDEO_720P : VIDEO_1080P;
      if (nextSrc !== activeSrc) {
        activeSrc = nextSrc;
        video.src = nextSrc;
        video.load();
      }
    };

    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const layout = () => {
      vw = window.innerWidth;
      vh = window.innerHeight;
      selectVideoSource();

      const isNarrowOrPortrait = vw < 768 || vw <= vh;
      let clipW;
      let clipH;
      let clipLeft;
      let clipTop;

      if (isNarrowOrPortrait) {
        clipW = vw;
        clipH = clipW * (1080 / 1920);
        clipLeft = 0;
        clipTop = 0.36 * vh - 0.448 * clipH;
      } else {
        const scale = Math.max(vw / 1920, vh / 1080);
        clipW = 1920 * scale;
        clipH = 1080 * scale;
        clipLeft = (vw - clipW) / 2;
        clipTop = (vh - clipH) / 2;
      }

      video.style.width = `${clipW}px`;
      video.style.height = `${clipH}px`;
      video.style.left = `${clipLeft}px`;
      video.style.top = `${clipTop}px`;

      const edgePx = clipTop + 0.448 * clipH;
      const splitPx = clipTop + 0.55 * clipH;
      track.style.setProperty("--kv-edge-px", `${edgePx}px`);
      track.style.setProperty("--kv-split-px", `${splitPx}px`);

      stripWidth = strip.scrollWidth || 1800;
      lettersWidth = giantLetters.scrollWidth || 1600;
      cardOffsets = cardRefs.current.map((card) => (card ? card.offsetLeft : 0));
      bViewports = ((stripWidth + 0.45 * vw) / vw) * 1.1;
      track.style.height = reducedMotionQuery.matches
        ? `${vh}px`
        : `${(1 + A_VIEWPORTS + bViewports) * vh}px`;
      if (window.__lenis) {
        window.__lenis.resize();
      }
    };

    const onSeeked = () => {
      if (pendingSeek && Math.abs(video.currentTime - targetTime) > 1 / 60) {
        pendingSeek = false;
        try {
          video.currentTime = targetTime;
        } catch {
          // Ignore seek errors before metadata completes
        }
      }
    };

    video.addEventListener("seeked", onSeeked);

    const tick = (now) => {
      const y = window.scrollY;
      const dt = clamp(now - lastStamp, 4, 50);
      const rawSpeed = (Math.abs(y - lastScrollY) / (dt / 1000)) / 32;
      const speedEase = 1 - Math.exp(-dt * 0.012);
      smoothedSpeed += (rawSpeed - smoothedSpeed) * speedEase;
      lastScrollY = y;
      lastStamp = now;

      const trackRect = track.getBoundingClientRect();
      if (trackRect.top > vh + 120 || trackRect.bottom < -120) {
        rafId = requestAnimationFrame(tick);
        return;
      }

      const totalScrollable = (A_VIEWPORTS + bViewports) * vh;
      const targetLocalScroll = clamp(-trackRect.top, 0, totalScrollable);
      const scrollEase = 1 - Math.exp(-dt * 0.014);
      smoothedLocalScroll += (targetLocalScroll - smoothedLocalScroll) * scrollEase;
      const localScroll =
        Math.abs(targetLocalScroll - smoothedLocalScroll) < 0.25
          ? targetLocalScroll
          : smoothedLocalScroll;

      const aPx = A_VIEWPORTS * vh;
      const bPx = bViewports * vh;
      const q = clamp(localScroll / aPx, 0, 1);

      const duration =
        Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 4.04;
      targetTime = q * Math.max(0, duration - 1 / 48);

      track.style.setProperty("--kv-ph", q >= 0.94 ? "1" : "0");

      const r = clamp((localScroll - aPx) / bPx, 0, 1);
      const stripX = vw - r * (stripWidth + 0.45 * vw);
      const lettersX = vw - r * (lettersWidth + vw);

      strip.style.transform = `translate3d(${stripX.toFixed(2)}px, 0, 0)`;
      giantLetters.style.transform = `translate3d(${lettersX.toFixed(2)}px, 0, 0)`;

      cardRefs.current.forEach((card, i) => {
        if (!card) return;
        const cardLeft = stripX + (cardOffsets[i] ?? card.offsetLeft);
        const s = clamp((0.98 - cardLeft / vw) / 0.3, -0.4, 1.6) * 100;
        card.style.setProperty("--s", s.toFixed(2));
      });

      const kmh = clamp(Math.round(smoothedSpeed), 0, 99);
      readout.textContent = `${String(kmh).padStart(2, "0")} KM/H`;

      const videoEase = 1 - Math.exp(-dt * 0.016);
      curTime += (targetTime - curTime) * videoEase;
      if (video.readyState >= 1) {
        const diff = Math.abs(video.currentTime - curTime);
        if (diff > 1 / 42) {
          if (!video.seeking) {
            pendingSeek = false;
            video.currentTime = curTime;
          } else {
            pendingSeek = true;
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    const onLoadedMetadata = () => {
      if (reducedMotionQuery.matches) {
        const duration =
          Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 4.04;
        video.currentTime = Math.max(0, duration - 1 / 48);
      }
    };

    video.addEventListener("loadedmetadata", onLoadedMetadata);
    window.addEventListener("resize", layout, { passive: true });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(layout);
    }
    layout();

    if (reducedMotionQuery.matches) {
      track.style.setProperty("--kv-ph", "1");
      if (video.readyState >= 1) onLoadedMetadata();
    } else {
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", layout);
      video.removeEventListener("seeked", onSeeked);
      video.removeEventListener("loadedmetadata", onLoadedMetadata);
    };
  }, []);

  return (
    <div ref={trackRef} className="kv-freight-section">
      <div className="kv-sticky-scene">
        <video
          ref={videoRef}
          className="kv-freight-video"
          muted
          playsInline
          preload="auto"
          poster={POSTER_URL}
        />

        <div ref={giantLettersRef} className="kv-giant-letters" aria-hidden="true">
          OUR SERVICES
        </div>

        <div ref={readoutRef} className="kv-speed-readout">
          00 KM/H
        </div>

        <div className="kv-band">
          <ServiceStrip stripRef={stripRef} cardRefs={cardRefs} />
          <a className="kv-services-pill" href="#services">
            Our services
          </a>
        </div>
      </div>
    </div>
  );
}

export default KVFreightServices;
