
import { useTranslation } from 'react-i18next';
import { FaMapMarkerAlt } from 'react-icons/fa';
import { useRef, useEffect, useState } from "react";
import VayotsDzor from './components/VayotsDzor';
import Booking from "./components/Booking";
import { FaWhatsapp, FaViber } from "react-icons/fa";
import './App.css';

import {
  FaInstagram,
  FaFacebookF,
} from 'react-icons/fa';

import { FaListAlt } from 'react-icons/fa';

const images = {
  hero: '/images/hero.png',
  tasting: '/images/about.png',
  wine: '/images/wine.png',
  vayotsDzor: '/images/tasting.png',
  nrbuyn: '/images/nrbuyn.png'
};

function App() {
  const { t, i18n } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

const closeMenu = () => setIsMenuOpen(false);
  const [rates, setRates] = useState({
    USD: null,
    RUB: null
  });

  useEffect(() => {
    const getExchangeRates = async () => {
      try {
        const [usdResponse, rubResponse] = await Promise.all([
          fetch('https://cb.am/latest.json.php?currency=USD'),
          fetch('https://cb.am/latest.json.php?currency=RUB')
        ]);

        const usdData = await usdResponse.json();
        const rubData = await rubResponse.json();

        setRates({
          USD: Number(usdData.USD),
          RUB: Number(rubData.RUB)
        });
      } catch (error) {
        console.error('Exchange rate error:', error);
      }
    };

    getExchangeRates();
  }, []);
  const priceAMD = 4000;

  const lang = (
    i18n.resolvedLanguage || i18n.language || "hy"
  ).toLowerCase().split("-")[0];

  const formatPrice = (priceAMD) =>
    lang === "en"
      ? rates.USD
        ? `$${(priceAMD / rates.USD).toFixed(2)}`
        : "..."
      : lang === "ru"
        ? rates.RUB
          ? `${(priceAMD / rates.RUB).toFixed(0)} ₽`
          : "..."
        : `${priceAMD.toLocaleString("hy-AM")} ֏`;
  const videoRef = useRef(null);
  const timerRef = useRef(null);

  const startVideo = () => {
    const video = videoRef.current;
    if (!video) return;

    video.currentTime = 0;
    video.play().catch(console.error);
  };

  useEffect(() => {
    // Առաջին մեկնարկից առաջ սպասում է 5 վայրկյան
    timerRef.current = setTimeout(startVideo, 5000);

    return () => clearTimeout(timerRef.current);
  }, []);

  const handleVideoEnd = () => {
    clearTimeout(timerRef.current);

    // Ամեն ավարտից հետո սպասում է 5 վայրկյան
    timerRef.current = setTimeout(startVideo, 5000);
  };
  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang);
  };


  return (
    <div className="winery-site">

      {/* HEADER */}
      {/* HEADER */}
<header className="site-header">
  <a href="#home" className="site-logo" onClick={closeMenu}>
    <img src="/images/logo.png" alt="Khudoyans Winery" className="site-logo-image" />
  </a>

  <nav className="main-nav">
    <a href="#home">{t('nav.home')}</a>
    <a href="#about">{t('nav.about')}</a>
    <a href="#wines">{t('nav.wines')}</a>
    <a href="#vayots-dzor">{t('nav.VayotsDZor')}</a>
    <a href="#contact">{t('nav.contact')}</a>
  </nav>

  <div className="header-right">
    <div className="language-switcher desktop-language">
      {['hy', 'en', 'ru'].map((lang) => (
        <button key={lang} type="button"
          className={i18n.language?.startsWith(lang) ? 'active' : ''}
          onClick={() => changeLanguage(lang)}>
          {lang.toUpperCase()}
        </button>
      ))}
    </div>

    <a href="#booking" className="header-contact">{t('nav.visit')}</a>

    <div className="mobile-header-social">
      <a href="https://www.instagram.com/khudoyans_winery/" target="_blank" rel="noopener noreferrer">
        <FaInstagram />
      </a>
      <a href="https://www.facebook.com/profile.php?id=61593269407010" target="_blank" rel="noopener noreferrer">
        <FaFacebookF />
      </a>
    </div>

    <button className="mobile-menu-toggle" type="button"
      onClick={() => setIsMenuOpen(!isMenuOpen)}>
      {isMenuOpen ? '✕' : '☰'}
    </button>
  </div>

  {isMenuOpen && (
    <div className="mobile-menu-overlay" onClick={closeMenu}></div>
  )}

  <nav className={`mobile-side-menu ${isMenuOpen ? 'open' : ''}`}>
    <div className="mobile-side-menu-header">
      <span>KHUDOYANS WINERY</span>
      <button type="button" onClick={closeMenu}>✕</button>
    </div>

    <a href="#home" onClick={closeMenu}>{t('nav.home')}</a>
    <a href="#about" onClick={closeMenu}>{t('nav.about')}</a>
    <a href="#wines" onClick={closeMenu}>{t('nav.wines')}</a>
    <a href="#vayots-dzor" onClick={closeMenu}>{t('nav.VayotsDZor')}</a>
    <a href="#contact" onClick={closeMenu}>{t('nav.contact')}</a>

    <div className="mobile-menu-divider"></div>

    <div className="language-switcher mobile-language">
      {['hy', 'en', 'ru'].map((lang) => (
        <button key={lang} type="button"
          className={i18n.language?.startsWith(lang) ? 'active' : ''}
          onClick={() => {
            changeLanguage(lang);
            closeMenu();
          }}>
          {lang.toUpperCase()}
        </button>
      ))}
    </div>

    <a href="#booking" className="mobile-menu-visit" onClick={closeMenu}>
      {t('nav.visit')}
    </a>
    
  </nav>
</header>

      <main>


        {/* HERO */}
        <section className="hero-section" id="home">
          <video
            ref={videoRef}
            className="hero-video"
            muted
            playsInline
            preload="auto"
            onEnded={handleVideoEnd}
          >
            <source src="/videos/winery-hero.MP4" type="video/mp4" />

          </video>
        </section>

        {/* ABOUT */}
        <section className="about-section" id="about">

          <div className="section-inner">

            <h2>{t('about.title')}</h2>

            <h3>{t('about.subtitle')}</h3>

            <p>{t('about.p1')}</p>

            <p>{t('about.p2')}</p>

            <p>{t('about.p3')}</p>

            <p>{t('about.p4')}</p>

            <p className="about-highlight">
              {t('about.p5')}
            </p>

          </div>

        </section>

        {/* WINE TASTING */}
        <section className="tasting-section" id="gallery">

          <div className="tasting-image">

            <img
              src={images.tasting}
              alt={t('tasting.title')}
            />

          </div>

          <div className="tasting-content">

            <h2>{t('tasting.title')}</h2>

            <p className="lead">
              {t('tasting.subtitle')}
            </p>

            <p>{t('tasting.p1')}</p>

            <p>{t('tasting.p2')}</p>

            <ul className="experience-list">

              <li>🍷 {t('tasting.item1')}</li>

              <li>🧀 {t('tasting.item2')}</li>

              <li>🥩 {t('tasting.item3')}</li>

              <li>🍇 {t('tasting.item4')}</li>

            </ul>

            <p>{t('tasting.p3')}</p>

            <a href="#booking" className="tasting-button">
              {t('tasting.button')}
            </a>

          </div>

        </section>

        {/* GINESHOGH WINE */}
        <section className="wine-section" id="wines">

          <div className="wine-image">

            <img
              src={images.wine}
              alt={t('wine.title')}
            />

          </div>

          <div className="wine-description">

            <span className="section-kicker">

            </span>

            <h2>{t('wine.title')}</h2>

            <h3>{t('wine.subtitle')}</h3>

            <p>{t('wine.description')}</p>

            <p>{t('wine.details')}</p>

            <div className="wine-details">

              <p>
                <strong>{t('wine.typeLabel')}</strong>{' '}
                {t('wine.type')}
              </p>

              <p>
                <strong>{t('wine.grapeLabel')}</strong>{' '}
                {t('wine.grape')}
              </p>

              <p>
                <strong>{t('wine.vintageLabel')}</strong>{' '}
                {t('wine.vintage')}
              </p>

              <p>
                <strong>{t('wine.originLabel')}</strong>{' '}
                {t('wine.origin')}
              </p>

              <p>
                <strong>{t('wine.productionLabel')}</strong>{' '}
                {t('wine.production')}
              </p>

              <p>
                <strong>{t('wine.alcoholLabel')}</strong>{' '}
                {t('wine.alcohol')}
              </p>


              {/*  GINESOGH WINE PRICE */}
              <div className="wine-price">

                <div className="wine-price-info">
                  <span>{t('wine.priceLabel')}</span>
                  <h4>{formatPrice(4000)}</h4>
                </div>

                <div className="wine-bottle-size">
                  <span>{t('wine.volumeLabel')}</span>
                  <strong>{t('wine.volume')}</strong>
                </div>

              </div>
            </div>

            <a href="#contact" className="wine-button">
              {t('wine.button')}
            </a>

          </div>

        </section>

        {/* NRBUYN WINE */}
        <section className="wine-section nrbUyn-section" id="nrb-uyn">

          <div className="nrbuyn-image">
            <img
              src={images.nrbuyn}
              alt={"NRBUYN - Dry White Wine Voskehat 2026"}
            />
          </div>
          <div className="wine-description">

            <span className="section-kicker">

            </span>

            <h2>{t('nrbUyn.title')}</h2>

            <h3>{t('nrbUyn.subtitle')}</h3>

            <p>{t('nrbUyn.description')}</p>
            <p>{t('nrbUyn.details')}</p>


            <div className="wine-details">

              <p>
                <strong>{t('nrbUyn.typeLabel')}</strong>{' '}
                {t('nrbUyn.type')}
              </p>

              <p>
                <strong>{t('nrbUyn.grapeLabel')}</strong>{' '}
                {t('nrbUyn.grape')}
              </p>

              <p>
                <strong>{t('nrbUyn.vintageLabel')}</strong>{' '}
                {t('nrbUyn.vintage')}
              </p>

              <p>
                <strong>{t('nrbUyn.productionLabel')}</strong>{' '}
                {t('nrbUyn.production')}
              </p>
              <p>
                <strong>{t('wine.productionLabel')}</strong>{' '}
                {t('wine.production')}
              </p>
              <p>
                <strong>{t('nrbUyn.alcoholLabel')}</strong>{' '}
                {t('nrbUyn.alcohol')}
              </p>

            </div>

            {/* NRBUYN PRICE */}
            <div className="wine-price">
              <div className="wine-price-info">
                <span>{t('nrbUyn.priceLabel')}</span>
                <h4>{formatPrice(4500)}</h4>
              </div>

              <div className="wine-bottle-size">
                <span>{t('nrbUyn.volumeLabel')}</span>
                <strong>{t('nrbUyn.volume')}</strong>
              </div>
            </div>



            <a href="#contact" className="wine-button">
              {t('wine.button')}
            </a>

          </div>

        </section>



        {/* SOCIAL MEDIA */}
        <section className="social-section">

          <h2>{t('story.title')}</h2>

          <p>{t('story.description')}</p>

          <div className="social-links">

            <a
              href="https://www.instagram.com/khudoyans_winery"
              target="_blank"
              rel="noreferrer"
            >
              <FaInstagram />
              <span>Instagram</span>
            </a>

            <a
              href="https://www.facebook.com/profile.php?id=61593269407010"
              target="_blank"
              rel="noreferrer"
            >
              <FaFacebookF />
              <span>Facebook</span>
            </a>

            <a
              href="https://www.list.am/item/23546051?ld_src=5"
              target="_blank"
              rel="noreferrer"
            >
              <FaListAlt />
              <span>List.am</span>
            </a>

          </div>

        </section>

        {/* VAYOTS DZOR */}
        <VayotsDzor />


       
{/* CONTACT */}
<section
  id="contact"
  style={{
    display: "grid",
    gridTemplateColumns: "40% 60%",
    alignItems: "center",
    gap: "30px",
    width: "100%",
    padding: "50px 5%",
    boxSizing: "border-box",
    background: "#f8f4ee"
  }}
>
  {/* LEFT - CONTACT INFO */}
  <div className="contact-info" style={{ width: "100%", minWidth: 0 }}>

    <h2>{t('contact.title')}</h2>

    <div className="contact-details">

      <p className="contact-item">
        <span className="contact-icon">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#5b0723"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
            <circle cx="12" cy="10" r="2.5" />
          </svg>
        </span>
        <span>{t('contact.address')}</span>
      </p>

      <div className="contact-item">
        <div className="contact-messengers">
          <a href="https://wa.me/37477151536" target="_blank" rel="noopener noreferrer">
            <FaWhatsapp />
          </a>
          <a href="viber://chat?number=%2B37477151536">
            <FaViber />
          </a>
        </div>
        <a href="tel:+37477151536" className="contact-phone">
          +374 77 15 15 36
        </a>
      </div>

      <div className="contact-item">
        <div className="contact-messengers">
          <a href="https://wa.me/37498142228" target="_blank" rel="noopener noreferrer">
            <FaWhatsapp />
          </a>
          <a href="viber://chat?number=%2B37498142228">
            <FaViber />
          </a>
        </div>
        <a href="tel:+37498142228" className="contact-phone">
          +374 98 14 22 28
        </a>
      </div>

      <a
        className="contact-item"
        href="https://mail.google.com/mail/?view=cm&fs=1&to=khudoyanswinery@gmail.com"
        target="_blank"
        rel="noopener noreferrer"
      >
        <span className="contact-icon">✉</span>
        <span>khudoyanswinery@gmail.com</span>
      </a>

    </div>
  </div>

  {/* RIGHT - MAP AND BUTTON */}
  <div className="contact-map">

    <iframe
      src="https://maps.google.com/maps?q=39.807281,45.111995&t=k&z=18&output=embed"
      width="100%"
      height="300"
      style={{ border: 0 }}
      loading="lazy"
      allowFullScreen
      title="Khudoyans Winery Map"
    ></iframe>

    <a
      href="https://maps.app.goo.gl/p6eDdXwAzkpauqN86"
      target="_blank"
      rel="noopener noreferrer"
      className="map-button"
    >
      {t('contact.map')} ↗
    </a>

  </div>
</section>


        {/* BOOKING */}
        <Booking />
      </main>

      {/* FOOTER */}
      <footer className="site-footer">

        <div className="footer-brand">

          <img
            src="/images/logo.png"
            alt="Khudoyans Winery"
            className="site-logo-image"
          />
        </div>

        <p>{t('footer.rights')}</p>

      </footer>

    </div>

  );

}

export default App;
