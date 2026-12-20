// ============================================================
// REBRAND GUIDE: edit THIS file only.
// Change the brand name, contact details, prices, catalogue,
// packages and FAQs here — the whole site updates itself.
// ============================================================
export const brand = {
  name: "Nestora", suffix: "Smart Homes",
  tagline: "Homes that think ahead.", city: "Pune, India",
  email: "tours@nestora.example", phone: "+91 90000 10003",
  currency: "\u20b9", hero: "Walk in.\nThe home\nalready knows.", lede: "A complete smart-home property website with searchable listings, a mortgage estimator, tour booking and automation packages \u2014 a buyer can rebrand it by editing one data file.",
  calc: (a:number,b:number,money:(n:number)=>string)=>`On a ${money(a*100000)} home over ${b} years at an illustrative 8.5% rate, the monthly payment is about <strong>${money(Math.round((a*100000*0.007083)/(1-Math.pow(1.007083,-b*12))))}</strong>.`,
};
export const categories = ["Apartments", "Villas", "Studios", "Penthouses"];
export const items = [{name:"Skyline 3BHK, Koregaon Park",category:"Apartments",price:18500000,blurb:"Sun-washed corner unit with scene lighting and climate zones.",detail:"Sun-washed corner unit with scene lighting and climate zones. Includes clear next steps, honest scope and support details that a buyer can edit in this data file."},
{name:"Courtyard Villa, Baner",category:"Villas",price:42000000,blurb:"Private courtyard, pool automation and solar-ready roof.",detail:"Private courtyard, pool automation and solar-ready roof. Includes clear next steps, honest scope and support details that a buyer can edit in this data file."},
{name:"Creator Studio, Hinjewadi",category:"Studios",price:6800000,blurb:"Acoustic treatment, smart desk circuit, fibre throughout.",detail:"Acoustic treatment, smart desk circuit, fibre throughout. Includes clear next steps, honest scope and support details that a buyer can edit in this data file."},
{name:"Terrace Penthouse, Aundh",category:"Penthouses",price:56000000,blurb:"Double-height living, automated shades, terrace kitchen.",detail:"Double-height living, automated shades, terrace kitchen. Includes clear next steps, honest scope and support details that a buyer can edit in this data file."},
{name:"Garden 2BHK, Wakad",category:"Apartments",price:9400000,blurb:"Ground-floor garden access with irrigation automation.",detail:"Ground-floor garden access with irrigation automation. Includes clear next steps, honest scope and support details that a buyer can edit in this data file."},
{name:"Lakeview Villa, Mulshi",category:"Villas",price:61000000,blurb:"Off-grid capable, battery wall and weather-aware shutters.",detail:"Off-grid capable, battery wall and weather-aware shutters. Includes clear next steps, honest scope and support details that a buyer can edit in this data file."},
{name:"Work-Live Studio, Viman Nagar",category:"Studios",price:8200000,blurb:"Murphy wall, meeting-mode lighting, guest access codes.",detail:"Murphy wall, meeting-mode lighting, guest access codes. Includes clear next steps, honest scope and support details that a buyer can edit in this data file."},
{name:"Duplex Penthouse, Boat Club Rd",category:"Penthouses",price:78000000,blurb:"Private lift lobby, cinema room, whole-home audio.",detail:"Private lift lobby, cinema room, whole-home audio. Includes clear next steps, honest scope and support details that a buyer can edit in this data file."}];
export const features = [
 {
  "title": "Live listing filters",
  "blurb": "Filter by type, budget and automation level in real time."
 },
 {
  "title": "Mortgage estimator",
  "blurb": "Monthly payment maths with deposit and term sliders."
 },
 {
  "title": "Tour booking",
  "blurb": "Date, time and party size with an instant summary."
 },
 {
  "title": "Automation scenes",
  "blurb": "Morning, away, cinema and sleep scenes explained plainly."
 },
 {
  "title": "Energy dashboard preview",
  "blurb": "See what solar and battery data looks like before buying."
 },
 {
  "title": "Neighbourhood notes",
  "blurb": "Schools, transit and daily essentials per listing."
 }
];
export const packages = [
 {
  "name": "Essential Smart",
  "price": 149000,
  "includes": [
   "Lighting + locks",
   "App control",
   "1-year support"
  ]
 },
 {
  "name": "Whole Home",
  "price": 349000,
  "includes": [
   "Climate + audio + shades",
   "Energy monitoring",
   "3-year support"
  ]
 },
 {
  "name": "Estate",
  "price": 799000,
  "includes": [
   "Full automation design",
   "Battery + solar integration",
   "Dedicated engineer"
  ]
 }
];
export const faqs = [
 {
  "q": "Are prices final?",
  "a": "Listing prices are editable data; stamp duty and registration are extra."
 },
 {
  "q": "How do I rebrand Nestora?",
  "a": "Brand, listings and contact details are centralised in src/data.ts."
 },
 {
  "q": "Can buyers book a tour online?",
  "a": "Yes \u2014 the tour form validates and summarises instantly."
 },
 {
  "q": "Does it work without smart devices?",
  "a": "Every home functions manually; automation is an enhancement."
 },
 {
  "q": "Can I add a city?",
  "a": "Add listings with a city field and filters pick them up."
 }
];
