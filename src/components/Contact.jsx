import { forwardRef, useState } from "react";
import useWindowSize from "../hooks/useWindowSize";
import Form from "./Form";

const MAP_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY;

const buildMapUrl = ({ size, zoom }) =>
  `https://maps.googleapis.com/maps/api/staticmap?markers=color:white%7Ccenter=Halulav+St+25%2C+Nof+Hagalil&scale=2&zoom=${zoom}&size=${size}&maptype=roadmap&format=png${
    MAP_KEY ? `&key=${MAP_KEY}` : ""
  }&map_id=ac719b618b3ec786`;

const MAP_URLS = {
  small: buildMapUrl({ size: "400x350", zoom: 17 }),
  medium: buildMapUrl({ size: "500x150", zoom: 16 }),
  large: buildMapUrl({ size: "550x250", zoom: 16 }),
  xlarge: buildMapUrl({ size: "1800x1024", zoom: 16 }),
};

const MAP_ALT_TEXT = "מפת הגעה למספרה ולאקדמיה בנוף הגליל";

const Contact = forwardRef(function Contact(_props, ref) {
  const { width } = useWindowSize();
  const [showMap, setShowMap] = useState(false);

  const mapSrc = (() => {
    if (!width) return MAP_URLS.xlarge;
    if (width < 768) return MAP_URLS.small;
    if (width <= 1000) return MAP_URLS.medium;
    if (width <= 1500) return MAP_URLS.large;
    return MAP_URLS.xlarge;
  })();

  return (
    <section
      className="contact-section section"
      id="contact-section"
      ref={ref}
      aria-labelledby="contact-heading"
    >
      <div className="right-pane" dir="rtl">
        <h2 id="contact-heading">רוצה עוד פרטים?</h2>
        <p className="contact-text">
          כתובת: <br />
          מרכז חני סנטר, הלולב 25, נוף הגליל
        </p>
        <p className="contact-text">
          פלאפון: {" "}
          <a className="contact-link" href="tel:+972527481028">
            052-7481028
          </a>
        </p>
        <div className="media-frame media-frame--map">
          {showMap && MAP_KEY ? (
            <img src={mapSrc} alt={MAP_ALT_TEXT} loading="lazy" decoding="async" referrerPolicy="strict-origin-when-cross-origin" />
          ) : MAP_KEY ? (
            <button type="button" onClick={() => setShowMap(true)} aria-label="הצגת מפה באמצעות Google Maps">
              הצגת מפה באמצעות Google Maps
            </button>
          ) : null}
          <p>
            <a className="contact-link" href="https://www.google.com/maps/search/?api=1&amp;query=Halulav%2025%2C%20Nof%20HaGalil">
              פתיחת הוראות הגעה ב־Google Maps
            </a>
          </p>
        </div>
        <Form />
      </div>

    </section>
  );
});
export default Contact;
