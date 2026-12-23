import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { Search, MapPin, Heart, ArrowUpRight, Menu, X, SlidersHorizontal, Compass, CalendarDays, Users, Star, ArrowRight, Mountain, Sparkles, ChevronDown } from "lucide-react";
import "./styles.css";

const destinations = [
  { id: 1, name: "Hallstatt", country: "Austria", region: "Europe", type: "Mountains", price: 890, days: "5 days", rating: 4.9, tag: "Most loved", image: "https://images.unsplash.com/photo-1530789253388-582c481c54b0?auto=format&fit=crop&w=1200&q=85", description: "A storybook village tucked between alpine peaks and a glassy lake. Wander quiet lanes, take in the mountain air, and slow down." },
  { id: 2, name: "Dolomites", country: "Italy", region: "Europe", type: "Adventure", price: 1240, days: "7 days", rating: 4.8, tag: "Adventure pick", image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=85", description: "Dramatic limestone peaks, winding trails and golden-hour skies make this a dream for outdoor explorers." },
  { id: 3, name: "Bali", country: "Indonesia", region: "Asia", type: "Beach", price: 760, days: "6 days", rating: 4.9, tag: "Trending", image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=85", description: "Find your rhythm among emerald rice terraces, warm ocean coves, and peaceful hideaways." },
  { id: 4, name: "Banff", country: "Canada", region: "Americas", type: "Mountains", price: 1380, days: "6 days", rating: 4.9, tag: "Nature escape", image: "https://images.unsplash.com/photo-1503614472-8c93d56cd9b6?auto=format&fit=crop&w=1200&q=85", description: "Turquoise lakes, pine forests and soaring peaks set the scene for a restorative wilderness escape." },
  { id: 5, name: "Kyoto", country: "Japan", region: "Asia", type: "Culture", price: 980, days: "5 days", rating: 4.7, tag: "Culture trip", image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=85", description: "Discover lantern-lit streets, tranquil gardens, timeless temples and a beautiful food culture." },
  { id: 6, name: "Amalfi Coast", country: "Italy", region: "Europe", type: "Beach", price: 1150, days: "5 days", rating: 4.8, tag: "Coastal charm", image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=85", description: "Pastel villages cling to the cliffs above the Mediterranean. Come for the views, stay for la dolce vita." }
];

function App() {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState("All");
  const [saved, setSaved] = useState([]);
  const [selected, setSelected] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showSaved, setShowSaved] = useState(false);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [travelers, setTravelers] = useState("2 travelers");
  const [month, setMonth] = useState("Anytime");

  const filtered = useMemo(() => destinations.filter(d => {
    const matchesTab = active === "All" || d.type === active || d.region === active;
    const matchesQuery = `${d.name} ${d.country} ${d.type} ${d.region}`.toLowerCase().includes(query.toLowerCase());
    const matchesSaved = !showSaved || saved.includes(d.id);
    return matchesTab && matchesQuery && matchesSaved;
  }), [active, query, showSaved, saved]);

  const toggleSave = id => setSaved(old => old.includes(id) ? old.filter(x => x !== id) : [...old, id]);
  const goExplore = () => document.getElementById("discover").scrollIntoView({ behavior: "smooth" });

  return <div className="app">
    <header className="nav">
      <a className="brand" href="#"><span className="brand-mark"><Mountain size={19}/></span><span>dream<span className="brand-light">hills</span><small>FIND YOUR SOMEWHERE</small></span></a>
      <nav className={menuOpen ? "nav-links open" : "nav-links"}>
        <a href="#discover" onClick={() => setMenuOpen(false)}>Explore</a><a href="#why" onClick={() => setMenuOpen(false)}>Our story</a><a href="#journal" onClick={() => setMenuOpen(false)}>Travel journal</a>
      </nav>
      <div className="nav-actions"><button className="saved-link" onClick={() => {setShowSaved(!showSaved); goExplore();}}><Heart size={17} fill={showSaved ? "currentColor" : "none"}/> Saved <span>{saved.length}</span></button><button className="nav-cta" onClick={goExplore}>Plan a trip <ArrowUpRight size={16}/></button></div>
      <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
    </header>

    <main>
      <section className="hero">
        <div className="hero-photo"></div><div className="hero-shade"></div>
        <div className="hero-content">
          <div className="eyebrow light"><span></span> THE WORLD IS YOURS TO WANDER</div>
          <h1>Somewhere<br/><em>beautiful</em> is<br/>waiting for you.</h1>
          <p>Thoughtful escapes for curious souls.<br/>Find the place that feels like a deep breath.</p>
          <button className="hero-button" onClick={goExplore}>Explore destinations <ArrowUpRight size={18}/></button>
        </div>
        <div className="hero-note"><span className="note-line"></span><span>01 / 06</span><span>THE DOLOMITES, ITALY</span></div>
        <div className="hero-bottom"><span>GO A LITTLE FURTHER.</span><span>SCROLL TO EXPLORE ↓</span></div>
      </section>

      <section className="search-wrap" aria-label="Find a destination">
        <div className="search-intro"><span className="eyebrow">START YOUR JOURNEY</span><h2>Where to next?</h2></div>
        <div className="search-fields">
          <label className="search-field"><MapPin size={19}/><span><small>DESTINATION</small><input value={query} onChange={e => {setQuery(e.target.value); setShowSaved(false);}} placeholder="Where do you want to go?"/></span></label>
          <label className="search-field"><CalendarDays size={19}/><span><small>WHEN</small><select value={month} onChange={e => setMonth(e.target.value)}><option>Anytime</option><option>January – March</option><option>April – June</option><option>July – September</option><option>October – December</option></select></span><ChevronDown className="select-chevron" size={15}/></label>
          <label className="search-field"><Users size={19}/><span><small>WHO'S GOING</small><select value={travelers} onChange={e => setTravelers(e.target.value)}><option>1 traveler</option><option>2 travelers</option><option>3 travelers</option><option>4+ travelers</option></select></span><ChevronDown className="select-chevron" size={15}/></label>
          <button className="search-button" onClick={goExplore}><Search size={19}/> Find a trip</button>
        </div>
      </section>

      <section className="discover section" id="discover">
        <div className="section-top"><div><div className="eyebrow"><span className="eyebrow-dot"></span> A WORLD OF POSSIBILITIES</div><h2>Find your kind<br/>of <em>escape.</em></h2></div><p className="section-copy">From slow mornings by the sea to trails above the clouds, your next favourite place is closer than you think.</p></div>
        <div className="filter-row"><div className="filters">{["All","Mountains","Beach","Adventure","Culture","Asia","Europe"].map(t => <button key={t} onClick={() => {setActive(t);setShowSaved(false);}} className={active === t ? "filter active" : "filter"}>{t}</button>)}</div><button className={showSaved ? "filter saved-filter active" : "filter saved-filter"} onClick={() => setShowSaved(!showSaved)}><Heart size={15}/> Saved ({saved.length})</button></div>
        {filtered.length ? <div className="destination-grid">{filtered.map(d => <article className="destination-card" key={d.id}>
          <div className="card-image" style={{backgroundImage:`url("${d.image}")`}} onClick={() => setSelected(d)} role="button" tabIndex="0" aria-label={`View ${d.name}`}><span className="card-tag">{d.tag}</span><button className={saved.includes(d.id) ? "heart-button saved" : "heart-button"} onClick={e => {e.stopPropagation();toggleSave(d.id);}} aria-label="Save destination"><Heart size={18} fill={saved.includes(d.id) ? "currentColor" : "none"}/></button><span className="image-arrow"><ArrowUpRight size={18}/></span></div>
          <div className="card-info"><div><h3>{d.name}</h3><p><MapPin size={13}/> {d.country} <span className="dot-sep">·</span> {d.days}</p></div><div className="rating"><Star size={14} fill="currentColor"/> {d.rating}</div></div>
          <div className="card-foot"><span>From <b>${d.price.toLocaleString()}</b> <small>/ person</small></span><button onClick={() => setSelected(d)}>Discover <ArrowUpRight size={15}/></button></div>
        </article>)}</div> : <div className="empty-state"><Compass size={30}/><h3>No escapes found just yet.</h3><p>Try another search or explore all destinations.</p><button onClick={() => {setQuery("");setActive("All");setShowSaved(false);}}>Show all destinations</button></div>}
        <div className="results-foot"><span>SHOWING {filtered.length} OF {destinations.length} DESTINATIONS</span><span>MADE FOR THE MOMENTS THAT MATTER.</span></div>
      </section>

      <section className="manifesto" id="why"><div className="manifesto-image"></div><div className="manifesto-content"><div className="eyebrow light"><span></span> A DIFFERENT WAY TO GET AWAY</div><h2>Travel is not<br/>just about <em>places.</em></h2><p>It's the feeling of a new morning. The conversations you didn't plan. The quiet moments that stay with you long after you've unpacked.</p><p>We believe the best journeys leave room for wonder. That's why we seek out meaningful places and experiences worth remembering.</p><a href="#journal" className="text-link">A little more about us <ArrowUpRight size={17}/></a></div></section>

      <section className="quote-section" id="journal"><div className="quote-mark">“</div><blockquote>The best things happen<br/>when you <em>take the scenic route.</em></blockquote><div className="quote-credit"><span></span> THE DREAM HILLS PHILOSOPHY</div></section>

      <section className="newsletter"><div><div className="eyebrow"><span className="eyebrow-dot"></span> NOTES FROM SOMEWHERE</div><h2>A little wanderlust<br/>in your <em>inbox.</em></h2><p>Inspiring places, thoughtful travel ideas, and the occasional nudge to take that trip.</p></div><form onSubmit={e => {e.preventDefault(); if(email.includes("@")) setSubscribed(true);}} className="newsletter-form"><label htmlFor="email">YOUR EMAIL ADDRESS</label><div className="email-line"><input id="email" type="email" required placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)}/><button aria-label="Subscribe"><ArrowRight size={20}/></button></div><small>{subscribed ? "You're on the list. Keep an eye on your inbox!" : "No noise, just good things. Unsubscribe whenever."}</small></form></section>
    </main>

    <footer><a className="brand footer-brand" href="#"><span className="brand-mark"><Mountain size={19}/></span><span>dream<span className="brand-light">hills</span><small>FIND YOUR SOMEWHERE</small></span></a><span className="footer-mid">GO WHERE YOU FEEL MOST ALIVE.</span><span className="footer-right">© 2025 DREAM HILLS <span>·</span> MADE FOR THE CURIOUS</span></footer>

    {selected && <div className="modal-backdrop" onClick={() => setSelected(null)}><div className="detail-modal" onClick={e => e.stopPropagation()}><button className="modal-close" onClick={() => setSelected(null)}><X size={20}/></button><div className="modal-image" style={{backgroundImage:`url("${selected.image}")`}}></div><div className="modal-body"><div className="eyebrow"><span className="eyebrow-dot"></span> YOUR NEXT ESCAPE</div><h2>{selected.name}, <em>{selected.country}</em></h2><p>{selected.description}</p><div className="modal-meta"><span><CalendarDays size={16}/> {selected.days}</span><span><Star size={16}/> {selected.rating} guest rating</span><span><Users size={16}/> Great for {travelers.toLowerCase()}</span></div><div className="modal-bottom"><span>From <b>${selected.price.toLocaleString()}</b> / person</span><button onClick={() => {toggleSave(selected.id);}}> <Heart size={16} fill={saved.includes(selected.id) ? "currentColor" : "none"}/> {saved.includes(selected.id) ? "Saved" : "Save this escape"}</button></div></div></div></div>}
  </div>;
}

createRoot(document.getElementById("root")).render(<App />);
