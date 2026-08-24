'use client';

import { useState } from 'react';
import Image from 'next/image';

const rooms = [
  {
    src: '/images/pryzmid-living.png',
    name: 'Olive residence living room',
    position: 'center center',
  },
  {
    src: '/images/pryzmid-dining.png',
    name: 'Stone dining and lounge interior',
    position: 'center center',
  },
  {
    src: '/images/pryzmid-courtyard.png',
    name: 'Courtyard conversation room',
    position: 'center center',
  },
] as const;

const orbitText = 'NEXT SPACE • PRYZMID • ';

function LogoMark() {
  return (
    <span className="logo-mark" aria-hidden="true">
      {[0, 45, 90, 135].map((angle) => (
        <span
          className="logo-mark__line"
          style={{ transform: `translate(-50%, -50%) rotate(${angle}deg)` }}
          key={angle}
        />
      ))}
      <span className="logo-mark__core" />
    </span>
  );
}

export default function Home() {
  const [activeRoom, setActiveRoom] = useState(0);

  const showNextRoom = () => {
    setActiveRoom((current) => (current + 1) % rooms.length);
  };

  return (
    <main className="hero" id="contact">
      <div className="hero-media" aria-hidden="true">
        {rooms.map((room, index) => (
          <Image
            className={`hero-media__image${activeRoom === index ? ' is-active' : ''}`}
            src={room.src}
            alt=""
            fill
            sizes="100vw"
            priority={index === 0}
            style={{ objectPosition: room.position }}
            key={room.src}
          />
        ))}
      </div>
      <div className="hero-scrim" aria-hidden="true" />

      <header className="site-header">
        <a className="brand-link" href="#contact" aria-label="PRYZMID home">
          <LogoMark />
        </a>

        <nav className="primary-nav" aria-label="Primary navigation">
          <a href="#studio">Studio</a>
          <a href="#projects">Projects</a>
          <a href="#approach">Approach</a>
        </nav>

        <a
          className="contact-link"
          href="mailto:hello@pryzmid.studio?subject=Project%20inquiry"
        >
          Contact Us
        </a>
      </header>

      <section className="hero-content" aria-labelledby="pryzmid-title">
        <h1 className="wordmark" id="pryzmid-title">
          PRYZMID
        </h1>

        <div className="hero-details">
          <p className="hero-details__type" id="studio">
            Interior Design Studio
          </p>
          <p className="hero-details__position" id="approach">
            Spaces with soul.
            <br />
            Rooms with resolve.
          </p>
        </div>

        <nav className="mobile-nav" aria-label="Mobile navigation">
          <a href="#studio">Studio</a>
          <a href="#projects">Projects</a>
          <a href="#approach">Approach</a>
        </nav>
      </section>

      <button
        className="space-dial"
        id="projects"
        type="button"
        onClick={showNextRoom}
        aria-label={`Show next interior. Current: ${rooms[activeRoom].name}`}
      >
        <span className="space-dial__orbit" aria-hidden="true">
          {[...orbitText].map((character, index) => (
            <span
              className="space-dial__character"
              style={{ transform: `rotate(${index * (360 / orbitText.length)}deg) translateY(-41px)` }}
              key={`${character}-${index}`}
            >
              {character}
            </span>
          ))}
        </span>
        <span className="space-dial__count" aria-hidden="true">
          {String(activeRoom + 1).padStart(2, '0')}
          <span>/</span>
          {String(rooms.length).padStart(2, '0')}
        </span>
      </button>

      <p className="sr-only" aria-live="polite">
        Showing {rooms[activeRoom].name}, image {activeRoom + 1} of {rooms.length}.
      </p>
    </main>
  );
}
