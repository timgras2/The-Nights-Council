export type KnightEffect =
  | 'rain'
  | 'tremor'
  | 'ghost'
  | 'sleep'
  | 'laser'
  | 'healer'
  | 'weight'
  | 'dwarf'
  | 'inverted'
  | 'plain';

export type Knight = {
  code: string;
  name: string;
  title: string;
  sigil: string;
  trait: string;
  effect: KnightEffect;
  traitKey: string;
  portraitKey: string;
};

export const KNIGHTS: Knight[] = [
  {
    code: 'DIRK42',
    name: 'Dirk',
    title: 'Ridder van de Echo',
    sigil: 'DK',
    trait: 'Spreekt uitsluitend in "Dirk".',
    effect: 'plain',
    traitKey: 'dirk',
    portraitKey: 'dirk',
  },
  {
    code: 'WOUTER7',
    name: 'Wouter',
    title: 'Kleine Ridder',
    sigil: 'WO',
    trait: 'Dwerg-postuur en compact charisma.',
    effect: 'dwarf',
    traitKey: 'wouter',
    portraitKey: 'wouter',
  },
  {
    code: 'ROY99',
    name: 'Roy',
    title: 'Onzichtbare Schildwacht',
    sigil: 'RY',
    trait: 'Verdwijnt bijna volledig uit zicht.',
    effect: 'ghost',
    traitKey: 'roy',
    portraitKey: 'roy',
  },
  {
    code: 'MARTIJN13',
    name: 'Martijn',
    title: 'Ridder van de Donder',
    sigil: 'MT',
    trait: 'Brengt een lichte trilling mee.',
    effect: 'tremor',
    traitKey: 'martijn',
    portraitKey: 'martijn',
  },
  {
    code: 'ARTHUR07',
    name: 'Arthur',
    title: 'Ridder onder de Regenwolk',
    sigil: 'AR',
    trait: 'Draagt een permanente regenwolk boven zich.',
    effect: 'rain',
    traitKey: 'arthur',
    portraitKey: 'arthur',
  },
  {
    code: 'HORSTHUIS',
    name: 'Horsthuis',
    title: 'De Geboeide Ridder',
    sigil: 'HS',
    trait: 'Beweegt met plechtige zwaarte.',
    effect: 'weight',
    traitKey: 'horsthuis',
    portraitKey: 'horsthuis',
  },
  {
    code: 'ZEGERS11',
    name: 'Zegers',
    title: 'Dromende Wachter',
    sigil: 'ZG',
    trait: 'Brengt omstanders in slaperige sferen.',
    effect: 'sleep',
    traitKey: 'zegers',
    portraitKey: 'zegers',
  },
  {
    code: 'ROGIER3',
    name: 'Rogier',
    title: 'Ridder van het Rode Oog',
    sigil: 'RG',
    trait: 'Zijn blik lijkt te gloeien.',
    effect: 'laser',
    traitKey: 'rogier',
    portraitKey: 'rogier',
  },
  {
    code: 'GUILLAUME',
    name: 'Guillaume',
    title: 'Omgekeerde Pelgrim',
    sigil: 'GL',
    trait: 'Ziet de wereld liever ondersteboven.',
    effect: 'inverted',
    traitKey: 'guillaume',
    portraitKey: 'guillaume',
  },
  {
    code: 'ERALD88',
    name: 'Erald',
    title: 'Genezer van de Raad',
    sigil: 'ER',
    trait: 'Draagt het embleem van de heelkunst.',
    effect: 'healer',
    traitKey: 'erald',
    portraitKey: 'erald',
  },
];

export function findKnightByCode(code: string) {
  const normalized = code.trim().toUpperCase();
  return KNIGHTS.find((knight) => knight.code === normalized) ?? null;
}

export function getAllKnightCodes() {
  return KNIGHTS.map((knight) => knight.code);
}
