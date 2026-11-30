// Static configuration and fallback copy for JPRT
import heroCar from "./assets/jeb.jpeg";
import partnerCrc from "./assets/partners/partner-crc.png";
import partnerBego from "./assets/partners/partner-bego.png";
import partnerAmfid from "./assets/partners/partner-amfid.png";
import partnerPea from "./assets/partners/partner-pea.png";
import partnerSrc from "./assets/partners/partner-src.png";

export const HERO_IMAGE = heroCar;

export const drivers = [];
export const news = [];
export const gallery = [];
export const results = [];
export const upcoming = [];
export const partners = [
  { id: "crc", name: "Croco Racing Community (CRC)", logo: partnerCrc, heightClass: "h-11 md:h-14" },
  { id: "bego", name: "BEGO Racing Division", logo: partnerBego, heightClass: "h-9 md:h-11" },
  { id: "amfid", name: "AMFID American Motorsport Fans Indonesia", logo: partnerAmfid, heightClass: "h-11 md:h-14" },
  { id: "pea", name: "PEA", logo: partnerPea, heightClass: "h-12 md:h-14" },
  { id: "src", name: "SRC", logo: partnerSrc, heightClass: "h-11 md:h-14" },
];

export const wantedDriver = {
  headline: "RACE WITH US",
  subline: "Join the JPRT sim racing squad for competitive sprint and endurance championships.",
  intro: "JPRT competes in sprint and endurance sim racing events. Before applying, please make sure you meet all three requirements below:",
  requirements: [
    "Willing to work together as a team in competitive racing events.",
    "Willing to take part in championships organized by CRC in Assetto Corsa.",
    "Equipped with a capable PC and sim racing peripherals suitable for endurance racing.",
  ],
  cta: "APPLY NOW",
};
