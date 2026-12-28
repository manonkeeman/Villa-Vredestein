import Gevel640 from "../../Assets/Images/ext-villa-voorkant-640.webp";
import Gevel828 from "../../Assets/Images/ext-villa-voorkant-828.webp";
import Gevel1191 from "../../Assets/Images/ext-villa-voorkant-1191.webp";

// Gevelfoto van de hero. De preload in Home.tsx gebruikt dezelfde waarden,
// zodat de browser precies één bestand ophaalt en telefoons het lichte krijgen.
export const GEVEL_SRC = Gevel1191;
export const GEVEL_SRCSET = `${Gevel640} 640w, ${Gevel828} 828w, ${Gevel1191} 1191w`;
export const GEVEL_SIZES = "100vw";
