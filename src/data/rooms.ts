import barBackground from '../assets/backgrounds/bar-bg.png';
import bedroomBackground from '../assets/backgrounds/bedroom-bg.png';
import councilBackground from '../assets/backgrounds/council-bg.png';
import jesterBackground from '../assets/backgrounds/jester-bg.png';
import kingdomBackground from '../assets/backgrounds/kingdom-bg.png';
import maproomBackground from '../assets/backgrounds/maproom-bg.png';
import salonBackground from '../assets/backgrounds/salon-bg.png';
import stablesBackground from '../assets/backgrounds/stables-bg.png';
import summaryBackground from '../assets/backgrounds/summary-bg.png';

export type Question =
  | {
      id: string;
      text: string;
      type: 'single-select';
      options: string[];
    }
  | {
      id: string;
      text: string;
      type: 'multi-select';
      options: string[];
    }
  | {
      id: string;
      text: string;
      type: 'slider';
      min: number;
      max: number;
      minLabel: string;
      maxLabel: string;
      defaultValue: number;
    };

export type Room = {
  id: string;
  name: string;
  shortLabel: string;
  title: string;
  subtitle: string;
  npc: string;
  intro: string;
  backgroundImage: string;
  kind: 'regular' | 'council';
  position: {
    x: number;
    y: number;
  };
  questions: Question[];
};

export const kingdomBackgroundImage = kingdomBackground;
export const summaryBackgroundImage = summaryBackground;

export const rooms: Room[] = [
  {
    id: 'kroeg',
    name: 'De Kroeg',
    shortLabel: 'De Kroeg',
    title: 'Planning en reislogistiek',
    subtitle: 'Eerst het bier, dan de planning.',
    npc: 'De Barman',
    intro: 'Eerst het bier, dan de planning, ridder.',
    backgroundImage: barBackground,
    kind: 'regular',
    position: { x: 20, y: 35 },
    questions: [
      {
        id: 'jaar',
        text: 'In welk jaar wil je gaan?',
        type: 'single-select',
        options: ['2027', '2028', '2029'],
      },
      {
        id: 'maand',
        text: 'Welke periode heeft de voorkeur?',
        type: 'multi-select',
        options: ['Mei', 'Juni', 'September', 'Oktober', 'Maakt niet uit'],
      },
      {
        id: 'tempo',
        text: 'Hoe lang wil je maximaal per dag reizen?',
        type: 'slider',
        min: 1,
        max: 12,
        minLabel: '1 uur',
        maxLabel: '12 uur',
        defaultValue: 8,
      },
    ],
  },
  {
    id: 'slaapkamer',
    name: 'De Slaapkamer',
    shortLabel: 'De Slaapkamer',
    title: 'Duur en intensiteit van de reis',
    subtitle: 'Een ridder moet weten hoe lang zijn hart op avontuur wil.',
    npc: 'De Jonkvrouw',
    intro: 'Een ridder moet weten hoe lang zijn hart op avontuur wil.',
    backgroundImage: bedroomBackground,
    kind: 'regular',
    position: { x: 76, y: 35 },
    questions: [
      {
        id: 'nachten',
        text: 'Hoe lang wil je weg?',
        type: 'single-select',
        options: ['5 dagen', '1 week', '10 dagen', '2 weken'],
      },
      {
        id: 'terug',
        text: 'Wil je na een week terug kunnen?',
        type: 'single-select',
        options: ['Ja', 'Nee', 'Maakt me niet uit'],
      },
      {
        id: 'intensiteit',
        text: 'Hoe zwaar mag het programma worden?',
        type: 'slider',
        min: 1,
        max: 5,
        minLabel: 'Chillen',
        maxLabel: 'Afbeulen',
        defaultValue: 3,
      },
    ],
  },
  {
    id: 'kaartenkamer',
    name: 'De Kaartenkamer',
    shortLabel: 'De Kaartenkamer',
    title: 'Kaarten en bestemmingen',
    subtitle: 'Elke reis begint met een keuze.',
    npc: 'De Cartograaf',
    intro: 'Elke reis begint met een keuze.',
    backgroundImage: maproomBackground,
    kind: 'regular',
    position: { x: 30, y: 55 },
    questions: [
      {
        id: 'bestemmingen',
        text: 'Welke bestemmingen verdienen een plek op de kaart?',
        type: 'multi-select',
        options: ['Praag', 'Krakau', 'Boedapest', 'Porto', 'Edinburgh', 'Riga'],
      },
      {
        id: 'reiswijze',
        text: 'Hoe reizen we het liefst?',
        type: 'single-select',
        options: ['Vliegen', 'Trein', 'Auto', 'Maakt niet uit'],
      },
      {
        id: 'veto',
        text: 'Welke regio krijgt jouw veto?',
        type: 'single-select',
        options: ['Niemand', 'Scandinavië', 'Zuid-Europa', 'Kaukasus'],
      },
    ],
  },
  {
    id: 'bordeel',
    name: 'Het Bordeel',
    shortLabel: 'De Salon',
    title: 'Budget',
    subtitle: 'Netjes binnen budget, ridder.',
    npc: 'De Gastvrouw',
    intro: 'Netjes binnen budget, ridder.',
    backgroundImage: salonBackground,
    kind: 'regular',
    position: { x: 67, y: 55 },
    questions: [
      {
        id: 'budget',
        text: 'Hoeveel rupees mag de reis maximaal kosten?',
        type: 'single-select',
        options: ['1500', '2000', '2500', '3000'],
      },
      {
        id: 'prioriteit',
        text: 'Waar geven we het budget het liefst aan uit?',
        type: 'multi-select',
        options: ['Goed hotel', 'Eten en drinken', 'Activiteiten', 'Nachtleven', 'Comfortabel reizen'],
      },
      {
        id: 'nachtbudget',
        text: 'Hoeveel mag het nachtvertier kosten?',
        type: 'slider',
        min: 50,
        max: 500,
        minLabel: '50',
        maxLabel: '500',
        defaultValue: 300,
      },
    ],
  },
  {
    id: 'stallen',
    name: 'De Stallen',
    shortLabel: 'De Stallen',
    title: 'Groepsdynamiek en kamerverdeling',
    subtitle: 'De paarden wachten op niemand.',
    npc: 'De Stalmeester',
    intro: 'Zeg maar gewoon eerlijk bij wie je wel en niet wilt liggen, ridder.',
    backgroundImage: stablesBackground,
    kind: 'regular',
    position: { x: 21, y: 75 },
    questions: [
      {
        id: 'groepstempo',
        text: 'Wat past het beste bij de groep?',
        type: 'single-select',
        options: ['Iedereen samen', 'Vrije blokken', 'Mix van samen en vrij'],
      },
      {
        id: 'kamergenoten',
        text: 'Met wie zou je best op de kamer willen liggen?',
        type: 'multi-select',
        options: ['Dirk', 'Wouter', 'Roy', 'Martijn', 'Arthur', 'Rogier'],
      },
      {
        id: 'musthaves',
        text: 'Welke dingen moeten sowieso mee?',
        type: 'multi-select',
        options: ['Sportwedstrijd', 'Bierproeverij', 'Historische tour', 'Escape room', 'Clubavond'],
      },
    ],
  },
  {
    id: 'jesterstent',
    name: 'De Jesterstent',
    shortLabel: 'De Jesterstent',
    title: 'Het Spel der Spellen',
    subtitle: 'Wie de spellen leidt, leidt ook de chaos.',
    npc: 'De Hofnar',
    intro: 'Wie de spellen leidt, leidt ook de chaos.',
    backgroundImage: jesterBackground,
    kind: 'regular',
    position: { x: 77, y: 75 },
    questions: [
      {
        id: 'organisator',
        text: 'Wie moet het Spel der Spellen organiseren?',
        type: 'single-select',
        options: ['Arthur', 'Dirk', 'Wouter', 'Roy', 'Martijn', 'Rogier'],
      },
      {
        id: 'zelf',
        text: 'Zou jij het zelf willen organiseren?',
        type: 'single-select',
        options: ['Ja', 'Nee', 'Alleen als niemand anders het doet'],
      },
      {
        id: 'wildcard',
        text: 'Mag er een verrassingsactiviteit in?',
        type: 'single-select',
        options: ['Ja', 'Nee', 'Alleen als het niet te vroeg is'],
      },
    ],
  },
  {
    id: 'council',
    name: 'Council Chamber',
    shortLabel: 'De Raad van Drie',
    title: 'Council Chamber',
    subtitle: 'De Raad leest jouw lot.',
    npc: 'De Raad van Drie',
    intro: 'Sir ridder. Er ligt een grote kruistocht voor ons.',
    backgroundImage: councilBackground,
    kind: 'council',
    position: { x: 50, y: 20 },
    questions: [
      {
        id: 'eed',
        text: 'Bevestig je keuzes voor de Raad van Drie.',
        type: 'single-select',
        options: ['Ik bezegel mijn antwoorden'],
      },
    ],
  },
];

export const regularRooms = rooms.filter((room) => room.kind === 'regular');
