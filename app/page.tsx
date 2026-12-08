"use client";

import { useMemo, useState } from "react";
import { ArrowDown, ArrowRight, BedDouble, Building2, Check, ChevronDown, Heart, MapPin, Search, SlidersHorizontal, Square, Menu } from "lucide-react";

type Language = "ka" | "en";
type Listing = {
  id: number;
  title: { ka: string; en: string };
  city: { ka: string; en: string };
  district: { ka: string; en: string };
  type: "sale" | "rent";
  price: number;
  rooms: number;
  area: number;
  image: string;
  tag: { ka: string; en: string };
};

const listings: Listing[] = [
  { id: 1, title: { ka: "ნათელი ბინა ვერაზე", en: "Bright apartment in Vera" }, city: { ka: "თბილისი", en: "Tbilisi" }, district: { ka: "ვერა", en: "Vera" }, type: "sale", price: 285000, rooms: 3, area: 92, image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85", tag: { ka: "ახალი", en: "New" } },
  { id: 2, title: { ka: "თანამედროვე ბინა ძველ თბილისში", en: "Modern home in Old Tbilisi" }, city: { ka: "თბილისი", en: "Tbilisi" }, district: { ka: "ძველი თბილისი", en: "Old Tbilisi" }, type: "rent", price: 1200, rooms: 2, area: 68, image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85", tag: { ka: "პოპულარული", en: "Popular" } },
  { id: 3, title: { ka: "სახლი ეზოთი ბათუმში", en: "Home with a garden in Batumi" }, city: { ka: "ბათუმი", en: "Batumi" }, district: { ka: "ცენტრი", en: "Center" }, type: "sale", price: 198000, rooms: 4, area: 144, image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=85", tag: { ka: "კარგი ფასი", en: "Great price" } },
];

const copy = {
  ka: {
    navBuy: "ყიდვა", navRent: "ქირაობა", navMap: "რუკა", signIn: "შესვლა", post: "განცხადების დამატება",
    eyebrow: "შენი შემდეგი მისამართი აქ იწყება", titleA: "იპოვე ადგილი,", titleB: "რომელსაც სახლს დაუძახებ.", subtitle: "აღმოაჩინე გასაყიდი და გასაქირავებელი უძრავი ქონება საქართველოს მასშტაბით.",
    sale: "იყიდება", rent: "ქირავდება", city: "ქალაქი ან უბანი", anyCity: "ყველა ქალაქი", price: "ფასი (USD)", anyPrice: "ნებისმიერი ფასი", search: "ძიება", featured: "რჩეული განცხადებები", featuredSub: "შეარჩიე ადგილი შენი ცხოვრების შემდეგი ეტაპისთვის", seeAll: "ყველას ნახვა", bedrooms: "ოთახი", sqm: "მ²", explore: "აღმოაჩინე საქართველო", exploreSub: "იპოვე შენთვის შესაფერისი ადგილი ქვეყნის ყველა კუთხეში.", viewMap: "რუკაზე ნახვა", verified: "დამოწმებული განცხადება", footer: "შენი სახლის ძიება აქ იწყება.", all: "ყველა", noResults: "ამ ძიებით განცხადება ვერ მოიძებნა.",
  },
  en: {
    navBuy: "Buy", navRent: "Rent", navMap: "Map", signIn: "Sign in", post: "Post a listing",
    eyebrow: "Your next address starts here", titleA: "Find a place", titleB: "you’ll love calling home.", subtitle: "Explore homes and apartments for sale and rent across Georgia.",
    sale: "For sale", rent: "For rent", city: "City or neighborhood", anyCity: "All cities", price: "Price (USD)", anyPrice: "Any price", search: "Search", featured: "Featured properties", featuredSub: "Find a place for whatever comes next", seeAll: "View all", bedrooms: "rooms", sqm: "m²", explore: "Explore Georgia", exploreSub: "Find your place in every corner of the country.", viewMap: "Explore the map", verified: "Verified listing", footer: "Your home search starts here.", all: "All", noResults: "No listings match your search.",
  },
};

const usdGelRate = 2.75;
const money = (gel: number, language: Language) => {
  const usd = Math.round(gel / usdGelRate);
  return language === "ka"
    ? `${gel.toLocaleString("en-US")} ₾ · $${usd.toLocaleString("en-US")}`
    : `$${usd.toLocaleString("en-US")} · ${gel.toLocaleString("en-US")} GEL`;
};

export default function Home() {
  const [language, setLanguage] = useState<Language>("ka");
  const [deal, setDeal] = useState<"all" | "sale" | "rent">("all");
  const [city, setCity] = useState("all");
  const [term, setTerm] = useState("");
  const [saved, setSaved] = useState<number[]>([]);
  const t = copy[language];

  const filtered = useMemo(() => listings.filter((item) => {
    const matchesDeal = deal === "all" || item.type === deal;
    const matchesCity = city === "all" || item.city.en === city;
    const matchesTerm = !term || `${item.title.en} ${item.city.en} ${item.district.en}`.toLowerCase().includes(term.toLowerCase());
    return matchesDeal && matchesCity && matchesTerm;
  }), [deal, city, term]);

  const toggleSaved = (id: number) => setSaved((current) => current.includes(id) ? current.filter((x) => x !== id) : [...current, id]);

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#home" aria-label="YourProperty home"><span className="brand-mark"><Building2 size={21} strokeWidth={2.2} /></span><span>Your<span className="brand-accent">Property</span></span></a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <button onClick={() => setDeal("sale")}>{t.navBuy}</button><button onClick={() => setDeal("rent")}>{t.navRent}</button><a href="#explore">{t.navMap}</a>
        </nav>
        <div className="top-actions">
          <button className="language-switch" onClick={() => setLanguage(language === "ka" ? "en" : "ka")} aria-label="Change language">{language === "ka" ? "EN" : "ქარ"}<ChevronDown size={14} /></button>
          <button className="sign-in">{t.signIn}</button>
          <button className="post-button">{t.post}<ArrowRight size={16} /></button>
          <button className="mobile-menu" aria-label="Open menu"><Menu /></button>
        </div>
      </header>

      <section className="hero" id="home">
        <div className="hero-photo" />
        <div className="hero-content">
          <div className="eyebrow"><span />{t.eyebrow}</div>
          <h1>{t.titleA}<br /><span>{t.titleB}</span></h1>
          <p>{t.subtitle}</p>
          <div className="search-panel">
            <div className="deal-tabs">
              <button className={deal !== "rent" ? "active" : ""} onClick={() => setDeal("sale")}>{t.sale}</button>
              <button className={deal === "rent" ? "active" : ""} onClick={() => setDeal("rent")}>{t.rent}</button>
            </div>
            <div className="search-fields">
              <label className="search-field location-field"><span>{t.city}</span><div><MapPin size={17} /><input value={term} onChange={(e) => setTerm(e.target.value)} placeholder={t.anyCity} /></div></label>
              <label className="search-field"><span>{t.price}</span><div><select aria-label={t.price}><option>{t.anyPrice}</option><option>$50,000 – $150,000</option><option>$150,000 – $300,000</option><option>$300,000+</option></select><ChevronDown size={16} /></div></label>
              <button className="search-button" onClick={() => document.getElementById("listings")?.scrollIntoView({ behavior: "smooth" })}><Search size={18} />{t.search}</button>
            </div>
          </div>
          <div className="hero-note"><Check size={15} />{t.verified}<span>·</span>{language === "ka" ? "ახალი განცხადებები ყოველდღე" : "New listings added daily"}</div>
        </div>
        <div className="hero-caption"><span>01</span><i />{language === "ka" ? "თბილისი, საქართველო" : "Tbilisi, Georgia"}</div>
      </section>

      <section className="listings-section" id="listings">
        <div className="section-heading"><div><div className="section-kicker">YOURPROPERTY EDIT</div><h2>{t.featured}</h2><p>{t.featuredSub}</p></div><button className="text-link" onClick={() => { setDeal("all"); setCity("all"); setTerm(""); }}>{t.seeAll}<ArrowRight size={17} /></button></div>
        <div className="filter-row"><button className="filter-chip selected" onClick={() => setDeal("all")}><SlidersHorizontal size={15} />{t.all}</button><button className={`filter-chip ${deal === "sale" ? "selected" : ""}`} onClick={() => setDeal("sale")}>{t.sale}</button><button className={`filter-chip ${deal === "rent" ? "selected" : ""}`} onClick={() => setDeal("rent")}>{t.rent}</button><select className="city-filter" value={city} onChange={(e) => setCity(e.target.value)} aria-label={t.city}><option value="all">{t.anyCity}</option><option value="Tbilisi">{language === "ka" ? "თბილისი" : "Tbilisi"}</option><option value="Batumi">{language === "ka" ? "ბათუმი" : "Batumi"}</option><option value="Kutaisi">{language === "ka" ? "ქუთაისი" : "Kutaisi"}</option></select></div>
        {filtered.length ? <div className="listing-grid">{filtered.map((item) => <article className="listing-card" key={item.id}>
          <div className="listing-image-wrap"><img src={item.image} alt={item.title[language]} className="listing-image" /><span className="listing-tag">{item.tag[language]}</span><button className={`save-button ${saved.includes(item.id) ? "saved" : ""}`} onClick={() => toggleSaved(item.id)} aria-label="Save listing"><Heart size={18} fill={saved.includes(item.id) ? "currentColor" : "none"} /></button></div>
          <div className="listing-info"><div className="listing-location"><MapPin size={14} />{item.city[language]}, {item.district[language]}</div><h3>{item.title[language]}</h3><div className="listing-meta"><span><BedDouble size={16} />{item.rooms} {t.bedrooms}</span><span><Square size={15} />{item.area} {t.sqm}</span></div><div className="listing-bottom"><strong>{money(item.price, language)}</strong><span>{item.type === "sale" ? t.sale : t.rent}</span></div></div>
        </article>)}</div> : <div className="empty-state">{t.noResults}</div>}
      </section>

      <section className="explore-section" id="explore"><div className="explore-copy"><span className="section-kicker">{language === "ka" ? "იპოვე შენი ადგილი" : "FIND YOUR PLACE"}</span><h2>{t.explore}</h2><p>{t.exploreSub}</p><a href="#listings">{t.viewMap}<ArrowRight size={17} /></a></div><div className="city-tiles"><button className="city-tile tbilisi" onClick={() => { setCity("Tbilisi"); document.getElementById("listings")?.scrollIntoView({ behavior: "smooth" }); }}><span>01 / CITY</span><strong>{language === "ka" ? "თბილისი" : "Tbilisi"}</strong><ArrowDown size={18} /></button><button className="city-tile batumi" onClick={() => { setCity("Batumi"); document.getElementById("listings")?.scrollIntoView({ behavior: "smooth" }); }}><span>02 / SEA</span><strong>{language === "ka" ? "ბათუმი" : "Batumi"}</strong><ArrowDown size={18} /></button></div></section>
      <footer><a className="brand footer-brand" href="#home"><span className="brand-mark"><Building2 size={19} /></span><span>Your<span className="brand-accent">Property</span></span></a><span>{t.footer}</span><span>© 2026 YourProperty</span></footer>
    </main>
  );
}
