import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FourthSection from "@/components/FourthSection";
import Header from "@/components/Header";
import Introduction from "@/components/Introduction";
import Lessons from "@/components/Lessons";
import Navbar from "@/components/Navbar";
import Head from "next/head";
import { useEffect, useRef, useState } from "react";

const PREVIEW = process.env.NEXT_PUBLIC_SITE_PREVIEW === "true";
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";
const SITE_NAME = "Mavlayev Barbershop | Academy";
const SITE_URL = "https://imbarber.com/";
const PAGE_TITLE = `${SITE_NAME} – מספרת גברים ואקדמיה לספרות בנוף הגליל`;
const WEBSITE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  alternateName: "Mavlayev Barbershop",
  url: SITE_URL,
};

export default function Home() {
  const contactRef = useRef(null);
  const [isFourthSectionVisible, setFourthSectionVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setFourthSectionVisible(true);
        }
      },
      { threshold: 0.1 } // Adjust threshold as needed
    );

    const target = document.getElementById("fourth-section-placeholder");
    if (target) {
      observer.observe(target);
    }

    return () => {
      if (target) {
        observer.unobserve(target);
      }
    };
  }, []);

  return (
    <>
      <Head>
        <title>{PAGE_TITLE}</title>
        {!PREVIEW && <link rel="canonical" href={SITE_URL} />}
        {!PREVIEW && <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(WEBSITE_SCHEMA) }}
        />}
        <meta
          name="description"
          content="ברוכים הבאים לMavlayev Academy - Academy & Barbershop, האקדמיה לספרות של Mavlayev Academy, מספרה לגברים ומוצרי שיער וטיפוח בנוף הגליל"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta
          property="og:title"
          content={PAGE_TITLE}
        />
        <meta
          property="og:image"
          content="https://alonilk2.github.io/map1/logo-barber.png"
        />
        <meta
          property="og:description"
          content="ברוכים הבאים לMavlayev Academy - Academy & Barbershop, האקדמיה לספרות של Mavlayev Academy, מספרה לגברים ומוצרי שיער וטיפוח בנוף הגליל"
        />
        <meta property="og:url" content={SITE_URL} />
        <meta property="og:site_name" content={SITE_NAME} />
        <meta
          name="keywords"
          content="Mavlayev, Academy, Barbershop, ספרות, נוף הגליל, תספורת, אקדמיה, מספרה, מוצרים למספרות, שיער, מכונות תספורת, מוצרי שיער, טיפוח, קורסים לספרות, קורסים לתספורת, לימודי ספרות, לימודי תספורת, הדרכות לספרים, הדרכות לתספורת, סדנאות לספרות, סדנאות לתספורת, מקצוע הספרות, מקצוע התספורת, ספרות גברים, ספר גברים, תספורת גברים, עיצוב שיער גברים"
        />
        <meta name="author" content="Idan Mavlayev" />
        <link rel="icon" type="image/png" sizes="96x96" href={`${BASE_PATH}/favicon-mavlayev.png`} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Rubik:wght@300..900&display=swap"
          rel="stylesheet"
        />
      </Head>
  <div className="App" id="top">
  <a className="site-skip-link" href="#main-content">דילוג לתוכן הראשי</a>
  <Navbar />

        <main id="main-content">
        <Header contactRef={contactRef} />
        <Introduction contactRef={contactRef} />
        <Lessons />
        <Contact ref={contactRef} />
        <div id="fourth-section-placeholder" style={{ maxHeight: "0px" }}></div>
        {isFourthSectionVisible && <FourthSection />}
        </main>
        <Footer />
      </div>
    </>
  );
}
