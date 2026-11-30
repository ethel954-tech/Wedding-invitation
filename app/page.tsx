"use client";

import { useState } from "react";

type Language = "en" | "fr";
type Screen = 0 | 1 | 2 | 3;

const copy = {
  en: {
    labels: ["Invitation", "Wedding details", "Kindly respond", "Venue & directions"],
    eyebrow: "TOGETHER WITH THEIR FAMILIES",
    intro: "joyfully invite you to celebrate",
    date: "THE WEDDING DAY",
    dateValue: "Date to be announced",
    detailsTitle: "Wedding details",
    detailsIntro: "A day filled with love, joy and beautiful memories.",
    ceremony: "Ceremony",
    cocktail: "Cocktail hour",
    reception: "Reception",
    dress: "Dress code",
    timeTba: "Time to be announced",
    venueTba: "Venue to be confirmed",
    formal: "Formal attire",
    respond: "Kindly respond",
    respondBy: "PLEASE REPLY BY THE DATE INDICATED ON YOUR INVITATION",
    yes: "Yes, I'll be there",
    no: "Sorry, can't attend",
    household: "Your household",
    householdNote: "One household representative will confirm attendance for everyone in the invitation.",
    continue: "Continue",
    directions: "The celebration location",
    directionsNote: "The venue and directions will appear here as soon as they are confirmed.",
    getDirections: "Directions will be available soon",
    back: "Back",
    next: "Next",
    footer: "A DAY TO REMEMBER",
    language: "Language",
    preview: "DESIGN PREVIEW · EVENT DETAILS TO BE CONFIRMED",
  },
  fr: {
    labels: ["Invitation", "Détails du mariage", "Réponse", "Lieu & itinéraire"],
    eyebrow: "AVEC LA BÉNÉDICTION DE LEURS FAMILLES",
    intro: "ont la joie de vous inviter à célébrer",
    date: "LE GRAND JOUR",
    dateValue: "Date à confirmer",
    detailsTitle: "Détails du mariage",
    detailsIntro: "Une journée remplie d'amour, de joie et de beaux souvenirs.",
    ceremony: "Cérémonie",
    cocktail: "Vin d'honneur",
    reception: "Réception",
    dress: "Tenue",
    timeTba: "Heure à confirmer",
    venueTba: "Lieu à confirmer",
    formal: "Tenue de cérémonie",
    respond: "Merci de répondre",
    respondBy: "VEUILLEZ RÉPONDRE AVANT LA DATE INDIQUÉE SUR VOTRE INVITATION",
    yes: "Oui, je serai présent(e)",
    no: "Désolé(e), absent(e)",
    household: "Votre foyer",
    householdNote: "Un représentant du foyer confirmera la présence de toutes les personnes invitées.",
    continue: "Continuer",
    directions: "Lieu de la célébration",
    directionsNote: "Le lieu et l'itinéraire seront affichés ici dès leur confirmation.",
    getDirections: "Itinéraire bientôt disponible",
    back: "Retour",
    next: "Suivant",
    footer: "UN JOUR INOUBLIABLE",
    language: "Langue",
    preview: "APERÇU DU DESIGN · DÉTAILS À CONFIRMER",
  },
} satisfies Record<Language, Record<string, string | string[]>>;

const steps = [
  { number: "01", icon: "✉" },
  { number: "02", icon: "✧" },
  { number: "03", icon: "♡" },
  { number: "04", icon: "⌖" },
];

export default function Home() {
  const [language, setLanguage] = useState<Language>("en");
  const [screen, setScreen] = useState<Screen>(0);
  const [attendance, setAttendance] = useState<"yes" | "no" | null>(null);
  const t = copy[language];
  const labels = t.labels as string[];

  const go = (direction: -1 | 1) => {
    setScreen((current) => Math.max(0, Math.min(3, current + direction)) as Screen);
  };

  return (
    <main className="wedding-site">
      <header className="site-header">
        <a className="brand-mark" href="#" aria-label="Wedding home"><span>M</span><i>&</i><span>A</span></a>
        <div className="header-center">A CELEBRATION OF LOVE</div>
        <div className="language-picker" aria-label={t.language}>
          <button className={language === "en" ? "chosen" : ""} onClick={() => setLanguage("en")}>EN</button>
          <span>·</span>
          <button className={language === "fr" ? "chosen" : ""} onClick={() => setLanguage("fr")}>FR</button>
        </div>
      </header>

      <nav className="screen-nav" aria-label="Wedding invitation pages">
        {steps.map((step, index) => (
          <button key={step.number} className={screen === index ? "screen-tab active" : "screen-tab"} onClick={() => setScreen(index)}>
            <span className="tab-icon">{step.icon}</span>
            <span className="tab-number">{step.number}</span>
            <span className="tab-label">{labels[index]}</span>
          </button>
        ))}
      </nav>

      <div className="screen-stage">
        {screen === 0 && (
          <section className="invitation-screen" aria-label={labels[0]}>
            <div className="invitation-photo-panel">
              <div className="floral-wash floral-left" />
              <div className="floral-wash floral-right" />
              <div className="invitation-paper">
                <span className="paper-corner top-left">✧</span><span className="paper-corner top-right">✧</span>
                <span className="paper-kicker">{t.eyebrow}</span>
                <div className="paper-flourish">✳ ───────── ✳</div>
                <p className="paper-script">the wedding celebration of</p>
                <h1><span>Marlyse</span><i>&</i><span>Alfred</span></h1>
                <p className="paper-invite">{t.intro}</p>
                <p className="paper-date">Date to be announced</p>
                <div className="paper-rule"><span>✧</span></div>
                <p className="paper-location">CAMEROON</p>
                <button className="gold-button" onClick={() => setScreen(1)}>OPEN INVITATION <span>›</span></button>
                <span className="paper-corner bottom-left">✧</span><span className="paper-corner bottom-right">✧</span>
              </div>
            </div>
            <div className="invitation-caption">
              <span className="caption-line" />
              <p>AN INVITATION TO CELEBRATE LOVE</p>
              <span className="caption-line" />
            </div>
          </section>
        )}

        {screen === 1 && (
          <section className="details-screen" aria-label={labels[1]}>
            <div className="details-heading">
              <span className="gold-eyebrow">{t.date}</span>
              <h2>{t.detailsTitle}</h2>
              <p>{t.detailsIntro}</p>
              <span className="heading-ornament">✳</span>
            </div>
            <div className="event-timeline">
              <article className="timeline-item">
                <span className="timeline-icon">♧</span><span className="timeline-line" />
                <div><p className="timeline-label">{t.ceremony}</p><h3>{t.timeTba}</h3><p>{t.venueTba}</p></div>
              </article>
              <article className="timeline-item">
                <span className="timeline-icon">❋</span><span className="timeline-line" />
                <div><p className="timeline-label">{t.cocktail}</p><h3>{t.timeTba}</h3><p>{t.venueTba}</p></div>
              </article>
              <article className="timeline-item">
                <span className="timeline-icon">♜</span><span className="timeline-line" />
                <div><p className="timeline-label">{t.reception}</p><h3>{t.timeTba}</h3><p>{t.venueTba}</p></div>
              </article>
              <article className="timeline-item dress-item">
                <span className="timeline-icon">♢</span>
                <div><p className="timeline-label">{t.dress}</p><h3>{t.formal}</h3></div>
              </article>
            </div>
          </section>
        )}

        {screen === 2 && (
          <section className="rsvp-screen" aria-label={labels[2]}>
            <div className="rsvp-decoration">✳</div>
            <span className="gold-eyebrow">M & A</span>
            <h2>{t.respond}</h2>
            <p className="rsvp-deadline">{t.respondBy}</p>
            <div className="rsvp-options">
              <button className={attendance === "yes" ? "attendance-option selected" : "attendance-option"} onClick={() => setAttendance("yes")}><span>✿</span>{t.yes}</button>
              <button className={attendance === "no" ? "attendance-option selected" : "attendance-option"} onClick={() => setAttendance("no")}><span>✿</span>{t.no}</button>
            </div>
            <div className="household-note"><span>♡</span><div><strong>{t.household}</strong><p>{t.householdNote}</p></div></div>
            <button className="gold-button rsvp-continue" disabled={!attendance} onClick={() => {}}>{t.continue} <span>›</span></button>
            <p className="rsvp-footnote">{language === "en" ? "Your personal invitation is reserved for you." : "Votre invitation personnelle vous est réservée."}</p>
          </section>
        )}

        {screen === 3 && (
          <section className="venue-screen" aria-label={labels[3]}>
            <div className="venue-card">
              <span className="gold-eyebrow">M & A</span>
              <h2>{t.directions}</h2>
              <p>{t.venueTba}</p>
              <div className="map-art" aria-label="Decorative map illustration">
                <svg viewBox="0 0 640 300" role="img" aria-label="Illustrated map placeholder">
                  <rect x="0" y="0" width="640" height="300" fill="#f4f0e8"/>
                  <path d="M-20 70 C90 30 130 130 220 95 S370 15 470 80 S580 160 680 105" fill="none" stroke="#d8d0c0" strokeWidth="16"/>
                  <path d="M-10 240 C100 180 140 270 250 220 S400 150 500 210 S600 260 660 210" fill="none" stroke="#d8d0c0" strokeWidth="12"/>
                  <path d="M120 -10 L180 310 M300 -10 L340 310 M500 -10 L450 310" fill="none" stroke="#e2dacb" strokeWidth="7"/>
                  <path d="M0 145 L640 145 M0 20 L640 270" fill="none" stroke="#e8dfd0" strokeWidth="4" strokeDasharray="10 10"/>
                  <circle cx="322" cy="143" r="33" fill="#e3b63d" opacity=".22"/>
                  <path d="M322 112 C299 112 282 130 282 151 C282 180 322 211 322 211 C322 211 362 180 362 151 C362 130 345 112 322 112Z" fill="#2b2b2b"/>
                  <circle cx="322" cy="149" r="12" fill="#f0d36a"/>
                </svg>
              </div>
              <p className="venue-note">{t.directionsNote}</p>
              <button className="outline-button" disabled>{t.getDirections}</button>
            </div>
          </section>
        )}
      </div>

      <div className="screen-controls">
        <button className="text-control" onClick={() => go(-1)} disabled={screen === 0}>‹ <span>{t.back}</span></button>
        <div className="progress-dots">{steps.map((step, index) => <button key={step.number} aria-label={labels[index]} className={screen === index ? "dot current" : "dot"} onClick={() => setScreen(index)} />)}</div>
        <button className="text-control" onClick={() => go(1)} disabled={screen === 3}><span>{t.next}</span> ›</button>
      </div>

      <footer className="site-footer"><span>✧</span><p>{t.footer}</p><span>✧</span></footer>
      <p className="preview-note">{t.preview}</p>
    </main>
  );
}
