"use client";

import { useState } from "react";

type Language = "en" | "fr";

const copy = {
  en: {
    eyebrow: "TOGETHER WITH OUR FAMILIES",
    names: "Marlyse & Alfred",
    intro: "joyfully invite you to celebrate",
    wedding: "the beginning of forever",
    dateLabel: "THE WEDDING DAY",
    date: "Date to be announced",
    venueLabel: "THE CELEBRATION",
    venue: "Venue details coming soon",
    story: "A day of love, laughter and beautiful memories.",
    rsvp: "Your presence would mean the world to us.",
    button: "RSVP",
    details: "Wedding details",
    note: "The date, venue and schedule will be shared with invited guests.",
    access: "Have an invitation code?",
    accessHint: "Enter the private code shared with you to view your invitation.",
    codePlaceholder: "Your invitation code",
    continue: "Continue",
    demo: "Preview experience · Demo content",
    footer: "MADE WITH LOVE"
  },
  fr: {
    eyebrow: "AVEC LA BÉNÉDICTION DE NOS FAMILLES",
    names: "Marlyse & Alfred",
    intro: "ont la joie de vous inviter à célébrer",
    wedding: "le début d'une belle histoire",
    dateLabel: "LE GRAND JOUR",
    date: "Date à confirmer",
    venueLabel: "LA CÉLÉBRATION",
    venue: "Le lieu sera communiqué bientôt",
    story: "Une journée d'amour, de joie et de beaux souvenirs.",
    rsvp: "Votre présence serait un immense bonheur pour nous.",
    button: "Confirmer ma présence",
    details: "Informations du mariage",
    note: "La date, le lieu et le programme seront communiqués aux invités.",
    access: "Vous avez un code d'invitation ?",
    accessHint: "Saisissez le code privé reçu pour consulter votre invitation.",
    codePlaceholder: "Votre code d'invitation",
    continue: "Continuer",
    demo: "Aperçu · Contenu de démonstration",
    footer: "CRÉÉ AVEC AMOUR"
  }
} satisfies Record<Language, Record<string, string>>;

export default function Home() {
  const [language, setLanguage] = useState<Language>("en");
  const [code, setCode] = useState("");
  const [message, setMessage] = useState("");
  const t = copy[language];

  function handleCodeSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(
      language === "en"
        ? "Private invitation access will be activated when guest codes are configured."
        : "L'accès privé sera activé lorsque les codes des invités seront configurés."
    );
  }

  return (
    <main className="site-shell">
      <div className="topbar">
        <a className="monogram" href="#" aria-label="Marlyse and Alfred home">M<span>&</span>A</a>
        <div className="topbar-right">
          <span className="edition">A CELEBRATION OF LOVE</span>
          <div className="language-switch" aria-label="Choose language">
            <button className={language === "en" ? "active" : ""} onClick={() => setLanguage("en")}>EN</button>
            <span>/</span>
            <button className={language === "fr" ? "active" : ""} onClick={() => setLanguage("fr")}>FR</button>
          </div>
        </div>
      </div>

      <section className="hero">
        <div className="hero-frame">
          <div className="ornament ornament-top">✳</div>
          <p className="eyebrow">{t.eyebrow}</p>
          <p className="small-script">the wedding celebration of</p>
          <h1>{t.names}</h1>
          <div className="flourish"><span /> <b>✧</b> <span /></div>
          <p className="hero-intro">{t.intro}</p>
          <p className="hero-subtitle">{t.wedding}</p>
          <div className="hero-bottom">
            <span>EST. WITH LOVE</span>
            <span className="hero-heart">♡</span>
            <span>FOREVER & ALWAYS</span>
          </div>
        </div>
        <div className="side-note">TWO HEARTS · ONE JOURNEY</div>
      </section>

      <section className="details-section" id="details">
        <div className="section-heading">
          <span className="eyebrow">SAVE THE DATE</span>
          <h2>{t.details}</h2>
          <p>{t.note}</p>
        </div>
        <div className="detail-grid">
          <article className="detail-card">
            <span className="detail-icon">✧</span>
            <p className="eyebrow">{t.dateLabel}</p>
            <h3>{t.date}</h3>
            <span className="detail-rule" />
            <p>{language === "en" ? "A moment to remember" : "Un moment inoubliable"}</p>
          </article>
          <article className="detail-card">
            <span className="detail-icon">⌖</span>
            <p className="eyebrow">{t.venueLabel}</p>
            <h3>{t.venue}</h3>
            <span className="detail-rule" />
            <p>{language === "en" ? "Location to be shared" : "Adresse à communiquer"}</p>
          </article>
        </div>
      </section>

      <section className="rsvp-section" id="rsvp">
        <div className="rsvp-inner">
          <span className="eyebrow">KINDLY REPLY</span>
          <h2>{t.rsvp}</h2>
          <p>{t.story}</p>
          <a className="primary-button" href="#invitation">{t.button} <span>↗</span></a>
        </div>
      </section>

      <section className="access-section" id="invitation">
        <div className="access-card">
          <span className="eyebrow">A PERSONAL INVITATION</span>
          <h2>{t.access}</h2>
          <p>{t.accessHint}</p>
          <form onSubmit={handleCodeSubmit}>
            <label className="sr-only" htmlFor="invite-code">{t.codePlaceholder}</label>
            <input
              id="invite-code"
              value={code}
              onChange={(event) => { setCode(event.target.value); setMessage(""); }}
              placeholder={t.codePlaceholder}
              autoComplete="off"
            />
            <button type="submit" disabled={!code.trim()}>{t.continue} <span>→</span></button>
          </form>
          {message && <p className="form-message" role="status">{message}</p>}
          <p className="demo-note">{t.demo}</p>
        </div>
      </section>

      <footer>
        <a className="footer-monogram" href="#">M<span>&</span>A</a>
        <p>{t.footer}</p>
        <span>© MARLYSE & ALFRED</span>
      </footer>
    </main>
  );
}