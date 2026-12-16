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
  instagram: { handle: "2mtruckingllc", url: "https://www.instagram.com/2mtruckingllc/" },
} as const;

export const nav = [
  { href: "/services/", label: "Services" },
  { href: "/apply/", label: "Drivers" },
  { href: "/gallery/", label: "Gallery" },
  { href: "/about/", label: "About" },
  { href: "/contact/", label: "Contact" },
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
  { type: "photo", thumb: "yard-night", title: "Night dispatch", caption: "Loaded and ready for overnight delivery." },
  { type: "photo", thumb: "sunrise-run", title: "Sunrise run", caption: "Early-morning haul across the interstate." },
  { type: "photo", thumb: "together", title: "Good to go", caption: "Careful driving to keep freight safe." },
  { type: "photo", thumb: "white-and-blue", title: "Side by side", caption: "Our trucks, side by side." },
  { type: "photo", thumb: "blue-pam", title: "Ready to roll", caption: "Always on time for appointments." },
  { type: "photo", thumb: "grey-freightliner-side", title: "Grey Cascadia", caption: "Side view." },
  { type: "photo", thumb: "grey-freightliner", title: "Grey Cascadia, front", caption: "Clean, maintained and ready." },
  { type: "photo", thumb: "tanker", title: "Tanker run", caption: "A tanker load heading out of the yard." },
  { type: "video", thumb: "video-yard", src: "/video/2mvideo.mp4", title: "Yard walkthrough", caption: "A quick tour of our trucks and equipment." },
  { type: "video", thumb: "video-owner", src: "/video/owner.mp4", title: "Fuel stop at Love’s", caption: "Topping off before the next run." },
  { type: "video", thumb: "video-road", src: "/video/ontheroad.mp4", title: "On the way to delivery", caption: "Another load, right on schedule." },
].map((g) => ({ ...g, src: g.src ?? `/img/gallery/${g.thumb}.jpg` }) as GalleryItem);

// Driver recruiting copy — edit these with your real pay / terms.
export const hiring = {
  company: [
    "Steady freight, so your weeks stay full",
    "Dispatch that answers at 3 a.m.",
    "Clean, maintained Freightliner Cascadias",
    "A small team that knows your name",
  ],
  owner: [
    "Loads from Amazon Relay, TQL, C.H. Robinson and more",
    "We book, dispatch and handle the paperwork",
    "Clear settlements, no surprises",
    "Lease on under our authority",
  ],
};
