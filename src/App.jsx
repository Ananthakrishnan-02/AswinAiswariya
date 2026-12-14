import { useEffect, useRef, useState } from "react";
import { CalendarDays, MapPin, Music2, Volume2, VolumeX } from "lucide-react";
import details from "./weddingDetails";

const publicAsset = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;

function getCountdown(target) {
  const seconds = Math.max(0, Math.floor((target - Date.now()) / 1000));
  return {
    cd: Math.floor(seconds / 86400),
    ch: Math.floor(seconds / 3600) % 24,
    cm: Math.floor(seconds / 60) % 60,
    cs: seconds % 60
  };
}

function EventCard({ event }) {
  const mapsUrl =
    event.id === "wedding"
      ? "https://www.google.com/maps/dir//Laxmi+Auditorium,+C6JC%2B766,+Urakam,+Thrissur,+Keralam+680562/@8.5164613,76.9988664,15z/data=!4m8!4m7!1m0!1m5!1m1!1s0x3ba7f11f671abf51:0x9074f3a9924c50b2!2m2!1d76.2205075!2d10.4305845?entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D"
      : event.mapsUrl;

  return (
    <section className="event-card" id={event.id}>
      <h2>{event.title}</h2>
      <p className="time">{event.time}</p>
      <p>{event.venue}<br />{event.address}</p>

      <img
        className="qr"
        src={event.qr}
        alt={`QR code for ${event.venue}`}
      />

      <p className="small">Scan for location, or tap below</p>

      <a
        className="btn"
        href={mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        <MapPin size={16} /> Get directions
      </a>

      <a
        className="btn alt"
        href={event.calendarUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        <CalendarDays size={16} /> Add to calendar
      </a>
    </section>
  );
}

export default function App() {
  const [coverOpen, setCoverOpen] = useState(false);
  const [countdown, setCountdown] = useState(() => getCountdown(new Date(details.dateISO).getTime()));
  const [musicOn, setMusicOn] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(getCountdown(new Date(details.dateISO).getTime()));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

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
      window.alert("To enable music, add your own wedding-music.mp3 file inside public/music.");
    }
  }

  const rsvpUrl = details.whatsappNumber
    ? `https://wa.me/${details.whatsappNumber}?text=${encodeURIComponent("Hello! I would like to confirm my attendance for Ashwin and Aiswarya's wedding.")}`
    : "";

  return (
    <main>
      <audio ref={audioRef} src={details.musicFile} loop preload="none" />
      {/* <button className="music-control" onClick={toggleMusic} aria-label={musicOn ? "Pause music" : "Play music"}>
        {musicOn ? <Volume2 size={17} /> : <VolumeX size={17} />}
        <span>{musicOn ? "Music on" : "Play music"}</span>
      </button> */}

      <button
        id="cover"
        className={coverOpen ? "open" : ""}
        aria-label="Open the invitation"
        onClick={() => setCoverOpen((value) => !value)}
      >
        <img className="photo" src={publicAsset("images/original-1.jpg")} alt="Ashwin and Aiswarya" />
        <span id="veil">
          <img className="g" src={publicAsset("images/original-2.png")} alt="" />
          <img className="t" src={publicAsset("images/original-3.png")} alt="A Celebration of Love: Ashwin and Aiswarya" />
          <span className="d">Sunday, 24 January 2027</span>
        </span>
        {!coverOpen && <span id="hint">Tap here ✦</span>}
      </button>

      <div className="invitation-content">
        <img className="top-decoration" src={publicAsset("images/original-4.png")} alt="" />
        <p className="invitation-message">
          With joyful hearts, and with the blessings of our families, we invite you to share the day we begin our life together. Come for the ceremony, stay for the celebration, and bless us with your presence.
        </p>

        <section className="countdown-section">
          <h2 id="cdTitle">Counting down to the muhurtham</h2>
          <p className="small">Sunday, 24 January 2027 · India time</p>
          <div className="count">
            {[
              ["cd", "Days"], ["ch", "Hours"], ["cm", "Minutes"], ["cs", "Seconds"]
            ].map(([key, label]) => (
              <div key={key}>
                <b>{String(countdown[key]).padStart(2, "0")}</b>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="people-section">
          <div className="person">
            <img className="person-photo" src={details.people[0].photo} alt="Ashwin" />
            <h2>{details.people[0].name}</h2>
            <p>{details.people[0].description}</p>
            <p className="small">{details.people[0].address}</p>
          </div>
          <h2 className="with">with</h2>
          <div className="person">
            <img className="person-photo" src={details.people[1].photo} alt="Aiswarya" />
            <h2>{details.people[1].name}</h2>
            <p>{details.people[1].description}</p>
            <p className="small">{details.people[1].address}</p>
          </div>
        </section>

        <section className="schedule-section">
          <h2>Our wedding day</h2>
          <ul className="day">
            {details.events.map((event) => (
              <li key={event.id}>
                <b>{event.timeline}</b><br />
                {event.id === "thalikettu" ? "Pallissery Bagavathy Temple, Urakam, Thrissur" :
                  event.id === "wedding" ? "Laxmi Auditorium, Urakam, Thrissur" :
                    "MP Hall, Koduvayur, Palakkad"}
              </li>
            ))}
          </ul>
        </section>

        {details.events.map((event) => <EventCard event={event} key={event.id} />)}

        <section className="closing-section">
          <h2>Your presence &amp; blessings are our greatest gifts</h2>
          <p className="small">Best compliments from Family &amp; Friends</p>
          {rsvpUrl && <a className="btn rsvp" href={rsvpUrl} target="_blank" rel="noopener noreferrer">RSVP on WhatsApp</a>}
        </section>
      </div>
    </main>
  );
}
