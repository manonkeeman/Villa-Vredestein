import IntWoonkamer        from "../Assets/Images/int-woonkamer.jpg";
import LifeBuitenEten      from "../Assets/Images/life-buiten-eten.jpg";
import LifeAvondsfeer      from "../Assets/Images/life-avondsfeer.jpg";
import TuinTerras          from "../Assets/Images/tuin-terras.jpg";
import ExtHoogte           from "../Assets/Images/ext-hoogte.jpg";
import ExtVredesteinBord   from "../Assets/Images/ext-vredestein-bord.jpg";
import FotoSchuurdeur      from "../Assets/Images/fotoproductie-schuurdeur.jpg";
import FotoOprijlaan       from "../Assets/Images/fotoproductie-oprijlaan.jpg";
import PlattegrondKamers   from "../Assets/Images/plattegrond-tweede-verd-kamers.jpg";
import FotoBackstage1      from "../Assets/Images/fotoproductie-backstage-1.jpg";
import VillaVredestein2024 from "../Assets/Images/VillaVredestein2024.jpg";
import IntWijnkamer        from "../Assets/Images/int-wijnkamer.jpg";
import ExtVillaNacht       from "../Assets/Images/ext-villa-night-2.jpg";
import IntKroonluchter     from "../Assets/Images/int-kroonluchter.jpg";
import VredesteinByNight   from "../Assets/Images/VredesteineByNight.jpg";
import ExtTuinfeest        from "../Assets/Images/ext-tuinfeest.jpg";
import PannenkoekenAvond   from "../Assets/Images/PannenkoekenAvondVillaVredestein.jpg";
import LifePannenkoekenGroep from "../Assets/Images/life-pannenkoeken-groep.jpg";
import LifeRommertBram     from "../Assets/Images/life-rommert-bram.jpg";
import LifeTerrasfeest     from "../Assets/Images/life-terrasfeest.jpg";
import FotoRadarCover     from "../Assets/Images/fotoproductie-radar-cover.jpg";
import FotoSchuurdeur2    from "../Assets/Images/fotoproductie-schuurdeur-2.jpg";
import FotoBackstage2     from "../Assets/Images/fotoproductie-backstage-2.jpg";
import ExtLuchtballon      from "../Assets/Images/ext-luchtballon.jpg";

// fit: "contain" toont de hele afbeelding op wit (plattegrond); "hele" toont hem helemaal op donker (bv. een tijdschriftcover).
export type VerblijfAfbeelding = { src: string; alt: string; pos?: string; cap?: string; fit?: "contain" | "hele" };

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
    // true: galerijfoto's zijn staand en worden als gelijke staande tegels getoond
    galerijStaand?: boolean;
    featured?: boolean;
    // Publieke Google-reviews, letterlijk overgenomen (met naam en bron)
    reviews?: { naam: string; sterren: number; tekst: string; bron: string; url: string }[];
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
            { src: PlattegrondKamers, alt: "Plattegrond van de tweede verdieping met de logeerkamer Japan, de studentenkamers Argentinië en Thailand, keuken en zitkamer, badkamer en berging", fit: "contain" },
            { src: LifeAvondsfeer, alt: "De achterkant van Villa Vredestein en het erf in de avond" },
            { src: ExtLuchtballon, alt: "De achterkant van Villa Vredestein met het dakterras, een luchtballon drijft over" },
        ],
        galerijStaand: true,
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
            { src: VillaVredestein2024, alt: "De voorgevel van Villa Vredestein met de naam in de gevelboog", pos: "center 35%" },
            { src: IntWijnkamer, alt: "De wijnkamer met kroonluchter en gordijnen" },
            { src: ExtVillaNacht, alt: "Villa Vredestein op een avond, met licht achter de ramen", pos: "center 55%" },
            { src: IntKroonluchter, alt: "Kristallen kroonluchter in Villa Vredestein" },
            { src: VredesteinByNight, alt: "De villa bij nacht, met de hortensia's in de voortuin" },
            { src: TuinTerras, alt: "Tuin en terras van Villa Vredestein" },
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
            "Reistijd naar de IVA: de school ligt op ongeveer 260 meter van de villa. Je bent in ongeveer 4 minuten te voet bij de IVA aan de Hogesteeg, of in 2 minuten op de fiets. Utrecht Centraal is circa 15 minuten met de trein.",
            "Periode: je huurt een kamer voor de duur van je studie bij de IVA. De duur is flexibel. Geef in het aanvraagformulier aan vanaf wanneer en hoelang je een kamer zoekt, dan stemmen we de exacte periode samen met je af.",
            "Prijs: de prijs stemmen we persoonlijk met je af, omdat die afhangt van de kamer en de duur van je verblijf. Vraag vrijblijvend een kamer aan, dan hoor je wat het voor jou wordt. Internet, een parkeerplaats en toegang tot de tuin zijn altijd inbegrepen.",
            "Wonen tussen studenten: je woont op de bovenste verdieping tussen de andere IVA-studenten en deelt de badkamer, keuken en zitruimte. Af en toe organiseren we een pannenkoekenavond, waar studenten iemand mogen meenemen.",
        ],
        vanaf: "Op aanvraag",
        reviews: [
            {
                naam: "Simon Talsma",
                sterren: 5,
                bron: "Google-review",
                url: "https://www.google.com/maps/place/Villa+Vredestein/@52.0511192,5.2854153,17z/data=!3m1!4b1!4m6!3m5!1s0x47c65d188db8fa77:0xa508e7feff219607",
                tekst: "Een super leuke en gezellige periode gehad in villa vredestein. Ik was opzoek naar een kamer in Driebergen en kwam via via bij Maxim hij was nog volop in verbouwing met het huis maar ondanks dat nam hij me toch in huis wat erg gewaardeerd werd. Beter kon ik het niet treffen want wat een leuke liefe mensen zijn Maxim en Manon altijd in voor een praatje en een paar keer een hele leuke pannenkoeken avond met ze gehad:) midden in het 2e jaar was de verbouwing af en wat is het mooi geworden een luxe keuken met een luxe badkamer jammer genoeg niet lang van kunnen genieten maar de volgende studenten gaan het er net zo fijn hebben als dat ik er had dat weet ik zeker. Ik zou het huis, Maxim en Manon een 10 geven voor de gastvrijheid en het woongedeelte en zou het absoluut aanraden want beter kan je het niet treffen als je het vergelijkt met andere studenten huizen!",
            },
            {
                naam: "Bram Hoeve",
                sterren: 5,
                bron: "Google-review",
                url: "https://www.google.com/maps/place/Villa+Vredestein/@52.0511192,5.2854153,17z/data=!3m1!4b1!4m6!3m5!1s0x47c65d188db8fa77:0xa508e7feff219607",
                tekst: "Na bijna 2 jaar hier met veel plezier gewoond te hebben kan ik Villa Vredestein erg aanraden! Het huis ligt top gelegen in het hartje van Driebergen waardoor alles bereikbaar is (zelfs te voet). Het huis is ruim en de kamers zijn mooi afgewerkt. Maxim en Manon zijn open en vriendelijke mensen. Het contact met hen is één van de redenen dat ik het wonen hier zo prettig heb ervaren.",
            },
            {
                naam: "Rommert Beenen",
                sterren: 5,
                bron: "Google-review",
                url: "https://www.google.com/maps/place/Villa+Vredestein/@52.0511192,5.2854153,17z/data=!3m1!4b1!4m6!3m5!1s0x47c65d188db8fa77:0xa508e7feff219607",
                tekst: "Heb hier tijdens mijn studie verbleven en is een prima plek voor tijdens mijn studie geweest",
            },
        ],
        kenmerken: ["260 meter van de IVA: 4 minuten lopen", "Flexibele duur, voor de duur van je studie", "Gemeubileerd", "Inclusief internet", "Digitaal rooster & huisregels via app", "Gedeelde badkamer, keuken en zitruimte", "Tuin & terras", "Parkeerplaats"],
        featured: true,
        afbeeldingen: [
            { src: ExtTuinfeest, alt: "Tuinfeest op het erf van Villa Vredestein" },
            { src: PlattegrondKamers, alt: "Plattegrond van de tweede verdieping met de logeerkamer Japan, de studentenkamers Argentinië en Thailand, keuken en zitkamer, badkamer en berging", fit: "contain" },
            { src: PannenkoekenAvond, alt: "Pannenkoekenavond met de studenten" },
            { src: LifePannenkoekenGroep, alt: "Samen aan de lange tafel op het erf" },
            { src: LifeRommertBram, alt: "Samen eten in de serre" },
            { src: LifeBuitenEten, alt: "Samen buiten eten op het terras" },
            { src: LifeTerrasfeest, alt: "Feest op het terras met vlaggetjes", pos: "center 30%" },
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
            { src: FotoRadarCover, alt: "Cover van het tijdschrift Radar+ Gezond (2023), met een foto van onze fotoshoot bij de schuurdeur van Villa Vredestein", fit: "hele" },
            { src: FotoOprijlaan, alt: "Fotoshoot op de oprijlaan van Villa Vredestein", pos: "center 20%" },
            { src: FotoBackstage1, alt: "Achter de schermen bij een professionele fotoshoot in Villa Vredestein", pos: "center 15%" },
            { src: FotoSchuurdeur2, alt: "Fotoshoot bij de schuurdeur van Villa Vredestein", pos: "center 25%" },
            { src: FotoBackstage2, alt: "Fotograaf aan het werk tijdens een shoot in Villa Vredestein", pos: "center 15%" },
            { src: ExtVredesteinBord, alt: "De historische gevel met het Vredestein-opschrift", pos: "center 20%" },
        ],
    },
];
