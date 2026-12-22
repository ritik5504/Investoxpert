// Content transcribed from the design screenshots. Swap for API or CMS data later.
export const projects = [
  { name: "Samsara Vilasa 2.0", place: "Sector 63, Gurgaon", price: "₹ 4.97 Cr*", bhk: "3,4 BHK", date: "Dec 2027", score: 9.2, badge: "Luxury", developer: "adani", developerClass: "adani", tags: ["Luxury"] },
  { name: "Ace The Nest Noida", place: "Sector 22A, Greater Noida", price: "₹ 55 Lakhs*", bhk: "1 BHK residences", date: "Dec 2026", score: 9.5, badge: "New Launch", developer: "ACE", developerClass: "ace", tags: [] },
  { name: "M3M Capital Gurgaon", place: "Sector 113, Gurugram", price: "₹ 2.93 Cr*", bhk: "2,4 BHK residences", date: "Dec 2026", score: 9.8, badge: "Premium", developer: "M3M", developerClass: "m3m", tags: ["Luxury"] },
  { name: "Emaar Urban Oasis", place: "Sector 71, Gurgaon", price: "₹ 4 Cr*", bhk: "3,4 BHK residences", date: "Dec 2027", score: 9.5, badge: "High ROI", developer: "Emaar", developerClass: "emaar", tags: ["Highest ROI"] },
].map((p, i) => ({ ...p, image: `/img/project${i + 1}-clear.jpg` }));

export const cities = [["Gurgaon", "16,500"], ["Noida", "6,250"], ["Pune", "9,200"], ["Mumbai", "27,000"], ["Bangalore", "11,000"]];

export const insights = [
  ["Regional Plan 2041: A New Era for NCR", "Featured by United News of India…"],
  ["What Really Determines Real Estate Returns Today", "Why infrastructure-led growth is becoming the biggest driver of long-term wealth creation."],
  ["Jewar Airport Inaugurated | Property Prices Along Yamuna Expressway Surge Up To 500%", "How the Jewar Airport corridor transformed the Yamuna Expressway."],
  ["North Chennai's New Momentum", "North Chennai's shift from industrial hub to emerging residential destination."],
];

export const awards = [
  ["Excellent Iconic Real Estate Consultancy", "Awarded at ET Now Business Conclave & Awards"],
  ["Excellence in Real Estate Consultancy (2025)", "Awarded in ET Leadership Excellence Awards (North)"],
  ["Emerging Proptech Brand of the Year", "Awarded at ET Young Industry Leaders Awards 2025"],
  ["Excellence in Real Estate Advisory Services (2024)", "Awarded in Times Realty & Infrastructure Conclave"],
];

export const reasons = [
  ["Verified Network", "We only partner with trusted, Grade A developers, so you can choose from reliable residential and commercial projects."],
  ["Strategic Advisory", "We give personalized guidance so you can identify opportunities that align with your investment plans."],
  ["Research-Led Insights", "Our recommendations are backed by market research, data analysis, and local expertise."],
  ["End-to-End Assistance", "From property selection to post-sales support, we stay with you throughout your investment journey."],
];

export const offices = [
  ["Noida HQ", "3rd Floor, Riana Aurelia, Plot 93-94, Sector 136, Noida, Uttar Pradesh 201305"],
  ["Gurgaon", "912-915, 9th Floor, JMD Megapolis, Sohna Road, Sector 48, Gurugram, Haryana 122018"],
  ["Dubai", "2107, Conrad Business Towers, Next to World Trade Center Metro Station, Sheikh Zayed Road, Dubai, UAE"],
  ["Mumbai (Thane West)", "B-804, 8th Floor, B-Wing, Lodha Supremus, Kolshet Road, Thane (West), Mumbai, Maharashtra 400607"],
  ["Pune", "Floor 8, Office 810 & 811, Nyati Emporious, Baner, Pune, Maharashtra 411045"],
  ["Bangalore", "307, Joy Life, 1st & 2nd Floor, 3rd Block, HRBR Layout, Bengaluru, Karnataka 560043"],
  ["Hyderabad", "Manjeera Trinity Corporate, #206, JNTU-HITECH City Road, KPHB 3rd Phase, Kukatpally, Telangana 500072"],
  ["Kolkata", "Mani Casadona, Unit No. 5WS2E, 5th Floor, Plot No. IIF/04, Action Area II-F, Newtown, Kolkata, West Bengal 700156"],
];

export const stats = [["8", "Experience Centres", "Across India's key markets"], ["200+", "Investment Advisors", "Certified real estate experts"], ["5,000+", "Client Meetings", "Successful consultations"], ["Pan India", "Presence", "Strong footprint. Local expertise. National reach."]];

export const steps = [
  ["Select Property", "Find Your Perfect Match", "Browse verified properties and choose the one that fits your needs and budget."],
  ["Meet Our Expert", "Guidance Every Step Of The Way", "Get expert advice to help you make the right decision with confidence."],
  ["Visit Property", "See It For Yourself", "Schedule a visit and experience the property firsthand before making your choice."],
  ["Loan Assistance", "Easy Financing Options", "We help you find the right home loan with guidance throughout the process."],
  ["Book Your Home", "Make It Yours", "Complete the paperwork with our support and book your new home."],
  ["Customer Support", "We’re Here for You", "Even after your purchase, we're here to help with any questions or assistance you need."],
];

export const values = [
  ["Integrity", "We believe every relationship begins with trust. Transparency guides every recommendation we make."],
  ["Accountability", "We take responsibility for outcomes, with initiative and a solutions-first mindset."],
  ["Client commitment", "Our clients always come first. We listen carefully and act in their best interests."],
  ["Excellence", "We continuously raise our standards and strive for exceptional execution."],
];

export const faqs = ["How does InvestoXpert help me choose the right property?", "Do you charge any fees for consultation?", "Can I get expert guidance for NRI investments?", "How do I schedule a site visit or consultation?", "What documents are required to book a property?"];
