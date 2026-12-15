// Single source of truth for company info, navigation and page content.
export const site = {
  name: "2M Trucking LLC",
  url: "https://2mtrucking.com",
  description:
    "2M Trucking LLC is a Dayton, Ohio carrier offering FTL, LTL and dedicated freight across the USA. 24/7 dispatch. Now hiring company drivers and owner operators.",
  phone: "+1 (234) 446-0822",
  phoneShort: "(234) 446-0822",
  phoneTel: "+12344460822",
  emailDispatch: "dispatch@2mtruckingllc.com",
  emailMain: "2mtrucking69@gmail.com",
  address: { street: "333 Leo St #201", city: "Dayton, OH 45404, USA" },
  usdot: "3781268",
  mc: "MC-1353680",
  founded: 2022,
  // Set in GitHub → Settings → Secrets and variables → Actions → Variables
  formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "",
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about/", label: "About" },
  { href: "/services/", label: "Services" },
  { href: "/history/", label: "History" },
  { href: "/gallery/", label: "Gallery" },
  { href: "/contact/", label: "Contact" },
] as const;

export const stats = [
  { value: 500, suffix: "+", label: "Completed deliveries" },
  { value: 10, suffix: "", label: "Expert dispatchers" },
  { value: 250, suffix: "+", label: "Satisfied clients" },
  { value: 2022, suffix: "", label: "On the road since", static: true },
] as const;

export const partners = [
  { file: "amazon-relay", name: "Amazon Relay", dark: true },
  { file: "jb-hunt", name: "J.B. Hunt" },
  { file: "tql", name: "TQL — Total Quality Logistics" },
  { file: "ch-robinson", name: "C.H. Robinson" },
  { file: "arrive-logistics", name: "Arrive Logistics" },
] as const;

export type GalleryItem = {
  type: "photo" | "video";
  thumb: string;
  src: string;
  title: string;
  caption: string;
};

export const gallery: GalleryItem[] = [
  { type: "photo", thumb: "yard-night", title: "Night Dispatch", caption: "Loaded and ready for overnight delivery." },
  { type: "photo", thumb: "sunrise-run", title: "Sunrise Run", caption: "Early-morning haul across the interstate." },
  { type: "photo", thumb: "together", title: "Good to Go", caption: "Careful driving to keep freight safe." },
  { type: "photo", thumb: "white-and-blue", title: "Always Together", caption: "Our trucks, side by side." },
  { type: "photo", thumb: "blue-pam", title: "Ready to Roll", caption: "Always on time for appointments." },
  { type: "photo", thumb: "grey-freightliner-side", title: "Grey Freightliner", caption: "Side view." },
  { type: "photo", thumb: "grey-freightliner", title: "Grey Freightliner", caption: "Clean, maintained and ready." },
  { type: "photo", thumb: "tanker", title: "We Can Haul Any Trailer", caption: "Dispatchers and drivers behind every on-time load." },
  { type: "video", thumb: "video-yard", src: "/video/2mvideo.mp4", title: "Yard Walkthrough", caption: "A quick tour of our trucks and equipment." },
  { type: "video", thumb: "video-owner", src: "/video/owner.mp4", title: "Let’s Hit the Road", caption: "Stopped at Love’s for fuel." },
  { type: "video", thumb: "video-road", src: "/video/ontheroad.mp4", title: "On the Way to Delivery", caption: "Another load, right on schedule." },
].map((g) => ({ ...g, src: g.src ?? `/img/gallery/${g.thumb}.jpg` }) as GalleryItem);

// Driver recruiting copy — edit these with your real pay / terms.
export const hiring = {
  company: [
    "Consistent freight — keep your wheels turning",
    "24/7 dispatch that actually picks up",
    "Modern, well-maintained trucks",
    "Respectful, driver-first team",
  ],
  owner: [
    "Steady loads from top brokers and shippers",
    "Dispatch, booking and paperwork support",
    "Transparent settlements",
    "Lease on with our authority",
  ],
};
