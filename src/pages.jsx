import React from "react";
import { site } from "./content";
import {
  Arrow,
  Button,
  Reveal,
  Photo,
  CourtArt,
  Visit,
  BrandConnection,
} from "./components";

export function Home() {
  return (
    <>
      <section className="home-hero">
        <div className="hero-copy">
          <p className="eyebrow">
            {site.location.area.toUpperCase()},{" "}
            {site.location.city.toUpperCase()}
          </p>
          <h1>
            Come for <br />
            the <em>coffee.</em> <br />
            Stay for <br />
            the <span className="play-word">play.</span>
          </h1>
          <p>
            Two different rhythms. <br />
            One place to find yours.
          </p>
          <div className="hero-actions" aria-label="Explore our two brands">
            <Button to="/coffee">Explore Coffee</Button>
            <Button to="/courts" variant="courts">
              Explore Courts
            </Button>
          </div>
          <BrandConnection />
        </div>
        <Photo asset={site.photos.brew} className="hero-image" priority>
          <span className="image-title">
            Make time <br />
            <em>for the moment.</em>
          </span>
          <span className="rally-tag">
            SIP. PLAY. REPEAT. <span aria-hidden="true">↗</span>
          </span>
        </Photo>
      </section>
      <div className="ticker">
        <span>COFFEE & CONVERSATION</span>
        <span aria-hidden="true">✳</span>
        <span>BADMINTON & CONNECTION</span>
        <span aria-hidden="true">✳</span>
        <span>ONE SHARED LOCATION</span>
      </div>
      <Reveal className="intro section">
        <p className="eyebrow">A PLACE FOR BOTH SIDES OF YOU</p>
        <h2>
          The unhurried sip. <br />
          The <em>next great rally.</em>
        </h2>
        <p>{site.home.introduction}</p>
      </Reveal>
      <section className="brand-grid" aria-label="Meet the brands">
        <Reveal className="coffee-card">
          <Photo asset={site.photos.cafe} />
          <div className="brand-copy">
            <p className="eyebrow">
              01 / {site.brands.coffee.name.toUpperCase()}
            </p>
            <h2>
              A reason <br />
              to <em>linger.</em>
            </h2>
            <p>{site.home.coffee}</p>
            <Button to="/coffee">Step into One O 1</Button>
          </div>
        </Reveal>
        <Reveal className="sport-card">
          <CourtArt small />
          <div className="brand-copy">
            <p className="eyebrow">02 / {site.brands.courts.name}</p>
            <h2>
              YOUR NEXT <br />
              <span>GOOD GAME.</span>
            </h2>
            <p>{site.home.courts}</p>
            <Button to="/courts" variant="yellow">
              Discover atCOURT
            </Button>
          </div>
        </Reveal>
      </section>
      <Visit />
    </>
  );
}

export function Coffee() {
  return (
    <>
      <section className="sub-hero coffee-hero">
        <div>
          <p className="eyebrow">
            {site.brands.coffee.name.toUpperCase()} /{" "}
            {site.location.area.toUpperCase()}
          </p>
          <h1>
            A slower <br />
            <em>kind of good.</em>
          </h1>
          <p>
            Coffee. Conversation. A moment to yourself. <br />
            Welcome to the quieter side of our shared address.
          </p>
          <a href="#menu" className="text-link">
            Discover the menu <span aria-hidden="true">↓</span>
          </a>
        </div>
        <Photo asset={site.photos.brew} priority />
      </section>
      <Reveal className="story section">
        <p className="eyebrow">THE ONE O 1 FEELING</p>
        <h2>
          Leave a little room <br />
          for <em>the everyday.</em>
        </h2>
        <p>{site.coffee.story}</p>
      </Reveal>
      <section id="menu" className="menu-section section">
        <div>
          <p className="eyebrow">ON THE MENU</p>
          <h2>
            Something to <br />
            <em>look forward to.</em>
          </h2>
          <p className="muted">
            Placeholder categories for the café menu. <br />
            Confirmed items will be added here.
          </p>
        </div>
        <div className="menu-list">
          {site.coffee.menu.map((category, index) => (
            <div key={category.title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h3>{category.title}</h3>
                <p>
                  {category.description ||
                    "Menu details awaiting confirmation."}
                </p>
              </div>
              {!category.description && (
                <span className="tag">PLACEHOLDER</span>
              )}
            </div>
          ))}
        </div>
      </section>
      <section className="gallery section">
        <div className="section-top">
          <h2>
            A glimpse of <em>the mood.</em>
          </h2>
          <p>
            Temporary reference images. <br />
            Venue photography coming later.
          </p>
        </div>
        <div className="gallery-grid">
          {site.coffee.gallery.map((key) => (
            <Photo key={key} asset={site.photos[key]} />
          ))}
        </div>
      </section>
      <Visit />
    </>
  );
}

export function Courts() {
  return (
    <div className="courts-page">
      <section className="sub-hero courts-hero">
        <div>
          <p className="eyebrow">
            {site.brands.courts.name} / {site.location.area.toUpperCase()}
          </p>
          <h1>
            MAKE YOUR <br />
            <span>NEXT MOVE.</span>
          </h1>
          <p>
            Find your rhythm on court. <br />
            Then make time for a coffee at the same address.
          </p>
          <a href="#booking" className="button button--yellow">
            Plan your game <Arrow />
          </a>
          <span className="club-note">
            A LITTLE COMPETITION. A LOT OF PLAY.
          </span>
        </div>
        <CourtArt />
      </section>
      <div className="club-strip" aria-hidden="true">
        <span>BRING YOUR GAME</span>
        <span>✳</span>
        <span>FIND YOUR RHYTHM</span>
        <span>✳</span>
        <span>MAKE YOUR NEXT MOVE</span>
      </div>
      <section className="court-details section">
        <p className="eyebrow">THE GAME STARTS HERE</p>
        <h2>
          MORE THAN <br />
          <span>THE SCORE.</span>
        </h2>
        <div className="details-grid">
          {site.courts.details.map((detail, index) => (
            <Reveal key={detail.title}>
              <span className="detail-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3>{detail.title}</h3>
              <p>{detail.description}</p>
              <span className="status">DETAILS COMING SOON</span>
            </Reveal>
          ))}
        </div>
      </section>
      <section id="booking" className="booking section">
        <p className="eyebrow">YOUR TIME ON COURT</p>
        <h2>
          READY TO <br />
          RALLY?
          <span aria-hidden="true" className="booking-star">
            ✳
          </span>
        </h2>
        {site.courts.bookingUrl ? (
          <>
            <p>Continue to our booking provider to plan your game.</p>
            <a
              href={site.courts.bookingUrl}
              className="button button--coffee"
              target="_blank"
              rel="noreferrer"
            >
              Open booking provider <Arrow />
            </a>
          </>
        ) : (
          <>
            <p>
              The booking link is being confirmed. Online reservations are not
              available through this prototype.
            </p>
            <button className="button button--coffee" disabled>
              Booking link coming soon <Arrow />
            </button>
          </>
        )}
        <p className="fine-print">
          Rates, time slots and availability await confirmation.
        </p>
      </section>
      <Visit />
    </div>
  );
}
