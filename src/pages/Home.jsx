import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const whatsapp = 'https://wa.me/254768000540?text=Hello%20Falcon%20Executive%20Logistics%2C%20I%27d%20like%20to%20make%20a%20booking%20enquiry.'

const fleet = [
  { category: 'ULTRA-LUXURY SUV', name: 'Lexus LX 570 (Black)', detail: 'A commanding luxury SUV for VIP travel and premium occasions.', image: '/fleet/lexus-lx570-black.webp', alt: 'Black Lexus LX 570' },
  { category: 'LUXURY SUV', name: 'Range Rover Vogue (White)', detail: 'A refined full-size luxury SUV for executive journeys.', image: '/fleet/range-rover-vogue-white.webp', alt: 'White Range Rover Vogue' },
  { category: 'LUXURY SUV', name: 'Range Rover (Black)', detail: 'A distinctive luxury SUV for premium travel and special occasions.', image: '/fleet/range-rover-black.webp', alt: 'Black Range Rover' },
  { category: 'FULL-SIZE 4×4', name: 'Toyota Land Cruiser 200 Series V8', detail: 'A spacious full-size 4×4 for executive and upcountry journeys.', image: '/fleet/land-cruiser-200-v8-white.webp', alt: 'White Toyota Land Cruiser 200 Series V8' },
  { category: 'PREMIUM SUV', name: 'Toyota Land Cruiser Prado TXL (White)', detail: 'A refined 4×4 option for VIP transfers, family travel and special occasions.', image: '/fleet/prado-txl-white.webp', alt: 'White Toyota Land Cruiser Prado TXL' },
  { category: 'LUXURY SALOON', name: 'Mercedes-Benz S-Class', detail: 'A sophisticated choice for executive guests, VIP transfers and formal occasions.', image: '/fleet/mercedes-s-class.jpg', alt: 'Mercedes-Benz S-Class' },
  { category: 'EXECUTIVE SALOON', name: 'Mercedes-Benz E-Class', detail: 'A refined executive saloon for business travel and airport transfers.', image: '/fleet/mercedes-e-class-white.webp', alt: 'White Mercedes-Benz E-Class' },
  { category: 'EXECUTIVE SALOON', name: 'Mercedes-Benz C200', detail: 'Comfortable executive transport for meetings, airport transfers and city travel.', image: '/fleet/mercedes-c200-silver.webp', alt: 'Silver Mercedes-Benz C200' },
  { category: 'COUPE', name: 'Mercedes-Benz C180 Coupe', detail: 'A sporty two-door Mercedes for stylish city travel and special occasions.', image: '/fleet/mercedes-c180-coupe-black.webp', alt: 'Black Mercedes-Benz C180 Coupe' },
  { category: 'LUXURY 4×4', name: 'Mercedes-Benz G350d', detail: 'An iconic luxury 4×4 for distinctive executive arrivals.', image: '/fleet/mercedes-g350d-grey.webp', alt: 'Mercedes-Benz G350d' },
  { category: 'LUXURY MPV', name: 'Toyota Vellfire', detail: 'A premium people carrier for family, VIP and group transfers.', image: '/fleet/toyota-vellfire-black.webp', alt: 'Black Toyota Vellfire' },
  { category: 'PEOPLE CARRIER', name: 'Toyota Voxy Hybrid', detail: 'A practical hybrid people carrier for families and small groups.', image: '/fleet/toyota-voxy-hybrid-black.webp', alt: 'Black Toyota Voxy Hybrid' },
  { category: 'CROSSOVER SUV', name: 'Mazda CX-5 (Black)', detail: 'A versatile and comfortable SUV for everyday travel and weekend journeys.', image: '/fleet/mazda-cx5-black.webp', alt: 'Black Mazda CX-5' },
  { category: 'ESTATE', name: 'Toyota Fielder', detail: 'A dependable, economical choice for practical city and business travel.', image: '/fleet/toyota-fielder.jpg', alt: 'Toyota Fielder' },
  { category: 'LUXURY SUV', name: 'BMW X5', detail: 'A premium performance SUV combining comfort, presence and versatile everyday capability.', image: '/fleet/toyota-vitz.jpg', alt: 'BMW X5' },
]
const services = [
  ['01', '♙', 'Executive Chauffeur Services', 'Professional, discreet chauffeur-driven transport for executives, VIP guests, business meetings and personal journeys.', '/fleet/chauffeur.webp', 'Chauffeur beside a Mercedes-Benz executive sedan'],
  ['02', '✈', 'Airport & Hotel Transfers', 'Pre-arranged pickups and drop-offs for JKIA, Wilson Airport, hotels, residences and private aviation terminals.', '/fleet/airport-transfers.webp', 'Range Rover prepared for an airport transfer beside a private jet'],
  ['03', '▱', 'Premium Car Hire', 'Vehicle options across economy, SUV and luxury categories, with self-drive or chauffeur-driven arrangements subject to availability.', '/fleet/premium-car-hire.webp', 'Premium vehicle hire options'],
  ['04', '♟', 'Corporate & Delegation Travel', 'Coordinated transport for company teams, visiting delegations, conferences, meetings and organisational assignments.', '/fleet/corporate-delegation.webp', 'Business delegates boarding a Mercedes-Benz V-Class'],
  ['05', '♧', 'Weddings & Special Events', 'Elegant vehicle arrangements and transport coordination for weddings, celebrations and memorable occasions.', '/fleet/weddings-events.webp', 'Luxury vehicle for wedding transport'],
  ['06', '◎', 'Safari & Upcountry Travel', 'Suitable vehicle arrangements for upcountry journeys, leisure travel and selected safari routes across Kenya.', '/fleet/safari-upcountry.webp', '4x4 vehicle for safari and upcountry travel'],
]

function Heading({ eyebrow, title, text }) {
  return <div className="section-heading"><p className="eyebrow">{eyebrow}</p><h2>{title}</h2>{text && <p className="section-intro">{text}</p>}</div>
}

export default function Home() {
  const [activeTrust, setActiveTrust] = useState(0)
  const trustItems = [
    { title: 'A quotation built around you', summary: 'We consider your route, dates, vehicle preference and service requirements.', detail: 'Share your pickup point, destination, travel dates, preferred vehicle and whether you need a chauffeur or self-drive arrangement. We use these details to prepare a quotation that reflects the journey you have in mind.' },
    { title: 'Details agreed before confirmation', summary: 'Vehicle, supplier arrangements, rate and availability are discussed with you.', detail: 'Before a booking is finalised, we discuss the proposed vehicle, applicable rate, availability, inclusions and any relevant booking conditions. This helps you understand the arrangement before you commit.' },
    { title: 'The right arrangement for the occasion', summary: 'Self-drive, chauffeur, airport, event or coordinated group travel.', detail: 'Whether you are planning an airport transfer, a wedding, a business itinerary, a family journey or a longer upcountry trip, tell us what the occasion requires. We will discuss suitable vehicle and service options.' },
    { title: 'A direct line to our team', summary: 'Reach Falcon by phone, WhatsApp or email to coordinate your enquiry.', detail: 'You can speak directly with Falcon to ask questions, share itinerary changes and clarify the details of your transport request. We keep communication straightforward from enquiry through booking confirmation.' },
  ]
  return <div className="home-page">
    <section className="hero-section">
      <div className="hero-image" aria-hidden="true" /><div className="hero-shade" aria-hidden="true" />
      <div className="hero-content page-shell">
        <p className="hero-kicker"><span /> PREMIUM MOBILITY · KENYA</p>
        <h1>Arrive with<br /><em>distinction.</em></h1>
        <p className="hero-copy">Executive transport, premium car hire and professional chauffeur services — thoughtfully arranged around your journey.</p>
        <div className="hero-actions">
          <a className="button button-gold" href={whatsapp} target="_blank" rel="noopener noreferrer">ENQUIRE ON WHATSAPP <span>↗</span></a><a className="button button-outline" href="mailto:falconexecutivetours@gmail.com?subject=Falcon%20Transport%20Enquiry">EMAIL US <span>↗</span></a><a className="button button-outline" href="mailto:falconexecutivetours@gmail.com?subject=Falcon%20Transport%20Enquiry">ENQUIRE BY EMAIL <span>↗</span></a>
          <a className="button button-outline" href="#services">EXPLORE OUR SERVICES</a>
        </div>
        <div className="hero-note"><span className="hero-note-line" /> PRIVATE JOURNEYS. PROFESSIONAL SERVICE.</div>
      </div>
      <div className="hero-index"><span>01</span> / 03</div>
    </section>

    <section className="intro-strip"><div className="page-shell intro-grid">
      <p className="intro-label">THE FALCON STANDARD</p>
      <p className="intro-statement">Every journey deserves <span>care, comfort and precision.</span></p>
      <p className="intro-description">From a single airport pickup to coordinated executive movements, we make getting there feel effortless.</p>
    </div></section>

    <section className="section-block page-shell" id="services">
      <Heading eyebrow="OUR SERVICES" title={<>Mobility Made <em>Exceptional</em></>} text="Comprehensive, tailored transport solutions for business, leisure and special occasions." />
      <div className="services-grid">{services.map(([number, icon, title, text, image, alt]) =>
        <article className="service-card" key={number}>
          <div className="service-card-image"><img src={image} alt={alt} loading="lazy" /></div>
          <div className="service-card-content">
            <span className="service-icon" aria-hidden="true">{icon}</span><h3>{title}</h3><p>{text}</p>
            <div className="service-card-actions">
              <a className="service-arrow" href={whatsapp} target="_blank" rel="noopener noreferrer" aria-label={`Enquire about ${title} on WhatsApp`}>↗</a>
              <a className="service-email" href={`mailto:falconexecutivetours@gmail.com?subject=${encodeURIComponent('Enquiry: ' + title)}&body=${encodeURIComponent('Hello Falcon Executive Logistics, I would like to enquire about ' + title + '. Please contact me with further details.')}`}>EMAIL ENQUIRY</a>
            </div>
          </div>     </article>
      )}</div>
    </section>

    <section className="chauffeur-promo">
      <div className="page-shell chauffeur-promo-inner">
        <div className="chauffeur-promo-image"><img src="/fleet/chauffeur.webp" alt="Professional chauffeur service arranged by Falcon" loading="lazy" /></div>
        <div className="chauffeur-promo-copy"><p className="eyebrow">A DRIVER WHEN YOU NEED ONE</p><h2>Hire a chauffeur.<br /><em>Keep your day moving.</em></h2><p>Need a professional driver for your own car, or a vehicle with a chauffeur? Falcon can help coordinate the right arrangement for your schedule.</p><Link className="button button-gold" to="/chauffeur">EXPLORE CHAUFFEUR SERVICES <span>↗</span></Link></div>
      </div>
    </section>

    <section className="fleet-section"><div className="page-shell">
      <div className="fleet-heading-row"><Heading eyebrow="THE FLEET" title="A vehicle for every occasion." text="Browse a selection of vehicles we can arrange for executive, family and everyday travel. Ask us about the right option for your journey." />
        <Link className="text-link" to="/quote">REQUEST A QUOTATION <span>↗</span></Link>
      </div>
      <div className="fleet-grid">{fleet.map(vehicle =>
        <article className="fleet-card" key={vehicle.name + vehicle.image}>
          <div className="fleet-image-wrap"><img src={vehicle.image} alt={vehicle.alt} loading="lazy" /><span className="fleet-category">{vehicle.category}</span></div>
          <div className="fleet-card-body"><h3>{vehicle.name}</h3><p>{vehicle.detail}</p>
            <a href={whatsapp} target="_blank" rel="noopener noreferrer">CHECK AVAILABILITY <span>↗</span></a>
          </div>
        </article>
      )}</div>
      <p className="fleet-disclaimer">Photographs show example vehicles arranged through Falcon Executive Logistics. Exact vehicle, supplier, rate and availability are confirmed individually before booking.</p>
    </div></section>


    <section className="trust-section">
      <div className="page-shell trust-inner">
        <div className="trust-heading">
          <p className="eyebrow">THE FALCON STANDARD</p>
          <h2>Transport,<br /><em>thoughtfully arranged.</em></h2>
          <p>From the first enquiry to the final booking details, we bring the vehicle, schedule and service arrangements together around what your journey requires.</p>
          <Link className="button button-gold" to="/about">DISCOVER THE FALCON APPROACH <span>↗</span></Link>
        </div>
        <div className="trust-interactive">
          <div className="trust-points" role="tablist" aria-label="The Falcon service standard">
            {trustItems.map((item, index) => <button type="button" role="tab" aria-selected={activeTrust === index} aria-controls="trust-detail-panel" className={'trust-tab' + (activeTrust === index ? ' is-active' : '')} key={item.title} onClick={() => setActiveTrust(index)}>
              <span className="trust-tab-number">{String(index + 1).padStart(2, '0')}</span>
              <span className="trust-tab-copy"><strong>{item.title}</strong><small>{item.summary}</small><em>{activeTrust === index ? 'SELECTED' : 'EXPLORE DETAILS'} <b>↗</b></em></span>
            </button>)}
          </div>
          <div className="trust-detail-panel" id="trust-detail-panel" role="tabpanel">
            <span className="trust-detail-label">0{activeTrust + 1} / THE FALCON STANDARD</span>
            <h3>{trustItems[activeTrust].title}</h3>
            <p>{trustItems[activeTrust].detail}</p>
            <a href={whatsapp} target="_blank" rel="noopener noreferrer">DISCUSS YOUR REQUIREMENT <span>↗</span></a>
          </div>
        </div>
      </div>
      <div className="page-shell trust-footnote"><span>FALCON EXECUTIVE LOGISTICS</span><i /> <p>Thoughtful coordination. Clear communication. Mobility made personal.</p></div>
    </section>

    <section className="experience-section">
      <div className="experience-photo" role="img" aria-label="Premium vehicle interior prepared for an executive journey" />
      <div className="experience-copy"><p className="eyebrow">MORE THAN A RIDE</p><h2>Professionalism in every detail.</h2>
        <p>We understand that punctuality, presentation and clear communication matter. Falcon Executive Logistics helps individuals and organisations arrange transport with confidence.</p>
        <ul><li><span>✦</span> Service shaped around your itinerary</li><li><span>✦</span> Options for individuals, groups and organisations</li><li><span>✦</span> Clear booking communication from enquiry to confirmation</li></ul>
        <a className="button button-gold" href="/about">DISCOVER FALCON <span>↗</span></a>
      </div>
    </section>


    <section className="corporate-section">
      <div className="page-shell corporate-inner">
        <div className="corporate-copy">
          <p className="eyebrow">TRANSPORT FOR ORGANISATIONS</p>
          <h2>Professional mobility for<br /><em>business in motion.</em></h2>
          <p>From day-to-day executive travel to visiting teams and scheduled events, Falcon Executive Logistics helps organisations arrange transport around their operational needs.</p>
          <ul>
            <li><span>✦</span> Executive and staff transportation</li>
            <li><span>✦</span> Airport pickups for guests and visiting teams</li>
            <li><span>✦</span> Conference, meeting and event transport enquiries</li>
            <li><span>✦</span> Vehicle and chauffeur options for planned itineraries</li>
          </ul>
          <Link className="button button-gold" to="/book">DISCUSS A CORPORATE REQUIREMENT <span>↗</span></Link>
        </div>
        <div className="corporate-audience">
          <p className="corporate-audience-label">WHO WE CAN SUPPORT</p>
          <div><span>01</span><p>Companies & business teams</p></div>
          <div><span>02</span><p>NGOs & international organisations</p></div>
          <div><span>03</span><p>Embassies & visiting delegations</p></div>
          <div><span>04</span><p>Hotels, travel partners & event planners</p></div>
          <small>Each enquiry is discussed individually so the proposed transport can reflect your schedule, passenger needs and budget.</small>
        </div>
      </div>
    </section>

    <section className="closing-cta"><div className="page-shell closing-inner">
      <p className="eyebrow">YOUR JOURNEY STARTS HERE</p><h2>Make your next move<br /><em>the right one.</em></h2>
      <p>Tell us where you need to go, when you need to travel and the vehicle or service you have in mind.</p>
      <div className="hero-actions"><a className="button button-gold" href={whatsapp} target="_blank" rel="noopener noreferrer">PLAN ON WHATSAPP <span>↗</span></a><a className="button button-outline" href="mailto:falconexecutivetours@gmail.com?subject=Falcon%20Transport%20Enquiry">EMAIL AN ENQUIRY <span>↗</span></a><Link className="button button-outline" to="/quote">REQUEST A QUOTATION <span>↗</span></Link></div>
      <div className="closing-contact"><span>CALL US</span><a href="tel:+254768000540">+254 768 000 540</a><span>EMAIL</span><a href="mailto:falconexecutivetours@gmail.com">falconexecutivetours@gmail.com</a></div>
    </div></section>
  </div>
}
