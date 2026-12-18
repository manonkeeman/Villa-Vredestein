// Verbouwing (levensfoto's)
import ImgKoken             from "../Assets/Images/life-koken.jpg";

// Ansichtkaarten
import ImgKrant1937 from "../Assets/Images/hist-krant-1937-rusthuis.jpg";
import ImgKrant1941 from "../Assets/Images/hist-krant-1941-sloop-hoofdstraat.jpg";
import ImgOverzichtBewoners from "../Assets/Images/hist-overzicht-bewoners.jpg";
import ImgAnsicht1940 from "../Assets/Images/hist-ansichtkaart-pension-1940.jpg";
import ImgAnsichtPension         from "../Assets/Images/hist-ansichtkaart-pension.jpg";
import ImgAnsichtHfdstr          from "../Assets/Images/hist-ansichtkaart-hfdstr.jpg";
import ImgAnsichtDorpsstraat     from "../Assets/Images/hist-ansicht-dorpsstraat.jpg";
import ImgAnsichtHoofdweg        from "../Assets/Images/hist-ansicht-hoofdweg.jpeg";
import ImgAnsichtVredesteinP     from "../Assets/Images/hist-ansicht-vredestein-pension.jpg";
import ImgAnsichtVredesteinDrb   from "../Assets/Images/hist-ansicht-vredestein-driebergen.jpg";
import ImgAnsichtRustoord        from "../Assets/Images/hist-ansicht-rustoord.jpg";

// Geschiedenis, familie
import ImgZustersPension    from "../Assets/Images/hist-zusters-pension.jpg";
import ImgTuinVroeger       from "../Assets/Images/hist-tuin-vroeger.jpg";
import ImgVerhuiskaart      from "../Assets/Images/hist-verhuiskaart.jpg";
import ImgGekocht2020       from "../Assets/Images/hist-gekocht-2020.jpg";
import ImgVoorkantRoelofsen from "../Assets/Images/hist-voorkant-roelofsen.jpg";

// Geschiedenis, kadasterdocumenten
import ImgVilla1910           from "../Assets/Images/VillaVredestein1910.jpg";
import ImgKaartBlauw1         from "../Assets/Images/archief-kadasterkaart-blauw-1.jpg";
import ImgKaartBlauw2         from "../Assets/Images/archief-kadasterkaart-blauw-2.jpg";
import ImgPercelen            from "../Assets/Images/archief-kadaster-percelen.jpg";
import ImgKadasterHoofdstraat from "../Assets/Images/archief-kadaster-hoofdstraat.jpg";
import ImgRegister1           from "../Assets/Images/archief-register-1.jpg";
import ImgRegister2           from "../Assets/Images/archief-register-2.jpg";
import ImgBouwreg1            from "../Assets/Images/archief-bouwregister-1.jpg";
import ImgBouwreg2            from "../Assets/Images/archief-bouwregister-2.jpg";

// Plattegronden
import ImgPlattBG   from "../Assets/Images/plattegrond-begane-grond.jpg";
import ImgPlattE1   from "../Assets/Images/plattegrond-eerste-verd.jpg";
import ImgPlattE2   from "../Assets/Images/plattegrond-tweede-verd.jpg";
import ImgPlattBGNieuw from "../Assets/Images/plattegrond-begane-grond-nieuw.png";
import ImgPlattE1Nieuw from "../Assets/Images/plattegrond-eerste-verdieping-nieuw.png";
import ImgPlattE2Nieuw from "../Assets/Images/plattegrond-tweede-verdieping-nieuw.png";

// Restauratie
import ImgWijnkamer         from "../Assets/Images/int-wijnkamer.jpg";
import ImgGlasLood2         from "../Assets/Images/rest-glas-lood-2.jpg";
import ImgVerbouwen         from "../Assets/Images/life-verbouwen-samen.jpg";
import ImgIsoleren          from "../Assets/Images/rest-isoleren.jpg";
import ImgKachelBouw        from "../Assets/Images/rest-kachel-bouw.jpg";
import ImgSchatvondsten     from "../Assets/Images/rest-schatvondsten.jpg";
import ImgGietvloer         from "../Assets/Images/life-gietvloer-feest.jpg";
import ImgTerrasAanleg      from "../Assets/Images/rest-terras.jpg";
import ImgKroonluchtersVerv from "../Assets/Images/rest-kroonluchters.jpg";

export type GalerijCategorie = {
    slug: string;
    label: string;
    cover: string;
    intro: string;
};

// Volgorde bepaalt zowel het overzicht als de vorige/volgende-navigatie op /galerij.
export const CATEGORIEEN: GalerijCategorie[] = [
    { slug: "ansichtkaarten", label: "Ansichtkaarten", cover: ImgAnsichtVredesteinP, intro: "Ansichtkaarten van de villa en Driebergen uit het begin van de twintigste eeuw." },
    { slug: "geschiedenis",   label: "Geschiedenis",   cover: ImgVilla1910, intro: "Foto's, archiefstukken en kadasterdocumenten die het verhaal van het pand door de decennia heen vertellen." },
    { slug: "plattegrond",    label: "Plattegrond",    cover: ImgPlattBG, intro: "Per verdieping twee plattegronden: de indeling bij aankoop in 2020 én de vernieuwde indeling van nu." },
    { slug: "de-verbouwing",  label: "De Verbouwing",  cover: ImgGlasLood2, intro: "Van sloop tot restauratie: de transformatie van Villa Vredestein, stap voor stap." },
];

export type GalerijFoto = {
    src: string;
    cat: string;
    caption: string;
    sub: string;
    verhaal?: string;
};

export const FOTOS: GalerijFoto[] = [
    { src: ImgKoken,             cat: "De Verbouwing", caption: "Koken in Vredestein",         sub: "De Bruynzeel-keuken die binnenkort verdwijnt",
      verhaal: "Onze oude Bruynzeel-keuken bewijst zich op de drukke dagen, wanneer iedereen hard aan het werk is en Manon voor veel monden tegelijk kookt. Sinds 1905 is dit altijd de keuken geweest, ooit nog op kolen. Binnenkort verandert die geschiedenis: deze ruimte wordt een slaapkamer.\n\nVoor nu kun je nog gewoon aanschuiven voor een lekkere maaltijd." },

    // ── Ansichtkaarten ────────────────────────────────────────────────────
    { src: ImgAnsichtPension,      cat: "Ansichtkaarten", caption: "Pension Villa Vredestein",            sub: "Het pension zoals het begin 1900 werd geadverteerd",
      verhaal: "Een ansichtkaart uit het begin van de twintigste eeuw, waarop Vredestein als pension werd aangeprezen. 'Rustig gelegen, christelijk pension', dat was de boodschap. Toeristen kwamen van ver voor de lucht van de Heuvelrug." },
    { src: ImgAnsicht1940, cat: "Ansichtkaarten", caption: "Pension Villa Vredestein, rond 1940", sub: "Ansichtkaart met gasten in de tuin voor de gevel",
      verhaal: "Ansichtkaart uit het boek, rond 1940: gasten in de tuin voor het huis en het bord Pension aan het hek." },
    { src: ImgAnsichtHfdstr,       cat: "Ansichtkaarten", caption: "Ansichtkaart Hoofdstraat",            sub: "Historische ansichtkaart van de Hoofdstraat in Driebergen",
      verhaal: "De Hoofdstraat van Driebergen zoals hij er rond 1910 uitzag. Minder auto's, meer rust. Villa Vredestein staat rechts in beeld, herkenbaar aan het karakteristieke dak en de erker." },
    { src: ImgAnsichtDorpsstraat,  cat: "Ansichtkaarten", caption: "Driebergen Dorpstraat",              sub: "De Dorpsstraat van Driebergen, begin twintigste eeuw",
      verhaal: "De Dorpsstraat van Driebergen rond 1910. Een man met zijn fiets, rails in het midden van de weg, hoge villa's aan weerszijden. De rust en deftigheid van Driebergen ademen uit elk detail van deze kaart." },
    { src: ImgAnsichtHoofdweg,     cat: "Ansichtkaarten", caption: "Driebergen Hoofdweg",                sub: "Vroeg twintigste-eeuwse ansichtkaart van de Hoofdweg",
      verhaal: "De Driebergse Hoofdweg in sepia, vermoedelijk rond 1905–1915. De tramrails zijn nog aanwezig, de bebouwing herkenbaar. Links in beeld het begin van het perceel van Villa Vredestein." },
    { src: ImgAnsichtVredesteinP,  cat: "Ansichtkaarten", caption: "Pension Villa \"Vredestein\"",        sub: "Portretansichtkaart van het pension aan de Hoofdstraat",
      verhaal: "Een verticale ansichtkaart met voluit de tekst 'Pension Villa Vredestein, Driebergen'. De villa in zijn beste kleren, vol klimop, elegant en uitnodigend. Zo presenteerde het pension zich aan de buitenwereld." },
    { src: ImgAnsichtVredesteinDrb, cat: "Ansichtkaarten", caption: "Vredestein, Driebergen",           sub: "Vroege ansichtkaart van de villa zelf",
      verhaal: "Een vroege ansichtkaart met het opschrift 'Vredestein, Driebergen'. De villa staat er nog kaler bij dan nu, de beplanting had nog jaren te groeien. Maar de contouren zijn onmiskenbaar hetzelfde als vandaag." },
    { src: ImgAnsichtRustoord,     cat: "Ansichtkaarten", caption: "Dorpstraat met Rustoord Vredestein", sub: "Het pand aangeduid als rustoord aan de Dorpstraat",
      verhaal: "Opschrift: 'Driebergen, Dorpstraat met Rustoord Vredestein'. Het pand werd door de jaren heen ook als rustoord aangeduid, een rustpunt langs de Heuvelrug. Een herinnering aan de vele gedaanten die dit huis in een eeuw heeft aangenomen." },

    // ── Geschiedenis ──────────────────────────────────────────────────────
    { src: ImgVilla1910,         cat: "Geschiedenis", caption: "Vredestein circa 1910",           sub: "Een van de vroegste bekende foto's van de villa",
      verhaal: "Een van de vroegste bekende foto's van de villa, gemaakt rond 1910. De gevel is helaas niet meer identiek aan hoe hij er nu uitziet. Het boegwerk willen we graag weer in oude glorie herstellen. De veranda aan de voorkant is er niet meer, de glas-in-loodramen en de openslaande ramen ook niet. We zijn erg blij met foto's als deze om te zien hoe het was, en om te weten waar we naartoe werken." },
    { src: ImgVoorkantRoelofsen, cat: "Geschiedenis", caption: "Villa in het tijdperk Roelofsen", sub: "De voorkant in de jaren '60-'70, voor de fatale verbouwing",
      verhaal: "Zo zag de voorkant eruit in de jaren dat de familie Roelofsen hier woonde, jaren zestig of zeventig. Dit is nog voor de fatale verbouwing waarbij al het glas en lood vervangen werd. De veranda met openslaande deuren is hier nog aanwezig, net als de openslaande ramen. Ook de brandtrap aan de zijkant is er nog niet. De boeg van de gevel was toen al verwijderd." },
    { src: ImgZustersPension,    cat: "Geschiedenis", caption: "Zusters van het pension",        sub: "Het personeel van het christelijk pension Vredestein",
      verhaal: "Het personeel van het christelijk pension Vredestein, ten tijde van de familie Roelofsen. Deze foto kregen we van hen.\n\nZe staan hier zo vertrouwelijk, alsof ze zo weer naar binnen gaan om thee te zetten voor de gasten." },
    { src: ImgTuinVroeger,       cat: "Geschiedenis", caption: "De tuin vroeger",                sub: "De achtertuin zoals die er uitzag in het tijdperk Roelofsen",
      verhaal: "De achtertuin in de tijd van het pension. Geen moestuin, maar een nette siertuin die paste bij een respectabel logeeradres. Nu is het een wilder, levendiger plek geworden." },
    { src: ImgGekocht2020,       cat: "Geschiedenis", caption: "Oktober 2020",                   sub: "Maxim ontvangt de sleutels van Hoofdstraat 147",
      verhaal: "Oktober 2020. Maxim ontvangt de sleutels van Hoofdstraat 147. Achter hem een weg van zoeken en loslaten. Voor hem: jaren werk, en een plek die hij dit keer vasthoudt." },
    { src: ImgVerhuiskaart,      cat: "Geschiedenis", caption: "De verhuiskaart",                sub: "De aankondiging van het nieuwe hoofdstuk, oktober 2020",
      verhaal: "De aankondiging van het nieuwe hoofdstuk, in oktober 2020. Een verhuiskaart met adres, datum en de belofte van een open deur. Die belofte komen we nog steeds na." },
    { src: ImgKaartBlauw1,       cat: "Geschiedenis", caption: "Kadasterkaart Driebergen (I)",  sub: "Historische blauwdruk-kadasterkaart van Driebergen-Rijsenburg",
      verhaal: "In het Nationaal Archief liggen de blauwdrukkaarten van Driebergen uit het begin van de twintigste eeuw. Elk perceel netjes ingetekend, inclusief Hoofdstraat 147, toen al een opvallend groot kavel." },
    { src: ImgKaartBlauw2,       cat: "Geschiedenis", caption: "Kadasterkaart Driebergen (II)", sub: "Tweede blauwdrukkaart van het gebied rond Driebergen-Rijsenburg",
      verhaal: "Een tweede blauwdrukkaart van hetzelfde gebied. Samen geven ze een volledig beeld van hoe Driebergen er een eeuw geleden uitzag, straat voor straat, perceel voor perceel." },
    { src: ImgPercelen,          cat: "Geschiedenis", caption: "Kadastrale perceelkaart",       sub: "Perceelkaart met bouwnummers 2253-2256, Hoofdstraat 147",
      verhaal: "Bouwnummers 2253 tot 2256. Op dit stuk papier staat de juridische identiteit van de villa, meters, grenzen, eigendom. Droog op het oog, maar achter elk getal zit een verhaal." },
    { src: ImgKadasterHoofdstraat, cat: "Geschiedenis", caption: "Situatiekaart Hoofdstraat",   sub: "Historische bebouwingskaart langs de Hoofdstraat",
      verhaal: "De Hoofdstraat in kaart gebracht. Je ziet hoe dicht de bebouwing al was, hoe smal de percelen, hoe weinig er in honderd jaar is veranderd aan de plattegrond van dit deel van Driebergen." },
    { src: ImgRegister1,         cat: "Geschiedenis", caption: "Kamerafmetingen register",      sub: "Handgeschreven archiefregister met ruimtematen van Hfdstr. 147",
      verhaal: "Handgeschreven in het kadasterarchief: de afmetingen van elke kamer van Hoofdstraat 147, ooit opgemeten door een ambtenaar met een liniaal en inkt. De villa is nu precies zo groot als hier staat." },
    { src: ImgRegister2,         cat: "Geschiedenis", caption: "Historisch register II",        sub: "Tweede pagina, historische maatvoering van het pand",
      verhaal: "De tweede pagina van datzelfde register. Samen vormen ze een nauwkeurig beeld van de indeling van de villa, vastgelegd op papier, meer dan een eeuw geleden." },
    { src: ImgBouwreg1,          cat: "Geschiedenis", caption: "Bouwregister Hfdstr. 147 (I)",  sub: "Officieel bouwregister met aantekeningen en bouwdata",
      verhaal: "Het officiële bouwregister uit de archieven. Hier staat wanneer de villa is gebouwd, wie de eigenaar was en wat de bouwdata zijn. Het begin van het verhaal in drie regels zwarte inkt." },
    { src: ImgBouwreg2,          cat: "Geschiedenis", caption: "Bouwregister Hfdstr. 147 (II)", sub: "Vervolg van het bouwregister, historische indeling",
      verhaal: "Het vervolg van het bouwregister, aanvullingen, correcties, aantekeningen. Dit soort documenten zijn de ruggengraat van de geschiedenis van Villa Vredestein." },
    { src: ImgKrant1937, cat: "Geschiedenis", caption: "Het Nieuws, 18 juni 1937", sub: "Krantenpagina uit het jaar van 25 jaar rusthuis Vredestein",
      verhaal: "Krantenpagina uit juni 1937, bewaard als bron bij het 25-jarig bestaan van rusthuis Vredestein, dat in 1912 werd geopend." },
    { src: ImgKrant1941, cat: "Geschiedenis", caption: "Het Nieuws, 21 maart 1941", sub: "Over het andere Villa Vredestein, dat voor de rijksweg werd gesloopt",
      verhaal: "Let op: dit gaat niet over Hoofdstraat 147. In maart 1941 werd het andere Villa Vredestein, aan de Hoofdstraat naast café De Kip, gesloopt voor de nieuwe rijksweg Utrecht–Arnhem. Een bron uit het boek, vaak met deze villa verward." },
    { src: ImgOverzichtBewoners, cat: "Geschiedenis", caption: "Bewoners en functies, 1912 tot heden", sub: "Het overzicht uit het boek: van rustoord tot woonhuis",
      verhaal: "De wisselende bestemmingen van het pand op een rij: rustoord, pension, kantoor en café, tehuis voor ouderen, bedrijfspand en woonhuis. Samengesteld uit krantenarchieven en pensioncouranten." },

    // ── Plattegrond ────────────────────────────────────────────────────────
    { src: ImgPlattBG,  cat: "Plattegrond", caption: "Begane grond",               sub: "Zo zag het eruitzag toen we kochten, 2020",
      verhaal: "De begane grond van Villa Vredestein in 2020: woonkamer, keuken, hal en twee slaapkamers. Inmiddels is er flink geschoven. De openslaande deuren aan de achterkant zijn weer in ere hersteld. De keuken wordt onze slaapkamer, de slaapkamer een badkamer, de badkamer een technische ruimte voor waterpomp en cv. De twee slaapkamers zijn bij de woonkamer getrokken, die nu L-vormig is, en het achterste gedeelte is een open keuken met een eiland geworden." },
    { src: ImgPlattBGNieuw, cat: "Plattegrond", caption: "Begane grond, nieuwe indeling", sub: "Zo wordt het: open keuken, woonkamer en onze slaapkamer",
      verhaal: "De nieuwe indeling van de begane grond. De oude keuken wordt onze slaapkamer met een sauna in de hoek, de slaapkamer ernaast een badkamer met bad en de oude badkamer een technische ruimte voor warmtepomp, cv, wasmachine en droger. De slaapkamer aan de achterkant wordt een open keuken met eiland en openslaande deuren naar de tuin. Zitkamer, woonkamer en eetgedeelte worden met schuifdeuren één grote, open ruimte." },
    { src: ImgPlattE1,  cat: "Plattegrond", caption: "Eerste verdieping",          sub: "De middenverdieping, anno 2020",
      verhaal: "Zo zag de plattegrond eruit in 2020. De eerste verdieping telt vier zit-slaapkamers, een eetkamer, een gang en balkon aan de voorkant. Dit is de middenverdieping waar nu onze kinderen verblijven. De berging en eetkamer zijn de laatste plekken van Vredestein die nog geïsoleerd moeten worden. De berging wordt een sportkamer met een kitchenette, en de eetkamer een luxe badkamer met bad." },
    { src: ImgPlattE1Nieuw, cat: "Plattegrond", caption: "Eerste verdieping, nieuwe indeling", sub: "Zo wordt het: badkamer met bad en een sportruimte",
      verhaal: "De nieuwe indeling van de middenverdieping. De eetkamer wordt een badkamer met bad. Douche, wc en berging worden samen één open sportruimte met kitchenette. De zit-slaapkamers heten Italië, Frankrijk en Oekraïne; uit Frankrijk is de wenteltrap verwijderd, zodat het een volle rechthoek wordt. Achter de middelste trap komt een berging." },
    { src: ImgPlattE2,  cat: "Plattegrond", caption: "Tweede verdieping",           sub: "De bovenste verdieping, anno 2020",
      verhaal: "De bovenste verdieping anno 2020: vier zit-slaapkamers, een gang, badkamer en berging. Dit is de verdieping waar de studenten wonen, elk met een eigen kamer. Van de zit-slaapkamer-hal hebben wij een gedeelde keuken en woonkamer gemaakt. De wc en berging zijn een gedeelde badkamer met toilet geworden. Op termijn willen we graag een eigen opgang naar deze verdieping creëren. Het balkon wordt nu gebruikt als nooduitgang." },
    { src: ImgPlattE2Nieuw, cat: "Plattegrond", caption: "Tweede verdieping, nieuwe indeling", sub: "Zo is het nu: logeerkamer, twee studentenkamers en een gedeelde keuken",
      verhaal: "De nieuwe indeling van de bovenste verdieping. Keuken en zitkamer zijn één ruimte geworden, open naar de gang. De oude wc en berging zijn samen een badkamer met wc. De trap rechts aan de gang is weggehaald; op die plek zit nu een berging. Er zijn drie kamers: logeerkamer Japan en de studentenkamers Argentinië en Thailand, elk voor één persoon." },

    // ── Restauratie ────────────────────────────────────────────────────────
    { src: ImgWijnkamer,         cat: "De Verbouwing", caption: "Vóór de restauratie",         sub: "De woonkamer zoals die er uitzag vóór de werkzaamheden",
      verhaal: "Zo zag de woonkamer eruit voordat Manon & Maxim de handen uit de mouwen staken. Verouderde afwerking, gedateerde kleuren, maar onder dat alles: dezelfde ruimte, dezelfde proporties, dezelfde magie." },
    { src: ImgIsoleren,          cat: "De Verbouwing", caption: "Isoleren",                    sub: "Maanden isolatiewerk voor een energiezuinig pand",
      verhaal: "Maanden van isolatiewerk. Muren, vloeren, daken, alles werd gelaagd en gedicht. Het is het onzichtbare werk dat je later nooit ziet, maar altijd voelt op een koude winteravond." },
    { src: ImgGlasLood2,         cat: "De Verbouwing", caption: "Glas-in-lood werkzaamheden",  sub: "Het herstelwerk aan de historische ramen",
      verhaal: "Het herstelwerk aan de ramen was precisiewerk. Glazenmakers werkten dagenlang aan elk raam, kleur voor kleur, lood voor lood. Het resultaat is te zien in het licht dat nu door de hal valt." },
    { src: ImgKachelBouw,        cat: "De Verbouwing", caption: "De kachel bouwen",            sub: "De houtkachel werd vakkundig geplaatst en ingemetseld",
      verhaal: "Maxim heeft de houtkachel met eigen handen geplaatst en ingemetseld. 'Carpe Diem' heet hij, en dat gevoel gaf hij de woonkamer meteen mee. Nu is de kachel het eerste wat mensen opvalt als ze binnenkomen." },
    { src: ImgKroonluchtersVerv, cat: "De Verbouwing", caption: "Kroonluchters vervoeren",     sub: "De originele kristallen kroonluchters werden met zorg verplaatst",
      verhaal: "De originele kristallen kroonluchters konden niet blijven hangen tijdens de werkzaamheden. Ze werden voorzichtig gedemonteerd, ingepakt en opgeslagen, en na de restauratie weer opgehangen op precies dezelfde plek." },
    { src: ImgSchatvondsten,     cat: "De Verbouwing", caption: "Schatvondsten",               sub: "Bijzondere vondsten tijdens de verbouwingswerkzaamheden",
      verhaal: "Tijdens het slopen kwamen er bijzondere vondsten tevoorschijn: oude munten, een brief, verborgen decoratieve elementen. Elke verbouwing in een oud pand is een beetje archeologie." },
    { src: ImgGietvloer,         cat: "De Verbouwing", caption: "Gietvloer, gevierd!",        sub: "De legdag van de gietvloer werd feestelijk gevierd",
      verhaal: "De dag dat de gietvloer werd gelegd, werd gevierd. Dat klinkt overdreven, maar wie wekenlang op zand heeft gelopen, begrijpt het. Het was een mijlpaal in de restauratie van de begane grond." },
    { src: ImgTerrasAanleg,      cat: "De Verbouwing", caption: "Terras aanleggen",            sub: "Het terras werd aangelegd en het perceel ingericht",
      verhaal: "Het terras en de tuin werden als laatste aangepakt. Tegels leggen, beplanting aanbrengen, de moestuin indelen. Na de binnenkant eindelijk ook de buitenkant, het geheel werd compleet." },
    { src: ImgVerbouwen,         cat: "De Verbouwing", caption: "Verbouwen met Manon & Maxim", sub: "Samen aan de slag in het historische pand",
      verhaal: "Niet alles is uitbesteed. Manon & Maxim hebben zelf meegebouwd, geschilderd, geschroefd, gesleept. Het is hun pand in de letterlijkste zin van het woord, en dat is aan elke kamer te zien." },
];
