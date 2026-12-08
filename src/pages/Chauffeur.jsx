import React from 'react'
import { Link } from 'react-router-dom'

const phone = '+254768000540'
const whatsappBase = 'https://wa.me/254768000540?text='
const ownCarMessage = encodeURIComponent('Hello Falcon Executive Logistics, I would like to hire a professional chauffeur to drive my own vehicle. Please share availability, rates and booking terms.')
const vehicleMessage = encodeURIComponent('Hello Falcon Executive Logistics, I would like a chauffeur-driven vehicle arranged by Falcon. Please help me with suitable vehicle options, availability and rates.')

const options = [
  { no: '01', title: 'A chauffeur for your own car', text: 'Have your own vehicle but need a professional driver? Tell us where and when you need a chauffeur, and we can discuss an arrangement for your journey.', points: ['Personal appointments and errands', 'Business meetings and executive schedules', 'Airport runs and planned journeys'], action: 'HIRE A DRIVER FOR MY CAR', href: whatsappBase + ownCarMessage },
  { no: '02', title: 'A vehicle with a chauffeur', text: 'Prefer to travel in a vehicle arranged through Falcon? Choose a suitable vehicle category and let us coordinate the chauffeur-driven arrangement, subject to availability.', points: ['Executive saloons and luxury SUVs', 'Airport, hotel and VIP transfers', 'Events, weddings and corporate travel'], action: 'REQUEST A CHAUFFEUR-DRIVEN CAR', href: whatsappBase + vehicleMessage },
]

export default function Chauffeur() {
  return <main className="chauffeur-page">
    <section className="chauffeur-hero">
      <div className="chauffeur-hero-image" />
      <div className="chauffeur-hero-shade" />
      <div className="page-shell chauffeur-hero-content">
        <p className="eyebrow">FALCON EXECUTIVE LOGISTICS · PRIVATE DRIVER SERVICE</p>
        <h1>Your journey.<br /><em>Our professional driver.</em></h1>
        <p>Hire a professional chauffeur for your own vehicle, or request a chauffeur-driven vehicle arranged through Falcon. Travel on your schedule, with the details coordinated around you.</p>
        <div className="chauffeur-hero-actions">
          <a className="button button-gold" href={whatsappBase + ownCarMessage} target="_blank" rel="noopener noreferrer">HIRE A CHAUFFEUR <span>↗</span></a>
          <a className="button button-outline" href="#chauffeur-options">EXPLORE YOUR OPTIONS</a>
        </div>
        <div className="chauffeur-hero-note">FOR PERSONAL · EXECUTIVE · CORPORATE · EVENT TRAVEL</div>
      </div>
    </section>

    <section className="chauffeur-intro page-shell">
      <div><p className="eyebrow">A DRIVER WHEN YOU NEED ONE</p><h2>Arrive composed.<br /><em>Leave the driving to us.</em></h2></div>
      <div><p>Whether you need someone to drive your own car or prefer a vehicle and chauffeur arranged together, Falcon makes it easy to start the conversation.</p><p>Share your itinerary, dates, locations and expectations. We will discuss the suitable arrangement, availability and applicable rates before confirming.</p></div>
    </section>

    <section className="chauffeur-options" id="chauffeur-options">
      <div className="page-shell">
        <div className="chauffeur-section-heading"><p className="eyebrow">CHOOSE YOUR ARRANGEMENT</p><h2>Two ways to travel<br /><em>with a chauffeur.</em></h2></div>
        <div className="chauffeur-option-grid">
          {options.map(option => <article className="chauffeur-option-card" key={option.no}>
            <span className="chauffeur-option-number">{option.no} / CHAUFFEUR SERVICE</span>
            <h3>{option.title}</h3><p>{option.text}</p>
            <ul>{option.points.map(point => <li key={point}>{point}</li>)}</ul>
            <a className="button button-gold" href={option.href} target="_blank" rel="noopener noreferrer">{option.action} <span>↗</span></a>
          </article>)}
        </div>
      </div>
    </section>

    <section className="chauffeur-uses page-shell">
      <div className="chauffeur-uses-heading"><p className="eyebrow">MADE FOR YOUR SCHEDULE</p><h2>For the moments<br /><em>that matter.</em></h2><p>Arrange a chauffeur for a single journey or discuss a planned schedule with our team.</p></div>
      <div className="chauffeur-use-list">
        <article><span>01</span><div><h3>Executive & business travel</h3><p>Meetings, appointments, office movements and visiting business guests.</p></div></article>
        <article><span>02</span><div><h3>Airport & hotel transfers</h3><p>Pickups and drop-offs planned around your flight, hotel or residence.</p></div></article>
        <article><span>03</span><div><h3>Personal & family journeys</h3><p>Everyday errands, shopping, family occasions and days when you would rather not drive.</p></div></article>
        <article><span>04</span><div><h3>Weddings & special events</h3><p>Transport for important occasions, event schedules and guest movements.</p></div></article>
      </div>
    </section>

    <section className="chauffeur-process">
      <div className="page-shell">
        <p className="eyebrow">SIMPLE TO ARRANGE</p><h2>How it works.</h2>
        <div className="chauffeur-steps">
          <article><span>01</span><h3>Tell us what you need</h3><p>Let us know if you need a driver for your own car or a vehicle with a chauffeur.</p></article>
          <article><span>02</span><h3>Share your itinerary</h3><p>Provide dates, times, pickup point, destination and any special requirements.</p></article>
          <article><span>03</span><h3>Confirm the details</h3><p>We discuss the driver or vehicle arrangement, availability, rate and applicable terms.</p></article>
        </div>
      </div>
    </section>

    <section className="chauffeur-cta">
      <div className="page-shell">
        <p className="eyebrow">READY WHEN YOU ARE</p>
        <h2>Need a professional<br /><em>chauffeur?</em></h2>
        <p>Tell us about your journey and we will help you explore the right arrangement.</p>
        <div className="hero-actions">
          <a className="button button-gold" href={whatsappBase + ownCarMessage} target="_blank" rel="noopener noreferrer">CHAT WITH FALCON ON WHATSAPP <span>↗</span></a>
          <a className="button button-outline" href="tel:+254768000540">CALL +254 768 000 540</a>
          <Link className="button button-outline" to="/quote">REQUEST A QUOTATION</Link>
        </div>
      </div>
    </section>
  </main>
}
