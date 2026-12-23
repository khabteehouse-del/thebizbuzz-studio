"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties, PointerEvent as ReactPointerEvent } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/shared/button";
import { Reveal } from "@/components/shared/reveal";
import { eventReel } from "@/data/event-reel";
import { site } from "@/data/site";
import "./event-reel.css";

/*
  The NIC Karachi session, shown as a reel playing inside an iPhone.
  - The chapters on the left follow the video, and tapping one jumps to it.
  - The glow behind the phone is the video itself: a tiny canvas copy of the
    current frame, blurred, so the room light changes with the footage.
  - The file loads only when the section is close, plays muted, and pauses when
    it leaves the screen. Sound starts only when the visitor asks for it.
  Styles: event-reel.css (all classes start with er-).
*/
const { chapters, duration, poster, video } = eventReel;
const clock = (s: number) => `0:${String(Math.min(59, Math.floor(s))).padStart(2, "0")}`;

export function EventReel() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const glowRef = useRef<HTMLCanvasElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);
  const pausedByUser = useRef(false);

  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [active, setActive] = useState(0);

  /* Load when near, play when visible */
  useEffect(() => {
    const section = sectionRef.current;
    const phone = phoneRef.current;
    if (!section || !phone) return;
    const near = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setReady(true);
          near.disconnect();
        }
      },
      { rootMargin: "500px 0px" }
    );
    const seen = new IntersectionObserver(
      ([entry]) => {
        const el = videoRef.current;
        if (!el) return;
        if (!entry.isIntersecting) el.pause();
        else if (!pausedByUser.current) el.play().catch(() => {});
      },
      { threshold: 0.3 }
    );
    near.observe(section);
    seen.observe(phone);
    return () => {
      near.disconnect();
      seen.disconnect();
    };
  }, [ready]);

  /* Progress, active chapter and the glow, about 12 times a second */
  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      const el = videoRef.current;
      const section = sectionRef.current;
      if (!el || !section) return;
      const t = el.currentTime;
      let index = 0;
      chapters.forEach((c, i) => {
        if (t >= c.at - 0.05) index = i;
      });
      const start = chapters[index].at;
      const end = chapters[index + 1]?.at ?? duration;
      setActive(index);
      section.style.setProperty("--er-total", String(Math.min(1, t / duration)));
      section.style.setProperty("--er-part", String(Math.min(1, Math.max(0, (t - start) / (end - start)))));
      if (el.readyState >= 2) glowRef.current?.getContext("2d")?.drawImage(el, 0, 0, 27, 48);
    }, 80);
    return () => window.clearInterval(timer);
  }, [playing]);

  const play = useCallback(() => {
    pausedByUser.current = false;
    videoRef.current?.play().catch(() => {});
  }, []);

  const toggle = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) play();
    else {
      pausedByUser.current = true;
      el.pause();
    }
  };

  const toggleSound = () => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = !el.muted;
    setMuted(el.muted);
    if (!el.muted) play();
  };

  const jump = (index: number) => {
    const el = videoRef.current;
    if (!el) return;
    el.currentTime = chapters[index].at + 0.05;
    setActive(index);
    play();
  };

  /* The phone leans toward the pointer (mouse only) */
  const lean = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || !phoneRef.current) return;
    const box = event.currentTarget.getBoundingClientRect();
    phoneRef.current.style.setProperty("--ry", `${((event.clientX - box.left) / box.width - 0.5) * 18}deg`);
    phoneRef.current.style.setProperty("--rx", `${(0.5 - (event.clientY - box.top) / box.height) * 10}deg`);
  };
  const settle = () => {
    phoneRef.current?.style.removeProperty("--ry");
    phoneRef.current?.style.removeProperty("--rx");
  };

  return (
    <section ref={sectionRef} id="nic-session" className="er" aria-labelledby="er-title">
      <div className="shell er-grid">
        <div className="er-head">
          <Reveal>
            <p className="section-label">BizBuzz live, NIC Karachi</p>
            <h2 id="er-title" className="er-title">
              One room.
              <br />
              Real AI. <span>Live.</span>
            </h2>
            <p className="er-text">
              On 21 December 2026 we took <strong>AI in Its Practical Implementation</strong> to
              the National Incubation Center: a live app demo, a quiz the whole room played, and
              straight answers about building a career in AI.
            </p>
          </Reveal>
        </div>

        <div className="er-stage" onPointerMove={lean} onPointerLeave={settle}>
          <canvas ref={glowRef} width={27} height={48} className="er-glow" aria-hidden="true" />
          <div ref={phoneRef} className="er-phone">
            <i className="er-key er-key--a" aria-hidden="true" />
            <i className="er-key er-key--b" aria-hidden="true" />
            <i className="er-key er-key--c" aria-hidden="true" />
            <i className="er-key er-key--d" aria-hidden="true" />
            <div className="er-screen">
              <div className="er-status" aria-hidden="true">
                <span>9:41</span>
                <span className="er-island" data-on={playing && !muted}>
                  <b /><b /><b /><b />
                </span>
                <span className="er-battery" />
              </div>
              <button
                type="button"
                className="er-video"
                onClick={toggle}
                aria-label={playing ? "Pause the event reel" : "Play the event reel"}
              >
                <video
                  ref={videoRef}
                  src={ready ? video : undefined}
                  poster={poster}
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  onPlay={() => setPlaying(true)}
                  onPause={() => setPlaying(false)}
                />
                <span className="er-play" data-show={!playing} aria-hidden="true">
                  <Play size={26} fill="currentColor" />
                </span>
              </button>
              <div className="er-dock">
                <button type="button" onClick={toggle} aria-label={playing ? "Pause" : "Play"}>
                  {playing ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}
                </button>
                <span className="er-track" aria-hidden="true"><i /></span>
                <button type="button" onClick={toggleSound} aria-label={muted ? "Turn sound on" : "Turn sound off"}>
                  {muted ? <VolumeX size={17} /> : <Volume2 size={17} />}
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="er-side">
          <ol className="er-list">
            {chapters.map((chapter, i) => (
              <li key={chapter.title}>
                <button
                  type="button"
                  className="er-row"
                  data-active={i === active}
                  aria-current={i === active ? "true" : undefined}
                  onClick={() => jump(i)}
                  style={{ "--i": i } as CSSProperties}
                >
                  <span className="er-time">{clock(chapter.at)}</span>
                  <span className="er-name">{chapter.title}</span>
                  <span className="er-note">{chapter.note}</span>
                </button>
              </li>
            ))}
          </ol>
          <div className="er-actions">
            <Button href={site.whatsapp.eventHref} size="lg" external>
              Host a session with us
            </Button>
            <button type="button" className="er-sound" onClick={toggleSound}>
              {muted ? <Volume2 size={17} /> : <VolumeX size={17} />}
              {muted ? "Watch with sound" : "Mute"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
