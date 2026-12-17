import IntWoonkamer        from "../Assets/Images/int-woonkamer.jpg";
import IntKroonluchterAvond from "../Assets/Images/int-kroonluchter-bloemen.jpg";
import RestGietvloer       from "../Assets/Images/rest-gietvloer.jpg";
import LifeKokenNieuw      from "../Assets/Images/life-koken-nieuwe-keuken.jpg";
import LifeKokenVredestein from "../Assets/Images/life-koken-vredestein.jpg";
import LifeBuitenEten      from "../Assets/Images/life-buiten-eten.jpg";
import LifeAvondsfeer      from "../Assets/Images/life-avondsfeer.jpg";
import TuinTerras          from "../Assets/Images/tuin-terras.jpg";
import ExtHoogte           from "../Assets/Images/ext-hoogte.jpg";
import ExtVillaBloei       from "../Assets/Images/ext-villa-bloei.jpg";
import ExtVredesteinBord   from "../Assets/Images/ext-vredestein-bord.jpg";
import FotoSchuurdeur      from "../Assets/Images/fotoproductie-schuurdeur.jpg";
import FotoOprijlaan       from "../Assets/Images/fotoproductie-oprijlaan.jpg";
import PlattegrondKamers   from "../Assets/Images/plattegrond-tweede-verd-kamers.jpg";
import FotoBackstage1      from "../Assets/Images/fotoproductie-backstage-1.jpg";

export type VerblijfAfbeelding = { src: string; alt: string; pos?: string; cap?: string };

export type VerblijfOptie = {
    id: string;
    icon: string;
    titel: string;
    sub: string;
    beschrijving: string;
    langeBeschrijving: string[];
    vanaf: string;
    kenmerken: string[];
    afbeeldingen: VerblijfAfbeelding[];
    featured?: boolean;
};

export const OPTIES: VerblijfOptie[] = [
    {
        id: "kamer",
        icon: "🛏️",
        titel: "Logeerkamer",
        sub: "Kort of voor langer",
        beschrijving: "Gastvrije kamer op de bovenste verdieping, tussen de studenten in, van een nacht tot een langer verblijf.",
        langeBeschrijving: [
            "Op doorreis, een feestje in de buurt, of een langer verblijf: deze kamer op de bovenste verdieping van Villa Vredestein is flexibel te boeken, van één nacht tot een langere periode.",
            "Je hebt een eigen kamer en deelt de badkamer, keuken en zitruimte met de andere bewoners van deze verdieping. Vrij gebruik van de tuin en het terras, en een parkeerplaats op de oprit, zijn ook inbegrepen.",
            "Boek eenvoudig via het formulier hieronder, we bespreken de gewenste duur en beschikbaarheid graag persoonlijk.",
        ],
        vanaf: "Op aanvraag",
        kenmerken: ["Vanaf één nacht", "Eigen kamer", "Gedeelde badkamer & keuken", "Gedeelde zitruimte", "Tuin & terras", "Parkeerplaats"],
        afbeeldingen: [
            { src: ExtHoogte, alt: "Villa Vredestein aan de Hoofdstraat, met de kamers op de bovenste verdieping" },
            { src: PlattegrondKamers, alt: "Plattegrond van de tweede verdieping met de logeerkamer Japan, de studentenkamers Argentinië en Thailand, keuken en zitkamer, badkamer en berging", cap: "De tweede verdieping nu: logeerkamer Japan, twee studentenkamers (Argentinië en Thailand), een gedeelde keuken met zitkamer en eettafel, een badkamer en een berging." },
            { src: IntKroonluchterAvond, alt: "Het erker raam van Villa Vredestein op een warme avond" },
            { src: LifeAvondsfeer, alt: "Het erf van Villa Vredestein in de avond" },
        ],
    },
    {
        id: "villa",
        icon: "🏛️",
        titel: "Volledige villa",
        sub: "Exclusief gebruik",
        beschrijving: "De gehele Villa Vredestein voor jouw familie. Alle gemeenschappelijke ruimtes en de volledige tuin. Ook ideaal voor expats of als tijdelijk thuis tijdens een verbouwing.",
        langeBeschrijving: [
            "Voor wie de hele villa wil: zeven slaapkamers, drie keukens en een grote tuin met terras, allemaal voor jouw familie of groep alleen.",
            "De benedenverdieping heeft een riante woonkamer met houtkachel, een keukeneiland met bar en een aparte eetkamer, perfect voor een langer verblijf met meerdere gezinsleden.",
            "Deze optie is geliefd bij expats die net in Nederland zijn, en bij gezinnen die tijdelijk een thuis zoeken tijdens een eigen verbouwing.",
        ],
        vanaf: "Op aanvraag",
        kenmerken: ["7 slaapkamers", "Volledige woonkamer", "3 keukens (2 in aanbouw)", "3 badkamers (1 in aanbouw)", "Grote tuin & terras", "Oprit met parkeerplaats"],
        afbeeldingen: [
            { src: IntWoonkamer, alt: "Woonkamer van Villa Vredestein met erker" },
            { src: RestGietvloer, alt: "Eetruimte met gietvloer en houtkachel" },
            { src: LifeKokenNieuw, alt: "Samen koken in de keuken van Villa Vredestein" },
            { src: ExtVillaBloei, alt: "Villa Vredestein met de tuin in bloei" },
        ],
    },
    {
        id: "tijdelijk",
        icon: "📅",
        titel: "Tijdelijk verblijf",
        sub: "Alleen IVA-studenten",
        beschrijving: "Gemeubileerde kamer voor de duur van je studie bij de IVA, op loopafstand van school.",
        langeBeschrijving: [
            "Onze studentenverdieping, bovenin de villa, bestaat uit gemeubileerde kamers met een gedeelde badkamer, keuken en zitruimte. Ideaal voor een tijdelijk verblijf tijdens je studie bij de IVA.",
            "Dit verblijf is uitsluitend voor IVA-studenten. Maxim heeft zelf de IVA-opleiding gevolgd en is nog steeds bij de IVA-club betrokken, dus de band met de school is nooit ver weg.",
            "Praktische zaken regelen we digitaal via een eigen app: het schoonmaakrooster, de huisregels en betalingsherinneringen staan daar overzichtelijk bij elkaar.",
            "Internet, een parkeerplaats en toegang tot de tuin zijn altijd inbegrepen. De exacte duur en voorwaarden stemmen we in overleg af.",
        ],
        vanaf: "Op aanvraag",
        kenmerken: ["Flexibele duur", "Gemeubileerd", "Inclusief internet", "Digitaal rooster & huisregels via app", "Gedeelde badkamer, keuken en zitruimte", "Parkeerplaats"],
        featured: true,
        afbeeldingen: [
            { src: TuinTerras, alt: "Tuin en terras van Villa Vredestein" },
            { src: PlattegrondKamers, alt: "Plattegrond van de tweede verdieping met de logeerkamer Japan, de studentenkamers Argentinië en Thailand, keuken en zitkamer, badkamer en berging", cap: "De tweede verdieping nu: logeerkamer Japan, twee studentenkamers (Argentinië en Thailand), een gedeelde keuken met zitkamer en eettafel, een badkamer en een berging." },
            { src: LifeBuitenEten, alt: "Samen buiten eten op het terras" },
            { src: LifeKokenVredestein, alt: "Gedeelde keuken in Villa Vredestein" },
        ],
    },
    {
        id: "fotoproductie",
        icon: "📸",
        titel: "Fotoproducties",
        sub: "Villa als decor",
        beschrijving: "Historische gevel, rustieke details, veel daglicht en kamers van vintage tot modern: Villa Vredestein is te huren als decor voor fotoshoots en (kleinschalige) producties.",
        langeBeschrijving: [
            "Met zijn historische gevel, rustieke details en een mix van vintage, rustieke en modern gerenoveerde kamers biedt Villa Vredestein volop variatie als decor voor fotoshoots en producties.",
            "Grote ramen zorgen voor veel natuurlijk licht, en de sfeervolle tuin en oprit bieden ruimte voor buitenopnames en voor de crew om op te stellen.",
            "De villa is al eerder gebruikt als decor voor een professionele fotoshoot. Van de rustieke schuurdeur tot sfeervolle vintage kamers en modern gerenoveerde ruimtes: er is voor elke shoot een passende setting.",
            "Er is voldoende parkeerruimte voor crew en apparatuur. Neem contact op om de mogelijkheden, beschikbaarheid en voorwaarden te bespreken.",
        ],
        vanaf: "Op aanvraag",
        kenmerken: [
            "Historische gevel",
            "Rustieke details",
            "Keuze uit vintage, rustieke en moderne kamers",
            "Grote ramen & veel daglicht",
            "Sfeervolle tuin & oprit",
            "Parkeerruimte voor crew",
            "In overleg beschikbaar",
        ],
        afbeeldingen: [
            { src: FotoSchuurdeur, alt: "Fotoshoot bij de rustieke schuurdeur van Villa Vredestein", pos: "center 15%" },
            { src: FotoOprijlaan, alt: "Fotoshoot op de oprijlaan van Villa Vredestein" },
            { src: FotoBackstage1, alt: "Achter de schermen bij een professionele fotoshoot in Villa Vredestein" },
            { src: ExtVredesteinBord, alt: "De historische gevel met het Vredestein-opschrift" },
        ],
    },
];
