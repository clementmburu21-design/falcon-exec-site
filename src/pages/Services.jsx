import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const services = [
  { no:'01', title:'Executive Chauffeur Services', image:'/fleet/mercedes-s-class.jpg', alt:'Luxury executive saloon', intro:'Professional chauffeur-driven transport for executives, VIP guests and private clients.', detail:'Arrange a chauffeur and vehicle for business meetings, hotel movements, personal appointments and planned itineraries. Share your schedule and preferred vehicle category so we can discuss a suitable arrangement.', points:['Executive and VIP journeys','Business meetings and appointments','Dedicated driver arrangements, subject to availability'] },
  { no:'02', title:'Airport & Hotel Transfers', image:'/fleet/prado-black.jpg', alt:'Premium SUV for airport transfer', intro:'Pre-arranged transfers between airports, hotels, offices and private addresses.', detail:'We coordinate pick-up and drop-off requirements around your flight or travel schedule. Provide your airport, flight details, arrival time, passenger count and destination when requesting a quote.', points:['JKIA and Wilson Airport transfers','Hotel, residence and office drop-offs','Individual, family and business travel'] },
  { no:'03', title:'Premium Car Rentals', image:'/fleet/mazda-cx5.jpg', alt:'Premium crossover SUV', intro:'Vehicle hire options for everyday mobility, executive travel and special occasions.', detail:'Ask about self-drive or chauffeur-driven hire across a selection of compact cars, saloons, SUVs and people carriers. Vehicle specifications, hire terms, rates and availability are confirmed individually before booking.', points:['Self-drive and chauffeured options','Economy, executive and SUV categories','Daily and multi-day hire enquiries'] },
  { no:'04', title:'Corporate & Delegation Travel', image:'/fleet/toyota-voxy.jpg', alt:'People carrier for group travel', intro:'Transport coordination for companies, NGOs, visiting teams and official delegations.', detail:'Discuss airport movements, meeting schedules, multi-vehicle requirements, conferences and daily or multi-day assignments. We can prepare a quotation based on your itinerary, passenger numbers and vehicle categories.', points:['Corporate and staff movements','Visiting teams and delegations','Conferences, meetings and events'] },
  { no:'05', title:'Weddings & Special Events', image:'/fleet/mercedes-s-class.jpg', alt:'Luxury saloon for a special occasion', intro:'Elegant vehicle arrangements for weddings, celebrations and important occasions.', detail:'Tell us about your event date, venue, timings, passenger movements and preferred vehicle style. We can discuss suitable transport arrangements for the couple, family, guests and event schedule.', points:['Wedding and bridal transport enquiries','Private celebrations and formal occasions','Planned guest movements'] },
  { no:'06', title:'Safari & Upcountry Travel', image:'/fleet/prado-white.jpg', alt:'Four-wheel-drive SUV for upcountry travel', intro:'Transport arrangements for journeys beyond Nairobi and selected safari routes.', detail:'Share your route, travel dates, passenger and luggage requirements. We can discuss suitable 4×4 and other vehicle options for upcountry travel, retreats and leisure journeys, subject to availability and route suitability.', points:['Upcountry and intercity journeys','Selected safari and leisure routes','Family, group and multi-day travel'] },
]

export default function Services() {
  const [chauffeurForm, setChauffeurForm] = useState({
    arrangement: 'Chauffeur for my own vehicle', name: '', phone: '', startDate: '', days: '1',
    pickup: '', destination: '', dress: 'Official / business formal', accommodation: 'No',
    gender: 'No preference', age: 'No preference', notes: ''
  })
  const [chauffeurError, setChauffeurError] = useState('')
  const updateChauffeur = event => setChauffeurForm(current => ({ ...current, [event.target.name]: event.target.value }))
  const submitChauffeur = event => {
    event.preventDefault()
    setChauffeurError('')
    const f = chauffeurForm
    const message = [
      'Hello Falcon Executive Logistics, I would like to enquire about hiring a chauffeur.',
      '',
      'Arrangement: ' + f.arrangement,
      'Name: ' + f.name,
      'Phone / WhatsApp: ' + f.phone,
      'Start date: ' + f.startDate,
      'Number of days: ' + f.days,
      'Pick-up location: ' + f.pickup,
      'Destination / route: ' + f.destination,
      'Preferred dress code: ' + f.dress,
      'Chauffeur accommodation required: ' + f.accommodation,
      'Preferred chauffeur gender: ' + f.gender,
      'Preferred chauffeur age range: ' + f.age,
      'Additional instructions: ' + (f.notes || 'None'),
      '',
      'Please advise on availability, rates and booking terms.'
    ].join('\\n')
    window.open('https://wa.me/254768000540?text=' + encodeURIComponent(message), '_blank', 'noopener,noreferrer')
  }
  return <main className="services-page">
    <section className="services-hero"><div className="fleet-page-shell"><p className="fleet-eyebrow">FALCON EXECUTIVE LOGISTICS · PREMIUM MOBILITY</p><h1>Services shaped<br/><em>around your journey.</em></h1><p>Executive mobility and transport arrangements for business, travel and life’s important occasions, headquartered in Nairobi and serving clients nationwide.</p><div className="services-hero-actions"><Link className="fleet-gold-button" to="/quote">REQUEST A QUOTATION <span>↗</span></Link><a className="services-email-button" href="mailto:falconexecutivetours@gmail.com?subject=Falcon%20Services%20Enquiry">EMAIL AN ENQUIRY <span>↗</span></a></div></div></section>
    <section className="services-intro fleet-page-shell"><p className="fleet-eyebrow">WHAT WE ARRANGE</p><h2>One partner. Many ways to move.</h2><p>Every enquiry is different. Tell us your dates, destinations, passenger needs and preferred service, and our team will discuss a suitable transport arrangement with you.</p></section>
    <section className="services-catalogue fleet-page-shell">{services.map(s=><article className="service-detail-card" key={s.no}><div className="service-detail-image"><img src={s.image} alt={s.alt} loading="lazy"/></div><div className="service-detail-copy"><span>{s.no} / FALCON SERVICES</span><h2>{s.title}</h2><h3>{s.intro}</h3><p>{s.detail}</p><ul>{s.points.map(p=><li key={p}>{p}</li>)}</ul><div className="service-detail-actions">{s.no === '01' ? <a href="#hire-a-chauffeur" className="service-detail-quote">HIRE A CHAUFFEUR ↗</a> : <Link to="/quote" className="service-detail-quote">REQUEST A QUOTATION ↗</Link>}<a href="mailto:falconexecutivetours@gmail.com?subject=Falcon%20Service%20Enquiry">EMAIL ENQUIRY ↗</a></div></div></article>)}</section>
    <section className="chauffeur-enquiry-section" id="hire-a-chauffeur">
      <div className="fleet-page-shell chauffeur-enquiry-layout">
        <div className="chauffeur-enquiry-intro">
          <p className="fleet-eyebrow">PERSONAL DRIVER · EXECUTIVE · CORPORATE</p>
          <h2>Hire a chauffeur.<br/><em>On your terms.</em></h2>
          <p>Need a professional driver for your own vehicle, or would you like Falcon to arrange a vehicle with a chauffeur? Complete the details below and we'll use them to prepare your enquiry.</p>
          <div className="chauffeur-enquiry-note"><strong>PLEASE NOTE</strong><br/>Your request is an enquiry, not a confirmed booking. Driver preferences are considered subject to availability. Rates and arrangements are confirmed with you before booking.</div>
        </div>
        <form className="chauffeur-enquiry-form" onSubmit={submitChauffeur}>
          <div className="chauffeur-form-heading"><span>01 / YOUR REQUIREMENT</span><p>What kind of chauffeur service do you need?</p></div>
          <div className="chauffeur-form-grid">
            <label className="chauffeur-form-wide">Service arrangement<select name="arrangement" value={chauffeurForm.arrangement} onChange={updateChauffeur}><option>Chauffeur for my own vehicle</option><option>Vehicle with a chauffeur arranged by Falcon</option></select></label>
            <label>Full name<input name="name" value={chauffeurForm.name} onChange={updateChauffeur} placeholder="Your full name" autoComplete="name" required /></label>
            <label>Phone / WhatsApp<input name="phone" type="tel" value={chauffeurForm.phone} onChange={updateChauffeur} placeholder="+254..." autoComplete="tel" required /></label>
          </div>
          <div className="chauffeur-form-heading"><span>02 / YOUR SCHEDULE & ROUTE</span><p>When and where do you need the chauffeur?</p></div>
          <div className="chauffeur-form-grid">
            <label>Start date<input type="date" name="startDate" value={chauffeurForm.startDate} onChange={updateChauffeur} min={new Date().toLocaleDateString('en-CA')} required /></label>
            <label>Number of days<input type="number" name="days" value={chauffeurForm.days} onChange={updateChauffeur} min="1" max="365" required /></label>
            <label>Pick-up location<input name="pickup" value={chauffeurForm.pickup} onChange={updateChauffeur} placeholder="e.g. Kilimani, Nairobi" required /></label>
            <label>Destination / route<input name="destination" value={chauffeurForm.destination} onChange={updateChauffeur} placeholder="Where will you be travelling?" required /></label>
          </div>
          <div className="chauffeur-form-heading"><span>03 / CHAUFFEUR PREFERENCES</span><p>Help us understand your expectations.</p></div>
          <div className="chauffeur-form-grid">
            <label>Preferred dress code<select name="dress" value={chauffeurForm.dress} onChange={updateChauffeur}><option>Official / business formal</option><option>Smart casual</option><option>Casual</option><option>No preference</option></select></label>
            <label>Will you provide accommodation for the chauffeur?<select name="accommodation" value={chauffeurForm.accommodation} onChange={updateChauffeur}><option>No</option><option>Yes</option><option>To be discussed</option></select></label>
            <label>Preferred chauffeur gender <span className="chauffeur-optional">(optional)</span><select name="gender" value={chauffeurForm.gender} onChange={updateChauffeur}><option>No preference</option><option>Male</option><option>Female</option></select></label>
            <label>Preferred chauffeur age range <span className="chauffeur-optional">(optional)</span><select name="age" value={chauffeurForm.age} onChange={updateChauffeur}><option>No preference</option><option>21–30 years</option><option>31–40 years</option><option>41–50 years</option><option>51 years and above</option></select></label>
            <label className="chauffeur-form-wide">Additional instructions<textarea name="notes" value={chauffeurForm.notes} onChange={updateChauffeur} rows="4" placeholder="Tell us about working hours, stops, itinerary, luggage, vehicle details or any other requirements." /></label>
          </div>
          {chauffeurError && <p className="booking-error" role="alert">{chauffeurError}</p>}
          <button type="submit" className="chauffeur-form-submit">SEND CHAUFFEUR ENQUIRY ON WHATSAPP <span>↗</span></button>
          <p className="chauffeur-form-disclaimer">Your details will be placed into a WhatsApp message to Falcon. Nothing is sent until you review and press Send in WhatsApp.</p>
        </form>
      </div>
    </section>
    <section className="services-bottom"><p className="fleet-eyebrow">LET’S DISCUSS YOUR REQUIREMENTS</p><h2>Tell us where you need to go.</h2><p>Request a quotation for your preferred vehicle, hire mode and dates.</p><Link className="fleet-gold-button" to="/quote">REQUEST A QUOTATION <span>↗</span></Link></section>
  </main>
}
