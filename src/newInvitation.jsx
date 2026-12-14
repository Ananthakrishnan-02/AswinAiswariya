import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import { CalendarDays, MapPin, Volume2, VolumeX } from "lucide-react";
import details from "./weddingDetails";

const OpenContext = createContext(false);

const RING_CIRCUMFERENCE = 2 * Math.PI * 44;

// key, label, value that fills the ring completely
const UNITS = [
  ["cd", "Days", 365],
  ["ch", "Hours", 24],
  ["cm", "Minutes", 60],
  ["cs", "Seconds", 60]
];

function getCountdown(target) {
  const seconds = Math.max(0, Math.floor((target - Date.now()) / 1000));
  return {
    cd: Math.floor(seconds / 86400),
    ch: Math.floor(seconds / 3600) % 24,
    cm: Math.floor(seconds / 60) % 60,
    cs: seconds % 60
  };
}

/* Reveals its children the first time they scroll into view,
   but only after the cover has been opened. */
function Reveal({ as: Tag = "div", variant = "rise", delay = 0, plain = false, className = "", children, ...rest }) {
  const ref = useRef(null);
  const open = useContext(OpenContext);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    if (!open || seen) return undefined;
    const node = ref.current;
    if (!node) return undefined;
    if (!("IntersectionObserver" in window)) {
      setSeen(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [open, seen]);

  const classes = [plain ? "" : `nv-reveal nv-reveal--${variant}`, seen ? "is-in" : "", className]
    .filter(Boolean)
    .join(" ");

  return (
    <Tag ref={ref} className={classes} style={{ "--d": `${delay}ms` }} {...rest}>
      {children}
    </Tag>
  );
}

function Petals({ count = 14 }) {
  const petals = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const r = (n) => {
          const x = Math.sin((i + 1) * 12.9898 + n * 78.233) * 43758.5453;
          return x - Math.floor(x);
        };
        return {
          left: r(1) * 100,
          size: 9 + r(2) * 13,
          duration: 13 + r(3) * 11,
          delay: -r(4) * 22,
          drift: (r(5) - 0.5) * 180,
          spin: 200 + r(6) * 380,
          tone: i % 3
        };
      }),
    [count]
  );

  return (
    <div className="nv-petals" aria-hidden="true">
      {petals.map((p, i) => (
        <span
          key={i}
          className={`nv-petal nv-petal--${p.tone}`}
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size * 1.25,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            "--drift": `${p.drift}px`,
            "--spin": `${p.spin}deg`
          }}
        />
      ))}
    </div>
  );
}

function Countdown({ countdown }) {
  return (
    <div className="nv-count">
      {UNITS.map(([key, label, max]) => {
        const value = countdown[key];
        const fraction = Math.min(1, value / max);
        return (
          <div className="nv-tile" key={key}>
            <svg className="nv-ring" viewBox="0 0 100 100" aria-hidden="true">
              <circle className="nv-ring-track" cx="50" cy="50" r="44" />
              <circle
                className="nv-ring-bar"
                cx="50"
                cy="50"
                r="44"
                strokeDasharray={RING_CIRCUMFERENCE}
                strokeDashoffset={RING_CIRCUMFERENCE * (1 - fraction)}
                style={value === 0 ? { transition: "none" } : undefined}
              />
            </svg>
            <div className="nv-tile-body">
              <b className="nv-digit" key={`${key}-${value}`}>{String(value).padStart(2, "0")}</b>
              <span>{label}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function Person({ person, alt, variant }) {
  return (
    <Reveal className="nv-person" variant={variant}>
      <div className="nv-arch">
        <img src={person.photo} alt={alt} />
      </div>
      <h2 className="nv-name">{person.name}</h2>
      <p className="nv-desc">{person.description}</p>
      <p className="nv-small">{person.address}</p>
    </Reveal>
  );
}

function EventCard({ event }) {
  return (
    <Reveal as="section" className="nv-event" id={event.id} variant="zoom">
      <h2 className="nv-h">{event.title}</h2>
      <p className="nv-time">{event.time}</p>
      <p className="nv-venue">
        {event.venue}
        <br />
        {event.address}
      </p>
      <div className="nv-qr">
        <img src={event.qr} alt={`QR code for ${event.venue}`} />
      </div>
      <p className="nv-small">Scan for location, or tap below</p>
      <div className="nv-actions">
        <a className="nv-btn" href={event.mapsUrl} target="_blank" rel="noopener noreferrer">
          <MapPin size={16} /> Get directions
        </a>
        <a className="nv-btn nv-btn--alt" href={event.calendarUrl} target="_blank" rel="noopener noreferrer">
          <CalendarDays size={16} /> Add to calendar
        </a>
      </div>
    </Reveal>
  );
}

export default function NewInvitation() {
  const [open, setOpen] = useState(false);
  const [gone, setGone] = useState(false);
  const [countdown, setCountdown] = useState(() => getCountdown(new Date(details.dateISO).getTime()));
  const [musicOn, setMusicOn] = useState(false);
  const [musicNote, setMusicNote] = useState("");
  const audioRef = useRef(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(getCountdown(new Date(details.dateISO).getTime()));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  // Lock scrolling while the cover is closed; remove the cover once the doors have opened.
  useEffect(() => {
    if (!open) {
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = "";
      };
    }
    document.body.style.overflow = "";
    const timer = window.setTimeout(() => setGone(true), 2400);
    return () => window.clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    if (!musicNote) return undefined;
    const timer = window.setTimeout(() => setMusicNote(""), 4500);
    return () => window.clearTimeout(timer);
  }, [musicNote]);

  async function toggleMusic() {
    const audio = audioRef.current;
    if (!audio) return;
    if (musicOn) {
      audio.pause();
      setMusicOn(false);
      return;
    }
    try {
      await audio.play();
      setMusicOn(true);
    } catch {
      setMusicNote("To enable music, add your own wedding-music.mp3 file inside public/music.");
    }
  }

  const rsvpUrl = details.whatsappNumber
    ? `https://wa.me/${details.whatsappNumber}?text=${encodeURIComponent("Hello! I would like to confirm my attendance for Ashwin and Aiswarya's wedding.")}`
    : "";

  return (
    <OpenContext.Provider value={open}>
      <main className="nv-app">
        <audio ref={audioRef} src={details.musicFile} loop preload="none" />

        <button
          className="nv-music"
          onClick={toggleMusic}
          aria-label={musicOn ? "Pause music" : "Play music"}
        >
          {musicOn ? <Volume2 size={17} /> : <VolumeX size={17} />}
          <span>{musicOn ? "Music on" : "Play music"}</span>
          {musicOn && (
            <span className="nv-eq" aria-hidden="true">
              <i /><i /><i />
            </span>
          )}
        </button>
        {musicNote && <p className="nv-toast" role="status">{musicNote}</p>}

        {open && <Petals />}

        {/* Cover: the photograph parts like temple doors when tapped */}
        <div className={`nv-cover${open ? " is-open" : ""}${gone ? " is-gone" : ""}`} aria-hidden={open}>
          <div className="nv-door nv-door--l">
            <img src="/images/original-1.jpg" alt="Ashwin and Aiswarya" />
          </div>
          <div className="nv-door nv-door--r">
            <img src="/images/original-1.jpg" alt="" />
          </div>
          <button
            className="nv-cover-btn"
            aria-label="Open the invitation"
            onClick={() => setOpen(true)}
            disabled={open}
            tabIndex={open ? -1 : 0}
          >
            <span className="nv-veil">
              <img className="nv-veil-g" src="/images/original-2.png" alt="" />
              <img className="nv-veil-t" src="/images/original-3.png" alt="A Celebration of Love: Ashwin and Aiswarya" />
              <span className="nv-veil-d">Sunday, 24 January 2027</span>
            </span>
            <span className="nv-hint">
              <i className="nv-hint-dot" aria-hidden="true" />
              Tap to open the invitation
            </span>
          </button>
        </div>

        <div className={`nv-content${open ? " is-live" : ""}`}>
          <header className="nv-intro">
            <img className="nv-top-deco" src="/images/original-4.png" alt="" />
            <p className="nv-message">
              With joyful hearts, and with the blessings of our families, we invite you to share the day we begin our life together. Come for the ceremony, stay for the celebration, and bless us with your presence.
            </p>
          </header>

          <Reveal as="section" className="nv-section" aria-labelledby="nv-cd-title">
            <h2 className="nv-h" id="nv-cd-title">Counting down to the muhurtham</h2>
            <p className="nv-small">Sunday, 24 January 2027 · India time</p>
            <Countdown countdown={countdown} />
          </Reveal>

          <section className="nv-section nv-people">
            <Person person={details.people[0]} alt="Ashwin" variant="left" />
            <Reveal as="h2" variant="zoom" className="nv-with">with</Reveal>
            <Person person={details.people[1]} alt="Aiswarya" variant="right" />
          </section>

          <section className="nv-section">
            <Reveal as="h2" className="nv-h">Our wedding day</Reveal>
            <Reveal as="ul" plain className="nv-timeline">
              {details.events.map((event, index) => (
                <li key={event.id} style={{ "--i": index }}>
                  <span className="nv-dot" aria-hidden="true" />
                  <b>{event.timeline}</b>
                  <span className="nv-where">
                    {event.id === "thalikettu"
                      ? "Pallissery Bagavathy Temple, Urakam, Thrissur"
                      : event.id === "wedding"
                        ? "Laxmi Auditorium, Urakam, Thrissur"
                        : "MP Hall, Koduvayur, Palakkad"}
                  </span>
                </li>
              ))}
            </Reveal>
          </section>

          {details.events.map((event) => (
            <EventCard event={event} key={event.id} />
          ))}

          <Reveal as="section" className="nv-section nv-closing">
            <h2 className="nv-h">Your presence &amp; blessings are our greatest gifts</h2>
            <p className="nv-small">Best compliments from Family &amp; Friends</p>
            {rsvpUrl && (
              <a className="nv-btn nv-rsvp" href={rsvpUrl} target="_blank" rel="noopener noreferrer">
                RSVP on WhatsApp
              </a>
            )}
          </Reveal>

          <section className="nv-section">
            <Reveal as="h2" className="nv-h">A Celebration of Love</Reveal>
            <div className="nv-gallery">
              <Reveal variant="wipe" className="nv-shot nv-shot--wide">
                <img src="/images/original-1.jpg" alt="Ashwin and Aiswarya" />
              </Reveal>
              <Reveal variant="wipe" delay={150} className="nv-shot nv-shot--arch">
                <img src="/images/original-5.png" alt="Ashwin" />
              </Reveal>
              <Reveal variant="wipe" delay={300} className="nv-shot nv-shot--arch">
                <img src="/images/original-6.png" alt="Aiswarya" />
              </Reveal>
              <Reveal variant="wipe" delay={150} className="nv-shot nv-shot--wide">
                <img src="/images/original-9.png" alt="Wedding Reception" />
              </Reveal>
            </div>
          </section>
        </div>

        <footer className="nv-footer">ASHWIN &amp; AISWARYA · 24 JANUARY 2027</footer>
      </main>
    </OpenContext.Provider>
  );
}