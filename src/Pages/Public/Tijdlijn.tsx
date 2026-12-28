import React, { useEffect, useRef, useState } from "react";
import { Helmet } from "../../Components/Seo/Head";
import { useTranslation } from "react-i18next";
import "./Tijdlijn.css";

import ImgVilla1910 from "../../Assets/Images/VillaVredestein1910.jpg";
import ImgAnsichtVredesteinP from "../../Assets/Images/hist-ansicht-vredestein-pension.jpg";
import ImgKrant1912 from "../../Assets/Images/Krant1912.jpg";
import ImgKrantOpening1912 from "../../Assets/Images/krant-1912-opening-het-nieuws.jpg";
import ImgKrant1954 from "../../Assets/Images/Krant1954.jpg";
import ImgFamilieRoelofsen from "../../Assets/Images/hist-familie-roelofsen.jpg";
import ImgGekocht2020 from "../../Assets/Images/hist-gekocht-2020.jpg";
import ImgGlasLood from "../../Assets/Images/rest-glas-lood-2.jpg";
import ImgAmelisweerd from "../../Assets/Images/omg-amelisweerd.jpg";
import ImgKachelBouw from "../../Assets/Images/rest-kachel-bouw.jpg";
import ImgMoestuinBloei from "../../Assets/Images/tuin-moestuin-bloei.jpg";
import { useContent } from "../../i18n/content";

const historisch = [
    {
        datum: "1832",
        titel: "Timmerman Fukkink",
        emoji: "🪚",
        status: "historisch",
        tekst: "Op het oudste kadastrale plan, dat van 1832, staat op deze plek een ‘huis, schuur en erf’ van timmerman Gerrit Fukkink. Hij overlijdt in 1834, zijn weduwe in 1843.",
        detail: "Het eigenarenregister noemt het perceel een huis met schuur en erf van ongeveer zevenhonderdvijftig vierkante meter: een timmermanshuis met een werkplaats erachter, aan een weg die toen nog een rij dorpshuizen was. Wat er met het huis gebeurde, zeggen de bronnen niet; vermoedelijk is het gesloopt om plaats te maken voor de villa. Bron: Kadaster 1832, eigenarenregister Driebergen, sectie B, perceel 205.",
    },
    {
        datum: "1901",
        titel: "De familie Koker",
        emoji: "🕰️",
        status: "historisch",
        tekst: "In september 1901 overlijdt gemeentesecretaris Jan Koker in Driebergen, achtenzestig jaar oud. Onder de rouwadvertentie staat ook zijn zoon: ‘Krimpen a/d IJssel, B. Koker’, de burgemeester die een paar jaar later dit huis liet bouwen.",
        detail: "Bronnen: Utrechtsch provinciaal en stedelijk dagblad, 23 september 1901; Het Utrechts Archief via Open Archieven.",
    },
    {
        datum: "1903",
        titel: "Een oudere villa Vredestein",
        emoji: "🏚️",
        status: "historisch",
        tekst: "Verderop aan de Hoofdstraat staat al een villa Vredestein, bewoond door de familie Van Royen. Ruim dertig jaar lang liggen er twee Vredesteins aan dezelfde straat, en niet elk krantenbericht over ‘villa Vredestein’ gaat over dit huis.",
        detail: "Waarom Koker voor zijn nieuwe huis dezelfde naam koos, vertellen de bronnen niet. Bron: Het nieuws van den dag, 21 februari 1903.",
    },
    {
        datum: "1905",
        titel: "De villa wordt gebouwd",
        emoji: "🏛️",
        status: "historisch",
        tekst: "Het huidige huis is van 1905. Vrijwel zeker liet Baltus Koker het bouwen, burgemeester van Krimpen aan den IJssel en zoon van de Driebergse gemeentesecretaris: een bakstenen villa met een erker, een balkon en de naam Vredestein in de gevelboog.",
        detail: "Het Kadaster bevestigt dat de grond op 31 december 1905 op zijn naam stond, en de dorpsgeschiedenis Heg en Steg van Dick Steenwijk noemt hem als bouwheer. De bouwaanvraag zelf is niet gevonden. Koker liet hier een klein villapark bouwen: Vredestein aan de straatweg, villa Irma op de hoek en vijf herenhuizen aan de Lindelaan, met elektrisch licht en waterleiding.",
        afbeelding: ImgVilla1910,
        afbeeldingAlt: "Villa Vredestein circa 1910, een van de vroegste bekende foto's",
    },
    {
        datum: "Juni 1912",
        titel: "Rustoord Vredestein",
        emoji: "🕊️",
        status: "historisch",
        tekst: "Op 3 juni 1912 opent het Rustoord Vredestein van de Vereeniging Christelijke Rustoorden voor den Burgerstand: een paar weken rust tegen een lage prijs, voor onderwijzers, boekhouders en kleine winkeliers. Ds. W. Verhoef uit Zeist houdt de openingsrede.",
        detail: "De eerste zomer is meteen een succes: van 3 juni tot 31 augustus logeren er negenenvijftig gasten, zevenenveertig vrouwen en twaalf mannen. Een dag kost een gulden vijfentwintig voor leden en een gulden vijftig voor niet-leden. Bronnen: Het Nieuws, 8 juni 1912; De Nederlander, 14 september 1912.",
        afbeelding: ImgKrantOpening1912,
        afbeeldingAlt: "Het Nieuws van 8 juni 1912 over de opening van het rustoord",
    },
    {
        datum: "1912, 1917",
        titel: "Familie Sluijter",
        emoji: "📰",
        status: "historisch",
        tekst: "Directeur Willem Sluijter woont met zijn vrouw Gerritje Spruijt en hun kinderen in het huis. In juli 1913 zoekt mevrouw Sluijter een keukenmeid, te melden op Hoofdstraat 83: dit huis had toen nog nummer 83.",
        detail: "Vermoedelijk rond 1917, als de huur onder de nieuwe eigenaar afloopt, verhuist het rustoord naar de buurvilla op nummer 85. Daar zit het in elk geval in 1926, en Sluijter leidt het tot 1935. Bronnen: De Amsterdammer, 26 juli 1913; De Nederlander, 28 augustus 1926.",
        afbeelding: ImgKrant1912,
        afbeeldingAlt: "Krantenbericht over het pension, oktober 1912",
    },
    {
        datum: "1914, 1915",
        titel: "Het rustoord in oorlogstijd",
        emoji: "🕯️",
        status: "historisch",
        tekst: "In december 1914 overlijdt Gerritje Spruijt, de vrouw van directeur Sluijter, in Vredestein. In januari 1915 laat de oorlog het rustoord ‘bijna ontvolkt’ achter en vraagt het bestuur elke lezer van de krant om één gulden.",
        detail: "Bronnen: De Stichtsche courant, 7 december 1914; De Standaard, 16 januari 1915; Het Utrechts Archief via Open Archieven.",
    },
    {
        datum: "1916",
        titel: "Het Kokerpark wordt geveild",
        emoji: "🔨",
        status: "historisch",
        tekst: "In 1916 wordt het ‘Kokerpark’ geveild: Vredestein, Irma en de herenhuizen aan de Lindelaan. Vredestein brengt 7.400 gulden op. De koper is W. Kraal senior; het huis blijft tot 1949 van hem en zijn erfgenamen.",
        detail: "Het huis is op dat moment verhuurd tot 1 mei 1917, vermoedelijk aan het rustoord. Bronnen: Algemeen Handelsblad, 31 augustus 1916; Het Nieuws, 30 september 1916; Kadaster, onderzoek vroegere eigenaren (2026).",
    },
    {
        datum: "1923, 1925",
        titel: "Gezusters Van der Zijden",
        emoji: "🌿",
        status: "historisch",
        tekst: "Pension Villa Vredestein van de gezusters Van der Zijden: „3 groote zitkamers met serre, 7 frissche slaapkamers met balcons. Mooie tuin.”",
        detail: "Volgens het krantenonderzoek van Manon en Maxim drijven zij het pension van rond 1923 tot 1925. Eigenaar waren ze niet: het huis bleef van Kraal en zijn erfgenamen.",
    },
    {
        datum: "1926, 1935",
        titel: "Gezusters Van den Bosch",
        emoji: "🏨",
        status: "historisch",
        tekst: "In 1926 nemen de dames Van den Bosch het pension over als ‘Pension Villa Vredestein, Hoofdstraat 83’, open in zomer en winter. In de jaren dertig is het een particulier pension ‘waar alle gezindten welkom waren, mits van keurig gedrag’.",
        detail: "In augustus 1933 wordt er ‘een groote suite met serre’ te huur aangeboden ‘met degelijk pension, op 1sten stand’. In de pensiongids van Kraal prijst dezelfde foto van het huis hun pension aan, in de ene druk bij nummer 83 en in de andere bij nummer 147. Bronnen: De Maasbode, 1 mei 1926; Het Nieuws, 4 augustus 1933; De Telegraaf, 17 maart 1934.",
        afbeelding: ImgAnsichtVredesteinP,
        afbeeldingAlt: "Ansichtkaart van Pension Villa Vredestein",
    },
    {
        datum: "1926, 1934",
        titel: "Twee Vredesteins naast elkaar",
        emoji: "🏘️",
        status: "historisch",
        tekst: "In 1926 drijven de zusters Van den Bosch ‘Pension Villa Vredestein’ op nummer 83, terwijl het rustoord van Sluijter op nummer 85 zit. Na de samenvoeging van Driebergen en Rijsenburg in 1931 worden de straten vernummerd, klaar in april 1932: 83 wordt nummer 147 en 85 wordt nummer 149.",
        detail: "In 1934 adverteert het pension als ‘Pension Villa Vredestein, Dames v.d. Bosch, Hoofdstr. 147’, en waarschuwt Sluijter: ‘men lette op het juiste adres, Hoofdweg 149’. Wie in oude kranten zoekt, moet dus goed opletten welk Vredestein bedoeld wordt. Bronnen: De Maasbode, 1 mei 1926; De Nederlander, 28 augustus 1926; Het Nieuws, 24 juli 1931 en 22 april 1932; De Telegraaf, 17 maart 1934.",
    },
    {
        datum: "1938, 1943",
        titel: "Een verzekeringskantoor",
        emoji: "💼",
        status: "historisch",
        tekst: "In het najaar van 1938 verhuist een verzekeringsagent zijn kantoor van Amsterdam naar ‘Driebergen, Hoofdstraat 147, telefoon 363’. Het pension maakt plaats voor een kantoor, dat in 1943 naar Utrecht vertrekt.",
        detail: "In 1940 en 1941 zit hier volgens Manon en Maxim ook Maison Daman, een zaak in betere dameskleding. Bronnen: Volk en vaderland, 30 september 1938; Stichts Nieuws- en Handelsblad, 21 oktober 1938.",
    },
    {
        datum: "1940, 1945",
        titel: "Oorlogsjaren",
        emoji: "⚔️",
        status: "historisch",
        tekst: "Kort na de Duitse inval meldt een Keulse verzekeringsgroep dat haar voorlopige bijkantoor voor Nederland op Hoofdstraat 147 zit. In februari 1944 is het huis het woonadres van de plaatselijke leider van het Nederlandsch Arbeidsfront, die er elke dinsdagavond spreekuur houdt ‘te zijnen huize’.",
        detail: "De advertenties van het verzekeringskantoor verschenen in Volk en Vaderland, het weekblad van de NSB. Net als het boek laat deze tijdlijn de namen van de verzekeringsagent en de leider van het Arbeidsfront bewust weg. Bronnen: Algemeen Handelsblad, 4 juni 1940; Het nationale dagblad, 22 februari 1944.",
    },
    {
        datum: "1941",
        titel: "De oudere Vredestein verdwijnt",
        emoji: "🚧",
        status: "historisch",
        tekst: "Voor de nieuwe rijksweg tussen Utrecht en Arnhem, de latere A12, wordt de oudere villa Vredestein verderop aan de Hoofdstraat gesloopt, samen met de buitenplaats Benvenuta. Vanaf dat voorjaar is er nog maar één Vredestein in Driebergen.",
        detail: "Bron: Het Nieuws, 21 maart 1941.",
    },
    {
        datum: "1945, 1971",
        titel: "Pension en verzorgingshuis",
        emoji: "🌺",
        status: "historisch",
        tekst: "Op 22 november 1945 vraagt pensionhouder Jacob Johannes Vierkant een vergunning om in de benedenvertrekken sterke drank te schenken: het huis wordt pension-café-restaurant Royal. Rond 1950 is het weer Pension Vredestein, en vanaf 1959 een klein verzorgingshuis voor ouderen.",
        detail: "In mei 1950 zoekt mevrouw Wasterval een net meisje. In 1954 biedt ‘Pension Vredestein, onder beheer van C.L. Alderden’ kamers aan, eventueel met aparte slaapkamers voor echtparen; Alderden is dan ook de eigenaar. In 1959 heeft ‘Verzorgingshuis Vredestein’ twee kamers vrij, in 1964 zoekt ‘Rusthuis-Pension Vredestein’ een meisje dat kan koken, en in 1969 zoekt het ‘klein rusthuis’ hulp in de huishouding. Volgens Manon en Maxim had een mevrouw Elings het pension tot 1963 onder haar hoede; de kranten noemen haar niet, en eigenares was zij tot juni 1957 in elk geval niet.",
        afbeelding: ImgKrant1954,
        afbeeldingAlt: "Te huur-advertentie uit 1954, toen het pension van C.L. Alderden was",
    },
    {
        datum: "1949, 1957",
        titel: "Van eigenaar naar eigenaar",
        emoji: "🔑",
        status: "historisch",
        tekst: "Op 1 augustus 1949 verkopen de erven Kraal het huis aan M.J. Wasterval. Op 25 november 1952 gaat het over op C.L. Alderden, en op 14 juni 1957 koopt G.H. van Dijk het.",
        detail: "Wie het huis tussen Van Dijk en 1978 bezat, staat nog niet helemaal vast. Volgens de familie Roelofsen was het in de jaren zestig van hen. Bron: Kadaster, onderzoek vroegere eigenaren (2026).",
    },
    {
        datum: "1964, 1971",
        titel: "Familie Roelofsen",
        emoji: "🏡",
        status: "historisch",
        tekst: "Volgens Manon en Maxim woont de familie Roelofsen van 1964 tot 1971 in de villa. De familie had het huis in eigendom en zette het rusthuis-pension voort; in 1971 adverteert ze vanaf Hoofdstraat 147 met hetzelfde telefoonnummer als het pension.",
        afbeelding: ImgFamilieRoelofsen,
        afbeeldingAlt: "Familie Roelofsen, die opgroeide in Vredestein in de jaren zestig en zeventig",
    },
    {
        datum: "1967",
        titel: "Een garage bij het huis",
        emoji: "🚗",
        status: "historisch",
        tekst: "In 1967 wordt een bouwaanvraag voor een garage ingediend. In datzelfde jaar staat het pand voor het eerst in het gebouwenregister.",
        detail: "Bronnen: Regionaal Archief Zuid-Utrecht; Kadaster.",
    },
    {
        datum: "1972, 1977",
        titel: "Ortholab",
        emoji: "🔬",
        status: "historisch",
        tekst: "Ortholab, een laboratorium voor tandtechniek, komt in 1972 in het huis en adverteert hier tot zeker 1977, ook landelijk. In 1977 biedt het orthodontische technici ‘eventueel woonruimte’ aan. Volgens Manon en Maxim kocht Ortholab het huis van de familie Roelofsen.",
        detail: "Bronnen: Stichtse Courant, 23 november 1972; Het Parool, 30 april 1977.",
    },
    {
        datum: "1978, 2018",
        titel: "Familie Blooij",
        emoji: "🎓",
        status: "historisch",
        tekst: "Dhr. Blooij, van een loodgieters- en dakdekkersbedrijf, koopt het pand op 28 februari 1978 en blijft ruim veertig jaar eigenaar, tot zijn overlijden in 2018. Onder zijn beheer is Vredestein ook een studentenhuis, voor studenten van de IVA in Driebergen.",
        detail: "Dhr. Blooij werkte zelf veel aan het pand. Pas bij de restauratie kwamen gasleidingen in de tuin en andere eigenhandige aansluitingen aan het licht. In welke jaren precies studenten in het huis woonden, wordt nog uitgezocht. Het Regionaal Archief Zuid-Utrecht kent verbouwingen in 1976 en 1977, nog vóór zijn komst, en in 1978 en 1980. Na zijn overlijden is het huis tot 2020 van zijn erfgenamen.",
    },
    {
        datum: "1982",
        titel: "Een tweede adres: 147a",
        emoji: "🚪",
        status: "historisch",
        tekst: "In een nieuwjaarsgroet van eind 1982 staat naast Hoofdstraat 147 ook een apart adres ‘Hoofdstraat 147 a’, wat op afzonderlijke bewoning wijst. In datzelfde jaar is het huis het inzameladres van de Driebergse hulpactie voor Polen.",
        detail: "Het gebouwenregister van nu kent dat tweede adres niet meer: het pand telt één adres. Bronnen: Nederlands dagblad, 31 december 1982; Stichtse Courant, 14 januari 1982.",
    },
];

const renovatie = [
    {
        datum: "2020",
        titel: "Maxim koopt de villa",
        emoji: "🗝️",
        status: "gedaan",
        tekst: "In oktober 2020 krijgt Maxim Staal de sleutels: hij koopt het huis van de erfgenamen van de heer Blooij. Maxim groeide op in Driebergen en kocht een pand vlak bij zijn ouderlijk huis; hij zag de grootte, de ruimte en de schuur, en als oud-IVA-student vond hij het mooi het studentenhuis in stand te houden. Manon ruilde Amsterdam en de zee voor de Utrechtse Heuvelrug. Samen beginnen ze aan een tienjarenplan om het huis in oude glorie te herstellen.",
        detail: "De villa was in de jaren zeventig rigoureus verbouwd: kersenhout overal, karrenwielen verwerkt in de muren en bronzen deurhendels die losvielen zodra je ze openmaakte. De begane grondvloer was verrot en we hebben de kruipkelder opgeheven voor een industriële betonnen gietvloer, geïsoleerd met kleikorrels en daarna gevlinderd tot een mooie industriële basis. Op de verdiepingen werken we met een gebrande grenenvloer en brengen we de panelen terug in oude glorie. Het sierstucwerk was helaas verdwenen en dat hebben we opgelost met kroonluchters. We willen wel de markiezen, de openslaande deuren en de ramen met glas in lood terugbrengen. Via contact met de familie Roelofsen kregen we in 2022 de kans heel veel foto's te zien van vóór de radicale jaren zeventig verbouwing. We mochten de hele familie uitnodigen en hoorden alle jeugdverhalen: het roetsjen van de trapleuning, de schuurfeesten en de gaarkeuken met de kolenkachel. De meest waardevolle foto die we ooit van dit huis hebben gezien. Er is nog steeds contact en ze houden graag de verbouwing bij van hun jeugdhuis.",
        afbeelding: ImgGekocht2020,
        afbeeldingAlt: "Oktober 2020, Maxim ontvangt de sleutels van Hoofdstraat 147",
    },
    {
        datum: "2021, 2022",
        titel: "De restauratie begint",
        emoji: "🔨",
        status: "gedaan",
        tekst: "Van kelder tot zolder gestript en opnieuw opgebouwd. 15 cm isolatie, volledig gestuct, vloerverwarming in de betonnen gietvloer en airco's op de verdiepingen. Alle elektriciteit en leidingwerk vernieuwd. Van 11 kamers naar 7, met 3 badkamers, twee keukens, een kitchenette en een sportkamer.",
        detail: "Elke ruimte werd teruggestript naar de basis. De wanden zijn voorzien van 15 centimeter isolatie en daarna volledig opnieuw gestuct. In de industriële betonnen gietvloer op de begane grond is vloerverwarming aangebracht. Op de tweede en derde verdieping hangen airco's: de voorkant van het huis staat recht op de zon en warmt in de zomer flink op. Vroeger plantten bewoners lindenbomen voor de deur voor schaduw. Wij kozen voor een open tuin met zicht op de straat. Alle elektriciteit is vernieuwd en aangepast aan de moderne eisen. Hetzelfde geldt voor het leidingwerk. Dhr. Blooij was loodgieter en had door de jaren heen veel zelf aan elkaar geplakt. Het totaaloverzicht was verloren gegaan: bij het uitgraven vonden we gasleidingen in de tuin en andere gevaarlijke aansluitingen. Alles is veiliggesteld en opnieuw aangelegd. Het doel blijft het huis in oude glorie terugbrengen, maar naar de moderne eisen van duurzaamheid en klimaat.",
        afbeelding: ImgGlasLood,
        afbeeldingAlt: "Het gestripte trappenhuis met het glas-in-loodraam tijdens de restauratie",
    },
    {
        datum: "2023",
        titel: "De omgeving ontdekt",
        emoji: "🌳",
        status: "gedaan",
        tekst: "De villa staat niet op zichzelf. Driebergen-Rijsenburg biedt bos, rust en architectuur die je nergens anders vindt. De omgeving werd een bewuste keuze.",
        detail: "Het Nationaal Park Utrechtse Heuvelrug begint letterlijk aan de achterdeur. Utrecht ligt op een kwartier, Amsterdam op veertig minuten. Driebergen was geen compromis, maar een bewuste keuze. En dat verschil voel je.",
        afbeelding: ImgAmelisweerd,
        afbeeldingAlt: "Landgoed Amelisweerd, onderdeel van de groene omgeving rond de villa",
    },
    {
        datum: "2024",
        titel: "Woonkamer & interieur",
        emoji: "🔥",
        status: "gedaan",
        tekst: "Een houtkachel brengt de warmte van vroeger terug. De woonkamer is ingericht met vintage vondsten: van veilingen, van reizen, soms gerepareerd en opnieuw gestoffeerd in India. Elk meubelstuk heeft een verhaal.",
        detail: "We hebben een houtkachel teruggebracht in het huis. Het vuur geeft de woonkamer precies de warmte die een pand van deze leeftijd verdient. De inrichting is samengesteld uit vintage vondsten: soms trekken we een dag door Nederland op zoek naar iets bijzonders, soms repareren we een oude bank en laten die herstofferen in India. Op veilingen vinden we prachtige Eicholtz-meubels en passen de rest van de inrichting daarop aan. Elk meubelstuk heeft een verhaal. Wij wonen in principe beneden, de studenten en de kinderen delen de ruimtes boven. Ze zijn volwassen en hebben zo hun eigen leefwereld. Je hoeft hier niet per se samen te komen, maar dat doe je toch.",
        afbeelding: ImgKachelBouw,
        afbeeldingAlt: "De houtkachel 'Carpe Diem' wordt geplaatst en ingemetseld",
    },
    {
        datum: "Vroegejaar 2025",
        titel: "De tuin wordt wakker",
        emoji: "🌱",
        status: "bezig",
        tekst: "De sauna met dompelbad zet de toon. Passieflora, jasmijn en kruiden in potten voor geur en kleur. Een moestuin om uit te eten. En achteraan de schuur van 110 m² met werkplaats, veranda en buitenkeuken.",
        detail: "De tuin komt als laatste aan de beurt maar heeft de meeste plannen. Een sauna met dompelbad wordt het rustpunt in de buitenruimte. Daaromheen een kleine urban tuin met passieflora, jasmijn en kruiden in potten. Een moestuin voor het eigen eten. Helemaal achteraan de schuur van 110 m²: ruimte om te klussen aan auto's en andere projecten, een veranda en een buitenkeuken. Voor zowel ons als de studenten.",
        afbeelding: ImgMoestuinBloei,
        afbeeldingAlt: "De moestuin in bloei",
    },
    {
        datum: "Zomer 2025",
        titel: "Badkamer renovatie",
        emoji: "🚿",
        status: "gepland",
        tekst: "De grote klus op de eerste verdieping. Nieuwe tegels, nieuwe kranen, nieuwe energie. Dit wordt het pronkstuk van boven.",
        detail: "Nog in voorbereiding. Materialen zijn gekozen, inspiratie is er genoeg. Zodra het werk begint, volgt een update.",
    },
    {
        datum: "Wordt vervolgd",
        titel: "Meer plannen onderweg",
        emoji: "✨",
        status: "toekomst",
        tekst: "Villa Vredestein is een werk in uitvoering. Er zijn altijd meer ideeën dan tijd. En juist dat maakt dit huis zo bijzonder.",
        detail: "Volg de tijdlijn. Er komen updates over de schuur, de voortuin, de kamers en veel meer.",
    },
];

// Perioden voor het overzicht bovenaan (breedte volgt het aantal jaren)
const FASEN = [
    { label: "De bouw", van: 1905, tot: 1912, naar: "De villa wordt gebouwd" },
    { label: "Rustoord", van: 1912, tot: 1923, naar: "Christelijk Rustoord Vredestein" },
    { label: "Pension", van: 1923, tot: 1938, naar: "Gezusters van der Zijden" },
    { label: "Oorlog en bevrijding", van: 1938, tot: 1950, naar: "Oorlogsjaren" },
    { label: "Pension en zorg", van: 1950, tot: 1972, naar: "Pension en verzorgingshuis" },
    { label: "Bedrijf en studenten", van: 1972, tot: 2020, naar: "Ortholab" },
    { label: "Restauratie", van: 2020, tot: 2026, naar: "De restauratie begint" },
];

const statusLabel = {
    historisch: "Geschiedenis",
    gedaan: "Afgerond",
    bezig: "In uitvoering",
    gepland: "Gepland",
    toekomst: "Binnenkort",
};

function TijdlijnItem({ item, index, globalIndex, expanded, onKlik, innerRef }) {
    const tc = useContent();
    const isOpen = expanded === globalIndex;

    return (
        <div
            id={`tl-${globalIndex}`}
            className={`tijdlijn-item ${index % 2 === 0 ? "links" : "rechts"} fade-trigger`}
            ref={innerRef}
        >
            <div className="tijdlijn-dot"><span>{tc(item.emoji)}</span></div>

            <div className={`tijdlijn-kaart ${item.detail ? "kaart-expandable" : ""} ${isOpen ? "kaart-open" : ""}`}>
                {item.afbeelding && (
                    <div className="tijdlijn-kaart-img-wrap">
                        <img
                            src={item.afbeelding}
                            alt={tc(item.afbeeldingAlt || item.titel)}
                            loading="lazy"
                            className="tijdlijn-kaart-img"
                        />
                    </div>
                )}
                <div className="tijdlijn-kaart-header">
                    <span className="tijdlijn-datum">{tc(item.datum)}</span>
                    <span className={`tijdlijn-badge badge-${item.status}`}>{tc(statusLabel[item.status])}</span>
                </div>
                <h3>{tc(item.titel)}</h3>
                <p className="tijdlijn-preview">{tc(item.tekst)}</p>

                {item.detail && (
                    <div className={`tijdlijn-detail ${isOpen ? "detail-open" : ""}`}>
                        <div className="tijdlijn-detail-inner">
                            <p>{tc(item.detail)}</p>
                        </div>
                    </div>
                )}

                {item.detail && (
                    <button
                        className="tijdlijn-lees-meer"
                        onClick={() => onKlik(globalIndex)}
                        aria-expanded={isOpen}
                    >
                        {isOpen ? tc("Minder lezen") : tc("Lees meer")}
                        <span className={`lees-meer-pijl ${isOpen ? "pijl-omhoog" : ""}`} aria-hidden="true">↓</span>
                    </button>
                )}
            </div>
        </div>
    );
}

function Overzicht() {
    const tc = useContent();
    const alle = [...historisch, ...renovatie];
    const idx = (titel: string) => Math.max(0, alle.findIndex((x) => x.titel === titel));
    return (
        <section className="tl-overzicht" aria-label={tc("Overzicht")}>
            <div className="tl-ov-top">
                <h2>{tc("Overzicht")}</h2>
                <p>{alle.length} {tc("momenten")} · 1832 – {tc("Nu").toLowerCase()}</p>
            </div>
            <ol className="tl-bar">
                {FASEN.map((f) => (
                    <li key={f.label} style={{ flexGrow: f.tot - f.van }}>
                        <a href={`#tl-${idx(f.naar)}`} title={`${tc(f.label)}, ${f.van} – ${f.tot}`}>
                            <span>{tc(f.label)}</span>
                            <small>{f.van}</small>
                        </a>
                    </li>
                ))}
            </ol>
            <details className="tl-ov-details">
                <summary>{tc("Toon alle momenten")}</summary>
            <div className="tl-ov-lists">
                {[{ kop: "📜 Geschiedenis", items: historisch, offset: 0 }, { kop: "🔨 Renovatie & toekomst", items: renovatie, offset: historisch.length }].map((g) => (
                    <div key={g.kop}>
                        <h3>{tc(g.kop)}</h3>
                        <ol>
                            {g.items.map((it, i) => (
                                <li key={it.titel}>
                                    <a href={`#tl-${g.offset + i}`}><span className="tl-ov-jaar">{tc(it.datum)}</span><span>{tc(it.titel)}</span></a>
                                </li>
                            ))}
                        </ol>
                    </div>
                ))}
            </div>
            </details>
        </section>
    );
}

const Tijdlijn = () => {
    const tc = useContent();
    const { i18n } = useTranslation();
    const langCode = i18n.language?.split("-")[0] || "nl";
    const itemsRef = useRef([]);
    const [expanded, setExpanded] = useState(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
            { threshold: 0.12 }
        );
        itemsRef.current.forEach((el) => el && observer.observe(el));
        return () => observer.disconnect();
    }, []);

    // De lijn tekent zich terwijl je scrolt: --prog (0 → 1) per tijdlijnblok
    useEffect(() => {
        const blocks = Array.from(document.querySelectorAll<HTMLElement>(".tijdlijn-container"));
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            blocks.forEach((b) => b.style.setProperty("--prog", "1"));
            return;
        }
        let raf = 0;
        const update = () => {
            raf = 0;
            const vh = window.innerHeight;
            blocks.forEach((b) => {
                const r = b.getBoundingClientRect();
                const p = Math.min(1, Math.max(0, (vh * 0.65 - r.top) / Math.max(r.height, 1)));
                b.style.setProperty("--prog", p.toFixed(4));
            });
        };
        const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
        blocks.forEach((b) => b.classList.add("tijdlijn-tekent"));
        update();
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);
        return () => {
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
            if (raf) cancelAnimationFrame(raf);
            blocks.forEach((b) => b.classList.remove("tijdlijn-tekent"));
        };
    }, []);

    const handleKlik = (i) => setExpanded(expanded === i ? null : i);

    return (
        <main className="tijdlijn-page">
            <Helmet>
                <html lang={langCode} />
                <title>{tc("Tijdlijn, Villa Vredestein")}</title>
                <meta name="description" content={tc("Van 1905 tot nu: de volledige geschiedenis van Villa Vredestein. De bewoners, de restauratie en de plannen voor de toekomst.")} />
                <link rel="canonical" href="https://villavredestein.com/tijdlijn" />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://villavredestein.com/tijdlijn" />
                <meta property="og:title" content={tc("Tijdlijn, Villa Vredestein")} />
                <meta property="og:description" content={tc("Van 1905 tot nu: de volledige geschiedenis van Villa Vredestein. De bewoners, de restauratie en de plannen voor de toekomst.")} />
                <meta property="og:image" content="https://villavredestein.com/og-image.jpg" />
                <meta property="og:image:width" content="1200" />
                <meta property="og:image:height" content="630" />
                <meta property="og:image:type" content="image/jpeg" />
                <meta property="og:image:alt" content={tc("Villa Vredestein, historische villa in Driebergen-Rijsenburg")} />
                <meta property="og:site_name" content="Villa Vredestein" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content={tc("Tijdlijn, Villa Vredestein")} />
                <meta name="twitter:description" content={tc("Van 1905 tot nu: de volledige geschiedenis van Villa Vredestein. De bewoners, de restauratie en de plannen voor de toekomst.")} />
                <meta name="twitter:image" content="https://villavredestein.com/og-image.jpg" />
            </Helmet>

            <header className="tijdlijn-header">
                <h1>{tc("Tijdlijn Villa Vredestein")}</h1>
                <p>{tc("Van 1905 tot nu: de volledige geschiedenis van het pand, de bewoners door de jaren heen, de restauratie en de plannen voor de toekomst.")}</p>
            </header>

            <Overzicht />

            <div className="tijdlijn-sectie-label">{tc("📜 Geschiedenis")}</div>

            <div className="tijdlijn-container">
                <div className="tijdlijn-lijn tijdlijn-lijn--historisch" />
                {historisch.map((item, i) => (
                    <TijdlijnItem
                        key={`h-${i}`}
                        item={item}
                        index={i}
                        globalIndex={i}
                        expanded={expanded}
                        onKlik={handleKlik}
                        innerRef={(el) => (itemsRef.current[i] = el)}
                    />
                ))}
            </div>

            <div className="tijdlijn-sectie-label">{tc("🔨 Renovatie & toekomst")}</div>

            <div className="tijdlijn-container">
                <div className="tijdlijn-lijn" />
                {renovatie.map((item, i) => {
                    const globalIndex = historisch.length + i;
                    return (
                        <TijdlijnItem
                            key={`r-${i}`}
                            item={item}
                            index={i}
                            globalIndex={globalIndex}
                            expanded={expanded}
                            onKlik={handleKlik}
                            innerRef={(el) => (itemsRef.current[globalIndex] = el)}
                        />
                    );
                })}
            </div>
        </main>
    );
};

export default Tijdlijn;
