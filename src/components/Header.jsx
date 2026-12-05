import { useRef, useState } from "react";
import { withBasePath } from "@/constants";

export default function Header({ contactRef }) {
  const [playing, setPlaying] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const videoRef = useRef(null);

  const toggleVideo = async () => {
    const video = videoRef.current;
    if (!video) return;
    if (!video.paused) {
      video.pause();
      return;
    }
    setVideoError(false);
    try {
      await video.play();
    } catch {
      setVideoError(true);
    }
  };

  const scrollToComponent = () => {
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    if (contactRef?.current) {
      contactRef.current.scrollIntoView({ behavior });
      return;
    }
    const fallback = document.getElementById("contact-section");
    if (fallback) {
      fallback.scrollIntoView({ behavior });
    }
  };

  return (
    <header className="App-header" role="banner">
      <div className="App-header__media">
        <video
          ref={videoRef}
          className="App-header__video"
          id="academy-hero-video"
          poster={withBasePath("/assets/hero-video-poster.webp")}
          muted
          playsInline
          preload="none"
          aria-hidden="true"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEnded={() => setPlaying(false)}
          onError={() => { setPlaying(false); setVideoError(true); }}
        >
          <source src={withBasePath("/assets/1.webm")} type="video/webm" />
          הדפדפן שלך אינו תומך בניגון וידאו.
        </video>
      </div>
      <div className="content App-logo-bg">
        <div className="App-header__inner layout-container">
          <h1 className="visually-hidden">Mavlayev Barbershop | Academy - האקדמיה לספרות</h1>
          <div className="row line-container" aria-hidden="true">
            <div className="circle"></div>
            <div className="line"></div>
            <div className="english-title" dir="ltr" lang="en">Mavlayev Barbershop | Academy</div>
            <div className="line"></div>
            <div className="circle"></div>
          </div>

          <img
            src={withBasePath("/assets/logo.png")}
            alt="לוגו אקדמיית Mavlayev"
            className="academy-logo"
            loading="lazy"
          />
          <h2 className="subtitle text-balance">
            להפוך כל ספר לאמן, כל תספורת ליצירת מופת – באקדמיה שבה הדיוק פוגש את הדמיון,
            והחזון הופך למקצוע.
          </h2>
          <div className="buttons">
            <button
              type="button"
              onClick={() => (window.location.href = "https://calmark.io/p/ff2yx")}
              className="button button--primary"
            >
              קביעת תור לתספורת
            </button>
            <button type="button" onClick={scrollToComponent} className="button button--ghost">
              לתאם שיחת ייעוץ
            </button>
          </div>
          <button type="button" className="hero-motion-control" onClick={toggleVideo} aria-controls="academy-hero-video">
            {playing ? "השהיית סרטון הרקע" : "הפעלת סרטון הרקע"}
          </button>
          {videoError && <p className="hero-motion-error" role="status">לא ניתן לנגן את סרטון הרקע. שאר האתר זמין כרגיל.</p>}
        </div>
      </div>
    </header>
  );
}
