/**
 * App-side presentation for lessons: illustrations and layout per page, keyed by the content ids.
 * Kept out of the content JSON on purpose: the JSON is approved teaching content, this file is design.
 * A lesson (or page) with no entry here still renders, text-only.
 */
import type { ImageSource } from 'expo-image';

export interface LessonArt {
  source: ImageSource;
  /** width / height of the artwork. */
  aspect: number;
  /** Screen-reader description. */
  label: string;
}

export interface PageVisual {
  art?: LessonArt;
  /** `wide` (default): art centred under the intro text. `side`: art beside it (not used by current UI rules). */
  layout?: 'side' | 'wide';
  /** One picture per sentence of the example ("I drink water." / "Please water the plant."). */
  sentenceArt?: LessonArt[];
}

/** Phrase chips with a role label under each, replacing word-by-word chips for that example block. */
export interface PhraseAnnotation {
  text: string;
  label: string;
  note?: string;
}

export interface LessonVisuals {
  pages: Record<string, PageVisual>;
  /** block_id → phrases. Phrases must spell out the example sentence in order. */
  annotations?: Record<string, PhraseAnnotation[]>;
  /**
   * block_id → small pictures inside an example card, one per shown example (examples that repeat a
   * sentence count once, see `groupExamples`), drawn beside the example's explanation. A rule block's id
   * pictures the rule's examples, drawn as an example card under it.
   */
  exampleArt?: Record<string, (LessonArt | null)[]>;
  /** block_id → one picture per comparison item (in item order; null = no picture for that item). */
  comparisonArt?: Record<string, (LessonArt | null)[]>;
  resultArt?: LessonArt;
}

// Metro needs literal require paths, so each file is listed once here.
const ART_113 = {
  blocks: require('../../assets/lessons/1-1-3/blocks.webp'),
  girlread: require('../../assets/lessons/1-1-3/girlread.webp'),
  maya: require('../../assets/lessons/1-1-3/maya.webp'),
  boybook: require('../../assets/lessons/1-1-3/boybook.webp'),
  tablecat: require('../../assets/lessons/1-1-3/tablecat.webp'),
  girlbook: require('../../assets/lessons/1-1-3/girlbook.webp'),
  pointbook: require('../../assets/lessons/1-1-3/pointbook.webp'),
  girlopen: require('../../assets/lessons/1-1-3/girlopen.webp'),
  selfie: require('../../assets/lessons/1-1-3/selfie.webp'),
  google: require('../../assets/lessons/1-1-3/google.webp'),
  boyclosed: require('../../assets/lessons/1-1-3/boyclosed.webp'),
  plant: require('../../assets/lessons/1-1-3/plant.webp'),
  lock: require('../../assets/lessons/1-1-3/lock.webp'),
  magnifier: require('../../assets/lessons/1-1-3/magnifier.webp'),
  chingirl: require('../../assets/lessons/1-1-3/chingirl.webp'),
  books: require('../../assets/lessons/1-1-3/books.webp'),
  puzzle: require('../../assets/lessons/1-1-3/puzzle.webp'),
  spotboy: require('../../assets/lessons/1-1-3/spotboy.webp'),
  teamgirl: require('../../assets/lessons/1-1-3/teamgirl.webp'),
  readboy: require('../../assets/lessons/1-1-3/readboy.webp'),
  shortgirl: require('../../assets/lessons/1-1-3/shortgirl.webp'),
  thinkboy: require('../../assets/lessons/1-1-3/thinkboy.webp'),
  thumbs: require('../../assets/lessons/1-1-3/thumbs.webp'),
} satisfies Record<string, ImageSource>;
type Art113 = keyof typeof ART_113;

const ART_115 = {
  wordjobs: require('../../assets/lessons/1-1-5/wordjobs.webp'),
  masks: require('../../assets/lessons/1-1-5/masks.webp'),
  ballboy: require('../../assets/lessons/1-1-5/ballboy.webp'),
  glass: require('../../assets/lessons/1-1-5/glass.webp'),
  watering: require('../../assets/lessons/1-1-5/watering.webp'),
  question: require('../../assets/lessons/1-1-5/question.webp'),
  handshake: require('../../assets/lessons/1-1-5/handshake.webp'),
  family: require('../../assets/lessons/1-1-5/family.webp'),
  poorman: require('../../assets/lessons/1-1-5/poorman.webp'),
  room: require('../../assets/lessons/1-1-5/room.webp'),
  cleaner: require('../../assets/lessons/1-1-5/cleaner.webp'),
  runnergirl: require('../../assets/lessons/1-1-5/runnergirl.webp'),
  fastgirl: require('../../assets/lessons/1-1-5/fastgirl.webp'),
  car: require('../../assets/lessons/1-1-5/car.webp'),
  train: require('../../assets/lessons/1-1-5/train.webp'),
  catbox: require('../../assets/lessons/1-1-5/catbox.webp'),
  sleepcat: require('../../assets/lessons/1-1-5/sleepcat.webp'),
  lamp: require('../../assets/lessons/1-1-5/lamp.webp'),
  feather: require('../../assets/lessons/1-1-5/feather.webp'),
  candle: require('../../assets/lessons/1-1-5/candle.webp'),
  tvboy: require('../../assets/lessons/1-1-5/tvboy.webp'),
  watch: require('../../assets/lessons/1-1-5/watch.webp'),
  runninggirl: require('../../assets/lessons/1-1-5/runninggirl.webp'),
} satisfies Record<string, ImageSource>;
type Art115 = keyof typeof ART_115;

const ART_116 = {
  jobtags: require('../../assets/lessons/1-1-6/jobtags.webp'),
  runboy: require('../../assets/lessons/1-1-6/runboy.webp'),
  smallbrown: require('../../assets/lessons/1-1-6/smallbrown.webp'),
  boxboy: require('../../assets/lessons/1-1-6/boxboy.webp'),
  friends: require('../../assets/lessons/1-1-6/friends.webp'),
  cheerboy: require('../../assets/lessons/1-1-6/cheerboy.webp'),
} satisfies Record<string, ImageSource>;
type Art116 = keyof typeof ART_116;

const ART_117 = {
  magnifytags: require('../../assets/lessons/1-1-7/magnifytags.webp'),
  pointgirl: require('../../assets/lessons/1-1-7/pointgirl.webp'),
  calendar: require('../../assets/lessons/1-1-7/calendar.webp'),
  chef: require('../../assets/lessons/1-1-7/chef.webp'),
  cheerbooks: require('../../assets/lessons/1-1-7/cheerbooks.webp'),
};
type Art117 = keyof typeof ART_117;

const ART_121 = {
  bird: require('../../assets/lessons/1-2-1/bird.webp'),
  wedding: require('../../assets/lessons/1-2-1/wedding.webp'),
  seasons: require('../../assets/lessons/1-2-1/seasons.webp'),
  nurse: require('../../assets/lessons/1-2-1/nurse.webp'),
  thinker: require('../../assets/lessons/1-2-1/thinker.webp'),
  lighthouse: require('../../assets/lessons/1-2-1/lighthouse.webp'),
  market: require('../../assets/lessons/1-2-1/market.webp'),
  magnifier: require('../../assets/lessons/1-2-1/magnifier.webp'),
  toolkit: require('../../assets/lessons/1-2-1/toolkit.webp'),
} satisfies Record<string, ImageSource>;
type Art121 = keyof typeof ART_121;

const ART_122 = {
  city: require('../../assets/lessons/1-2-2/city.webp'),
  doctor: require('../../assets/lessons/1-2-2/doctor.webp'),
  boycat: require('../../assets/lessons/1-2-2/boycat.webp'),
  dog: require('../../assets/lessons/1-2-2/dog.webp'),
  bruno: require('../../assets/lessons/1-2-2/bruno.webp'),
  neha: require('../../assets/lessons/1-2-2/neha.webp'),
  diwali: require('../../assets/lessons/1-2-2/diwali.webp'),
  films: require('../../assets/lessons/1-2-2/films.webp'),
  school: require('../../assets/lessons/1-2-2/school.webp'),
  lotuslake: require('../../assets/lessons/1-2-2/lotuslake.webp'),
  recap: require('../../assets/lessons/1-2-2/recap.webp'),
  clipboard: require('../../assets/lessons/1-2-2/clipboard.webp'),
} satisfies Record<string, ImageSource>;
type Art122 = keyof typeof ART_122;

const ART_123 = {
  drummer: require('../../assets/lessons/1-2-3/drummer.webp'),
  soup: require('../../assets/lessons/1-2-3/soup.webp'),
  hug: require('../../assets/lessons/1-2-3/hug.webp'),
  cave: require('../../assets/lessons/1-2-3/cave.webp'),
  honesty: require('../../assets/lessons/1-2-3/honesty.webp'),
  victory: require('../../assets/lessons/1-2-3/victory.webp'),
  nurse: require('../../assets/lessons/1-2-3/nurse.webp'),
  recap: require('../../assets/lessons/1-2-3/recap.webp'),
  clipboard: require('../../assets/lessons/1-2-3/clipboard.webp'),
} satisfies Record<string, ImageSource>;
type Art123 = keyof typeof ART_123;

const ART_124 = {
  team: require('../../assets/lessons/1-2-4/team.webp'),
  audience: require('../../assets/lessons/1-2-4/audience.webp'),
  bees: require('../../assets/lessons/1-2-4/bees.webp'),
  people: require('../../assets/lessons/1-2-4/people.webp'),
  animals: require('../../assets/lessons/1-2-4/animals.webp'),
  things: require('../../assets/lessons/1-2-4/things.webp'),
  doctors: require('../../assets/lessons/1-2-4/doctors.webp'),
  papers: require('../../assets/lessons/1-2-4/papers.webp'),
  recap: require('../../assets/lessons/1-2-4/recap.webp'),
  clipboard: require('../../assets/lessons/1-2-4/clipboard.webp'),
} satisfies Record<string, ImageSource>;
type Art124 = keyof typeof ART_124;

const ART_125 = {
  mangorice: require('../../assets/lessons/1-2-5/mangorice.webp'),
  kittens: require('../../assets/lessons/1-2-5/kittens.webp'),
  pencils: require('../../assets/lessons/1-2-5/pencils.webp'),
  bottles: require('../../assets/lessons/1-2-5/bottles.webp'),
  sand: require('../../assets/lessons/1-2-5/sand.webp'),
  window: require('../../assets/lessons/1-2-5/window.webp'),
  salt: require('../../assets/lessons/1-2-5/salt.webp'),
  luggage: require('../../assets/lessons/1-2-5/luggage.webp'),
  furniture: require('../../assets/lessons/1-2-5/furniture.webp'),
  flour: require('../../assets/lessons/1-2-5/flour.webp'),
  advice: require('../../assets/lessons/1-2-5/advice.webp'),
  units: require('../../assets/lessons/1-2-5/units.webp'),
  coffeepot: require('../../assets/lessons/1-2-5/coffeepot.webp'),
  cup: require('../../assets/lessons/1-2-5/cup.webp'),
  books: require('../../assets/lessons/1-2-5/books.webp'),
  clipboard: require('../../assets/lessons/1-2-5/clipboard.webp'),
} satisfies Record<string, ImageSource>;
type Art125 = keyof typeof ART_125;

const ART_126 = {
  doorlogs: require('../../assets/lessons/1-2-6/doorlogs.webp'),
  gold: require('../../assets/lessons/1-2-6/gold.webp'),
  potter: require('../../assets/lessons/1-2-6/potter.webp'),
  sources: require('../../assets/lessons/1-2-6/sources.webp'),
  window: require('../../assets/lessons/1-2-6/window.webp'),
  lemonade: require('../../assets/lessons/1-2-6/lemonade.webp'),
  tracks: require('../../assets/lessons/1-2-6/tracks.webp'),
  iron: require('../../assets/lessons/1-2-6/iron.webp'),
  dress: require('../../assets/lessons/1-2-6/dress.webp'),
  bench: require('../../assets/lessons/1-2-6/bench.webp'),
  plainring: require('../../assets/lessons/1-2-6/plainring.webp'),
  diamondring: require('../../assets/lessons/1-2-6/diamondring.webp'),
  recap: require('../../assets/lessons/1-2-6/recap.webp'),
  clipboard: require('../../assets/lessons/1-2-6/clipboard.webp'),
} satisfies Record<string, ImageSource>;
type Art126 = keyof typeof ART_126;

const ART_127 = {
  toothbrush: require('../../assets/lessons/1-2-7/toothbrush.webp'),
  postman: require('../../assets/lessons/1-2-7/postman.webp'),
  busstop: require('../../assets/lessons/1-2-7/busstop.webp'),
  sunflower: require('../../assets/lessons/1-2-7/sunflower.webp'),
  classroom: require('../../assets/lessons/1-2-7/classroom.webp'),
  postoffice: require('../../assets/lessons/1-2-7/postoffice.webp'),
  icecream: require('../../assets/lessons/1-2-7/icecream.webp'),
  brother: require('../../assets/lessons/1-2-7/brother.webp'),
  medal: require('../../assets/lessons/1-2-7/medal.webp'),
  teacup: require('../../assets/lessons/1-2-7/teacup.webp'),
  schoolbus: require('../../assets/lessons/1-2-7/schoolbus.webp'),
  houseboat: require('../../assets/lessons/1-2-7/houseboat.webp'),
  boathouse: require('../../assets/lessons/1-2-7/boathouse.webp'),
  recap: require('../../assets/lessons/1-2-7/recap.webp'),
  clipboard: require('../../assets/lessons/1-2-7/clipboard.webp'),
} satisfies Record<string, ImageSource>;
type Art127 = keyof typeof ART_127;

const ART_128 = {
  stars: require('../../assets/lessons/1-2-8/stars.webp'),
  parrot: require('../../assets/lessons/1-2-8/parrot.webp'),
  girl: require('../../assets/lessons/1-2-8/girl.webp'),
  parrots: require('../../assets/lessons/1-2-8/parrots.webp'),
  sisters: require('../../assets/lessons/1-2-8/sisters.webp'),
  cake: require('../../assets/lessons/1-2-8/cake.webp'),
  beans: require('../../assets/lessons/1-2-8/beans.webp'),
  bus: require('../../assets/lessons/1-2-8/bus.webp'),
  painter: require('../../assets/lessons/1-2-8/painter.webp'),
  glasses: require('../../assets/lessons/1-2-8/glasses.webp'),
  scissors: require('../../assets/lessons/1-2-8/scissors.webp'),
  jeans: require('../../assets/lessons/1-2-8/jeans.webp'),
  shorts: require('../../assets/lessons/1-2-8/shorts.webp'),
  news: require('../../assets/lessons/1-2-8/news.webp'),
  maths: require('../../assets/lessons/1-2-8/maths.webp'),
  recap: require('../../assets/lessons/1-2-8/recap.webp'),
  clipboard: require('../../assets/lessons/1-2-8/clipboard.webp'),
} satisfies Record<string, ImageSource>;
type Art128 = keyof typeof ART_128;

const ART_129 = {
  kids: require('../../assets/lessons/1-2-9/kids.webp'),
  kites: require('../../assets/lessons/1-2-9/kites.webp'),
  gate: require('../../assets/lessons/1-2-9/gate.webp'),
  dishes: require('../../assets/lessons/1-2-9/dishes.webp'),
  fox: require('../../assets/lessons/1-2-9/fox.webp'),
  monkey: require('../../assets/lessons/1-2-9/monkey.webp'),
  leaves: require('../../assets/lessons/1-2-9/leaves.webp'),
  knife: require('../../assets/lessons/1-2-9/knife.webp'),
  produce: require('../../assets/lessons/1-2-9/produce.webp'),
  camera: require('../../assets/lessons/1-2-9/camera.webp'),
  geese: require('../../assets/lessons/1-2-9/geese.webp'),
  oxen: require('../../assets/lessons/1-2-9/oxen.webp'),
  sheep: require('../../assets/lessons/1-2-9/sheep.webp'),
  busstop: require('../../assets/lessons/1-2-9/busstop.webp'),
  boy: require('../../assets/lessons/1-2-9/boy.webp'),
  children: require('../../assets/lessons/1-2-9/children.webp'),
} satisfies Record<string, ImageSource>;
type Art129 = keyof typeof ART_129;

const ART_1210 = {
  classroom: require('../../assets/lessons/1-2-10/classroom.webp'),
  genders: require('../../assets/lessons/1-2-10/genders.webp'),
  kite: require('../../assets/lessons/1-2-10/kite.webp'),
  royals: require('../../assets/lessons/1-2-10/royals.webp'),
  prince: require('../../assets/lessons/1-2-10/prince.webp'),
  hens: require('../../assets/lessons/1-2-10/hens.webp'),
  people: require('../../assets/lessons/1-2-10/people.webp'),
  fireman: require('../../assets/lessons/1-2-10/fireman.webp'),
  firefighter: require('../../assets/lessons/1-2-10/firefighter.webp'),
  recap: require('../../assets/lessons/1-2-10/recap.webp'),
} satisfies Record<string, ImageSource>;
type Art1210 = keyof typeof ART_1210;

const ART_1211 = {
  bicycle: require('../../assets/lessons/1-2-11/bicycle.webp'),
  clinic: require('../../assets/lessons/1-2-11/clinic.webp'),
  dog: require('../../assets/lessons/1-2-11/dog.webp'),
  giraffe: require('../../assets/lessons/1-2-11/giraffe.webp'),
  hostel: require('../../assets/lessons/1-2-11/hostel.webp'),
  shirt: require('../../assets/lessons/1-2-11/shirt.webp'),
  park: require('../../assets/lessons/1-2-11/park.webp'),
  trophy: require('../../assets/lessons/1-2-11/trophy.webp'),
  james: require('../../assets/lessons/1-2-11/james.webp'),
  house: require('../../assets/lessons/1-2-11/house.webp'),
  phones: require('../../assets/lessons/1-2-11/phones.webp'),
  doormountain: require('../../assets/lessons/1-2-11/doormountain.webp'),
  cats: require('../../assets/lessons/1-2-11/cats.webp'),
  catbowl: require('../../assets/lessons/1-2-11/catbowl.webp'),
} satisfies Record<string, ImageSource>;
type Art1211 = keyof typeof ART_1211;

const ART_1212 = {
  boyblocks: require('../../assets/lessons/1-2-12/boyblocks.webp'),
  invitation: require('../../assets/lessons/1-2-12/invitation.webp'),
  family: require('../../assets/lessons/1-2-12/family.webp'),
  calmgirl: require('../../assets/lessons/1-2-12/calmgirl.webp'),
  fireplace: require('../../assets/lessons/1-2-12/fireplace.webp'),
  people: require('../../assets/lessons/1-2-12/people.webp'),
  street: require('../../assets/lessons/1-2-12/street.webp'),
  notepad: require('../../assets/lessons/1-2-12/notepad.webp'),
  recap: require('../../assets/lessons/1-2-12/recap.webp'),
  clipboard: require('../../assets/lessons/1-2-12/clipboard.webp'),
} satisfies Record<string, ImageSource>;
type Art1212 = keyof typeof ART_1212;

const ART_1213 = {
  goalie: require('../../assets/lessons/1-2-13/goalie.webp'),
  grandpa: require('../../assets/lessons/1-2-13/grandpa.webp'),
  chef: require('../../assets/lessons/1-2-13/chef.webp'),
  doormat: require('../../assets/lessons/1-2-13/doormat.webp'),
  cyclists: require('../../assets/lessons/1-2-13/cyclists.webp'),
  lawyer: require('../../assets/lessons/1-2-13/lawyer.webp'),
  coach: require('../../assets/lessons/1-2-13/coach.webp'),
  kitten: require('../../assets/lessons/1-2-13/kitten.webp'),
  zoya: require('../../assets/lessons/1-2-13/zoya.webp'),
  mrsrao: require('../../assets/lessons/1-2-13/mrsrao.webp'),
  kabir: require('../../assets/lessons/1-2-13/kabir.webp'),
  girl: require('../../assets/lessons/1-2-13/girl.webp'),
  books: require('../../assets/lessons/1-2-13/books.webp'),
} satisfies Record<string, ImageSource>;
type Art1213 = keyof typeof ART_1213;

const ART_1214 = {
  girl: require('../../assets/lessons/1-2-14/girl.webp'),
  guide: require('../../assets/lessons/1-2-14/guide.webp'),
  girls: require('../../assets/lessons/1-2-14/girls.webp'),
  puddle: require('../../assets/lessons/1-2-14/puddle.webp'),
  friends: require('../../assets/lessons/1-2-14/friends.webp'),
  scissors: require('../../assets/lessons/1-2-14/scissors.webp'),
  bananas: require('../../assets/lessons/1-2-14/bananas.webp'),
  cars: require('../../assets/lessons/1-2-14/cars.webp'),
  taj: require('../../assets/lessons/1-2-14/taj.webp'),
  winkgirl: require('../../assets/lessons/1-2-14/winkgirl.webp'),
} satisfies Record<string, ImageSource>;
type Art1214 = keyof typeof ART_1214;

const ART_131 = {
  kiran: require('../../assets/lessons/1-3-1/kiran.webp'),
  parcel: require('../../assets/lessons/1-3-1/parcel.webp'),
  antecedents: require('../../assets/lessons/1-3-1/antecedents.webp'),
  umbrella: require('../../assets/lessons/1-3-1/umbrella.webp'),
  ishita: require('../../assets/lessons/1-3-1/ishita.webp'),
  pencil: require('../../assets/lessons/1-3-1/pencil.webp'),
} satisfies Record<string, ImageSource>;
type Art131 = keyof typeof ART_131;

const ART_132 = {
  crowd: require('../../assets/lessons/1-3-2/crowd.webp'),
  persons: require('../../assets/lessons/1-3-2/persons.webp'),
  train: require('../../assets/lessons/1-3-2/train.webp'),
  painter: require('../../assets/lessons/1-3-2/painter.webp'),
  coach: require('../../assets/lessons/1-3-2/coach.webp'),
  ferry: require('../../assets/lessons/1-3-2/ferry.webp'),
  pushing: require('../../assets/lessons/1-3-2/pushing.webp'),
  bumped: require('../../assets/lessons/1-3-2/bumped.webp'),
  walkers: require('../../assets/lessons/1-3-2/walkers.webp'),
  sofa: require('../../assets/lessons/1-3-2/sofa.webp'),
  nani: require('../../assets/lessons/1-3-2/nani.webp'),
  tulips: require('../../assets/lessons/1-3-2/tulips.webp'),
  librarian: require('../../assets/lessons/1-3-2/librarian.webp'),
  trophy: require('../../assets/lessons/1-3-2/trophy.webp'),
  clipboard: require('../../assets/lessons/1-3-2/clipboard.webp'),
} satisfies Record<string, ImageSource>;
type Art132 = keyof typeof ART_132;

const ART_133 = {
  towels: require('../../assets/lessons/1-3-3/towels.webp'),
  owners: require('../../assets/lessons/1-3-3/owners.webp'),
  easels: require('../../assets/lessons/1-3-3/easels.webp'),
  whose: require('../../assets/lessons/1-3-3/whose.webp'),
  nosign: require('../../assets/lessons/1-3-3/nosign.webp'),
  pizza: require('../../assets/lessons/1-3-3/pizza.webp'),
  bees: require('../../assets/lessons/1-3-3/bees.webp'),
} satisfies Record<string, ImageSource>;
type Art133 = keyof typeof ART_133;

const ART_134 = {
  kitchen: require('../../assets/lessons/1-3-4/kitchen.webp'),
  pointer: require('../../assets/lessons/1-3-4/pointer.webp'),
  folder: require('../../assets/lessons/1-3-4/folder.webp'),
  bags: require('../../assets/lessons/1-3-4/bags.webp'),
  yellow: require('../../assets/lessons/1-3-4/yellow.webp'),
  pink: require('../../assets/lessons/1-3-4/pink.webp'),
  raj: require('../../assets/lessons/1-3-4/raj.webp'),
  meera: require('../../assets/lessons/1-3-4/meera.webp'),
  tortoise: require('../../assets/lessons/1-3-4/tortoise.webp'),
} satisfies Record<string, ImageSource>;
type Art134 = keyof typeof ART_134;

const ART_135 = {
  mirror: require('../../assets/lessons/1-3-5/mirror.webp'),
  kitten: require('../../assets/lessons/1-3-5/kitten.webp'),
  family: require('../../assets/lessons/1-3-5/family.webp'),
  blamed: require('../../assets/lessons/1-3-5/blamed.webp'),
  blamedself: require('../../assets/lessons/1-3-5/blamedself.webp'),
  party: require('../../assets/lessons/1-3-5/party.webp'),
  shed: require('../../assets/lessons/1-3-5/shed.webp'),
} satisfies Record<string, ImageSource>;
type Art135 = keyof typeof ART_135;

const ART_136 = {
  chef: require('../../assets/lessons/1-3-6/chef.webp'),
  mayor: require('../../assets/lessons/1-3-6/mayor.webp'),
  hut: require('../../assets/lessons/1-3-6/hut.webp'),
  baker: require('../../assets/lessons/1-3-6/baker.webp'),
  bike: require('../../assets/lessons/1-3-6/bike.webp'),
  guitar: require('../../assets/lessons/1-3-6/guitar.webp'),
  teacher: require('../../assets/lessons/1-3-6/teacher.webp'),
  singers: require('../../assets/lessons/1-3-6/singers.webp'),
} satisfies Record<string, ImageSource>;
type Art136 = keyof typeof ART_136;

const ART_137 = {
  dish: require('../../assets/lessons/1-3-7/dish.webp'),
  distance: require('../../assets/lessons/1-3-7/distance.webp'),
  park: require('../../assets/lessons/1-3-7/park.webp'),
  keys: require('../../assets/lessons/1-3-7/keys.webp'),
  hawk: require('../../assets/lessons/1-3-7/hawk.webp'),
  mangoes: require('../../assets/lessons/1-3-7/mangoes.webp'),
  box: require('../../assets/lessons/1-3-7/box.webp'),
  boxnoun: require('../../assets/lessons/1-3-7/boxnoun.webp'),
  boys: require('../../assets/lessons/1-3-7/boys.webp'),
} satisfies Record<string, ImageSource>;
type Art137 = keyof typeof ART_137;

const ART_138 = {
  gate: require('../../assets/lessons/1-3-8/gate.webp'),
  goal: require('../../assets/lessons/1-3-8/goal.webp'),
  committee: require('../../assets/lessons/1-3-8/committee.webp'),
  whose: require('../../assets/lessons/1-3-8/whose.webp'),
  basket: require('../../assets/lessons/1-3-8/basket.webp'),
  drinks: require('../../assets/lessons/1-3-8/drinks.webp'),
  paintings: require('../../assets/lessons/1-3-8/paintings.webp'),
} satisfies Record<string, ImageSource>;
type Art138 = keyof typeof ART_138;

const ART_139 = {
  bee: require('../../assets/lessons/1-3-9/bee.webp'),
  dentist: require('../../assets/lessons/1-3-9/dentist.webp'),
  singer: require('../../assets/lessons/1-3-9/singer.webp'),
  bus: require('../../assets/lessons/1-3-9/bus.webp'),
  pie: require('../../assets/lessons/1-3-9/pie.webp'),
  dog: require('../../assets/lessons/1-3-9/dog.webp'),
  tree: require('../../assets/lessons/1-3-9/tree.webp'),
  asker: require('../../assets/lessons/1-3-9/asker.webp'),
  artist: require('../../assets/lessons/1-3-9/artist.webp'),
} satisfies Record<string, ImageSource>;
type Art139 = keyof typeof ART_139;

const ART_1310 = {
  wonder: require('../../assets/lessons/1-3-10/wonder.webp'),
  kinds: require('../../assets/lessons/1-3-10/kinds.webp'),
  juice: require('../../assets/lessons/1-3-10/juice.webp'),
  drawer: require('../../assets/lessons/1-3-10/drawer.webp'),
  nothing: require('../../assets/lessons/1-3-10/nothing.webp'),
  cheer: require('../../assets/lessons/1-3-10/cheer.webp'),
  apples: require('../../assets/lessons/1-3-10/apples.webp'),
} satisfies Record<string, ImageSource>;
type Art1310 = keyof typeof ART_1310;

const ART_1311 = {
  cousins: require('../../assets/lessons/1-3-11/cousins.webp'),
  chutney: require('../../assets/lessons/1-3-11/chutney.webp'),
  pens: require('../../assets/lessons/1-3-11/pens.webp'),
  raincoats: require('../../assets/lessons/1-3-11/raincoats.webp'),
  parcels: require('../../assets/lessons/1-3-11/parcels.webp'),
  samosa: require('../../assets/lessons/1-3-11/samosa.webp'),
  thumbs: require('../../assets/lessons/1-3-11/thumbs.webp'),
  roads: require('../../assets/lessons/1-3-11/roads.webp'),
} satisfies Record<string, ImageSource>;
type Art1311 = keyof typeof ART_1311;

const ART_1312 = {
  wave: require('../../assets/lessons/1-3-12/wave.webp'),
  puppies: require('../../assets/lessons/1-3-12/puppies.webp'),
  team: require('../../assets/lessons/1-3-12/team.webp'),
  twins: require('../../assets/lessons/1-3-12/twins.webp'),
  blameother: require('../../assets/lessons/1-3-12/blameother.webp'),
  blameself: require('../../assets/lessons/1-3-12/blameself.webp'),
} satisfies Record<string, ImageSource>;
type Art1312 = keyof typeof ART_1312;

const ART_1313 = {
  bakery: require('../../assets/lessons/1-3-13/bakery.webp'),
  watch: require('../../assets/lessons/1-3-13/watch.webp'),
  sandals: require('../../assets/lessons/1-3-13/sandals.webp'),
  relatives: require('../../assets/lessons/1-3-13/relatives.webp'),
  meena: require('../../assets/lessons/1-3-13/meena.webp'),
  door: require('../../assets/lessons/1-3-13/door.webp'),
  lunch: require('../../assets/lessons/1-3-13/lunch.webp'),
  committee: require('../../assets/lessons/1-3-13/committee.webp'),
  team: require('../../assets/lessons/1-3-13/team.webp'),
} satisfies Record<string, ImageSource>;
type Art1313 = keyof typeof ART_1313;

const ART_1314 = {
  boys: require('../../assets/lessons/1-3-14/boys.webp'),
  cooks: require('../../assets/lessons/1-3-14/cooks.webp'),
  chase: require('../../assets/lessons/1-3-14/chase.webp'),
  news: require('../../assets/lessons/1-3-14/news.webp'),
  weather: require('../../assets/lessons/1-3-14/weather.webp'),
  museum: require('../../assets/lessons/1-3-14/museum.webp'),
} satisfies Record<string, ImageSource>;
type Art1314 = keyof typeof ART_1314;

const ART_1315 = {
  magnifier: require('../../assets/lessons/1-3-15/magnifier.webp'),
  stadium: require('../../assets/lessons/1-3-15/stadium.webp'),
  whisper: require('../../assets/lessons/1-3-15/whisper.webp'),
  parrot: require('../../assets/lessons/1-3-15/parrot.webp'),
  boats: require('../../assets/lessons/1-3-15/boats.webp'),
  books: require('../../assets/lessons/1-3-15/books.webp'),
  door: require('../../assets/lessons/1-3-15/door.webp'),
  sitar: require('../../assets/lessons/1-3-15/sitar.webp'),
} satisfies Record<string, ImageSource>;
type Art1315 = keyof typeof ART_1315;

const ART_141 = {
  squirrel: require('../../assets/lessons/1-4-1/squirrel.webp'),
  questions: require('../../assets/lessons/1-4-1/questions.webp'),
  doorstep: require('../../assets/lessons/1-4-1/doorstep.webp'),
  pencils: require('../../assets/lessons/1-4-1/pencils.webp'),
  pencil: require('../../assets/lessons/1-4-1/pencil.webp'),
  gate: require('../../assets/lessons/1-4-1/gate.webp'),
  tree: require('../../assets/lessons/1-4-1/tree.webp'),
} satisfies Record<string, ImageSource>;
type Art141 = keyof typeof ART_141;

const ART_142 = {
  rainbow: require('../../assets/lessons/1-4-2/rainbow.webp'),
  kitten: require('../../assets/lessons/1-4-2/kitten.webp'),
  mango: require('../../assets/lessons/1-4-2/mango.webp'),
  pilot: require('../../assets/lessons/1-4-2/pilot.webp'),
  tulsi: require('../../assets/lessons/1-4-2/tulsi.webp'),
} satisfies Record<string, ImageSource>;
type Art142 = keyof typeof ART_142;

const ART_143 = {
  oranges: require('../../assets/lessons/1-4-3/oranges.webp'),
  earring: require('../../assets/lessons/1-4-3/earring.webp'),
  lizard: require('../../assets/lessons/1-4-3/lizard.webp'),
  ferry: require('../../assets/lessons/1-4-3/ferry.webp'),
  shopkeeper: require('../../assets/lessons/1-4-3/shopkeeper.webp'),
  uniform: require('../../assets/lessons/1-4-3/uniform.webp'),
  oneway: require('../../assets/lessons/1-4-3/oneway.webp'),
  xray: require('../../assets/lessons/1-4-3/xray.webp'),
  bicycle: require('../../assets/lessons/1-4-3/bicycle.webp'),
  apple: require('../../assets/lessons/1-4-3/apple.webp'),
} satisfies Record<string, ImageSource>;
type Art143 = keyof typeof ART_143;

const ART_144 = {
  plant: require('../../assets/lessons/1-4-4/plant.webp'),
  notebook: require('../../assets/lessons/1-4-4/notebook.webp'),
  fan: require('../../assets/lessons/1-4-4/fan.webp'),
  moon: require('../../assets/lessons/1-4-4/moon.webp'),
  bag: require('../../assets/lessons/1-4-4/bag.webp'),
  biscuits: require('../../assets/lessons/1-4-4/biscuits.webp'),
  water: require('../../assets/lessons/1-4-4/water.webp'),
} satisfies Record<string, ImageSource>;
type Art144 = keyof typeof ART_144;

const ART_145 = {
  puppets: require('../../assets/lessons/1-4-5/puppets.webp'),
  mangoes: require('../../assets/lessons/1-4-5/mangoes.webp'),
  honey: require('../../assets/lessons/1-4-5/honey.webp'),
  travel: require('../../assets/lessons/1-4-5/travel.webp'),
  school: require('../../assets/lessons/1-4-5/school.webp'),
} satisfies Record<string, ImageSource>;
type Art145 = keyof typeof ART_145;

const ART_146 = {
  bees: require('../../assets/lessons/1-4-6/bees.webp'),
  night: require('../../assets/lessons/1-4-6/night.webp'),
  temple: require('../../assets/lessons/1-4-6/temple.webp'),
  field: require('../../assets/lessons/1-4-6/field.webp'),
  burnt: require('../../assets/lessons/1-4-6/burnt.webp'),
  koala: require('../../assets/lessons/1-4-6/koala.webp'),
} satisfies Record<string, ImageSource>;
type Art146 = keyof typeof ART_146;

const ART_147 = {
  umbrella: require('../../assets/lessons/1-4-7/umbrella.webp'),
  scooter: require('../../assets/lessons/1-4-7/scooter.webp'),
  box: require('../../assets/lessons/1-4-7/box.webp'),
  guavas: require('../../assets/lessons/1-4-7/guavas.webp'),
  newspaper: require('../../assets/lessons/1-4-7/newspaper.webp'),
  paper: require('../../assets/lessons/1-4-7/paper.webp'),
} satisfies Record<string, ImageSource>;
type Art147 = keyof typeof ART_147;

const ART_148 = {
  ganga: require('../../assets/lessons/1-4-8/ganga.webp'),
  everest: require('../../assets/lessons/1-4-8/everest.webp'),
  water: require('../../assets/lessons/1-4-8/water.webp'),
  islands: require('../../assets/lessons/1-4-8/islands.webp'),
  countries: require('../../assets/lessons/1-4-8/countries.webp'),
  fort: require('../../assets/lessons/1-4-8/fort.webp'),
} satisfies Record<string, ImageSource>;
type Art148 = keyof typeof ART_148;

const ART_149 = {
  jackets: require('../../assets/lessons/1-4-9/jackets.webp'),
  marbles: require('../../assets/lessons/1-4-9/marbles.webp'),
  milk: require('../../assets/lessons/1-4-9/milk.webp'),
  time: require('../../assets/lessons/1-4-9/time.webp'),
  beach: require('../../assets/lessons/1-4-9/beach.webp'),
  mangoes: require('../../assets/lessons/1-4-9/mangoes.webp'),
  school: require('../../assets/lessons/1-4-9/school.webp'),
} satisfies Record<string, ImageSource>;
type Art149 = keyof typeof ART_149;

const ART_1410 = {
  kite: require('../../assets/lessons/1-4-10/kite.webp'),
  umbrella: require('../../assets/lessons/1-4-10/umbrella.webp'),
  friends: require('../../assets/lessons/1-4-10/friends.webp'),
  twins: require('../../assets/lessons/1-4-10/twins.webp'),
  shoes: require('../../assets/lessons/1-4-10/shoes.webp'),
} satisfies Record<string, ImageSource>;
type Art1410 = keyof typeof ART_1410;

const ART_1411 = {
  tickets: require('../../assets/lessons/1-4-11/tickets.webp'),
  cousins: require('../../assets/lessons/1-4-11/cousins.webp'),
  petrol: require('../../assets/lessons/1-4-11/petrol.webp'),
  afew: require('../../assets/lessons/1-4-11/afew.webp'),
  few: require('../../assets/lessons/1-4-11/few.webp'),
  rice: require('../../assets/lessons/1-4-11/rice.webp'),
  cloud: require('../../assets/lessons/1-4-11/cloud.webp'),
  homework: require('../../assets/lessons/1-4-11/homework.webp'),
} satisfies Record<string, ImageSource>;
type Art1411 = keyof typeof ART_1411;

const ART_1413 = {
  kittens: require('../../assets/lessons/1-4-13/kittens.webp'),
  balcony: require('../../assets/lessons/1-4-13/balcony.webp'),
  saplings: require('../../assets/lessons/1-4-13/saplings.webp'),
  hall: require('../../assets/lessons/1-4-13/hall.webp'),
  school: require('../../assets/lessons/1-4-13/school.webp'),
  book: require('../../assets/lessons/1-4-13/book.webp'),
  sets: require('../../assets/lessons/1-4-13/sets.webp'),
} satisfies Record<string, ImageSource>;
type Art1413 = keyof typeof ART_1413;

const ART_1414 = {
  bus: require('../../assets/lessons/1-4-14/bus.webp'),
  kurta: require('../../assets/lessons/1-4-14/kurta.webp'),
  thinker: require('../../assets/lessons/1-4-14/thinker.webp'),
} satisfies Record<string, ImageSource>;
type Art1414 = keyof typeof ART_1414;

const ART_1415 = {
  samosa: require('../../assets/lessons/1-4-15/samosa.webp'),
  others: require('../../assets/lessons/1-4-15/others.webp'),
  queue: require('../../assets/lessons/1-4-15/queue.webp'),
  hilltop: require('../../assets/lessons/1-4-15/hilltop.webp'),
  teams: require('../../assets/lessons/1-4-15/teams.webp'),
  museum: require('../../assets/lessons/1-4-15/museum.webp'),
  whole: require('../../assets/lessons/1-4-15/whole.webp'),
  all: require('../../assets/lessons/1-4-15/all.webp'),
} satisfies Record<string, ImageSource>;
type Art1415 = keyof typeof ART_1415;

const ART_1416 = {
  tabla: require('../../assets/lessons/1-4-16/tabla.webp'),
  slots: require('../../assets/lessons/1-4-16/slots.webp'),
  kittens: require('../../assets/lessons/1-4-16/kittens.webp'),
  mangoes: require('../../assets/lessons/1-4-16/mangoes.webp'),
  cake: require('../../assets/lessons/1-4-16/cake.webp'),
  puzzle: require('../../assets/lessons/1-4-16/puzzle.webp'),
} satisfies Record<string, ImageSource>;
type Art1416 = keyof typeof ART_1416;

const ART_151 = {
  kitten: require('../../assets/lessons/1-5-1/kitten.webp'),
  words: require('../../assets/lessons/1-5-1/words.webp'),
  rasam: require('../../assets/lessons/1-5-1/rasam.webp'),
  grandpa: require('../../assets/lessons/1-5-1/grandpa.webp'),
  owls: require('../../assets/lessons/1-5-1/owls.webp'),
} satisfies Record<string, ImageSource>;
type Art151 = keyof typeof ART_151;

const ART_152 = {
  parrot: require('../../assets/lessons/1-5-2/parrot.webp'),
  opinion: require('../../assets/lessons/1-5-2/opinion.webp'),
  fact: require('../../assets/lessons/1-5-2/fact.webp'),
  stream: require('../../assets/lessons/1-5-2/stream.webp'),
  biryani: require('../../assets/lessons/1-5-2/biryani.webp'),
} satisfies Record<string, ImageSource>;
type Art152 = keyof typeof ART_152;

const ART_153 = {
  kites: require('../../assets/lessons/1-5-3/kites.webp'),
  guavas: require('../../assets/lessons/1-5-3/guavas.webp'),
  ripe: require('../../assets/lessons/1-5-3/ripe.webp'),
  several: require('../../assets/lessons/1-5-3/several.webp'),
  tiffin: require('../../assets/lessons/1-5-3/tiffin.webp'),
} satisfies Record<string, ImageSource>;
type Art153 = keyof typeof ART_153;

const ART_159 = {
  fair: require('../../assets/lessons/1-5-9/fair.webp'),
  cooking: require('../../assets/lessons/1-5-9/cooking.webp'),
  wedding: require('../../assets/lessons/1-5-9/wedding.webp'),
  shawls: require('../../assets/lessons/1-5-9/shawls.webp'),
  tea: require('../../assets/lessons/1-5-9/tea.webp'),
} satisfies Record<string, ImageSource>;
type Art159 = keyof typeof ART_159;

const ART_1510 = {
  author: require('../../assets/lessons/1-5-10/author.webp'),
  curly: require('../../assets/lessons/1-5-10/curly.webp'),
  tent: require('../../assets/lessons/1-5-10/tent.webp'),
  path: require('../../assets/lessons/1-5-10/path.webp'),
  girl: require('../../assets/lessons/1-5-10/girl.webp'),
  boy: require('../../assets/lessons/1-5-10/boy.webp'),
} satisfies Record<string, ImageSource>;
type Art1510 = keyof typeof ART_1510;

const ART_1511 = {
  stadium: require('../../assets/lessons/1-5-11/stadium.webp'),
  puppets: require('../../assets/lessons/1-5-11/puppets.webp'),
  audience: require('../../assets/lessons/1-5-11/audience.webp'),
  speech: require('../../assets/lessons/1-5-11/speech.webp'),
  sleepy: require('../../assets/lessons/1-5-11/sleepy.webp'),
  tree: require('../../assets/lessons/1-5-11/tree.webp'),
  peas: require('../../assets/lessons/1-5-11/peas.webp'),
} satisfies Record<string, ImageSource>;
type Art1511 = keyof typeof ART_1511;

const ART_1512 = {
  kitten: require('../../assets/lessons/1-5-12/kitten.webp'),
  beach: require('../../assets/lessons/1-5-12/beach.webp'),
  dal: require('../../assets/lessons/1-5-12/dal.webp'),
  baby: require('../../assets/lessons/1-5-12/baby.webp'),
  gate: require('../../assets/lessons/1-5-12/gate.webp'),
} satisfies Record<string, ImageSource>;
type Art1512 = keyof typeof ART_1512;

const ART_1513 = {
  dupatta: require('../../assets/lessons/1-5-13/dupatta.webp'),
  pebble: require('../../assets/lessons/1-5-13/pebble.webp'),
  car: require('../../assets/lessons/1-5-13/car.webp'),
  spicy: require('../../assets/lessons/1-5-13/spicy.webp'),
} satisfies Record<string, ImageSource>;
type Art1513 = keyof typeof ART_1513;

const ART_1514 = {
  thunder: require('../../assets/lessons/1-5-14/thunder.webp'),
  rose: require('../../assets/lessons/1-5-14/rose.webp'),
  chess: require('../../assets/lessons/1-5-14/chess.webp'),
  angry: require('../../assets/lessons/1-5-14/angry.webp'),
  vase: require('../../assets/lessons/1-5-14/vase.webp'),
  coins: require('../../assets/lessons/1-5-14/coins.webp'),
} satisfies Record<string, ImageSource>;
type Art1514 = keyof typeof ART_1514;

const ART_1515 = {
  kites: require('../../assets/lessons/1-5-15/kites.webp'),
  puppy: require('../../assets/lessons/1-5-15/puppy.webp'),
  kitten: require('../../assets/lessons/1-5-15/kitten.webp'),
  sun: require('../../assets/lessons/1-5-15/sun.webp'),
  star: require('../../assets/lessons/1-5-15/star.webp'),
  opposites: require('../../assets/lessons/1-5-15/opposites.webp'),
} satisfies Record<string, ImageSource>;
type Art1515 = keyof typeof ART_1515;

const ART_1516 = {
  writer: require('../../assets/lessons/1-5-16/writer.webp'),
  apples: require('../../assets/lessons/1-5-16/apples.webp'),
  boy: require('../../assets/lessons/1-5-16/boy.webp'),
  momos: require('../../assets/lessons/1-5-16/momos.webp'),
  cinema: require('../../assets/lessons/1-5-16/cinema.webp'),
  painting: require('../../assets/lessons/1-5-16/painting.webp'),
  bucket: require('../../assets/lessons/1-5-16/bucket.webp'),
  baby: require('../../assets/lessons/1-5-16/baby.webp'),
} satisfies Record<string, ImageSource>;
type Art1516 = keyof typeof ART_1516;

const ART_211 = {
  ferry: require('../../assets/lessons/2-1-1/ferry.webp'),
  kites: require('../../assets/lessons/2-1-1/kites.webp'),
  grandma: require('../../assets/lessons/2-1-1/grandma.webp'),
  firefighter: require('../../assets/lessons/2-1-1/firefighter.webp'),
  giggle: require('../../assets/lessons/2-1-1/giggle.webp'),
} satisfies Record<string, ImageSource>;
type Art211 = keyof typeof ART_211;

const ART_212 = {
  painting: require('../../assets/lessons/2-1-2/painting.webp'),
  chef: require('../../assets/lessons/2-1-2/chef.webp'),
  cousins: require('../../assets/lessons/2-1-2/cousins.webp'),
  helpers: require('../../assets/lessons/2-1-2/helpers.webp'),
  mangoes: require('../../assets/lessons/2-1-2/mangoes.webp'),
  homework: require('../../assets/lessons/2-1-2/homework.webp'),
  tortoise: require('../../assets/lessons/2-1-2/tortoise.webp'),
} satisfies Record<string, ImageSource>;
type Art212 = keyof typeof ART_212;

const ART_213 = {
  swing: require('../../assets/lessons/2-1-3/swing.webp'),
  goalkeeper: require('../../assets/lessons/2-1-3/goalkeeper.webp'),
  choir: require('../../assets/lessons/2-1-3/choir.webp'),
  honey: require('../../assets/lessons/2-1-3/honey.webp'),
  ghost: require('../../assets/lessons/2-1-3/ghost.webp'),
  orchestra: require('../../assets/lessons/2-1-3/orchestra.webp'),
} satisfies Record<string, ImageSource>;
type Art213 = keyof typeof ART_213;

const ART_214 = {
  teacher: require('../../assets/lessons/2-1-4/teacher.webp'),
  puppy: require('../../assets/lessons/2-1-4/puppy.webp'),
  idea: require('../../assets/lessons/2-1-4/idea.webp'),
  milk: require('../../assets/lessons/2-1-4/milk.webp'),
  taller: require('../../assets/lessons/2-1-4/taller.webp'),
  curry: require('../../assets/lessons/2-1-4/curry.webp'),
  dad: require('../../assets/lessons/2-1-4/dad.webp'),
} satisfies Record<string, ImageSource>;
type Art214 = keyof typeof ART_214;

const ART_215 = {
  kite: require('../../assets/lessons/2-1-5/kite.webp'),
  cat: require('../../assets/lessons/2-1-5/cat.webp'),
  coach: require('../../assets/lessons/2-1-5/coach.webp'),
  train: require('../../assets/lessons/2-1-5/train.webp'),
  hall: require('../../assets/lessons/2-1-5/hall.webp'),
  comic: require('../../assets/lessons/2-1-5/comic.webp'),
  room: require('../../assets/lessons/2-1-5/room.webp'),
} satisfies Record<string, ImageSource>;
type Art215 = keyof typeof ART_215;

const ART_216 = {
  swimmer: require('../../assets/lessons/2-1-6/swimmer.webp'),
  stones: require('../../assets/lessons/2-1-6/stones.webp'),
  clock: require('../../assets/lessons/2-1-6/clock.webp'),
  bus: require('../../assets/lessons/2-1-6/bus.webp'),
  choir: require('../../assets/lessons/2-1-6/choir.webp'),
  marigolds: require('../../assets/lessons/2-1-6/marigolds.webp'),
} satisfies Record<string, ImageSource>;
type Art216 = keyof typeof ART_216;

const ART_217 = {
  mural: require('../../assets/lessons/2-1-7/mural.webp'),
  bike: require('../../assets/lessons/2-1-7/bike.webp'),
  pune: require('../../assets/lessons/2-1-7/pune.webp'),
  lake: require('../../assets/lessons/2-1-7/lake.webp'),
  sings: require('../../assets/lessons/2-1-7/sings.webp'),
  choir: require('../../assets/lessons/2-1-7/choir.webp'),
} satisfies Record<string, ImageSource>;
type Art217 = keyof typeof ART_217;

const ART_218 = {
  french: require('../../assets/lessons/2-1-8/french.webp'),
  pencil: require('../../assets/lessons/2-1-8/pencil.webp'),
  tea: require('../../assets/lessons/2-1-8/tea.webp'),
  garden: require('../../assets/lessons/2-1-8/garden.webp'),
  lunch: require('../../assets/lessons/2-1-8/lunch.webp'),
  idea: require('../../assets/lessons/2-1-8/idea.webp'),
  grandpa: require('../../assets/lessons/2-1-8/grandpa.webp'),
  doctor: require('../../assets/lessons/2-1-8/doctor.webp'),
} satisfies Record<string, ImageSource>;
type Art218 = keyof typeof ART_218;

const ART_219 = {
  jogger: require('../../assets/lessons/2-1-9/jogger.webp'),
  board: require('../../assets/lessons/2-1-9/board.webp'),
  clocks: require('../../assets/lessons/2-1-9/clocks.webp'),
  racket: require('../../assets/lessons/2-1-9/racket.webp'),
  poems: require('../../assets/lessons/2-1-9/poems.webp'),
} satisfies Record<string, ImageSource>;
type Art219 = keyof typeof ART_219;

const ART_2110 = {
  fridge: require('../../assets/lessons/2-1-10/fridge.webp'),
  vase: require('../../assets/lessons/2-1-10/vase.webp'),
  ferry: require('../../assets/lessons/2-1-10/ferry.webp'),
  puppy: require('../../assets/lessons/2-1-10/puppy.webp'),
  wonder: require('../../assets/lessons/2-1-10/wonder.webp'),
  shelf: require('../../assets/lessons/2-1-10/shelf.webp'),
} satisfies Record<string, ImageSource>;
type Art2110 = keyof typeof ART_2110;

const ART_2111 = {
  guitar: require('../../assets/lessons/2-1-11/guitar.webp'),
  storm: require('../../assets/lessons/2-1-11/storm.webp'),
  vet: require('../../assets/lessons/2-1-11/vet.webp'),
  packing: require('../../assets/lessons/2-1-11/packing.webp'),
  quiet: require('../../assets/lessons/2-1-11/quiet.webp'),
  teacher: require('../../assets/lessons/2-1-11/teacher.webp'),
  fireworks: require('../../assets/lessons/2-1-11/fireworks.webp'),
  drizzle: require('../../assets/lessons/2-1-11/drizzle.webp'),
} satisfies Record<string, ImageSource>;
type Art2111 = keyof typeof ART_2111;

const ART_2112 = {
  puzzle: require('../../assets/lessons/2-1-12/puzzle.webp'),
  stars: require('../../assets/lessons/2-1-12/stars.webp'),
  dictionary: require('../../assets/lessons/2-1-12/dictionary.webp'),
  fan: require('../../assets/lessons/2-1-12/fan.webp'),
  radio: require('../../assets/lessons/2-1-12/radio.webp'),
} satisfies Record<string, ImageSource>;
type Art2112 = keyof typeof ART_2112;

const ART_2113 = {
  umbrella: require('../../assets/lessons/2-1-13/umbrella.webp'),
  borrow: require('../../assets/lessons/2-1-13/borrow.webp'),
  lend: require('../../assets/lessons/2-1-13/lend.webp'),
  bring: require('../../assets/lessons/2-1-13/bring.webp'),
  take: require('../../assets/lessons/2-1-13/take.webp'),
  tell: require('../../assets/lessons/2-1-13/tell.webp'),
  said: require('../../assets/lessons/2-1-13/said.webp'),
  makedo: require('../../assets/lessons/2-1-13/makedo.webp'),
  thunder: require('../../assets/lessons/2-1-13/thunder.webp'),
  rainbow: require('../../assets/lessons/2-1-13/rainbow.webp'),
  cat: require('../../assets/lessons/2-1-13/cat.webp'),
  plates: require('../../assets/lessons/2-1-13/plates.webp'),
} satisfies Record<string, ImageSource>;
type Art2113 = keyof typeof ART_2113;

const ART_2114 = {
  magnifier: require('../../assets/lessons/2-1-14/magnifier.webp'),
  tall: require('../../assets/lessons/2-1-14/tall.webp'),
  guavas: require('../../assets/lessons/2-1-14/guavas.webp'),
  bookfair: require('../../assets/lessons/2-1-14/bookfair.webp'),
  riddle: require('../../assets/lessons/2-1-14/riddle.webp'),
  laptop: require('../../assets/lessons/2-1-14/laptop.webp'),
  trip: require('../../assets/lessons/2-1-14/trip.webp'),
  tv: require('../../assets/lessons/2-1-14/tv.webp'),
  reader: require('../../assets/lessons/2-1-14/reader.webp'),
} satisfies Record<string, ImageSource>;
type Art2114 = keyof typeof ART_2114;

const ART_221 = {
  baby: require('../../assets/lessons/2-2-1/baby.webp'),
  rain: require('../../assets/lessons/2-2-1/rain.webp'),
  clock: require('../../assets/lessons/2-2-1/clock.webp'),
  meena: require('../../assets/lessons/2-2-1/meena.webp'),
  sunday: require('../../assets/lessons/2-2-1/sunday.webp'),
  map: require('../../assets/lessons/2-2-1/map.webp'),
} satisfies Record<string, ImageSource>;
type Art221 = keyof typeof ART_221;

const ART_222 = {
  nurse: require('../../assets/lessons/2-2-2/nurse.webp'),
  drawings: require('../../assets/lessons/2-2-2/drawings.webp'),
  feelings: require('../../assets/lessons/2-2-2/feelings.webp'),
  writer: require('../../assets/lessons/2-2-2/writer.webp'),
} satisfies Record<string, ImageSource>;
type Art222 = keyof typeof ART_222;

const ART_223 = {
  plumber: require('../../assets/lessons/2-2-3/plumber.webp'),
  cousins: require('../../assets/lessons/2-2-3/cousins.webp'),
  seller: require('../../assets/lessons/2-2-3/seller.webp'),
  bus: require('../../assets/lessons/2-2-3/bus.webp'),
  job: require('../../assets/lessons/2-2-3/job.webp'),
} satisfies Record<string, ImageSource>;
type Art223 = keyof typeof ART_223;

const ART_224 = {
  twins: require('../../assets/lessons/2-2-4/twins.webp'),
  home: require('../../assets/lessons/2-2-4/home.webp'),
  back: require('../../assets/lessons/2-2-4/back.webp'),
  lift: require('../../assets/lessons/2-2-4/lift.webp'),
  keys: require('../../assets/lessons/2-2-4/keys.webp'),
  balloons: require('../../assets/lessons/2-2-4/balloons.webp'),
  boxes: require('../../assets/lessons/2-2-4/boxes.webp'),
  bus: require('../../assets/lessons/2-2-4/bus.webp'),
  kite: require('../../assets/lessons/2-2-4/kite.webp'),
} satisfies Record<string, ImageSource>;
type Art224 = keyof typeof ART_224;

const ART_225 = {
  grandma: require('../../assets/lessons/2-2-5/grandma.webp'),
  restaurant: require('../../assets/lessons/2-2-5/restaurant.webp'),
  dog: require('../../assets/lessons/2-2-5/dog.webp'),
  lunchbox: require('../../assets/lessons/2-2-5/lunchbox.webp'),
  library: require('../../assets/lessons/2-2-5/library.webp'),
  dolphins: require('../../assets/lessons/2-2-5/dolphins.webp'),
  newspaper: require('../../assets/lessons/2-2-5/newspaper.webp'),
  easel: require('../../assets/lessons/2-2-5/easel.webp'),
} satisfies Record<string, ImageSource>;
type Art225 = keyof typeof ART_225;

const ART_226 = {
  tea: require('../../assets/lessons/2-2-6/tea.webp'),
  puzzle: require('../../assets/lessons/2-2-6/puzzle.webp'),
  fan: require('../../assets/lessons/2-2-6/fan.webp'),
  very: require('../../assets/lessons/2-2-6/very.webp'),
  too: require('../../assets/lessons/2-2-6/too.webp'),
  river: require('../../assets/lessons/2-2-6/river.webp'),
  rope: require('../../assets/lessons/2-2-6/rope.webp'),
  sunset: require('../../assets/lessons/2-2-6/sunset.webp'),
} satisfies Record<string, ImageSource>;
type Art226 = keyof typeof ART_226;

const ART_227 = {
  rain: require('../../assets/lessons/2-2-7/rain.webp'),
  cricket: require('../../assets/lessons/2-2-7/cricket.webp'),
  puppet: require('../../assets/lessons/2-2-7/puppet.webp'),
  chemist: require('../../assets/lessons/2-2-7/chemist.webp'),
  raju: require('../../assets/lessons/2-2-7/raju.webp'),
  bakery: require('../../assets/lessons/2-2-7/bakery.webp'),
} satisfies Record<string, ImageSource>;
type Art227 = keyof typeof ART_227;

const ART_228 = {
  ferry: require('../../assets/lessons/2-2-8/ferry.webp'),
  principal: require('../../assets/lessons/2-2-8/principal.webp'),
  bridge: require('../../assets/lessons/2-2-8/bridge.webp'),
  asleep: require('../../assets/lessons/2-2-8/asleep.webp'),
  grandpa: require('../../assets/lessons/2-2-8/grandpa.webp'),
  teacher: require('../../assets/lessons/2-2-8/teacher.webp'),
  shop: require('../../assets/lessons/2-2-8/shop.webp'),
  chennai: require('../../assets/lessons/2-2-8/chennai.webp'),
} satisfies Record<string, ImageSource>;
type Art228 = keyof typeof ART_228;

const ART_229 = {
  flood: require('../../assets/lessons/2-2-9/flood.webp'),
  popcorn: require('../../assets/lessons/2-2-9/popcorn.webp'),
  ferry: require('../../assets/lessons/2-2-9/ferry.webp'),
  savings: require('../../assets/lessons/2-2-9/savings.webp'),
  whisper: require('../../assets/lessons/2-2-9/whisper.webp'),
  purpose: require('../../assets/lessons/2-2-9/purpose.webp'),
  accident: require('../../assets/lessons/2-2-9/accident.webp'),
  goalie: require('../../assets/lessons/2-2-9/goalie.webp'),
  deleted: require('../../assets/lessons/2-2-9/deleted.webp'),
} satisfies Record<string, ImageSource>;
type Art229 = keyof typeof ART_229;

const ART_2210 = {
  wonder: require('../../assets/lessons/2-2-10/wonder.webp'),
  concert: require('../../assets/lessons/2-2-10/concert.webp'),
  glasses: require('../../assets/lessons/2-2-10/glasses.webp'),
  pointing: require('../../assets/lessons/2-2-10/pointing.webp'),
  calendar: require('../../assets/lessons/2-2-10/calendar.webp'),
  hourglass: require('../../assets/lessons/2-2-10/hourglass.webp'),
} satisfies Record<string, ImageSource>;
type Art2210 = keyof typeof ART_2210;

const ART_2211 = {
  park: require('../../assets/lessons/2-2-11/park.webp'),
  kochi: require('../../assets/lessons/2-2-11/kochi.webp'),
  puppy: require('../../assets/lessons/2-2-11/puppy.webp'),
  lights: require('../../assets/lessons/2-2-11/lights.webp'),
  asking: require('../../assets/lessons/2-2-11/asking.webp'),
  village: require('../../assets/lessons/2-2-11/village.webp'),
  watchshop: require('../../assets/lessons/2-2-11/watchshop.webp'),
  tin: require('../../assets/lessons/2-2-11/tin.webp'),
  sunday: require('../../assets/lessons/2-2-11/sunday.webp'),
} satisfies Record<string, ImageSource>;
type Art2211 = keyof typeof ART_2211;

const ART_2212 = {
  teacher: require('../../assets/lessons/2-2-12/teacher.webp'),
  grandma: require('../../assets/lessons/2-2-12/grandma.webp'),
  mangoes: require('../../assets/lessons/2-2-12/mangoes.webp'),
  onlymina: require('../../assets/lessons/2-2-12/onlymina.webp'),
  onlycake: require('../../assets/lessons/2-2-12/onlycake.webp'),
  clock: require('../../assets/lessons/2-2-12/clock.webp'),
  tabla: require('../../assets/lessons/2-2-12/tabla.webp'),
  karan: require('../../assets/lessons/2-2-12/karan.webp'),
  sister: require('../../assets/lessons/2-2-12/sister.webp'),
} satisfies Record<string, ImageSource>;
type Art2212 = keyof typeof ART_2212;

const ART_2213 = {
  train: require('../../assets/lessons/2-2-13/train.webp'),
  fall: require('../../assets/lessons/2-2-13/fall.webp'),
  trophy: require('../../assets/lessons/2-2-13/trophy.webp'),
  hopeful: require('../../assets/lessons/2-2-13/hopeful.webp'),
  puzzle: require('../../assets/lessons/2-2-13/puzzle.webp'),
  tree: require('../../assets/lessons/2-2-13/tree.webp'),
  bus: require('../../assets/lessons/2-2-13/bus.webp'),
  honest: require('../../assets/lessons/2-2-13/honest.webp'),
} satisfies Record<string, ImageSource>;
type Art2213 = keyof typeof ART_2213;

const ART_2214 = {
  dog: require('../../assets/lessons/2-2-14/dog.webp'),
  sea: require('../../assets/lessons/2-2-14/sea.webp'),
  concert: require('../../assets/lessons/2-2-14/concert.webp'),
  zoo: require('../../assets/lessons/2-2-14/zoo.webp'),
  anil: require('../../assets/lessons/2-2-14/anil.webp'),
  door: require('../../assets/lessons/2-2-14/door.webp'),
} satisfies Record<string, ImageSource>;
type Art2214 = keyof typeof ART_2214;

const ART_2215 = {
  music: require('../../assets/lessons/2-2-15/music.webp'),
  goodplayer: require('../../assets/lessons/2-2-15/goodplayer.webp'),
  playswell: require('../../assets/lessons/2-2-15/playswell.webp'),
  grandpa: require('../../assets/lessons/2-2-15/grandpa.webp'),
  dailywalk: require('../../assets/lessons/2-2-15/dailywalk.webp'),
  walkdaily: require('../../assets/lessons/2-2-15/walkdaily.webp'),
  wall: require('../../assets/lessons/2-2-15/wall.webp'),
  eagle: require('../../assets/lessons/2-2-15/eagle.webp'),
  radio: require('../../assets/lessons/2-2-15/radio.webp'),
  shopkeeper: require('../../assets/lessons/2-2-15/shopkeeper.webp'),
} satisfies Record<string, ImageSource>;
type Art2215 = keyof typeof ART_2215;

const ART_2216 = {
  boat: require('../../assets/lessons/2-2-16/boat.webp'),
  puppy: require('../../assets/lessons/2-2-16/puppy.webp'),
  car: require('../../assets/lessons/2-2-16/car.webp'),
  fans: require('../../assets/lessons/2-2-16/fans.webp'),
  jar: require('../../assets/lessons/2-2-16/jar.webp'),
  guests: require('../../assets/lessons/2-2-16/guests.webp'),
} satisfies Record<string, ImageSource>;
type Art2216 = keyof typeof ART_2216;

const ART_2217 = {
  pointing: require('../../assets/lessons/2-2-17/pointing.webp'),
  choir: require('../../assets/lessons/2-2-17/choir.webp'),
  driving: require('../../assets/lessons/2-2-17/driving.webp'),
  bakery: require('../../assets/lessons/2-2-17/bakery.webp'),
  tanvi: require('../../assets/lessons/2-2-17/tanvi.webp'),
  library: require('../../assets/lessons/2-2-17/library.webp'),
  sunil: require('../../assets/lessons/2-2-17/sunil.webp'),
  party: require('../../assets/lessons/2-2-17/party.webp'),
} satisfies Record<string, ImageSource>;
type Art2217 = keyof typeof ART_2217;

const ART_231 = {
  tomatoes: require('../../assets/lessons/2-3-1/tomatoes.webp'),
  bell: require('../../assets/lessons/2-3-1/bell.webp'),
  bells: require('../../assets/lessons/2-3-1/bells.webp'),
  girl: require('../../assets/lessons/2-3-1/girl.webp'),
  glasses: require('../../assets/lessons/2-3-1/glasses.webp'),
  thinking: require('../../assets/lessons/2-3-1/thinking.webp'),
  books: require('../../assets/lessons/2-3-1/books.webp'),
} satisfies Record<string, ImageSource>;
type Art231 = keyof typeof ART_231;

const ART_232 = {
  postman: require('../../assets/lessons/2-3-2/postman.webp'),
  kettle: require('../../assets/lessons/2-3-2/kettle.webp'),
  kites: require('../../assets/lessons/2-3-2/kites.webp'),
  children: require('../../assets/lessons/2-3-2/children.webp'),
  people: require('../../assets/lessons/2-3-2/people.webp'),
  rahul: require('../../assets/lessons/2-3-2/rahul.webp'),
  group: require('../../assets/lessons/2-3-2/group.webp'),
  jeans: require('../../assets/lessons/2-3-2/jeans.webp'),
  news: require('../../assets/lessons/2-3-2/news.webp'),
  physics: require('../../assets/lessons/2-3-2/physics.webp'),
  thumbsup: require('../../assets/lessons/2-3-2/thumbsup.webp'),
} satisfies Record<string, ImageSource>;
type Art232 = keyof typeof ART_232;

const ART_233 = {
  fair: require('../../assets/lessons/2-3-3/fair.webp'),
  pets: require('../../assets/lessons/2-3-3/pets.webp'),
  cutlery: require('../../assets/lessons/2-3-3/cutlery.webp'),
  idli: require('../../assets/lessons/2-3-3/idli.webp'),
  neighbour: require('../../assets/lessons/2-3-3/neighbour.webp'),
  thumbsup: require('../../assets/lessons/2-3-3/thumbsup.webp'),
} satisfies Record<string, ImageSource>;
type Art233 = keyof typeof ART_233;

const ART_234 = {
  classtrip: require('../../assets/lessons/2-3-4/classtrip.webp'),
  orchestra: require('../../assets/lessons/2-3-4/orchestra.webp'),
  committee: require('../../assets/lessons/2-3-4/committee.webp'),
  herd: require('../../assets/lessons/2-3-4/herd.webp'),
  jurydecides: require('../../assets/lessons/2-3-4/jurydecides.webp'),
  juryargues: require('../../assets/lessons/2-3-4/juryargues.webp'),
  police: require('../../assets/lessons/2-3-4/police.webp'),
  cattle: require('../../assets/lessons/2-3-4/cattle.webp'),
  team: require('../../assets/lessons/2-3-4/team.webp'),
  family: require('../../assets/lessons/2-3-4/family.webp'),
  thumbsup: require('../../assets/lessons/2-3-4/thumbsup.webp'),
} satisfies Record<string, ImageSource>;
type Art234 = keyof typeof ART_234;

const ART_235 = {
  pointing: require('../../assets/lessons/2-3-5/pointing.webp'),
  pickle: require('../../assets/lessons/2-3-5/pickle.webp'),
  lemonade: require('../../assets/lessons/2-3-5/lemonade.webp'),
  bus: require('../../assets/lessons/2-3-5/bus.webp'),
  sisters: require('../../assets/lessons/2-3-5/sisters.webp'),
  gate: require('../../assets/lessons/2-3-5/gate.webp'),
  milk: require('../../assets/lessons/2-3-5/milk.webp'),
  guests: require('../../assets/lessons/2-3-5/guests.webp'),
  cake: require('../../assets/lessons/2-3-5/cake.webp'),
  slices: require('../../assets/lessons/2-3-5/slices.webp'),
  tickets: require('../../assets/lessons/2-3-5/tickets.webp'),
  thumbsup: require('../../assets/lessons/2-3-5/thumbsup.webp'),
} satisfies Record<string, ImageSource>;
type Art235 = keyof typeof ART_235;

const ART_236 = {
  seats: require('../../assets/lessons/2-3-6/seats.webp'),
  medal: require('../../assets/lessons/2-3-6/medal.webp'),
  shop: require('../../assets/lessons/2-3-6/shop.webp'),
  library: require('../../assets/lessons/2-3-6/library.webp'),
  fan: require('../../assets/lessons/2-3-6/fan.webp'),
  uncles: require('../../assets/lessons/2-3-6/uncles.webp'),
  bus: require('../../assets/lessons/2-3-6/bus.webp'),
  twins: require('../../assets/lessons/2-3-6/twins.webp'),
  boy: require('../../assets/lessons/2-3-6/boy.webp'),
  children: require('../../assets/lessons/2-3-6/children.webp'),
  thumbsup: require('../../assets/lessons/2-3-6/thumbsup.webp'),
} satisfies Record<string, ImageSource>;
type Art236 = keyof typeof ART_236;

const ART_237 = {
  furniture: require('../../assets/lessons/2-3-7/furniture.webp'),
  fresh: require('../../assets/lessons/2-3-7/fresh.webp'),
  traffic: require('../../assets/lessons/2-3-7/traffic.webp'),
  advice: require('../../assets/lessons/2-3-7/advice.webp'),
  jigsaw: require('../../assets/lessons/2-3-7/jigsaw.webp'),
  luggage: require('../../assets/lessons/2-3-7/luggage.webp'),
  water: require('../../assets/lessons/2-3-7/water.webp'),
  bread: require('../../assets/lessons/2-3-7/bread.webp'),
  money: require('../../assets/lessons/2-3-7/money.webp'),
  time: require('../../assets/lessons/2-3-7/time.webp'),
  paper: require('../../assets/lessons/2-3-7/paper.webp'),
  papers: require('../../assets/lessons/2-3-7/papers.webp'),
  thumbsup: require('../../assets/lessons/2-3-7/thumbsup.webp'),
} satisfies Record<string, ImageSource>;
type Art237 = keyof typeof ART_237;

const ART_238 = {
  tea: require('../../assets/lessons/2-3-8/tea.webp'),
  pencil: require('../../assets/lessons/2-3-8/pencil.webp'),
  apples: require('../../assets/lessons/2-3-8/apples.webp'),
  brother: require('../../assets/lessons/2-3-8/brother.webp'),
  cousins: require('../../assets/lessons/2-3-8/cousins.webp'),
  sandwich: require('../../assets/lessons/2-3-8/sandwich.webp'),
  twins: require('../../assets/lessons/2-3-8/twins.webp'),
  grandparents: require('../../assets/lessons/2-3-8/grandparents.webp'),
  parents: require('../../assets/lessons/2-3-8/parents.webp'),
  thumbsup: require('../../assets/lessons/2-3-8/thumbsup.webp'),
} satisfies Record<string, ImageSource>;
type Art238 = keyof typeof ART_238;

const ART_239 = {
  cat: require('../../assets/lessons/2-3-9/cat.webp'),
  train: require('../../assets/lessons/2-3-9/train.webp'),
  closed: require('../../assets/lessons/2-3-9/closed.webp'),
  bags: require('../../assets/lessons/2-3-9/bags.webp'),
  she: require('../../assets/lessons/2-3-9/she.webp'),
  theyshe: require('../../assets/lessons/2-3-9/theyshe.webp'),
  thumbsup: require('../../assets/lessons/2-3-9/thumbsup.webp'),
  coach: require('../../assets/lessons/2-3-9/coach.webp'),
  mic: require('../../assets/lessons/2-3-9/mic.webp'),
  girl: require('../../assets/lessons/2-3-9/girl.webp'),
} satisfies Record<string, ImageSource>;
type Art239 = keyof typeof ART_239;

const ART_2310 = {
  lizard: require('../../assets/lessons/2-3-10/lizard.webp'),
  rice: require('../../assets/lessons/2-3-10/rice.webp'),
  kittens: require('../../assets/lessons/2-3-10/kittens.webp'),
  wondering: require('../../assets/lessons/2-3-10/wondering.webp'),
  students: require('../../assets/lessons/2-3-10/students.webp'),
  thumbsup: require('../../assets/lessons/2-3-10/thumbsup.webp'),
} satisfies Record<string, ImageSource>;
type Art2310 = keyof typeof ART_2310;

const ART_2311 = {
  fort: require('../../assets/lessons/2-3-11/fort.webp'),
  rain: require('../../assets/lessons/2-3-11/rain.webp'),
  children: require('../../assets/lessons/2-3-11/children.webp'),
  cake: require('../../assets/lessons/2-3-11/cake.webp'),
  school: require('../../assets/lessons/2-3-11/school.webp'),
  students: require('../../assets/lessons/2-3-11/students.webp'),
  chart: require('../../assets/lessons/2-3-11/chart.webp'),
  vote: require('../../assets/lessons/2-3-11/vote.webp'),
  mysuru: require('../../assets/lessons/2-3-11/mysuru.webp'),
  tyre: require('../../assets/lessons/2-3-11/tyre.webp'),
  hen: require('../../assets/lessons/2-3-11/hen.webp'),
  girl: require('../../assets/lessons/2-3-11/girl.webp'),
} satisfies Record<string, ImageSource>;
type Art2311 = keyof typeof ART_2311;

const ART_2312 = {
  novel: require('../../assets/lessons/2-3-12/novel.webp'),
  gulliver: require('../../assets/lessons/2-3-12/gulliver.webp'),
  musketeers: require('../../assets/lessons/2-3-12/musketeers.webp'),
  islands: require('../../assets/lessons/2-3-12/islands.webp'),
  notes: require('../../assets/lessons/2-3-12/notes.webp'),
  road: require('../../assets/lessons/2-3-12/road.webp'),
  coins: require('../../assets/lessons/2-3-12/coins.webp'),
  blackboard: require('../../assets/lessons/2-3-12/blackboard.webp'),
  girl: require('../../assets/lessons/2-3-12/girl.webp'),
} satisfies Record<string, ImageSource>;
type Art2312 = keyof typeof ART_2312;

const ART_2313 = {
  languages: require('../../assets/lessons/2-3-13/languages.webp'),
  girl: require('../../assets/lessons/2-3-13/girl.webp'),
  kites: require('../../assets/lessons/2-3-13/kites.webp'),
  mango: require('../../assets/lessons/2-3-13/mango.webp'),
  bags: require('../../assets/lessons/2-3-13/bags.webp'),
  band: require('../../assets/lessons/2-3-13/band.webp'),
  sings: require('../../assets/lessons/2-3-13/sings.webp'),
  meera: require('../../assets/lessons/2-3-13/meera.webp'),
  ravi: require('../../assets/lessons/2-3-13/ravi.webp'),
  thumbsup: require('../../assets/lessons/2-3-13/thumbsup.webp'),
} satisfies Record<string, ImageSource>;
type Art2313 = keyof typeof ART_2313;

const ART_2314 = {
  crayons: require('../../assets/lessons/2-3-14/crayons.webp'),
  leaves: require('../../assets/lessons/2-3-14/leaves.webp'),
  curtains: require('../../assets/lessons/2-3-14/curtains.webp'),
  captain: require('../../assets/lessons/2-3-14/captain.webp'),
  keys: require('../../assets/lessons/2-3-14/keys.webp'),
  uncle: require('../../assets/lessons/2-3-14/uncle.webp'),
  twins: require('../../assets/lessons/2-3-14/twins.webp'),
  ferry: require('../../assets/lessons/2-3-14/ferry.webp'),
  swimming: require('../../assets/lessons/2-3-14/swimming.webp'),
  eating: require('../../assets/lessons/2-3-14/eating.webp'),
  socks: require('../../assets/lessons/2-3-14/socks.webp'),
  thumbsup: require('../../assets/lessons/2-3-14/thumbsup.webp'),
} satisfies Record<string, ImageSource>;
type Art2314 = keyof typeof ART_2314;

const ART_241 = {
  monsoon: require('../../assets/lessons/2-4-1/monsoon.webp'),
  thunder: require('../../assets/lessons/2-4-1/thunder.webp'),
  bell: require('../../assets/lessons/2-4-1/bell.webp'),
  lineup: require('../../assets/lessons/2-4-1/lineup.webp'),
  pointing: require('../../assets/lessons/2-4-1/pointing.webp'),
} satisfies Record<string, ImageSource>;
type Art241 = keyof typeof ART_241;

const ART_242 = {
  fisherman: require('../../assets/lessons/2-4-2/fisherman.webp'),
  brother: require('../../assets/lessons/2-4-2/brother.webp'),
  boy: require('../../assets/lessons/2-4-2/boy.webp'),
  parrot: require('../../assets/lessons/2-4-2/parrot.webp'),
  teacher: require('../../assets/lessons/2-4-2/teacher.webp'),
  puppy: require('../../assets/lessons/2-4-2/puppy.webp'),
  gate: require('../../assets/lessons/2-4-2/gate.webp'),
  kabaddi: require('../../assets/lessons/2-4-2/kabaddi.webp'),
  girl: require('../../assets/lessons/2-4-2/girl.webp'),
} satisfies Record<string, ImageSource>;
type Art242 = keyof typeof ART_242;

const ART_243 = {
  ducks: require('../../assets/lessons/2-4-3/ducks.webp'),
  watermelon: require('../../assets/lessons/2-4-3/watermelon.webp'),
  kite: require('../../assets/lessons/2-4-3/kite.webp'),
  umbrellaboy: require('../../assets/lessons/2-4-3/umbrellaboy.webp'),
  clock: require('../../assets/lessons/2-4-3/clock.webp'),
  temple: require('../../assets/lessons/2-4-3/temple.webp'),
  met: require('../../assets/lessons/2-4-3/met.webp'),
  became: require('../../assets/lessons/2-4-3/became.webp'),
  puppy: require('../../assets/lessons/2-4-3/puppy.webp'),
  girl: require('../../assets/lessons/2-4-3/girl.webp'),
} satisfies Record<string, ImageSource>;
type Art243 = keyof typeof ART_243;

const ART_244 = {
  nani: require('../../assets/lessons/2-4-4/nani.webp'),
  waiter: require('../../assets/lessons/2-4-4/waiter.webp'),
  parrot: require('../../assets/lessons/2-4-4/parrot.webp'),
  dad: require('../../assets/lessons/2-4-4/dad.webp'),
  bicycle: require('../../assets/lessons/2-4-4/bicycle.webp'),
  teacher: require('../../assets/lessons/2-4-4/teacher.webp'),
  arun: require('../../assets/lessons/2-4-4/arun.webp'),
  pointing: require('../../assets/lessons/2-4-4/pointing.webp'),
} satisfies Record<string, ImageSource>;
type Art244 = keyof typeof ART_244;

const ART_245 = {
  lighthouse: require('../../assets/lessons/2-4-5/lighthouse.webp'),
  dentist: require('../../assets/lessons/2-4-5/dentist.webp'),
  calm: require('../../assets/lessons/2-4-5/calm.webp'),
  me: require('../../assets/lessons/2-4-5/me.webp'),
  thumbsup: require('../../assets/lessons/2-4-5/thumbsup.webp'),
} satisfies Record<string, ImageSource>;
type Art245 = keyof typeof ART_245;

const ART_246 = {
  rain: require('../../assets/lessons/2-4-6/rain.webp'),
  asha: require('../../assets/lessons/2-4-6/asha.webp'),
  dadu: require('../../assets/lessons/2-4-6/dadu.webp'),
  news: require('../../assets/lessons/2-4-6/news.webp'),
  window: require('../../assets/lessons/2-4-6/window.webp'),
  kiran: require('../../assets/lessons/2-4-6/kiran.webp'),
  walks: require('../../assets/lessons/2-4-6/walks.webp'),
  painted: require('../../assets/lessons/2-4-6/painted.webp'),
  puzzle: require('../../assets/lessons/2-4-6/puzzle.webp'),
  bed: require('../../assets/lessons/2-4-6/bed.webp'),
  clock: require('../../assets/lessons/2-4-6/clock.webp'),
  pointing: require('../../assets/lessons/2-4-6/pointing.webp'),
} satisfies Record<string, ImageSource>;
type Art246 = keyof typeof ART_246;

const ART_247 = {
  kite: require('../../assets/lessons/2-4-7/kite.webp'),
  peanuts: require('../../assets/lessons/2-4-7/peanuts.webp'),
  pointing: require('../../assets/lessons/2-4-7/pointing.webp'),
} satisfies Record<string, ImageSource>;
type Art247 = keyof typeof ART_247;

const ART_248 = {
  cooker: require('../../assets/lessons/2-4-8/cooker.webp'),
  rahul: require('../../assets/lessons/2-4-8/rahul.webp'),
  pram: require('../../assets/lessons/2-4-8/pram.webp'),
  grandpa: require('../../assets/lessons/2-4-8/grandpa.webp'),
  step4: require('../../assets/lessons/2-4-8/step4.webp'),
  detective: require('../../assets/lessons/2-4-8/detective.webp'),
  girl: require('../../assets/lessons/2-4-8/girl.webp'),
} satisfies Record<string, ImageSource>;
type Art248 = keyof typeof ART_248;

const ART_249 = {
  toddler: require('../../assets/lessons/2-4-9/toddler.webp'),
  fan: require('../../assets/lessons/2-4-9/fan.webp'),
  car: require('../../assets/lessons/2-4-9/car.webp'),
  udupi: require('../../assets/lessons/2-4-9/udupi.webp'),
  barked: require('../../assets/lessons/2-4-9/barked.webp'),
  lives: require('../../assets/lessons/2-4-9/lives.webp'),
  volcano: require('../../assets/lessons/2-4-9/volcano.webp'),
  visitors: require('../../assets/lessons/2-4-9/visitors.webp'),
  bell: require('../../assets/lessons/2-4-9/bell.webp'),
  thumbsup: require('../../assets/lessons/2-4-9/thumbsup.webp'),
} satisfies Record<string, ImageSource>;
type Art249 = keyof typeof ART_249;

const ART_2410 = {
  goat: require('../../assets/lessons/2-4-10/goat.webp'),
  hen: require('../../assets/lessons/2-4-10/hen.webp'),
  rooster: require('../../assets/lessons/2-4-10/rooster.webp'),
  grandma: require('../../assets/lessons/2-4-10/grandma.webp'),
  cap: require('../../assets/lessons/2-4-10/cap.webp'),
  class: require('../../assets/lessons/2-4-10/class.webp'),
  cups: require('../../assets/lessons/2-4-10/cups.webp'),
  mum: require('../../assets/lessons/2-4-10/mum.webp'),
  thumbsup: require('../../assets/lessons/2-4-10/thumbsup.webp'),
} satisfies Record<string, ImageSource>;
type Art2410 = keyof typeof ART_2410;

const ART_2411 = {
  garden: require('../../assets/lessons/2-4-11/garden.webp'),
  library: require('../../assets/lessons/2-4-11/library.webp'),
  puppy: require('../../assets/lessons/2-4-11/puppy.webp'),
  sky: require('../../assets/lessons/2-4-11/sky.webp'),
  police: require('../../assets/lessons/2-4-11/police.webp'),
  famous: require('../../assets/lessons/2-4-11/famous.webp'),
  girls: require('../../assets/lessons/2-4-11/girls.webp'),
  grandma: require('../../assets/lessons/2-4-11/grandma.webp'),
  lake: require('../../assets/lessons/2-4-11/lake.webp'),
  thumbsup: require('../../assets/lessons/2-4-11/thumbsup.webp'),
} satisfies Record<string, ImageSource>;
type Art2411 = keyof typeof ART_2411;

const ART_2412 = {
  nikhil: require('../../assets/lessons/2-4-12/nikhil.webp'),
  coach: require('../../assets/lessons/2-4-12/coach.webp'),
  ammu: require('../../assets/lessons/2-4-12/ammu.webp'),
  papa: require('../../assets/lessons/2-4-12/papa.webp'),
  grandpa: require('../../assets/lessons/2-4-12/grandpa.webp'),
  bought: require('../../assets/lessons/2-4-12/bought.webp'),
  show: require('../../assets/lessons/2-4-12/show.webp'),
  teacher: require('../../assets/lessons/2-4-12/teacher.webp'),
  thief: require('../../assets/lessons/2-4-12/thief.webp'),
  thumbsup: require('../../assets/lessons/2-4-12/thumbsup.webp'),
} satisfies Record<string, ImageSource>;
type Art2412 = keyof typeof ART_2412;

const ART_2413 = {
  blanket: require('../../assets/lessons/2-4-13/blanket.webp'),
  queue: require('../../assets/lessons/2-4-13/queue.webp'),
  gate: require('../../assets/lessons/2-4-13/gate.webp'),
  villagers: require('../../assets/lessons/2-4-13/villagers.webp'),
  bablu: require('../../assets/lessons/2-4-13/bablu.webp'),
  teachers: require('../../assets/lessons/2-4-13/teachers.webp'),
  film: require('../../assets/lessons/2-4-13/film.webp'),
  captain: require('../../assets/lessons/2-4-13/captain.webp'),
  cake: require('../../assets/lessons/2-4-13/cake.webp'),
  dad: require('../../assets/lessons/2-4-13/dad.webp'),
  sun: require('../../assets/lessons/2-4-13/sun.webp'),
  tara: require('../../assets/lessons/2-4-13/tara.webp'),
} satisfies Record<string, ImageSource>;
type Art2413 = keyof typeof ART_2413;

const ART_2414 = {
  kite: require('../../assets/lessons/2-4-14/kite.webp'),
  postwoman: require('../../assets/lessons/2-4-14/postwoman.webp'),
  bus: require('../../assets/lessons/2-4-14/bus.webp'),
  trophy: require('../../assets/lessons/2-4-14/trophy.webp'),
  thumbsup: require('../../assets/lessons/2-4-14/thumbsup.webp'),
} satisfies Record<string, ImageSource>;
type Art2414 = keyof typeof ART_2414;

const ART_2415 = {
  cousin: require('../../assets/lessons/2-4-15/cousin.webp'),
  planetarium: require('../../assets/lessons/2-4-15/planetarium.webp'),
  bus: require('../../assets/lessons/2-4-15/bus.webp'),
  beach: require('../../assets/lessons/2-4-15/beach.webp'),
  cloud: require('../../assets/lessons/2-4-15/cloud.webp'),
  station: require('../../assets/lessons/2-4-15/station.webp'),
  priya: require('../../assets/lessons/2-4-15/priya.webp'),
  shop: require('../../assets/lessons/2-4-15/shop.webp'),
  puppy: require('../../assets/lessons/2-4-15/puppy.webp'),
  thumbsup: require('../../assets/lessons/2-4-15/thumbsup.webp'),
} satisfies Record<string, ImageSource>;
type Art2415 = keyof typeof ART_2415;

const ART_2416 = {
  bicycle: require('../../assets/lessons/2-4-16/bicycle.webp'),
  library: require('../../assets/lessons/2-4-16/library.webp'),
  guests: require('../../assets/lessons/2-4-16/guests.webp'),
  samosa: require('../../assets/lessons/2-4-16/samosa.webp'),
  thumbsup: require('../../assets/lessons/2-4-16/thumbsup.webp'),
} satisfies Record<string, ImageSource>;
type Art2416 = keyof typeof ART_2416;

const ART_2417 = {
  baby: require('../../assets/lessons/2-4-17/baby.webp'),
  project: require('../../assets/lessons/2-4-17/project.webp'),
  tara: require('../../assets/lessons/2-4-17/tara.webp'),
  shops: require('../../assets/lessons/2-4-17/shops.webp'),
  okra: require('../../assets/lessons/2-4-17/okra.webp'),
  doorbell: require('../../assets/lessons/2-4-17/doorbell.webp'),
  shortforms: require('../../assets/lessons/2-4-17/shortforms.webp'),
  trip: require('../../assets/lessons/2-4-17/trip.webp'),
  busstop: require('../../assets/lessons/2-4-17/busstop.webp'),
  tiger: require('../../assets/lessons/2-4-17/tiger.webp'),
  cheer: require('../../assets/lessons/2-4-17/cheer.webp'),
} satisfies Record<string, ImageSource>;
type Art2417 = keyof typeof ART_2417;

const ART_251 = {
  pickle: require('../../assets/lessons/2-5-1/pickle.webp'),
  guestroom: require('../../assets/lessons/2-5-1/guestroom.webp'),
  school: require('../../assets/lessons/2-5-1/school.webp'),
  map: require('../../assets/lessons/2-5-1/map.webp'),
} satisfies Record<string, ImageSource>;
type Art251 = keyof typeof ART_251;

const ART_252 = {
  museum: require('../../assets/lessons/2-5-2/museum.webp'),
  grandma: require('../../assets/lessons/2-5-2/grandma.webp'),
  water: require('../../assets/lessons/2-5-2/water.webp'),
  chilly: require('../../assets/lessons/2-5-2/chilly.webp'),
  party: require('../../assets/lessons/2-5-2/party.webp'),
  calm: require('../../assets/lessons/2-5-2/calm.webp'),
  amazed: require('../../assets/lessons/2-5-2/amazed.webp'),
} satisfies Record<string, ImageSource>;
type Art252 = keyof typeof ART_252;

const ART_253 = {
  goldfish: require('../../assets/lessons/2-5-3/goldfish.webp'),
  bus: require('../../assets/lessons/2-5-3/bus.webp'),
  football: require('../../assets/lessons/2-5-3/football.webp'),
  chemist: require('../../assets/lessons/2-5-3/chemist.webp'),
  skate: require('../../assets/lessons/2-5-3/skate.webp'),
  wonder: require('../../assets/lessons/2-5-3/wonder.webp'),
  direct: require('../../assets/lessons/2-5-3/direct.webp'),
  inside: require('../../assets/lessons/2-5-3/inside.webp'),
} satisfies Record<string, ImageSource>;
type Art253 = keyof typeof ART_253;

const ART_254 = {
  dal: require('../../assets/lessons/2-5-4/dal.webp'),
  fold: require('../../assets/lessons/2-5-4/fold.webp'),
  monkeys: require('../../assets/lessons/2-5-4/monkeys.webp'),
  carrom: require('../../assets/lessons/2-5-4/carrom.webp'),
  waiting: require('../../assets/lessons/2-5-4/waiting.webp'),
  carry: require('../../assets/lessons/2-5-4/carry.webp'),
  could: require('../../assets/lessons/2-5-4/could.webp'),
} satisfies Record<string, ImageSource>;
type Art254 = keyof typeof ART_254;

const ART_255 = {
  market: require('../../assets/lessons/2-5-5/market.webp'),
  watermelon: require('../../assets/lessons/2-5-5/watermelon.webp'),
  mangoes: require('../../assets/lessons/2-5-5/mangoes.webp'),
  weather: require('../../assets/lessons/2-5-5/weather.webp'),
  holidays: require('../../assets/lessons/2-5-5/holidays.webp'),
  escape: require('../../assets/lessons/2-5-5/escape.webp'),
} satisfies Record<string, ImageSource>;
type Art255 = keyof typeof ART_255;

const ART_256 = {
  bus: require('../../assets/lessons/2-5-6/bus.webp'),
} satisfies Record<string, ImageSource>;
type Art256 = keyof typeof ART_256;

const ART_257 = {
  peacock: require('../../assets/lessons/2-5-7/peacock.webp'),
  tractor: require('../../assets/lessons/2-5-7/tractor.webp'),
  rooster: require('../../assets/lessons/2-5-7/rooster.webp'),
  festival: require('../../assets/lessons/2-5-7/festival.webp'),
  laughed: require('../../assets/lessons/2-5-7/laughed.webp'),
  asleep: require('../../assets/lessons/2-5-7/asleep.webp'),
} satisfies Record<string, ImageSource>;
type Art257 = keyof typeof ART_257;

const ART_258 = {
  auto: require('../../assets/lessons/2-5-8/auto.webp'),
  comma: require('../../assets/lessons/2-5-8/comma.webp'),
  count: require('../../assets/lessons/2-5-8/count.webp'),
} satisfies Record<string, ImageSource>;
type Art258 = keyof typeof ART_258;

const ART_259 = {
  floodlights: require('../../assets/lessons/2-5-9/floodlights.webp'),
  picnic: require('../../assets/lessons/2-5-9/picnic.webp'),
  guests: require('../../assets/lessons/2-5-9/guests.webp'),
  snacks: require('../../assets/lessons/2-5-9/snacks.webp'),
  quiz: require('../../assets/lessons/2-5-9/quiz.webp'),
} satisfies Record<string, ImageSource>;
type Art259 = keyof typeof ART_259;

const ART_2510 = {
  school: require('../../assets/lessons/2-5-10/school.webp'),
  pool: require('../../assets/lessons/2-5-10/pool.webp'),
  ravi: require('../../assets/lessons/2-5-10/ravi.webp'),
  museum: require('../../assets/lessons/2-5-10/museum.webp'),
  storm: require('../../assets/lessons/2-5-10/storm.webp'),
  cinema: require('../../assets/lessons/2-5-10/cinema.webp'),
} satisfies Record<string, ImageSource>;
type Art2510 = keyof typeof ART_2510;

const ART_2511 = {
  elephants: require('../../assets/lessons/2-5-11/elephants.webp'),
  key: require('../../assets/lessons/2-5-11/key.webp'),
  prize: require('../../assets/lessons/2-5-11/prize.webp'),
  kites: require('../../assets/lessons/2-5-11/kites.webp'),
  fruits: require('../../assets/lessons/2-5-11/fruits.webp'),
  market: require('../../assets/lessons/2-5-11/market.webp'),
  talk: require('../../assets/lessons/2-5-11/talk.webp'),
  library: require('../../assets/lessons/2-5-11/library.webp'),
} satisfies Record<string, ImageSource>;
type Art2511 = keyof typeof ART_2511;

const ART_2512 = {
  rain: require('../../assets/lessons/2-5-12/rain.webp'),
  cricket: require('../../assets/lessons/2-5-12/cricket.webp'),
  bakery: require('../../assets/lessons/2-5-12/bakery.webp'),
  milkman: require('../../assets/lessons/2-5-12/milkman.webp'),
  library: require('../../assets/lessons/2-5-12/library.webp'),
  flooded: require('../../assets/lessons/2-5-12/flooded.webp'),
  alarm: require('../../assets/lessons/2-5-12/alarm.webp'),
} satisfies Record<string, ImageSource>;
type Art2512 = keyof typeof ART_2512;

const ART_2513 = {
  farmer: require('../../assets/lessons/2-5-13/farmer.webp'),
  checklist: require('../../assets/lessons/2-5-13/checklist.webp'),
  grandma: require('../../assets/lessons/2-5-13/grandma.webp'),
  helper: require('../../assets/lessons/2-5-13/helper.webp'),
  tryto: require('../../assets/lessons/2-5-13/tryto.webp'),
  soup: require('../../assets/lessons/2-5-13/soup.webp'),
  enjoys: require('../../assets/lessons/2-5-13/enjoys.webp'),
} satisfies Record<string, ImageSource>;
type Art2513 = keyof typeof ART_2513;

const ART_2514 = {
  museum: require('../../assets/lessons/2-5-14/museum.webp'),
  plumber: require('../../assets/lessons/2-5-14/plumber.webp'),
  exclaim: require('../../assets/lessons/2-5-14/exclaim.webp'),
  tall: require('../../assets/lessons/2-5-14/tall.webp'),
  cousin: require('../../assets/lessons/2-5-14/cousin.webp'),
  shop: require('../../assets/lessons/2-5-14/shop.webp'),
  rain: require('../../assets/lessons/2-5-14/rain.webp'),
  drizzle: require('../../assets/lessons/2-5-14/drizzle.webp'),
} satisfies Record<string, ImageSource>;
type Art2514 = keyof typeof ART_2514;

const ART_311 = {
  bus: require('../../assets/lessons/3-1-1/bus.webp'),
  clues: require('../../assets/lessons/3-1-1/clues.webp'),
  signpost: require('../../assets/lessons/3-1-1/signpost.webp'),
} satisfies Record<string, ImageSource>;
type Art311 = keyof typeof ART_311;

const ART_312 = {
  news: require('../../assets/lessons/3-1-2/news.webp'),
  idli: require('../../assets/lessons/3-1-2/idli.webp'),
  aunt: require('../../assets/lessons/3-1-2/aunt.webp'),
  dad: require('../../assets/lessons/3-1-2/dad.webp'),
  ice: require('../../assets/lessons/3-1-2/ice.webp'),
  bank: require('../../assets/lessons/3-1-2/bank.webp'),
  ananya: require('../../assets/lessons/3-1-2/ananya.webp'),
  understand: require('../../assets/lessons/3-1-2/understand.webp'),
} satisfies Record<string, ImageSource>;
type Art312 = keyof typeof ART_312;

const ART_313 = {
  monkeys: require('../../assets/lessons/3-1-3/monkeys.webp'),
  parrots: require('../../assets/lessons/3-1-3/parrots.webp'),
} satisfies Record<string, ImageSource>;
type Art313 = keyof typeof ART_313;

const ART_314 = {
  key: require('../../assets/lessons/3-1-4/key.webp'),
  jackfruit: require('../../assets/lessons/3-1-4/jackfruit.webp'),
  flown: require('../../assets/lessons/3-1-4/flown.webp'),
  window: require('../../assets/lessons/3-1-4/window.webp'),
  water: require('../../assets/lessons/3-1-4/water.webp'),
  flat: require('../../assets/lessons/3-1-4/flat.webp'),
  asha: require('../../assets/lessons/3-1-4/asha.webp'),
  gone: require('../../assets/lessons/3-1-4/gone.webp'),
  been: require('../../assets/lessons/3-1-4/been.webp'),
} satisfies Record<string, ImageSource>;
type Art314 = keyof typeof ART_314;

const ART_315 = {
  drizzle: require('../../assets/lessons/3-1-5/drizzle.webp'),
  guitar: require('../../assets/lessons/3-1-5/guitar.webp'),
  bus: require('../../assets/lessons/3-1-5/bus.webp'),
  muddy: require('../../assets/lessons/3-1-5/muddy.webp'),
  breath: require('../../assets/lessons/3-1-5/breath.webp'),
  reading: require('../../assets/lessons/3-1-5/reading.webp'),
  chapters: require('../../assets/lessons/3-1-5/chapters.webp'),
  emails: require('../../assets/lessons/3-1-5/emails.webp'),
} satisfies Record<string, ImageSource>;
type Art315 = keyof typeof ART_315;

const ART_316 = {
  diwali: require('../../assets/lessons/3-1-6/diwali.webp'),
  mango: require('../../assets/lessons/3-1-6/mango.webp'),
  train: require('../../assets/lessons/3-1-6/train.webp'),
  box: require('../../assets/lessons/3-1-6/box.webp'),
  timewords: require('../../assets/lessons/3-1-6/timewords.webp'),
  school: require('../../assets/lessons/3-1-6/school.webp'),
} satisfies Record<string, ImageSource>;
type Art316 = keyof typeof ART_316;

const ART_317 = {
  homework: require('../../assets/lessons/3-1-7/homework.webp'),
  farmers: require('../../assets/lessons/3-1-7/farmers.webp'),
  storm: require('../../assets/lessons/3-1-7/storm.webp'),
  bath: require('../../assets/lessons/3-1-7/bath.webp'),
  when: require('../../assets/lessons/3-1-7/when.webp'),
  while: require('../../assets/lessons/3-1-7/while.webp'),
  cooking: require('../../assets/lessons/3-1-7/cooking.webp'),
} satisfies Record<string, ImageSource>;
type Art317 = keyof typeof ART_317;

const ART_318 = {
  train: require('../../assets/lessons/3-1-8/train.webp'),
  lunch: require('../../assets/lessons/3-1-8/lunch.webp'),
  tv: require('../../assets/lessons/3-1-8/tv.webp'),
  doctor: require('../../assets/lessons/3-1-8/doctor.webp'),
  guests: require('../../assets/lessons/3-1-8/guests.webp'),
  sea: require('../../assets/lessons/3-1-8/sea.webp'),
  started: require('../../assets/lessons/3-1-8/started.webp'),
  already: require('../../assets/lessons/3-1-8/already.webp'),
} satisfies Record<string, ImageSource>;
type Art318 = keyof typeof ART_318;

const ART_319 = {
  bus: require('../../assets/lessons/3-1-9/bus.webp'),
  baby: require('../../assets/lessons/3-1-9/baby.webp'),
  shimla: require('../../assets/lessons/3-1-9/shimla.webp'),
  asha: require('../../assets/lessons/3-1-9/asha.webp'),
  eyes: require('../../assets/lessons/3-1-9/eyes.webp'),
  painting: require('../../assets/lessons/3-1-9/painting.webp'),
  painted: require('../../assets/lessons/3-1-9/painted.webp'),
} satisfies Record<string, ImageSource>;
type Art319 = keyof typeof ART_319;

const ART_3110 = {
  metro: require('../../assets/lessons/3-1-10/metro.webp'),
  trophy: require('../../assets/lessons/3-1-10/trophy.webp'),
  shawl: require('../../assets/lessons/3-1-10/shawl.webp'),
} satisfies Record<string, ImageSource>;
type Art3110 = keyof typeof ART_3110;

const ART_3111 = {
  goa: require('../../assets/lessons/3-1-11/goa.webp'),
  dad: require('../../assets/lessons/3-1-11/dad.webp'),
  arrivals: require('../../assets/lessons/3-1-11/arrivals.webp'),
  laptop: require('../../assets/lessons/3-1-11/laptop.webp'),
  lend: require('../../assets/lessons/3-1-11/lend.webp'),
  using: require('../../assets/lessons/3-1-11/using.webp'),
  call: require('../../assets/lessons/3-1-11/call.webp'),
  cooking: require('../../assets/lessons/3-1-11/cooking.webp'),
} satisfies Record<string, ImageSource>;
type Art3111 = keyof typeof ART_3111;

const ART_3112 = {
  project: require('../../assets/lessons/3-1-12/project.webp'),
  airport: require('../../assets/lessons/3-1-12/airport.webp'),
  forts: require('../../assets/lessons/3-1-12/forts.webp'),
} satisfies Record<string, ImageSource>;
type Art3112 = keyof typeof ART_3112;

const ART_3113 = {
  rao: require('../../assets/lessons/3-1-13/rao.webp'),
  players: require('../../assets/lessons/3-1-13/players.webp'),
  village: require('../../assets/lessons/3-1-13/village.webp'),
  typing: require('../../assets/lessons/3-1-13/typing.webp'),
  typed: require('../../assets/lessons/3-1-13/typed.webp'),
  wedding: require('../../assets/lessons/3-1-13/wedding.webp'),
} satisfies Record<string, ImageSource>;
type Art3113 = keyof typeof ART_3113;

const ART_3114 = {
  guests: require('../../assets/lessons/3-1-14/guests.webp'),
  karate: require('../../assets/lessons/3-1-14/karate.webp'),
  puppy: require('../../assets/lessons/3-1-14/puppy.webp'),
} satisfies Record<string, ImageSource>;
type Art3114 = keyof typeof ART_3114;

const ART_3115 = {
  beach: require('../../assets/lessons/3-1-15/beach.webp'),
  bell: require('../../assets/lessons/3-1-15/bell.webp'),
  village: require('../../assets/lessons/3-1-15/village.webp'),
  chennai: require('../../assets/lessons/3-1-15/chennai.webp'),
} satisfies Record<string, ImageSource>;
type Art3115 = keyof typeof ART_3115;

const ART_3116 = {
  umbrella: require('../../assets/lessons/3-1-16/umbrella.webp'),
  shop: require('../../assets/lessons/3-1-16/shop.webp'),
  rain: require('../../assets/lessons/3-1-16/rain.webp'),
} satisfies Record<string, ImageSource>;
type Art3116 = keyof typeof ART_3116;

const ART_3117 = {
  twins: require('../../assets/lessons/3-1-17/twins.webp'),
  waiting: require('../../assets/lessons/3-1-17/waiting.webp'),
  postman: require('../../assets/lessons/3-1-17/postman.webp'),
} satisfies Record<string, ImageSource>;
type Art3117 = keyof typeof ART_3117;

const ART_3118 = {
  cafe: require('../../assets/lessons/3-1-18/cafe.webp'),
  cousins: require('../../assets/lessons/3-1-18/cousins.webp'),
  train: require('../../assets/lessons/3-1-18/train.webp'),
  exam: require('../../assets/lessons/3-1-18/exam.webp'),
  cinema: require('../../assets/lessons/3-1-18/cinema.webp'),
  arranged: require('../../assets/lessons/3-1-18/arranged.webp'),
  decided: require('../../assets/lessons/3-1-18/decided.webp'),
} satisfies Record<string, ImageSource>;
type Art3118 = keyof typeof ART_3118;

const ART_3119 = {
  swim: require('../../assets/lessons/3-1-19/swim.webp'),
  priya: require('../../assets/lessons/3-1-19/priya.webp'),
} satisfies Record<string, ImageSource>;
type Art3119 = keyof typeof ART_3119;

const ART_3120 = {
  meena: require('../../assets/lessons/3-1-20/meena.webp'),
  grandpa: require('../../assets/lessons/3-1-20/grandpa.webp'),
  joke: require('../../assets/lessons/3-1-20/joke.webp'),
  jacket: require('../../assets/lessons/3-1-20/jacket.webp'),
  silly: require('../../assets/lessons/3-1-20/silly.webp'),
  being: require('../../assets/lessons/3-1-20/being.webp'),
} satisfies Record<string, ImageSource>;
type Art3120 = keyof typeof ART_3120;

const ART_321 = {
  lunch: require('../../assets/lessons/3-2-1/lunch.webp'),
} satisfies Record<string, ImageSource>;
type Art321 = keyof typeof ART_321;

const ART_322 = {
  guests: require('../../assets/lessons/3-2-2/guests.webp'),
  bakery: require('../../assets/lessons/3-2-2/bakery.webp'),
  reading: require('../../assets/lessons/3-2-2/reading.webp'),
  read: require('../../assets/lessons/3-2-2/read.webp'),
} satisfies Record<string, ImageSource>;
type Art322 = keyof typeof ART_322;

const ART_323 = {
  cake: require('../../assets/lessons/3-2-3/cake.webp'),
  saplings: require('../../assets/lessons/3-2-3/saplings.webp'),
  throat: require('../../assets/lessons/3-2-3/throat.webp'),
} satisfies Record<string, ImageSource>;
type Art323 = keyof typeof ART_323;

const ART_324 = {
  uncle: require('../../assets/lessons/3-2-4/uncle.webp'),
} satisfies Record<string, ImageSource>;
type Art324 = keyof typeof ART_324;

const ART_325 = {
  electrician: require('../../assets/lessons/3-2-5/electrician.webp'),
  samosas: require('../../assets/lessons/3-2-5/samosas.webp'),
  japan: require('../../assets/lessons/3-2-5/japan.webp'),
} satisfies Record<string, ImageSource>;
type Art325 = keyof typeof ART_325;

const ART_326 = {
  team: require('../../assets/lessons/3-2-6/team.webp'),
  sleepy: require('../../assets/lessons/3-2-6/sleepy.webp'),
  lucky: require('../../assets/lessons/3-2-6/lucky.webp'),
  bread: require('../../assets/lessons/3-2-6/bread.webp'),
} satisfies Record<string, ImageSource>;
type Art326 = keyof typeof ART_326;

const ART_327 = {
  cat: require('../../assets/lessons/3-2-7/cat.webp'),
  ready: require('../../assets/lessons/3-2-7/ready.webp'),
  lift: require('../../assets/lessons/3-2-7/lift.webp'),
  meena: require('../../assets/lessons/3-2-7/meena.webp'),
  rainy: require('../../assets/lessons/3-2-7/rainy.webp'),
} satisfies Record<string, ImageSource>;
type Art327 = keyof typeof ART_327;

const ART_328 = {
  drawing: require('../../assets/lessons/3-2-8/drawing.webp'),
  doubt: require('../../assets/lessons/3-2-8/doubt.webp'),
  vase: require('../../assets/lessons/3-2-8/vase.webp'),
} satisfies Record<string, ImageSource>;
type Art328 = keyof typeof ART_328;

const ART_329 = {
  tea: require('../../assets/lessons/3-2-9/tea.webp'),
  uncle: require('../../assets/lessons/3-2-9/uncle.webp'),
  ravi: require('../../assets/lessons/3-2-9/ravi.webp'),
} satisfies Record<string, ImageSource>;
type Art329 = keyof typeof ART_329;

const ART_3210 = {
  hiking: require('../../assets/lessons/3-2-10/hiking.webp'),
} satisfies Record<string, ImageSource>;
type Art3210 = keyof typeof ART_3210;

const ART_3211 = {
  cold: require('../../assets/lessons/3-2-11/cold.webp'),
  twins: require('../../assets/lessons/3-2-11/twins.webp'),
  dishes: require('../../assets/lessons/3-2-11/dishes.webp'),
  crossword: require('../../assets/lessons/3-2-11/crossword.webp'),
  lunch: require('../../assets/lessons/3-2-11/lunch.webp'),
  nurse: require('../../assets/lessons/3-2-11/nurse.webp'),
} satisfies Record<string, ImageSource>;
type Art3211 = keyof typeof ART_3211;

const ART_3212 = {
  asha: require('../../assets/lessons/3-2-12/asha.webp'),
} satisfies Record<string, ImageSource>;
type Art3212 = keyof typeof ART_3212;

const ART_3213 = {
  whistle: require('../../assets/lessons/3-2-13/whistle.webp'),
  project: require('../../assets/lessons/3-2-13/project.webp'),
  cooked: require('../../assets/lessons/3-2-13/cooked.webp'),
  casual: require('../../assets/lessons/3-2-13/casual.webp'),
  writing: require('../../assets/lessons/3-2-13/writing.webp'),
} satisfies Record<string, ImageSource>;
type Art3213 = keyof typeof ART_3213;

const ART_331 = {
  visitors: require('../../assets/lessons/3-3-1/visitors.webp'),
  count: require('../../assets/lessons/3-3-1/count.webp'),
  wait: require('../../assets/lessons/3-3-1/wait.webp'),
} satisfies Record<string, ImageSource>;
type Art331 = keyof typeof ART_331;

const ART_332 = {
  juggle: require('../../assets/lessons/3-3-2/juggle.webp'),
  grandfather: require('../../assets/lessons/3-3-2/grandfather.webp'),
  puppy: require('../../assets/lessons/3-3-2/puppy.webp'),
  sit: require('../../assets/lessons/3-3-2/sit.webp'),
  chutney: require('../../assets/lessons/3-3-2/chutney.webp'),
} satisfies Record<string, ImageSource>;
type Art332 = keyof typeof ART_332;

const ART_333 = {
  read: require('../../assets/lessons/3-3-3/read.webp'),
  grandmother: require('../../assets/lessons/3-3-3/grandmother.webp'),
  stage: require('../../assets/lessons/3-3-3/stage.webp'),
  gate: require('../../assets/lessons/3-3-3/gate.webp'),
  ferry: require('../../assets/lessons/3-3-3/ferry.webp'),
  jacket: require('../../assets/lessons/3-3-3/jacket.webp'),
  swim: require('../../assets/lessons/3-3-3/swim.webp'),
  pool: require('../../assets/lessons/3-3-3/pool.webp'),
} satisfies Record<string, ImageSource>;
type Art333 = keyof typeof ART_333;

const ART_334 = {
  leave: require('../../assets/lessons/3-3-4/leave.webp'),
  manager: require('../../assets/lessons/3-3-4/manager.webp'),
  examiner: require('../../assets/lessons/3-3-4/examiner.webp'),
  train: require('../../assets/lessons/3-3-4/train.webp'),
  phones: require('../../assets/lessons/3-3-4/phones.webp'),
  ravi: require('../../assets/lessons/3-3-4/ravi.webp'),
  join: require('../../assets/lessons/3-3-4/join.webp'),
} satisfies Record<string, ImageSource>;
type Art334 = keyof typeof ART_334;

const ART_335 = {
  camping: require('../../assets/lessons/3-3-5/camping.webp'),
  parcel: require('../../assets/lessons/3-3-5/parcel.webp'),
  plan: require('../../assets/lessons/3-3-5/plan.webp'),
} satisfies Record<string, ImageSource>;
type Art335 = keyof typeof ART_335;

const ART_336 = {
  painting: require('../../assets/lessons/3-3-6/painting.webp'),
  grandma: require('../../assets/lessons/3-3-6/grandma.webp'),
  seatbelts: require('../../assets/lessons/3-3-6/seatbelts.webp'),
  lake: require('../../assets/lessons/3-3-6/lake.webp'),
  tired: require('../../assets/lessons/3-3-6/tired.webp'),
  bags: require('../../assets/lessons/3-3-6/bags.webp'),
  car: require('../../assets/lessons/3-3-6/car.webp'),
} satisfies Record<string, ImageSource>;
type Art336 = keyof typeof ART_336;

const ART_337 = {
  taxi: require('../../assets/lessons/3-3-7/taxi.webp'),
  picnic: require('../../assets/lessons/3-3-7/picnic.webp'),
  meet: require('../../assets/lessons/3-3-7/meet.webp'),
  time: require('../../assets/lessons/3-3-7/time.webp'),
  fee: require('../../assets/lessons/3-3-7/fee.webp'),
  tenant: require('../../assets/lessons/3-3-7/tenant.webp'),
  offer: require('../../assets/lessons/3-3-7/offer.webp'),
  ask: require('../../assets/lessons/3-3-7/ask.webp'),
} satisfies Record<string, ImageSource>;
type Art337 = keyof typeof ART_337;

const ART_338 = {
  water: require('../../assets/lessons/3-3-8/water.webp'),
  sunscreen: require('../../assets/lessons/3-3-8/sunscreen.webp'),
  sweets: require('../../assets/lessons/3-3-8/sweets.webp'),
  doctor: require('../../assets/lessons/3-3-8/doctor.webp'),
  animals: require('../../assets/lessons/3-3-8/animals.webp'),
  tomorrow: require('../../assets/lessons/3-3-8/tomorrow.webp'),
  leave: require('../../assets/lessons/3-3-8/leave.webp'),
  bus: require('../../assets/lessons/3-3-8/bus.webp'),
} satisfies Record<string, ImageSource>;
type Art338 = keyof typeof ART_338;

const ART_339 = {
  car: require('../../assets/lessons/3-3-9/car.webp'),
  brother: require('../../assets/lessons/3-3-9/brother.webp'),
  window: require('../../assets/lessons/3-3-9/window.webp'),
  kite: require('../../assets/lessons/3-3-9/kite.webp'),
  cat: require('../../assets/lessons/3-3-9/cat.webp'),
  plumber: require('../../assets/lessons/3-3-9/plumber.webp'),
} satisfies Record<string, ImageSource>;
type Art339 = keyof typeof ART_339;

const ART_3310 = {
  rice: require('../../assets/lessons/3-3-10/rice.webp'),
  open: require('../../assets/lessons/3-3-10/open.webp'),
  lift: require('../../assets/lessons/3-3-10/lift.webp'),
  seat: require('../../assets/lessons/3-3-10/seat.webp'),
  rather: require('../../assets/lessons/3-3-10/rather.webp'),
  river: require('../../assets/lessons/3-3-10/river.webp'),
  travel: require('../../assets/lessons/3-3-10/travel.webp'),
} satisfies Record<string, ImageSource>;
type Art3310 = keyof typeof ART_3310;

const ART_3311 = {
  apologise: require('../../assets/lessons/3-3-11/apologise.webp'),
  rain: require('../../assets/lessons/3-3-11/rain.webp'),
  vote: require('../../assets/lessons/3-3-11/vote.webp'),
  waste: require('../../assets/lessons/3-3-11/waste.webp'),
  guests: require('../../assets/lessons/3-3-11/guests.webp'),
  ought: require('../../assets/lessons/3-3-11/ought.webp'),
  should: require('../../assets/lessons/3-3-11/should.webp'),
} satisfies Record<string, ImageSource>;
type Art3311 = keyof typeof ART_3311;

const ART_3312 = {
  party: require('../../assets/lessons/3-3-12/party.webp'),
  hurry: require('../../assets/lessons/3-3-12/hurry.webp'),
  wait: require('../../assets/lessons/3-3-12/wait.webp'),
  notebook: require('../../assets/lessons/3-3-12/notebook.webp'),
  match: require('../../assets/lessons/3-3-12/match.webp'),
  message: require('../../assets/lessons/3-3-12/message.webp'),
  passport: require('../../assets/lessons/3-3-12/passport.webp'),
} satisfies Record<string, ImageSource>;
type Art3312 = keyof typeof ART_3312;

const ART_3313 = {
  tree: require('../../assets/lessons/3-3-13/tree.webp'),
  ask: require('../../assets/lessons/3-3-13/ask.webp'),
} satisfies Record<string, ImageSource>;
type Art3313 = keyof typeof ART_3313;

const ART_3314 = {
  school: require('../../assets/lessons/3-3-14/school.webp'),
  father: require('../../assets/lessons/3-3-14/father.webp'),
  goats: require('../../assets/lessons/3-3-14/goats.webp'),
  walk: require('../../assets/lessons/3-3-14/walk.webp'),
  lunch: require('../../assets/lessons/3-3-14/lunch.webp'),
} satisfies Record<string, ImageSource>;
type Art3314 = keyof typeof ART_3314;

const ART_3315 = {
  umbrella: require('../../assets/lessons/3-3-15/umbrella.webp'),
  train: require('../../assets/lessons/3-3-15/train.webp'),
  hurry: require('../../assets/lessons/3-3-15/hurry.webp'),
  passport: require('../../assets/lessons/3-3-15/passport.webp'),
  tyres: require('../../assets/lessons/3-3-15/tyres.webp'),
  puncture: require('../../assets/lessons/3-3-15/puncture.webp'),
  mum: require('../../assets/lessons/3-3-15/mum.webp'),
} satisfies Record<string, ImageSource>;
type Art3315 = keyof typeof ART_3315;

const ART_3316 = {
  walk: require('../../assets/lessons/3-3-16/walk.webp'),
  sleep: require('../../assets/lessons/3-3-16/sleep.webp'),
  robot: require('../../assets/lessons/3-3-16/robot.webp'),
  grandpa: require('../../assets/lessons/3-3-16/grandpa.webp'),
} satisfies Record<string, ImageSource>;
type Art3316 = keyof typeof ART_3316;

const ART_3317 = {
  garden: require('../../assets/lessons/3-3-17/garden.webp'),
  phones: require('../../assets/lessons/3-3-17/phones.webp'),
  pool: require('../../assets/lessons/3-3-17/pool.webp'),
} satisfies Record<string, ImageSource>;
type Art3317 = keyof typeof ART_3317;

const ART_3318 = {
  swim: require('../../assets/lessons/3-3-18/swim.webp'),
  riya: require('../../assets/lessons/3-3-18/riya.webp'),
  dad: require('../../assets/lessons/3-3-18/dad.webp'),
  cat: require('../../assets/lessons/3-3-18/cat.webp'),
  jar: require('../../assets/lessons/3-3-18/jar.webp'),
  hotel: require('../../assets/lessons/3-3-18/hotel.webp'),
} satisfies Record<string, ImageSource>;
type Art3318 = keyof typeof ART_3318;

const ART_3319 = {
  early: require('../../assets/lessons/3-3-19/early.webp'),
  charger: require('../../assets/lessons/3-3-19/charger.webp'),
  doctor: require('../../assets/lessons/3-3-19/doctor.webp'),
  deer: require('../../assets/lessons/3-3-19/deer.webp'),
} satisfies Record<string, ImageSource>;
type Art3319 = keyof typeof ART_3319;

const ART_3320 = {
  lights: require('../../assets/lessons/3-3-20/lights.webp'),
  asha: require('../../assets/lessons/3-3-20/asha.webp'),
  thirsty: require('../../assets/lessons/3-3-20/thirsty.webp'),
  delhi: require('../../assets/lessons/3-3-20/delhi.webp'),
  story: require('../../assets/lessons/3-3-20/story.webp'),
  lies: require('../../assets/lessons/3-3-20/lies.webp'),
} satisfies Record<string, ImageSource>;
type Art3320 = keyof typeof ART_3320;

const ART_3321 = {
  birthday: require('../../assets/lessons/3-3-21/birthday.webp'),
  sleep: require('../../assets/lessons/3-3-21/sleep.webp'),
  school: require('../../assets/lessons/3-3-21/school.webp'),
} satisfies Record<string, ImageSource>;
type Art3321 = keyof typeof ART_3321;

const ART_3322 = {
  plaster: require('../../assets/lessons/3-3-22/plaster.webp'),
  bakery: require('../../assets/lessons/3-3-22/bakery.webp'),
  exercise: require('../../assets/lessons/3-3-22/exercise.webp'),
  bus: require('../../assets/lessons/3-3-22/bus.webp'),
  picnic: require('../../assets/lessons/3-3-22/picnic.webp'),
  museum: require('../../assets/lessons/3-3-22/museum.webp'),
  apologise: require('../../assets/lessons/3-3-22/apologise.webp'),
} satisfies Record<string, ImageSource>;
type Art3322 = keyof typeof ART_3322;

const ART_3323 = {
  door: require('../../assets/lessons/3-3-23/door.webp'),
  bag: require('../../assets/lessons/3-3-23/bag.webp'),
  boxes: require('../../assets/lessons/3-3-23/boxes.webp'),
  bottles: require('../../assets/lessons/3-3-23/bottles.webp'),
} satisfies Record<string, ImageSource>;
type Art3323 = keyof typeof ART_3323;

const ART_3324 = {
  rained: require('../../assets/lessons/3-3-24/rained.webp'),
  bus: require('../../assets/lessons/3-3-24/bus.webp'),
  noon: require('../../assets/lessons/3-3-24/noon.webp'),
  parcel: require('../../assets/lessons/3-3-24/parcel.webp'),
  test: require('../../assets/lessons/3-3-24/test.webp'),
  won: require('../../assets/lessons/3-3-24/won.webp'),
  gift: require('../../assets/lessons/3-3-24/gift.webp'),
} satisfies Record<string, ImageSource>;
type Art3324 = keyof typeof ART_3324;

const ART_3325 = {
  watch: require('../../assets/lessons/3-3-25/watch.webp'),
  japanese: require('../../assets/lessons/3-3-25/japanese.webp'),
  bicycle: require('../../assets/lessons/3-3-25/bicycle.webp'),
  museum: require('../../assets/lessons/3-3-25/museum.webp'),
  eclipse: require('../../assets/lessons/3-3-25/eclipse.webp'),
  yesterday: require('../../assets/lessons/3-3-25/yesterday.webp'),
  asked: require('../../assets/lessons/3-3-25/asked.webp'),
} satisfies Record<string, ImageSource>;
type Art3325 = keyof typeof ART_3325;

const ART_341 = {
  storm: require('../../assets/lessons/3-4-1/storm.webp'),
  planting: require('../../assets/lessons/3-4-1/planting.webp'),
  tree: require('../../assets/lessons/3-4-1/tree.webp'),
  letters: require('../../assets/lessons/3-4-1/letters.webp'),
  car: require('../../assets/lessons/3-4-1/car.webp'),
} satisfies Record<string, ImageSource>;
type Art341 = keyof typeof ART_341;

const ART_342 = {
  fan: require('../../assets/lessons/3-4-2/fan.webp'),
  puppy: require('../../assets/lessons/3-4-2/puppy.webp'),
  mangoes: require('../../assets/lessons/3-4-2/mangoes.webp'),
  train: require('../../assets/lessons/3-4-2/train.webp'),
} satisfies Record<string, ImageSource>;
type Art342 = keyof typeof ART_342;

const ART_343 = {
  trophy: require('../../assets/lessons/3-4-3/trophy.webp'),
  door: require('../../assets/lessons/3-4-3/door.webp'),
  grandmother: require('../../assets/lessons/3-4-3/grandmother.webp'),
  monkey: require('../../assets/lessons/3-4-3/monkey.webp'),
  bowl: require('../../assets/lessons/3-4-3/bowl.webp'),
  baby: require('../../assets/lessons/3-4-3/baby.webp'),
} satisfies Record<string, ImageSource>;
type Art343 = keyof typeof ART_343;

const ART_344 = {
  parcel: require('../../assets/lessons/3-4-4/parcel.webp'),
  windows: require('../../assets/lessons/3-4-4/windows.webp'),
  song: require('../../assets/lessons/3-4-4/song.webp'),
  letter: require('../../assets/lessons/3-4-4/letter.webp'),
} satisfies Record<string, ImageSource>;
type Art344 = keyof typeof ART_344;

const ART_345 = {
  kites: require('../../assets/lessons/3-4-5/kites.webp'),
  kerala: require('../../assets/lessons/3-4-5/kerala.webp'),
  post: require('../../assets/lessons/3-4-5/post.webp'),
  toys: require('../../assets/lessons/3-4-5/toys.webp'),
  metro: require('../../assets/lessons/3-4-5/metro.webp'),
  tickets: require('../../assets/lessons/3-4-5/tickets.webp'),
  scaffold: require('../../assets/lessons/3-4-5/scaffold.webp'),
  library: require('../../assets/lessons/3-4-5/library.webp'),
} satisfies Record<string, ImageSource>;
type Art345 = keyof typeof ART_345;

const ART_346 = {
  fort: require('../../assets/lessons/3-4-6/fort.webp'),
  final: require('../../assets/lessons/3-4-6/final.webp'),
  prizes: require('../../assets/lessons/3-4-6/prizes.webp'),
  penicillin: require('../../assets/lessons/3-4-6/penicillin.webp'),
} satisfies Record<string, ImageSource>;
type Art346 = keyof typeof ART_346;

const ART_347 = {
  results: require('../../assets/lessons/3-4-7/results.webp'),
  park: require('../../assets/lessons/3-4-7/park.webp'),
  airport: require('../../assets/lessons/3-4-7/airport.webp'),
  cinema: require('../../assets/lessons/3-4-7/cinema.webp'),
  bridge: require('../../assets/lessons/3-4-7/bridge.webp'),
  painting: require('../../assets/lessons/3-4-7/painting.webp'),
  painted: require('../../assets/lessons/3-4-7/painted.webp'),
} satisfies Record<string, ImageSource>;
type Art347 = keyof typeof ART_347;

const ART_348 = {
  bottles: require('../../assets/lessons/3-4-8/bottles.webp'),
  medicines: require('../../assets/lessons/3-4-8/medicines.webp'),
  form: require('../../assets/lessons/3-4-8/form.webp'),
  door: require('../../assets/lessons/3-4-8/door.webp'),
  told: require('../../assets/lessons/3-4-8/told.webp'),
  letter: require('../../assets/lessons/3-4-8/letter.webp'),
  goats: require('../../assets/lessons/3-4-8/goats.webp'),
} satisfies Record<string, ImageSource>;
type Art348 = keyof typeof ART_348;

const ART_349 = {
  window: require('../../assets/lessons/3-4-9/window.webp'),
  shop: require('../../assets/lessons/3-4-9/shop.webp'),
  classroom: require('../../assets/lessons/3-4-9/classroom.webp'),
  results: require('../../assets/lessons/3-4-9/results.webp'),
  temple: require('../../assets/lessons/3-4-9/temple.webp'),
  carpets: require('../../assets/lessons/3-4-9/carpets.webp'),
  concert: require('../../assets/lessons/3-4-9/concert.webp'),
  song: require('../../assets/lessons/3-4-9/song.webp'),
} satisfies Record<string, ImageSource>;
type Art349 = keyof typeof ART_349;

const ART_3410 = {
  gate: require('../../assets/lessons/3-4-10/gate.webp'),
  form: require('../../assets/lessons/3-4-10/form.webp'),
  dishes: require('../../assets/lessons/3-4-10/dishes.webp'),
  door: require('../../assets/lessons/3-4-10/door.webp'),
  change: require('../../assets/lessons/3-4-10/change.webp'),
  cafe: require('../../assets/lessons/3-4-10/cafe.webp'),
  road: require('../../assets/lessons/3-4-10/road.webp'),
} satisfies Record<string, ImageSource>;
type Art3410 = keyof typeof ART_3410;

const ART_3411 = {
  film: require('../../assets/lessons/3-4-11/film.webp'),
  prize: require('../../assets/lessons/3-4-11/prize.webp'),
  gift: require('../../assets/lessons/3-4-11/gift.webp'),
  tourists: require('../../assets/lessons/3-4-11/tourists.webp'),
  keys: require('../../assets/lessons/3-4-11/keys.webp'),
  meera: require('../../assets/lessons/3-4-11/meera.webp'),
  children: require('../../assets/lessons/3-4-11/children.webp'),
} satisfies Record<string, ImageSource>;
type Art3411 = keyof typeof ART_3411;

const ART_3412 = {
  phone: require('../../assets/lessons/3-4-12/phone.webp'),
  bins: require('../../assets/lessons/3-4-12/bins.webp'),
  painting: require('../../assets/lessons/3-4-12/painting.webp'),
  backpack: require('../../assets/lessons/3-4-12/backpack.webp'),
} satisfies Record<string, ImageSource>;
type Art3412 = keyof typeof ART_3412;

const ART_3413 = {
  kite: require('../../assets/lessons/3-4-13/kite.webp'),
  van: require('../../assets/lessons/3-4-13/van.webp'),
  ravi: require('../../assets/lessons/3-4-13/ravi.webp'),
  rotis: require('../../assets/lessons/3-4-13/rotis.webp'),
  market: require('../../assets/lessons/3-4-13/market.webp'),
  wedding: require('../../assets/lessons/3-4-13/wedding.webp'),
} satisfies Record<string, ImageSource>;
type Art3413 = keyof typeof ART_3413;

const ART_3414 = {
  fort: require('../../assets/lessons/3-4-14/fort.webp'),
  temple: require('../../assets/lessons/3-4-14/temple.webp'),
  flood: require('../../assets/lessons/3-4-14/flood.webp'),
  comet: require('../../assets/lessons/3-4-14/comet.webp'),
  banyan: require('../../assets/lessons/3-4-14/banyan.webp'),
  shop: require('../../assets/lessons/3-4-14/shop.webp'),
  news: require('../../assets/lessons/3-4-14/news.webp'),
} satisfies Record<string, ImageSource>;
type Art3414 = keyof typeof ART_3414;

const ART_3415 = {
  shop: require('../../assets/lessons/3-4-15/shop.webp'),
  gate: require('../../assets/lessons/3-4-15/gate.webp'),
  windows: require('../../assets/lessons/3-4-15/windows.webp'),
} satisfies Record<string, ImageSource>;
type Art3415 = keyof typeof ART_3415;

const ART_3416 = {
  accident: require('../../assets/lessons/3-4-16/accident.webp'),
  wedding: require('../../assets/lessons/3-4-16/wedding.webp'),
  scooter: require('../../assets/lessons/3-4-16/scooter.webp'),
  grandmother: require('../../assets/lessons/3-4-16/grandmother.webp'),
  kurta: require('../../assets/lessons/3-4-16/kurta.webp'),
  car: require('../../assets/lessons/3-4-16/car.webp'),
} satisfies Record<string, ImageSource>;
type Art3416 = keyof typeof ART_3416;

const ART_3417 = {
  rangoli: require('../../assets/lessons/3-4-17/rangoli.webp'),
  icecream: require('../../assets/lessons/3-4-17/icecream.webp'),
  plants: require('../../assets/lessons/3-4-17/plants.webp'),
  farmer: require('../../assets/lessons/3-4-17/farmer.webp'),
} satisfies Record<string, ImageSource>;
type Art3417 = keyof typeof ART_3417;

const ART_3418 = {
  house: require('../../assets/lessons/3-4-18/house.webp'),
  aunt: require('../../assets/lessons/3-4-18/aunt.webp'),
  invitations: require('../../assets/lessons/3-4-18/invitations.webp'),
  powercut: require('../../assets/lessons/3-4-18/powercut.webp'),
  bicycle: require('../../assets/lessons/3-4-18/bicycle.webp'),
  scissors: require('../../assets/lessons/3-4-18/scissors.webp'),
} satisfies Record<string, ImageSource>;
type Art3418 = keyof typeof ART_3418;

const ART_351 = {
  ravi: require('../../assets/lessons/3-5-1/ravi.webp'),
  meena: require('../../assets/lessons/3-5-1/meena.webp'),
  grandpa: require('../../assets/lessons/3-5-1/grandpa.webp'),
  arjun: require('../../assets/lessons/3-5-1/arjun.webp'),
} satisfies Record<string, ImageSource>;
type Art351 = keyof typeof ART_351;

const ART_352 = {
  teacher: require('../../assets/lessons/3-5-2/teacher.webp'),
  ravi: require('../../assets/lessons/3-5-2/ravi.webp'),
  asha: require('../../assets/lessons/3-5-2/asha.webp'),
  market: require('../../assets/lessons/3-5-2/market.webp'),
  clock: require('../../assets/lessons/3-5-2/clock.webp'),
} satisfies Record<string, ImageSource>;
type Art352 = keyof typeof ART_352;

const ART_353 = {
  doctor: require('../../assets/lessons/3-5-3/doctor.webp'),
  meeraSaid: require('../../assets/lessons/3-5-3/meera-said.webp'),
  meeraTold: require('../../assets/lessons/3-5-3/meera-told.webp'),
  guard: require('../../assets/lessons/3-5-3/guard.webp'),
  principal: require('../../assets/lessons/3-5-3/principal.webp'),
  asha: require('../../assets/lessons/3-5-3/asha.webp'),
  soup: require('../../assets/lessons/3-5-3/soup.webp'),
  vase: require('../../assets/lessons/3-5-3/vase.webp'),
} satisfies Record<string, ImageSource>;
type Art353 = keyof typeof ART_353;

const ART_354 = {
  asha: require('../../assets/lessons/3-5-4/asha.webp'),
  ravi: require('../../assets/lessons/3-5-4/ravi.webp'),
  meena: require('../../assets/lessons/3-5-4/meena.webp'),
  dad: require('../../assets/lessons/3-5-4/dad.webp'),
  coach: require('../../assets/lessons/3-5-4/coach.webp'),
  grandma: require('../../assets/lessons/3-5-4/grandma.webp'),
} satisfies Record<string, ImageSource>;
type Art354 = keyof typeof ART_354;

const ART_355 = {
  meena: require('../../assets/lessons/3-5-5/meena.webp'),
  ravi: require('../../assets/lessons/3-5-5/ravi.webp'),
  asha: require('../../assets/lessons/3-5-5/asha.webp'),
} satisfies Record<string, ImageSource>;
type Art355 = keyof typeof ART_355;

const ART_356 = {
  ravi: require('../../assets/lessons/3-5-6/ravi.webp'),
  meena: require('../../assets/lessons/3-5-6/meena.webp'),
  dad: require('../../assets/lessons/3-5-6/dad.webp'),
  asha: require('../../assets/lessons/3-5-6/asha.webp'),
  lunch: require('../../assets/lessons/3-5-6/lunch.webp'),
} satisfies Record<string, ImageSource>;
type Art356 = keyof typeof ART_356;

const ART_357 = {
  asha: require('../../assets/lessons/3-5-7/asha.webp'),
  mum: require('../../assets/lessons/3-5-7/mum.webp'),
  ravi: require('../../assets/lessons/3-5-7/ravi.webp'),
  meena: require('../../assets/lessons/3-5-7/meena.webp'),
  dad: require('../../assets/lessons/3-5-7/dad.webp'),
} satisfies Record<string, ImageSource>;
type Art357 = keyof typeof ART_357;

const ART_358 = {
  leela: require('../../assets/lessons/3-5-8/leela.webp'),
  ravi: require('../../assets/lessons/3-5-8/ravi.webp'),
} satisfies Record<string, ImageSource>;
type Art358 = keyof typeof ART_358;

const ART_359 = {
  mum: require('../../assets/lessons/3-5-9/mum.webp'),
  teacher: require('../../assets/lessons/3-5-9/teacher.webp'),
  ravi: require('../../assets/lessons/3-5-9/ravi.webp'),
  asha: require('../../assets/lessons/3-5-9/asha.webp'),
} satisfies Record<string, ImageSource>;
type Art359 = keyof typeof ART_359;

const ART_3510 = {
  tourist: require('../../assets/lessons/3-5-10/tourist.webp'),
  inspector: require('../../assets/lessons/3-5-10/inspector.webp'),
} satisfies Record<string, ImageSource>;
type Art3510 = keyof typeof ART_3510;

const ART_3511 = {
  coach: require('../../assets/lessons/3-5-11/coach.webp'),
  mum: require('../../assets/lessons/3-5-11/mum.webp'),
  teacher: require('../../assets/lessons/3-5-11/teacher.webp'),
  dad: require('../../assets/lessons/3-5-11/dad.webp'),
  shout: require('../../assets/lessons/3-5-11/shout.webp'),
  guard: require('../../assets/lessons/3-5-11/guard.webp'),
} satisfies Record<string, ImageSource>;
type Art3511 = keyof typeof ART_3511;

const ART_3512 = {
  asha: require('../../assets/lessons/3-5-12/asha.webp'),
  neighbour: require('../../assets/lessons/3-5-12/neighbour.webp'),
  librarian: require('../../assets/lessons/3-5-12/librarian.webp'),
  milk: require('../../assets/lessons/3-5-12/milk.webp'),
  music: require('../../assets/lessons/3-5-12/music.webp'),
} satisfies Record<string, ImageSource>;
type Art3512 = keyof typeof ART_3512;

const ART_3513 = {
  doctor: require('../../assets/lessons/3-5-13/doctor.webp'),
  teacher: require('../../assets/lessons/3-5-13/teacher.webp'),
  dad: require('../../assets/lessons/3-5-13/dad.webp'),
  beach: require('../../assets/lessons/3-5-13/beach.webp'),
  asha: require('../../assets/lessons/3-5-13/asha.webp'),
} satisfies Record<string, ImageSource>;
type Art3513 = keyof typeof ART_3513;

const ART_3514 = {
  officer: require('../../assets/lessons/3-5-14/officer.webp'),
  lifeguard: require('../../assets/lessons/3-5-14/lifeguard.webp'),
  lunchbox: require('../../assets/lessons/3-5-14/lunchbox.webp'),
} satisfies Record<string, ImageSource>;
type Art3514 = keyof typeof ART_3514;

const ART_3515 = {
  asha: require('../../assets/lessons/3-5-15/asha.webp'),
  ravi: require('../../assets/lessons/3-5-15/ravi.webp'),
  leela: require('../../assets/lessons/3-5-15/leela.webp'),
  meena: require('../../assets/lessons/3-5-15/meena.webp'),
  dad: require('../../assets/lessons/3-5-15/dad.webp'),
  kiran: require('../../assets/lessons/3-5-15/kiran.webp'),
} satisfies Record<string, ImageSource>;
type Art3515 = keyof typeof ART_3515;

const ART_3516 = {
  grandpa: require('../../assets/lessons/3-5-16/grandpa.webp'),
  friends: require('../../assets/lessons/3-5-16/friends.webp'),
  diwali: require('../../assets/lessons/3-5-16/diwali.webp'),
  leela: require('../../assets/lessons/3-5-16/leela.webp'),
  ravi: require('../../assets/lessons/3-5-16/ravi.webp'),
  principal: require('../../assets/lessons/3-5-16/principal.webp'),
  host: require('../../assets/lessons/3-5-16/host.webp'),
} satisfies Record<string, ImageSource>;
type Art3516 = keyof typeof ART_3516;

const ART_3517 = {
  nisha: require('../../assets/lessons/3-5-17/nisha.webp'),
} satisfies Record<string, ImageSource>;
type Art3517 = keyof typeof ART_3517;

const ART_3518 = {
  teacher: require('../../assets/lessons/3-5-18/teacher.webp'),
  grandpa: require('../../assets/lessons/3-5-18/grandpa.webp'),
  heart: require('../../assets/lessons/3-5-18/heart.webp'),
  proverb: require('../../assets/lessons/3-5-18/proverb.webp'),
} satisfies Record<string, ImageSource>;
type Art3518 = keyof typeof ART_3518;

const ART_3519 = {
  bus: require('../../assets/lessons/3-5-19/bus.webp'),
  weather: require('../../assets/lessons/3-5-19/weather.webp'),
  phone: require('../../assets/lessons/3-5-19/phone.webp'),
  station: require('../../assets/lessons/3-5-19/station.webp'),
  meena: require('../../assets/lessons/3-5-19/meena.webp'),
} satisfies Record<string, ImageSource>;
type Art3519 = keyof typeof ART_3519;

const ART_3520 = {
  anil: require('../../assets/lessons/3-5-20/anil.webp'),
  riya: require('../../assets/lessons/3-5-20/riya.webp'),
} satisfies Record<string, ImageSource>;
type Art3520 = keyof typeof ART_3520;

const ART_3521 = {
  neha: require('../../assets/lessons/3-5-21/neha.webp'),
  vikram: require('../../assets/lessons/3-5-21/vikram.webp'),
  stranger: require('../../assets/lessons/3-5-21/stranger.webp'),
  sunil: require('../../assets/lessons/3-5-21/sunil.webp'),
  mira: require('../../assets/lessons/3-5-21/mira.webp'),
  farah: require('../../assets/lessons/3-5-21/farah.webp'),
  driver: require('../../assets/lessons/3-5-21/driver.webp'),
} satisfies Record<string, ImageSource>;
type Art3521 = keyof typeof ART_3521;

const ART_411 = {
  kitten: require('../../assets/lessons/4-1-1/kitten.webp'),
  bus: require('../../assets/lessons/4-1-1/bus.webp'),
  temple: require('../../assets/lessons/4-1-1/temple.webp'),
  market: require('../../assets/lessons/4-1-1/market.webp'),
  storm: require('../../assets/lessons/4-1-1/storm.webp'),
} satisfies Record<string, ImageSource>;
type Art411 = keyof typeof ART_411;

const ART_412 = {
  atstop: require('../../assets/lessons/4-1-2/atstop.webp'),
  door: require('../../assets/lessons/4-1-2/door.webp'),
  eggs: require('../../assets/lessons/4-1-2/eggs.webp'),
  poster: require('../../assets/lessons/4-1-2/poster.webp'),
  inbox: require('../../assets/lessons/4-1-2/inbox.webp'),
  onbox: require('../../assets/lessons/4-1-2/onbox.webp'),
} satisfies Record<string, ImageSource>;
type Art412 = keyof typeof ART_412;

const ART_413 = {
  lamp: require('../../assets/lessons/4-1-3/lamp.webp'),
  dog: require('../../assets/lessons/4-1-3/dog.webp'),
  freeze: require('../../assets/lessons/4-1-3/freeze.webp'),
} satisfies Record<string, ImageSource>;
type Art413 = keyof typeof ART_413;

const ART_414 = {
  magic: require('../../assets/lessons/4-1-4/magic.webp'),
  dinner: require('../../assets/lessons/4-1-4/dinner.webp'),
  dusk: require('../../assets/lessons/4-1-4/dusk.webp'),
  birthday: require('../../assets/lessons/4-1-4/birthday.webp'),
  built: require('../../assets/lessons/4-1-4/built.webp'),
  yoga: require('../../assets/lessons/4-1-4/yoga.webp'),
} satisfies Record<string, ImageSource>;
type Art414 = keyof typeof ART_414;

const ART_415 = {
  goat: require('../../assets/lessons/4-1-5/goat.webp'),
  wave: require('../../assets/lessons/4-1-5/wave.webp'),
  tollto: require('../../assets/lessons/4-1-5/tollto.webp'),
  tolltowards: require('../../assets/lessons/4-1-5/tolltowards.webp'),
  kabir: require('../../assets/lessons/4-1-5/kabir.webp'),
  monkey: require('../../assets/lessons/4-1-5/monkey.webp'),
  guide: require('../../assets/lessons/4-1-5/guide.webp'),
  puppy: require('../../assets/lessons/4-1-5/puppy.webp'),
  road: require('../../assets/lessons/4-1-5/road.webp'),
  birds: require('../../assets/lessons/4-1-5/birds.webp'),
} satisfies Record<string, ImageSource>;
type Art415 = keyof typeof ART_415;

const ART_416 = {
  squirrel: require('../../assets/lessons/4-1-6/squirrel.webp'),
  rowing: require('../../assets/lessons/4-1-6/rowing.webp'),
  cows: require('../../assets/lessons/4-1-6/cows.webp'),
  forest: require('../../assets/lessons/4-1-6/forest.webp'),
} satisfies Record<string, ImageSource>;
type Art416 = keyof typeof ART_416;

const ART_417 = {
  oranges: require('../../assets/lessons/4-1-7/oranges.webp'),
  shillong: require('../../assets/lessons/4-1-7/shillong.webp'),
  letter: require('../../assets/lessons/4-1-7/letter.webp'),
  neighbour: require('../../assets/lessons/4-1-7/neighbour.webp'),
  teak: require('../../assets/lessons/4-1-7/teak.webp'),
  basket: require('../../assets/lessons/4-1-7/basket.webp'),
  paper: require('../../assets/lessons/4-1-7/paper.webp'),
  tin: require('../../assets/lessons/4-1-7/tin.webp'),
} satisfies Record<string, ImageSource>;
type Art417 = keyof typeof ART_417;

const ART_418 = {
  guwahati: require('../../assets/lessons/4-1-8/guwahati.webp'),
  ferry: require('../../assets/lessons/4-1-8/ferry.webp'),
  frog: require('../../assets/lessons/4-1-8/frog.webp'),
  cat: require('../../assets/lessons/4-1-8/cat.webp'),
  station: require('../../assets/lessons/4-1-8/station.webp'),
  jaipur: require('../../assets/lessons/4-1-8/jaipur.webp'),
  hotel: require('../../assets/lessons/4-1-8/hotel.webp'),
  shimla: require('../../assets/lessons/4-1-8/shimla.webp'),
  summit: require('../../assets/lessons/4-1-8/summit.webp'),
  delhi: require('../../assets/lessons/4-1-8/delhi.webp'),
} satisfies Record<string, ImageSource>;
type Art418 = keyof typeof ART_418;

const ART_419 = {
  airport: require('../../assets/lessons/4-1-9/airport.webp'),
  hostel: require('../../assets/lessons/4-1-9/hostel.webp'),
  metro: require('../../assets/lessons/4-1-9/metro.webp'),
  bakery: require('../../assets/lessons/4-1-9/bakery.webp'),
  matches: require('../../assets/lessons/4-1-9/matches.webp'),
  within: require('../../assets/lessons/4-1-9/within.webp'),
  drive: require('../../assets/lessons/4-1-9/drive.webp'),
  beach: require('../../assets/lessons/4-1-9/beach.webp'),
} satisfies Record<string, ImageSource>;
type Art419 = keyof typeof ART_419;

const ART_4110 = {
  drive: require('../../assets/lessons/4-1-10/drive.webp'),
  cricket: require('../../assets/lessons/4-1-10/cricket.webp'),
  wedding: require('../../assets/lessons/4-1-10/wedding.webp'),
  violin: require('../../assets/lessons/4-1-10/violin.webp'),
  goaweek: require('../../assets/lessons/4-1-10/goaweek.webp'),
  goaholiday: require('../../assets/lessons/4-1-10/goaholiday.webp'),
  museum: require('../../assets/lessons/4-1-10/museum.webp'),
  weekend: require('../../assets/lessons/4-1-10/weekend.webp'),
} satisfies Record<string, ImageSource>;
type Art4110 = keyof typeof ART_4110;

const ART_4111 = {
  badlight: require('../../assets/lessons/4-1-11/badlight.webp'),
  heatwave: require('../../assets/lessons/4-1-11/heatwave.webp'),
  floods: require('../../assets/lessons/4-1-11/floods.webp'),
  train: require('../../assets/lessons/4-1-11/train.webp'),
  thanks: require('../../assets/lessons/4-1-11/thanks.webp'),
  curiosity: require('../../assets/lessons/4-1-11/curiosity.webp'),
  backpain: require('../../assets/lessons/4-1-11/backpain.webp'),
  joy: require('../../assets/lessons/4-1-11/joy.webp'),
} satisfies Record<string, ImageSource>;
type Art4111 = keyof typeof ART_4111;

const ART_4112 = {
  swim: require('../../assets/lessons/4-1-12/swim.webp'),
  walk: require('../../assets/lessons/4-1-12/walk.webp'),
  dhaba: require('../../assets/lessons/4-1-12/dhaba.webp'),
  interview: require('../../assets/lessons/4-1-12/interview.webp'),
  brush: require('../../assets/lessons/4-1-12/brush.webp'),
  cake: require('../../assets/lessons/4-1-12/cake.webp'),
  shop: require('../../assets/lessons/4-1-12/shop.webp'),
  bread: require('../../assets/lessons/4-1-12/bread.webp'),
  bakery: require('../../assets/lessons/4-1-12/bakery.webp'),
} satisfies Record<string, ImageSource>;
type Art4112 = keyof typeof ART_4112;

const ART_4113 = {
  nurse: require('../../assets/lessons/4-1-13/nurse.webp'),
  ravi: require('../../assets/lessons/4-1-13/ravi.webp'),
  shopkeeper: require('../../assets/lessons/4-1-13/shopkeeper.webp'),
  ladder: require('../../assets/lessons/4-1-13/ladder.webp'),
  hurry: require('../../assets/lessons/4-1-13/hurry.webp'),
  silence: require('../../assets/lessons/4-1-13/silence.webp'),
  whisper: require('../../assets/lessons/4-1-13/whisper.webp'),
  pairs: require('../../assets/lessons/4-1-13/pairs.webp'),
} satisfies Record<string, ImageSource>;
type Art4113 = keyof typeof ART_4113;

const ART_4114 = {
  bus: require('../../assets/lessons/4-1-14/bus.webp'),
  train: require('../../assets/lessons/4-1-14/train.webp'),
  email: require('../../assets/lessons/4-1-14/email.webp'),
  post: require('../../assets/lessons/4-1-14/post.webp'),
  village: require('../../assets/lessons/4-1-14/village.webp'),
  scissors: require('../../assets/lessons/4-1-14/scissors.webp'),
  coconut: require('../../assets/lessons/4-1-14/coconut.webp'),
  ink: require('../../assets/lessons/4-1-14/ink.webp'),
  tamil: require('../../assets/lessons/4-1-14/tamil.webp'),
} satisfies Record<string, ImageSource>;
type Art4114 = keyof typeof ART_4114;

const ART_4115 = {
  mural: require('../../assets/lessons/4-1-15/mural.webp'),
  bird: require('../../assets/lessons/4-1-15/bird.webp'),
  mayor: require('../../assets/lessons/4-1-15/mayor.webp'),
  cyclone: require('../../assets/lessons/4-1-15/cyclone.webp'),
  guide: require('../../assets/lessons/4-1-15/guide.webp'),
  song: require('../../assets/lessons/4-1-15/song.webp'),
  painting: require('../../assets/lessons/4-1-15/painting.webp'),
  priya: require('../../assets/lessons/4-1-15/priya.webp'),
} satisfies Record<string, ImageSource>;
type Art4115 = keyof typeof ART_4115;

const ART_4116 = {
  suitcase: require('../../assets/lessons/4-1-16/suitcase.webp'),
  jetty: require('../../assets/lessons/4-1-16/jetty.webp'),
  shelter: require('../../assets/lessons/4-1-16/shelter.webp'),
  page: require('../../assets/lessons/4-1-16/page.webp'),
  captain: require('../../assets/lessons/4-1-16/captain.webp'),
  principal: require('../../assets/lessons/4-1-16/principal.webp'),
  choir: require('../../assets/lessons/4-1-16/choir.webp'),
  balcony: require('../../assets/lessons/4-1-16/balcony.webp'),
  coffee: require('../../assets/lessons/4-1-16/coffee.webp'),
} satisfies Record<string, ImageSource>;
type Art4116 = keyof typeof ART_4116;

const ART_4117 = {
  laugh: require('../../assets/lessons/4-1-17/laugh.webp'),
  pear: require('../../assets/lessons/4-1-17/pear.webp'),
  brothers: require('../../assets/lessons/4-1-17/brothers.webp'),
  pilot: require('../../assets/lessons/4-1-17/pilot.webp'),
  waiter: require('../../assets/lessons/4-1-17/waiter.webp'),
  plates: require('../../assets/lessons/4-1-17/plates.webp'),
  mountains: require('../../assets/lessons/4-1-17/mountains.webp'),
} satisfies Record<string, ImageSource>;
type Art4117 = keyof typeof ART_4117;

const ART_4118 = {
  party: require('../../assets/lessons/4-1-18/party.webp'),
  shop: require('../../assets/lessons/4-1-18/shop.webp'),
  password: require('../../assets/lessons/4-1-18/password.webp'),
  rain: require('../../assets/lessons/4-1-18/rain.webp'),
  sitar: require('../../assets/lessons/4-1-18/sitar.webp'),
  languages: require('../../assets/lessons/4-1-18/languages.webp'),
  rafting: require('../../assets/lessons/4-1-18/rafting.webp'),
  ticket: require('../../assets/lessons/4-1-18/ticket.webp'),
} satisfies Record<string, ImageSource>;
type Art4118 = keyof typeof ART_4118;

const ART_4119 = {
  vote: require('../../assets/lessons/4-1-19/vote.webp'),
  protest: require('../../assets/lessons/4-1-19/protest.webp'),
  for: require('../../assets/lessons/4-1-19/for.webp'),
  against: require('../../assets/lessons/4-1-19/against.webp'),
  judges: require('../../assets/lessons/4-1-19/judges.webp'),
  family: require('../../assets/lessons/4-1-19/family.webp'),
  drizzle: require('../../assets/lessons/4-1-19/drizzle.webp'),
  race: require('../../assets/lessons/4-1-19/race.webp'),
} satisfies Record<string, ImageSource>;
type Art4119 = keyof typeof ART_4119;

const ART_4120 = {
  film: require('../../assets/lessons/4-1-20/film.webp'),
  bicycle: require('../../assets/lessons/4-1-20/bicycle.webp'),
  poem: require('../../assets/lessons/4-1-20/poem.webp'),
  lecture: require('../../assets/lessons/4-1-20/lecture.webp'),
  school: require('../../assets/lessons/4-1-20/school.webp'),
  fees: require('../../assets/lessons/4-1-20/fees.webp'),
  samosas: require('../../assets/lessons/4-1-20/samosas.webp'),
  forecast: require('../../assets/lessons/4-1-20/forecast.webp'),
} satisfies Record<string, ImageSource>;
type Art4120 = keyof typeof ART_4120;

const ART_4121 = {
  letter: require('../../assets/lessons/4-1-21/letter.webp'),
  cat: require('../../assets/lessons/4-1-21/cat.webp'),
  balcony: require('../../assets/lessons/4-1-21/balcony.webp'),
} satisfies Record<string, ImageSource>;
type Art4121 = keyof typeof ART_4121;

const ART_4122 = {
  ducklings: require('../../assets/lessons/4-1-22/ducklings.webp'),
  lizard: require('../../assets/lessons/4-1-22/lizard.webp'),
  reply: require('../../assets/lessons/4-1-22/reply.webp'),
  car: require('../../assets/lessons/4-1-22/car.webp'),
  altar: require('../../assets/lessons/4-1-22/altar.webp'),
  basket: require('../../assets/lessons/4-1-22/basket.webp'),
} satisfies Record<string, ImageSource>;
type Art4122 = keyof typeof ART_4122;

const ART_4123 = {
  cinema: require('../../assets/lessons/4-1-23/cinema.webp'),
  rice: require('../../assets/lessons/4-1-23/rice.webp'),
  busstop: require('../../assets/lessons/4-1-23/busstop.webp'),
  goats: require('../../assets/lessons/4-1-23/goats.webp'),
  fridge: require('../../assets/lessons/4-1-23/fridge.webp'),
  medal: require('../../assets/lessons/4-1-23/medal.webp'),
  crane: require('../../assets/lessons/4-1-23/crane.webp'),
  traffic: require('../../assets/lessons/4-1-23/traffic.webp'),
} satisfies Record<string, ImageSource>;
type Art4123 = keyof typeof ART_4123;

const ART_4124 = {
  parrot: require('../../assets/lessons/4-1-24/parrot.webp'),
  swim: require('../../assets/lessons/4-1-24/swim.webp'),
  bench: require('../../assets/lessons/4-1-24/bench.webp'),
  hill: require('../../assets/lessons/4-1-24/hill.webp'),
} satisfies Record<string, ImageSource>;
type Art4124 = keyof typeof ART_4124;

const ART_4125 = {
  flat: require('../../assets/lessons/4-1-25/flat.webp'),
  bench: require('../../assets/lessons/4-1-25/bench.webp'),
  dog: require('../../assets/lessons/4-1-25/dog.webp'),
  idea: require('../../assets/lessons/4-1-25/idea.webp'),
  pens: require('../../assets/lessons/4-1-25/pens.webp'),
  chair: require('../../assets/lessons/4-1-25/chair.webp'),
  house: require('../../assets/lessons/4-1-25/house.webp'),
} satisfies Record<string, ImageSource>;
type Art4125 = keyof typeof ART_4125;

const ART_4126 = {
  market: require('../../assets/lessons/4-1-26/market.webp'),
  jam: require('../../assets/lessons/4-1-26/jam.webp'),
  teacher: require('../../assets/lessons/4-1-26/teacher.webp'),
  hook: require('../../assets/lessons/4-1-26/hook.webp'),
  report: require('../../assets/lessons/4-1-26/report.webp'),
  school: require('../../assets/lessons/4-1-26/school.webp'),
} satisfies Record<string, ImageSource>;
type Art4126 = keyof typeof ART_4126;

const ART_4127 = {
  rocking: require('../../assets/lessons/4-1-27/rocking.webp'),
  plain: require('../../assets/lessons/4-1-27/plain.webp'),
  curtain: require('../../assets/lessons/4-1-27/curtain.webp'),
  puppy: require('../../assets/lessons/4-1-27/puppy.webp'),
  model: require('../../assets/lessons/4-1-27/model.webp'),
  sofa: require('../../assets/lessons/4-1-27/sofa.webp'),
} satisfies Record<string, ImageSource>;
type Art4127 = keyof typeof ART_4127;

const ART_4128 = {
  boxes: require('../../assets/lessons/4-1-28/boxes.webp'),
  drama: require('../../assets/lessons/4-1-28/drama.webp'),
  zoo: require('../../assets/lessons/4-1-28/zoo.webp'),
  cousins: require('../../assets/lessons/4-1-28/cousins.webp'),
  alarm: require('../../assets/lessons/4-1-28/alarm.webp'),
  sharing: require('../../assets/lessons/4-1-28/sharing.webp'),
  party: require('../../assets/lessons/4-1-28/party.webp'),
  bus: require('../../assets/lessons/4-1-28/bus.webp'),
} satisfies Record<string, ImageSource>;
type Art4128 = keyof typeof ART_4128;

const ART_4129 = {
  milk: require('../../assets/lessons/4-1-29/milk.webp'),
  library: require('../../assets/lessons/4-1-29/library.webp'),
  volcano: require('../../assets/lessons/4-1-29/volcano.webp'),
  bags: require('../../assets/lessons/4-1-29/bags.webp'),
  taj: require('../../assets/lessons/4-1-29/taj.webp'),
  puzzles: require('../../assets/lessons/4-1-29/puzzles.webp'),
} satisfies Record<string, ImageSource>;
type Art4129 = keyof typeof ART_4129;

const ART_4130 = {
  umbrella: require('../../assets/lessons/4-1-30/umbrella.webp'),
  job: require('../../assets/lessons/4-1-30/job.webp'),
  meena: require('../../assets/lessons/4-1-30/meena.webp'),
  grandma: require('../../assets/lessons/4-1-30/grandma.webp'),
  kavya: require('../../assets/lessons/4-1-30/kavya.webp'),
  puppy: require('../../assets/lessons/4-1-30/puppy.webp'),
  thinkof: require('../../assets/lessons/4-1-30/thinkof.webp'),
  thinkabout: require('../../assets/lessons/4-1-30/thinkabout.webp'),
} satisfies Record<string, ImageSource>;
type Art4130 = keyof typeof ART_4130;

const ART_4131 = {
  powercut: require('../../assets/lessons/4-1-31/powercut.webp'),
  mangoes: require('../../assets/lessons/4-1-31/mangoes.webp'),
  riya: require('../../assets/lessons/4-1-31/riya.webp'),
  shed: require('../../assets/lessons/4-1-31/shed.webp'),
  neighbours: require('../../assets/lessons/4-1-31/neighbours.webp'),
} satisfies Record<string, ImageSource>;
type Art4131 = keyof typeof ART_4131;

const ART_4132 = {
  bridge: require('../../assets/lessons/4-1-32/bridge.webp'),
  kitten: require('../../assets/lessons/4-1-32/kitten.webp'),
  canal: require('../../assets/lessons/4-1-32/canal.webp'),
} satisfies Record<string, ImageSource>;
type Art4132 = keyof typeof ART_4132;

const ART_4133 = {
  fireworks: require('../../assets/lessons/4-1-33/fireworks.webp'),
  cricket: require('../../assets/lessons/4-1-33/cricket.webp'),
  library: require('../../assets/lessons/4-1-33/library.webp'),
  queue: require('../../assets/lessons/4-1-33/queue.webp'),
  asleep: require('../../assets/lessons/4-1-33/asleep.webp'),
  film: require('../../assets/lessons/4-1-33/film.webp'),
  cold: require('../../assets/lessons/4-1-33/cold.webp'),
} satisfies Record<string, ImageSource>;
type Art4133 = keyof typeof ART_4133;

const ART_4134 = {
  dinner: require('../../assets/lessons/4-1-34/dinner.webp'),
  twins: require('../../assets/lessons/4-1-34/twins.webp'),
  group: require('../../assets/lessons/4-1-34/group.webp'),
  car: require('../../assets/lessons/4-1-34/car.webp'),
  bus: require('../../assets/lessons/4-1-34/bus.webp'),
  train: require('../../assets/lessons/4-1-34/train.webp'),
  snacks: require('../../assets/lessons/4-1-34/snacks.webp'),
  theend: require('../../assets/lessons/4-1-34/theend.webp'),
  bookboy: require('../../assets/lessons/4-1-34/bookboy.webp'),
  bookgirl: require('../../assets/lessons/4-1-34/bookgirl.webp'),
} satisfies Record<string, ImageSource>;
type Art4134 = keyof typeof ART_4134;

const ART_4135 = {
  toolkit: require('../../assets/lessons/4-1-35/toolkit.webp'),
  house: require('../../assets/lessons/4-1-35/house.webp'),
  heat: require('../../assets/lessons/4-1-35/heat.webp'),
  senior: require('../../assets/lessons/4-1-35/senior.webp'),
  walking: require('../../assets/lessons/4-1-35/walking.webp'),
  married: require('../../assets/lessons/4-1-35/married.webp'),
  opinion: require('../../assets/lessons/4-1-35/opinion.webp'),
} satisfies Record<string, ImageSource>;
type Art4135 = keyof typeof ART_4135;

const ART_421 = {
  trek: require('../../assets/lessons/4-2-1/trek.webp'),
  dosa: require('../../assets/lessons/4-2-1/dosa.webp'),
  results: require('../../assets/lessons/4-2-1/results.webp'),
} satisfies Record<string, ImageSource>;
type Art421 = keyof typeof ART_421;

const ART_422 = {
  fan: require('../../assets/lessons/4-2-2/fan.webp'),
  grandpa: require('../../assets/lessons/4-2-2/grandpa.webp'),
} satisfies Record<string, ImageSource>;
type Art422 = keyof typeof ART_422;

const ART_423 = {
  veena: require('../../assets/lessons/4-2-3/veena.webp'),
  flat: require('../../assets/lessons/4-2-3/flat.webp'),
  monsoon: require('../../assets/lessons/4-2-3/monsoon.webp'),
  door: require('../../assets/lessons/4-2-3/door.webp'),
  packing: require('../../assets/lessons/4-2-3/packing.webp'),
} satisfies Record<string, ImageSource>;
type Art423 = keyof typeof ART_423;

const ART_424 = {
  test: require('../../assets/lessons/4-2-4/test.webp'),
  spicy: require('../../assets/lessons/4-2-4/spicy.webp'),
  spelling: require('../../assets/lessons/4-2-4/spelling.webp'),
  station: require('../../assets/lessons/4-2-4/station.webp'),
  parcel: require('../../assets/lessons/4-2-4/parcel.webp'),
} satisfies Record<string, ImageSource>;
type Art424 = keyof typeof ART_424;

const ART_425 = {
  juice: require('../../assets/lessons/4-2-5/juice.webp'),
  ferry: require('../../assets/lessons/4-2-5/ferry.webp'),
  paint: require('../../assets/lessons/4-2-5/paint.webp'),
} satisfies Record<string, ImageSource>;
type Art425 = keyof typeof ART_425;

const ART_426 = {
  film: require('../../assets/lessons/4-2-6/film.webp'),
  kiosk: require('../../assets/lessons/4-2-6/kiosk.webp'),
  meena: require('../../assets/lessons/4-2-6/meena.webp'),
} satisfies Record<string, ImageSource>;
type Art426 = keyof typeof ART_426;

const ART_427 = {
  farmer: require('../../assets/lessons/4-2-7/farmer.webp'),
  travellers: require('../../assets/lessons/4-2-7/travellers.webp'),
  letters: require('../../assets/lessons/4-2-7/letters.webp'),
  lake: require('../../assets/lessons/4-2-7/lake.webp'),
} satisfies Record<string, ImageSource>;
type Art427 = keyof typeof ART_427;

const ART_428 = {
  lassi: require('../../assets/lessons/4-2-8/lassi.webp'),
  detour: require('../../assets/lessons/4-2-8/detour.webp'),
  umbrella: require('../../assets/lessons/4-2-8/umbrella.webp'),
  lamps: require('../../assets/lessons/4-2-8/lamps.webp'),
  fever: require('../../assets/lessons/4-2-8/fever.webp'),
} satisfies Record<string, ImageSource>;
type Art428 = keyof typeof ART_428;

const ART_429 = {
  puzzle: require('../../assets/lessons/4-2-9/puzzle.webp'),
  chess: require('../../assets/lessons/4-2-9/chess.webp'),
  shop: require('../../assets/lessons/4-2-9/shop.webp'),
  biryani: require('../../assets/lessons/4-2-9/biryani.webp'),
  icy: require('../../assets/lessons/4-2-9/icy.webp'),
} satisfies Record<string, ImageSource>;
type Art429 = keyof typeof ART_429;

const ART_4210 = {
  game: require('../../assets/lessons/4-2-10/game.webp'),
  hurry: require('../../assets/lessons/4-2-10/hurry.webp'),
  cold: require('../../assets/lessons/4-2-10/cold.webp'),
  escalator: require('../../assets/lessons/4-2-10/escalator.webp'),
} satisfies Record<string, ImageSource>;
type Art4210 = keyof typeof ART_4210;

const ART_4211 = {
  baby: require('../../assets/lessons/4-2-11/baby.webp'),
  gloves: require('../../assets/lessons/4-2-11/gloves.webp'),
  ferry: require('../../assets/lessons/4-2-11/ferry.webp'),
  late: require('../../assets/lessons/4-2-11/late.webp'),
} satisfies Record<string, ImageSource>;
type Art4211 = keyof typeof ART_4211;

const ART_4212 = {
  shop: require('../../assets/lessons/4-2-12/shop.webp'),
  rain: require('../../assets/lessons/4-2-12/rain.webp'),
  nani: require('../../assets/lessons/4-2-12/nani.webp'),
  tea: require('../../assets/lessons/4-2-12/tea.webp'),
  film: require('../../assets/lessons/4-2-12/film.webp'),
} satisfies Record<string, ImageSource>;
type Art4212 = keyof typeof ART_4212;

const ART_4213 = {
  midnight: require('../../assets/lessons/4-2-13/midnight.webp'),
  cold: require('../../assets/lessons/4-2-13/cold.webp'),
  ferry: require('../../assets/lessons/4-2-13/ferry.webp'),
  cycling: require('../../assets/lessons/4-2-13/cycling.webp'),
} satisfies Record<string, ImageSource>;
type Art4213 = keyof typeof ART_4213;

const ART_4214 = {
  gate: require('../../assets/lessons/4-2-14/gate.webp'),
  ladder: require('../../assets/lessons/4-2-14/ladder.webp'),
  books: require('../../assets/lessons/4-2-14/books.webp'),
  cooking: require('../../assets/lessons/4-2-14/cooking.webp'),
  rice: require('../../assets/lessons/4-2-14/rice.webp'),
  drinks: require('../../assets/lessons/4-2-14/drinks.webp'),
} satisfies Record<string, ImageSource>;
type Art4214 = keyof typeof ART_4214;

const ART_4215 = {
  chemist: require('../../assets/lessons/4-2-15/chemist.webp'),
  kite: require('../../assets/lessons/4-2-15/kite.webp'),
  paint: require('../../assets/lessons/4-2-15/paint.webp'),
} satisfies Record<string, ImageSource>;
type Art4215 = keyof typeof ART_4215;

const ART_4216 = {
  goldfish: require('../../assets/lessons/4-2-16/goldfish.webp'),
  station: require('../../assets/lessons/4-2-16/station.webp'),
  birthday: require('../../assets/lessons/4-2-16/birthday.webp'),
  house: require('../../assets/lessons/4-2-16/house.webp'),
  met: require('../../assets/lessons/4-2-16/met.webp'),
  walk: require('../../assets/lessons/4-2-16/walk.webp'),
  bus: require('../../assets/lessons/4-2-16/bus.webp'),
} satisfies Record<string, ImageSource>;
type Art4216 = keyof typeof ART_4216;

const ART_4217 = {
  hall: require('../../assets/lessons/4-2-17/hall.webp'),
  dark: require('../../assets/lessons/4-2-17/dark.webp'),
  keys: require('../../assets/lessons/4-2-17/keys.webp'),
  phone: require('../../assets/lessons/4-2-17/phone.webp'),
  curtain: require('../../assets/lessons/4-2-17/curtain.webp'),
  fold: require('../../assets/lessons/4-2-17/fold.webp'),
  coach: require('../../assets/lessons/4-2-17/coach.webp'),
} satisfies Record<string, ImageSource>;
type Art4217 = keyof typeof ART_4217;

const ART_4218 = {
  spinach: require('../../assets/lessons/4-2-18/spinach.webp'),
  geyser: require('../../assets/lessons/4-2-18/geyser.webp'),
  diyas: require('../../assets/lessons/4-2-18/diyas.webp'),
  walk: require('../../assets/lessons/4-2-18/walk.webp'),
  homework: require('../../assets/lessons/4-2-18/homework.webp'),
  ate: require('../../assets/lessons/4-2-18/ate.webp'),
  left: require('../../assets/lessons/4-2-18/left.webp'),
} satisfies Record<string, ImageSource>;
type Art4218 = keyof typeof ART_4218;

const ART_4219 = {
  milk: require('../../assets/lessons/4-2-19/milk.webp'),
  bridge: require('../../assets/lessons/4-2-19/bridge.webp'),
  waiting: require('../../assets/lessons/4-2-19/waiting.webp'),
  baby: require('../../assets/lessons/4-2-19/baby.webp'),
  joke: require('../../assets/lessons/4-2-19/joke.webp'),
  badminton: require('../../assets/lessons/4-2-19/badminton.webp'),
} satisfies Record<string, ImageSource>;
type Art4219 = keyof typeof ART_4219;

const ART_4220 = {
  station: require('../../assets/lessons/4-2-20/station.webp'),
  captain: require('../../assets/lessons/4-2-20/captain.webp'),
  parcel: require('../../assets/lessons/4-2-20/parcel.webp'),
  roof: require('../../assets/lessons/4-2-20/roof.webp'),
  once: require('../../assets/lessons/4-2-20/once.webp'),
  every: require('../../assets/lessons/4-2-20/every.webp'),
  anytime: require('../../assets/lessons/4-2-20/anytime.webp'),
} satisfies Record<string, ImageSource>;
type Art4220 = keyof typeof ART_4220;

const ART_4221 = {
  bell: require('../../assets/lessons/4-2-21/bell.webp'),
  plumber: require('../../assets/lessons/4-2-21/plumber.webp'),
  cat: require('../../assets/lessons/4-2-21/cat.webp'),
  car: require('../../assets/lessons/4-2-21/car.webp'),
  when: require('../../assets/lessons/4-2-21/when.webp'),
  soon: require('../../assets/lessons/4-2-21/soon.webp'),
} satisfies Record<string, ImageSource>;
type Art4221 = keyof typeof ART_4221;

const ART_4222 = {
  paint: require('../../assets/lessons/4-2-22/paint.webp'),
  guests: require('../../assets/lessons/4-2-22/guests.webp'),
  puppy: require('../../assets/lessons/4-2-22/puppy.webp'),
  office: require('../../assets/lessons/4-2-22/office.webp'),
  dessert: require('../../assets/lessons/4-2-22/dessert.webp'),
  ferry: require('../../assets/lessons/4-2-22/ferry.webp'),
} satisfies Record<string, ImageSource>;
type Art4222 = keyof typeof ART_4222;

const ART_4223 = {
  museum: require('../../assets/lessons/4-2-23/museum.webp'),
  parcel: require('../../assets/lessons/4-2-23/parcel.webp'),
  kitchen: require('../../assets/lessons/4-2-23/kitchen.webp'),
  delivery: require('../../assets/lessons/4-2-23/delivery.webp'),
  bus: require('../../assets/lessons/4-2-23/bus.webp'),
  match: require('../../assets/lessons/4-2-23/match.webp'),
} satisfies Record<string, ImageSource>;
type Art4223 = keyof typeof ART_4223;

const ART_4224 = {
  speak: require('../../assets/lessons/4-2-24/speak.webp'),
  gate: require('../../assets/lessons/4-2-24/gate.webp'),
  hand: require('../../assets/lessons/4-2-24/hand.webp'),
  cinema: require('../../assets/lessons/4-2-24/cinema.webp'),
} satisfies Record<string, ImageSource>;
type Art4224 = keyof typeof ART_4224;

const ART_4225 = {
  road: require('../../assets/lessons/4-2-25/road.webp'),
  letters: require('../../assets/lessons/4-2-25/letters.webp'),
  exit: require('../../assets/lessons/4-2-25/exit.webp'),
  seats: require('../../assets/lessons/4-2-25/seats.webp'),
  meeting: require('../../assets/lessons/4-2-25/meeting.webp'),
  clause: require('../../assets/lessons/4-2-25/clause.webp'),
  verb: require('../../assets/lessons/4-2-25/verb.webp'),
} satisfies Record<string, ImageSource>;
type Art4225 = keyof typeof ART_4225;

const ART_4226 = {
  bike: require('../../assets/lessons/4-2-26/bike.webp'),
  trip: require('../../assets/lessons/4-2-26/trip.webp'),
  camping: require('../../assets/lessons/4-2-26/camping.webp'),
  plant: require('../../assets/lessons/4-2-26/plant.webp'),
  hall: require('../../assets/lessons/4-2-26/hall.webp'),
  shop: require('../../assets/lessons/4-2-26/shop.webp'),
} satisfies Record<string, ImageSource>;
type Art4226 = keyof typeof ART_4226;

const ART_4227 = {
  late: require('../../assets/lessons/4-2-27/late.webp'),
  park: require('../../assets/lessons/4-2-27/park.webp'),
  traffic: require('../../assets/lessons/4-2-27/traffic.webp'),
  sunset: require('../../assets/lessons/4-2-27/sunset.webp'),
  puppy: require('../../assets/lessons/4-2-27/puppy.webp'),
  long: require('../../assets/lessons/4-2-27/long.webp'),
  soon: require('../../assets/lessons/4-2-27/soon.webp'),
} satisfies Record<string, ImageSource>;
type Art4227 = keyof typeof ART_4227;

const ART_4228 = {
  parade: require('../../assets/lessons/4-2-28/parade.webp'),
  painting: require('../../assets/lessons/4-2-28/painting.webp'),
  bus: require('../../assets/lessons/4-2-28/bus.webp'),
  lottery: require('../../assets/lessons/4-2-28/lottery.webp'),
  maybe: require('../../assets/lessons/4-2-28/maybe.webp'),
  fact: require('../../assets/lessons/4-2-28/fact.webp'),
  fire: require('../../assets/lessons/4-2-28/fire.webp'),
  swim: require('../../assets/lessons/4-2-28/swim.webp'),
} satisfies Record<string, ImageSource>;
type Art4228 = keyof typeof ART_4228;

const ART_4229 = {
  lake: require('../../assets/lessons/4-2-29/lake.webp'),
  show: require('../../assets/lessons/4-2-29/show.webp'),
  board: require('../../assets/lessons/4-2-29/board.webp'),
} satisfies Record<string, ImageSource>;
type Art4229 = keyof typeof ART_4229;

const ART_4230 = {
  sitar: require('../../assets/lessons/4-2-30/sitar.webp'),
  crops: require('../../assets/lessons/4-2-30/crops.webp'),
  movie: require('../../assets/lessons/4-2-30/movie.webp'),
  raincoat: require('../../assets/lessons/4-2-30/raincoat.webp'),
  grandpa: require('../../assets/lessons/4-2-30/grandpa.webp'),
} satisfies Record<string, ImageSource>;
type Art4230 = keyof typeof ART_4230;

const ART_4231 = {
  breakfast: require('../../assets/lessons/4-2-31/breakfast.webp'),
  meet: require('../../assets/lessons/4-2-31/meet.webp'),
  poem: require('../../assets/lessons/4-2-31/poem.webp'),
  calltext: require('../../assets/lessons/4-2-31/calltext.webp'),
  shop: require('../../assets/lessons/4-2-31/shop.webp'),
  warning: require('../../assets/lessons/4-2-31/warning.webp'),
} satisfies Record<string, ImageSource>;
type Art4231 = keyof typeof ART_4231;

const ART_4232 = {
  kitchen: require('../../assets/lessons/4-2-32/kitchen.webp'),
  answer: require('../../assets/lessons/4-2-32/answer.webp'),
  keys: require('../../assets/lessons/4-2-32/keys.webp'),
  kiosk: require('../../assets/lessons/4-2-32/kiosk.webp'),
  farmer: require('../../assets/lessons/4-2-32/farmer.webp'),
  room: require('../../assets/lessons/4-2-32/room.webp'),
} satisfies Record<string, ImageSource>;
type Art4232 = keyof typeof ART_4232;

const ART_4233 = {
  painter: require('../../assets/lessons/4-2-33/painter.webp'),
  library: require('../../assets/lessons/4-2-33/library.webp'),
  team: require('../../assets/lessons/4-2-33/team.webp'),
  bike: require('../../assets/lessons/4-2-33/bike.webp'),
} satisfies Record<string, ImageSource>;
type Art4233 = keyof typeof ART_4233;

const ART_4234 = {
  staygo: require('../../assets/lessons/4-2-34/staygo.webp'),
  teacoffee: require('../../assets/lessons/4-2-34/teacoffee.webp'),
  drivetrain: require('../../assets/lessons/4-2-34/drivetrain.webp'),
  winlose: require('../../assets/lessons/4-2-34/winlose.webp'),
  weather: require('../../assets/lessons/4-2-34/weather.webp'),
} satisfies Record<string, ImageSource>;
type Art4234 = keyof typeof ART_4234;

const ART_4235 = {
  walk: require('../../assets/lessons/4-2-35/walk.webp'),
  cook: require('../../assets/lessons/4-2-35/cook.webp'),
  comic: require('../../assets/lessons/4-2-35/comic.webp'),
  juice: require('../../assets/lessons/4-2-35/juice.webp'),
  cycle: require('../../assets/lessons/4-2-35/cycle.webp'),
} satisfies Record<string, ImageSource>;
type Art4235 = keyof typeof ART_4235;

const ART_4236 = {
  lights: require('../../assets/lessons/4-2-36/lights.webp'),
  bus: require('../../assets/lessons/4-2-36/bus.webp'),
  phone: require('../../assets/lessons/4-2-36/phone.webp'),
  rain: require('../../assets/lessons/4-2-36/rain.webp'),
  sparrow: require('../../assets/lessons/4-2-36/sparrow.webp'),
} satisfies Record<string, ImageSource>;
type Art4236 = keyof typeof ART_4236;

const ART_4237 = {
  guests: require('../../assets/lessons/4-2-37/guests.webp'),
  alarm: require('../../assets/lessons/4-2-37/alarm.webp'),
  farmer: require('../../assets/lessons/4-2-37/farmer.webp'),
  match: require('../../assets/lessons/4-2-37/match.webp'),
  snow: require('../../assets/lessons/4-2-37/snow.webp'),
} satisfies Record<string, ImageSource>;
type Art4237 = keyof typeof ART_4237;

const ART_4238 = {
  sweater: require('../../assets/lessons/4-2-38/sweater.webp'),
  dolphin: require('../../assets/lessons/4-2-38/dolphin.webp'),
  fire: require('../../assets/lessons/4-2-38/fire.webp'),
} satisfies Record<string, ImageSource>;
type Art4238 = keyof typeof ART_4238;

const ART_4239 = {
  chemist: require('../../assets/lessons/4-2-39/chemist.webp'),
  bus: require('../../assets/lessons/4-2-39/bus.webp'),
  kite: require('../../assets/lessons/4-2-39/kite.webp'),
  kitebubble: require('../../assets/lessons/4-2-39/kitebubble.webp'),
} satisfies Record<string, ImageSource>;
type Art4239 = keyof typeof ART_4239;

const ART_4240 = {
  ring: require('../../assets/lessons/4-2-40/ring.webp'),
  cave: require('../../assets/lessons/4-2-40/cave.webp'),
  plan: require('../../assets/lessons/4-2-40/plan.webp'),
  icy: require('../../assets/lessons/4-2-40/icy.webp'),
} satisfies Record<string, ImageSource>;
type Art4240 = keyof typeof ART_4240;

const ART_4241 = {
  fixed: require('../../assets/lessons/4-2-41/fixed.webp'),
  umbrella: require('../../assets/lessons/4-2-41/umbrella.webp'),
  rich: require('../../assets/lessons/4-2-41/rich.webp'),
  cinema: require('../../assets/lessons/4-2-41/cinema.webp'),
  breakdown: require('../../assets/lessons/4-2-41/breakdown.webp'),
  raincloud: require('../../assets/lessons/4-2-41/raincloud.webp'),
  calendar: require('../../assets/lessons/4-2-41/calendar.webp'),
} satisfies Record<string, ImageSource>;
type Art4241 = keyof typeof ART_4241;

const ART_432 = {
  sewing: require('../../assets/lessons/4-3-2/sewing.webp'),
  bookshelf: require('../../assets/lessons/4-3-2/bookshelf.webp'),
  cyclist: require('../../assets/lessons/4-3-2/cyclist.webp'),
  bells: require('../../assets/lessons/4-3-2/bells.webp'),
  biscuits: require('../../assets/lessons/4-3-2/biscuits.webp'),
  teacher: require('../../assets/lessons/4-3-2/teacher.webp'),
} satisfies Record<string, ImageSource>;
type Art432 = keyof typeof ART_432;

const ART_431 = {
  sparrow: require('../../assets/lessons/4-3-1/sparrow.webp'),
  banyan: require('../../assets/lessons/4-3-1/banyan.webp'),
  kitten: require('../../assets/lessons/4-3-1/kitten.webp'),
} satisfies Record<string, ImageSource>;
type Art431 = keyof typeof ART_431;

const ART_434 = {
  bucket: require('../../assets/lessons/4-3-4/bucket.webp'),
  puppy: require('../../assets/lessons/4-3-4/puppy.webp'),
  test: require('../../assets/lessons/4-3-4/test.webp'),
  cricket: require('../../assets/lessons/4-3-4/cricket.webp'),
  presents: require('../../assets/lessons/4-3-4/presents.webp'),
} satisfies Record<string, ImageSource>;
type Art434 = keyof typeof ART_434;

const ART_435 = {
  bus: require('../../assets/lessons/4-3-5/bus.webp'),
  puzzle: require('../../assets/lessons/4-3-5/puzzle.webp'),
  farm: require('../../assets/lessons/4-3-5/farm.webp'),
  speaker: require('../../assets/lessons/4-3-5/speaker.webp'),
  ferry: require('../../assets/lessons/4-3-5/ferry.webp'),
  writing: require('../../assets/lessons/4-3-5/writing.webp'),
} satisfies Record<string, ImageSource>;
type Art435 = keyof typeof ART_435;

const ART_436 = {
  flowerpot: require('../../assets/lessons/4-3-6/flowerpot.webp'),
  trip: require('../../assets/lessons/4-3-6/trip.webp'),
  mood: require('../../assets/lessons/4-3-6/mood.webp'),
  hotel: require('../../assets/lessons/4-3-6/hotel.webp'),
  lane: require('../../assets/lessons/4-3-6/lane.webp'),
  night: require('../../assets/lessons/4-3-6/night.webp'),
} satisfies Record<string, ImageSource>;
type Art436 = keyof typeof ART_436;

const ART_437 = {
  sail: require('../../assets/lessons/4-3-7/sail.webp'),
  bakery: require('../../assets/lessons/4-3-7/bakery.webp'),
  poster: require('../../assets/lessons/4-3-7/poster.webp'),
  camp: require('../../assets/lessons/4-3-7/camp.webp'),
  train: require('../../assets/lessons/4-3-7/train.webp'),
} satisfies Record<string, ImageSource>;
type Art437 = keyof typeof ART_437;

const ART_438 = {
  tomatoes: require('../../assets/lessons/4-3-8/tomatoes.webp'),
  language: require('../../assets/lessons/4-3-8/language.webp'),
  cats: require('../../assets/lessons/4-3-8/cats.webp'),
  boats: require('../../assets/lessons/4-3-8/boats.webp'),
  results: require('../../assets/lessons/4-3-8/results.webp'),
} satisfies Record<string, ImageSource>;
type Art438 = keyof typeof ART_438;

const ART_439 = {
  classmate: require('../../assets/lessons/4-3-9/classmate.webp'),
  flowers: require('../../assets/lessons/4-3-9/flowers.webp'),
  bridge: require('../../assets/lessons/4-3-9/bridge.webp'),
  letter: require('../../assets/lessons/4-3-9/letter.webp'),
  lunch: require('../../assets/lessons/4-3-9/lunch.webp'),
} satisfies Record<string, ImageSource>;
type Art439 = keyof typeof ART_439;

const ART_4310 = {
  shop: require('../../assets/lessons/4-3-10/shop.webp'),
  hampi: require('../../assets/lessons/4-3-10/hampi.webp'),
  pilot: require('../../assets/lessons/4-3-10/pilot.webp'),
  gardener: require('../../assets/lessons/4-3-10/gardener.webp'),
} satisfies Record<string, ImageSource>;
type Art4310 = keyof typeof ART_4310;

const ART_4311 = {
  cycle: require('../../assets/lessons/4-3-11/cycle.webp'),
  sunset: require('../../assets/lessons/4-3-11/sunset.webp'),
  grandpa: require('../../assets/lessons/4-3-11/grandpa.webp'),
  work: require('../../assets/lessons/4-3-11/work.webp'),
  radio: require('../../assets/lessons/4-3-11/radio.webp'),
} satisfies Record<string, ImageSource>;
type Art4311 = keyof typeof ART_4311;

const ART_4312 = {
  shelf: require('../../assets/lessons/4-3-12/shelf.webp'),
  trophy: require('../../assets/lessons/4-3-12/trophy.webp'),
  scooter: require('../../assets/lessons/4-3-12/scooter.webp'),
  pigeons: require('../../assets/lessons/4-3-12/pigeons.webp'),
} satisfies Record<string, ImageSource>;
type Art4312 = keyof typeof ART_4312;

const ART_4313 = {
  pond: require('../../assets/lessons/4-3-13/pond.webp'),
  bakery: require('../../assets/lessons/4-3-13/bakery.webp'),
  hill: require('../../assets/lessons/4-3-13/hill.webp'),
  pool: require('../../assets/lessons/4-3-13/pool.webp'),
  road: require('../../assets/lessons/4-3-13/road.webp'),
  summit: require('../../assets/lessons/4-3-13/summit.webp'),
} satisfies Record<string, ImageSource>;
type Art4313 = keyof typeof ART_4313;

const ART_4314 = {
  postman: require('../../assets/lessons/4-3-14/postman.webp'),
  boat: require('../../assets/lessons/4-3-14/boat.webp'),
  kite: require('../../assets/lessons/4-3-14/kite.webp'),
  hammock: require('../../assets/lessons/4-3-14/hammock.webp'),
  net: require('../../assets/lessons/4-3-14/net.webp'),
} satisfies Record<string, ImageSource>;
type Art4314 = keyof typeof ART_4314;

const ART_4315 = {
  station: require('../../assets/lessons/4-3-15/station.webp'),
  puppy: require('../../assets/lessons/4-3-15/puppy.webp'),
  shortcut: require('../../assets/lessons/4-3-15/shortcut.webp'),
  storm: require('../../assets/lessons/4-3-15/storm.webp'),
} satisfies Record<string, ImageSource>;
type Art4315 = keyof typeof ART_4315;

const ART_4316 = {
  fisherman: require('../../assets/lessons/4-3-16/fisherman.webp'),
  temple: require('../../assets/lessons/4-3-16/temple.webp'),
  zoo: require('../../assets/lessons/4-3-16/zoo.webp'),
} satisfies Record<string, ImageSource>;
type Art4316 = keyof typeof ART_4316;

const ART_4317 = {
  slips: require('../../assets/lessons/4-3-17/slips.webp'),
  uncle: require('../../assets/lessons/4-3-17/uncle.webp'),
  veena: require('../../assets/lessons/4-3-17/veena.webp'),
  holiday: require('../../assets/lessons/4-3-17/holiday.webp'),
  laptop: require('../../assets/lessons/4-3-17/laptop.webp'),
  note: require('../../assets/lessons/4-3-17/note.webp'),
  market: require('../../assets/lessons/4-3-17/market.webp'),
} satisfies Record<string, ImageSource>;
type Art4317 = keyof typeof ART_4317;

const ART_441 = {
  kettle: require('../../assets/lessons/4-4-1/kettle.webp'),
  monkeys: require('../../assets/lessons/4-4-1/monkeys.webp'),
  frogs: require('../../assets/lessons/4-4-1/frogs.webp'),
  duststorm: require('../../assets/lessons/4-4-1/duststorm.webp'),
  train: require('../../assets/lessons/4-4-1/train.webp'),
} satisfies Record<string, ImageSource>;
type Art441 = keyof typeof ART_441;

const ART_442 = {
  ferry: require('../../assets/lessons/4-4-2/ferry.webp'),
  kite: require('../../assets/lessons/4-4-2/kite.webp'),
  giggle: require('../../assets/lessons/4-4-2/giggle.webp'),
  question: require('../../assets/lessons/4-4-2/question.webp'),
} satisfies Record<string, ImageSource>;
type Art442 = keyof typeof ART_442;

const ART_443 = {
  parcel: require('../../assets/lessons/4-4-3/parcel.webp'),
  rain: require('../../assets/lessons/4-4-3/rain.webp'),
  film: require('../../assets/lessons/4-4-3/film.webp'),
} satisfies Record<string, ImageSource>;
type Art443 = keyof typeof ART_443;

const ART_444 = {
  dairy: require('../../assets/lessons/4-4-4/dairy.webp'),
  hikers: require('../../assets/lessons/4-4-4/hikers.webp'),
  fort: require('../../assets/lessons/4-4-4/fort.webp'),
  bus: require('../../assets/lessons/4-4-4/bus.webp'),
} satisfies Record<string, ImageSource>;
type Art444 = keyof typeof ART_444;

const ART_445 = {
  coach: require('../../assets/lessons/4-4-5/coach.webp'),
  treasure: require('../../assets/lessons/4-4-5/treasure.webp'),
  lines: require('../../assets/lessons/4-4-5/lines.webp'),
  bridge: require('../../assets/lessons/4-4-5/bridge.webp'),
  shop: require('../../assets/lessons/4-4-5/shop.webp'),
} satisfies Record<string, ImageSource>;
type Art445 = keyof typeof ART_445;

const ART_446 = {
  tailor: require('../../assets/lessons/4-4-6/tailor.webp'),
  cottage: require('../../assets/lessons/4-4-6/cottage.webp'),
  puppy: require('../../assets/lessons/4-4-6/puppy.webp'),
  homework: require('../../assets/lessons/4-4-6/homework.webp'),
  tickets: require('../../assets/lessons/4-4-6/tickets.webp'),
} satisfies Record<string, ImageSource>;
type Art446 = keyof typeof ART_446;

const ART_447 = {
  mechanic: require('../../assets/lessons/4-4-7/mechanic.webp'),
  cat: require('../../assets/lessons/4-4-7/cat.webp'),
  sandals: require('../../assets/lessons/4-4-7/sandals.webp'),
  umbrella: require('../../assets/lessons/4-4-7/umbrella.webp'),
} satisfies Record<string, ImageSource>;
type Art447 = keyof typeof ART_447;

const ART_448 = {
  medal: require('../../assets/lessons/4-4-8/medal.webp'),
  road: require('../../assets/lessons/4-4-8/road.webp'),
  library: require('../../assets/lessons/4-4-8/library.webp'),
  knife: require('../../assets/lessons/4-4-8/knife.webp'),
  delhi: require('../../assets/lessons/4-4-8/delhi.webp'),
  joggers: require('../../assets/lessons/4-4-8/joggers.webp'),
} satisfies Record<string, ImageSource>;
type Art448 = keyof typeof ART_448;

const ART_449 = {
  swimmer: require('../../assets/lessons/4-4-9/swimmer.webp'),
  taj: require('../../assets/lessons/4-4-9/taj.webp'),
  teacher: require('../../assets/lessons/4-4-9/teacher.webp'),
  bicycle: require('../../assets/lessons/4-4-9/bicycle.webp'),
  driving: require('../../assets/lessons/4-4-9/driving.webp'),
} satisfies Record<string, ImageSource>;
type Art449 = keyof typeof ART_449;

const ART_4410 = {
  curtain: require('../../assets/lessons/4-4-10/curtain.webp'),
  phone: require('../../assets/lessons/4-4-10/phone.webp'),
  news: require('../../assets/lessons/4-4-10/news.webp'),
  sneeze: require('../../assets/lessons/4-4-10/sneeze.webp'),
  ooty: require('../../assets/lessons/4-4-10/ooty.webp'),
  swim: require('../../assets/lessons/4-4-10/swim.webp'),
} satisfies Record<string, ImageSource>;
type Art4410 = keyof typeof ART_4410;

const ART_4411 = {
  plant: require('../../assets/lessons/4-4-11/plant.webp'),
  tent: require('../../assets/lessons/4-4-11/tent.webp'),
  stage: require('../../assets/lessons/4-4-11/stage.webp'),
  hiker: require('../../assets/lessons/4-4-11/hiker.webp'),
  rain: require('../../assets/lessons/4-4-11/rain.webp'),
} satisfies Record<string, ImageSource>;
type Art4411 = keyof typeof ART_4411;

const ART_4412 = {
  exams: require('../../assets/lessons/4-4-12/exams.webp'),
  bike: require('../../assets/lessons/4-4-12/bike.webp'),
  football: require('../../assets/lessons/4-4-12/football.webp'),
  photos: require('../../assets/lessons/4-4-12/photos.webp'),
  bus: require('../../assets/lessons/4-4-12/bus.webp'),
  climber: require('../../assets/lessons/4-4-12/climber.webp'),
} satisfies Record<string, ImageSource>;
type Art4412 = keyof typeof ART_4412;

const ART_4413 = {
  baby: require('../../assets/lessons/4-4-13/baby.webp'),
  jar: require('../../assets/lessons/4-4-13/jar.webp'),
  jars: require('../../assets/lessons/4-4-13/jars.webp'),
  stairs: require('../../assets/lessons/4-4-13/stairs.webp'),
  soldiers: require('../../assets/lessons/4-4-13/soldiers.webp'),
  letter: require('../../assets/lessons/4-4-13/letter.webp'),
} satisfies Record<string, ImageSource>;
type Art4413 = keyof typeof ART_4413;

const ART_4414 = {
  soup: require('../../assets/lessons/4-4-14/soup.webp'),
  tent: require('../../assets/lessons/4-4-14/tent.webp'),
  runner: require('../../assets/lessons/4-4-14/runner.webp'),
  film: require('../../assets/lessons/4-4-14/film.webp'),
  crowd: require('../../assets/lessons/4-4-14/crowd.webp'),
} satisfies Record<string, ImageSource>;
type Art4414 = keyof typeof ART_4414;

const ART_4415 = {
  river: require('../../assets/lessons/4-4-15/river.webp'),
  ferry: require('../../assets/lessons/4-4-15/ferry.webp'),
  alarm: require('../../assets/lessons/4-4-15/alarm.webp'),
  cinema: require('../../assets/lessons/4-4-15/cinema.webp'),
  fruit: require('../../assets/lessons/4-4-15/fruit.webp'),
} satisfies Record<string, ImageSource>;
type Art4415 = keyof typeof ART_4415;

const ART_4416 = {
  jar: require('../../assets/lessons/4-4-16/jar.webp'),
  nani: require('../../assets/lessons/4-4-16/nani.webp'),
  map: require('../../assets/lessons/4-4-16/map.webp'),
  mind: require('../../assets/lessons/4-4-16/mind.webp'),
  singer: require('../../assets/lessons/4-4-16/singer.webp'),
  trophy: require('../../assets/lessons/4-4-16/trophy.webp'),
} satisfies Record<string, ImageSource>;
type Art4416 = keyof typeof ART_4416;

const ART_4417 = {
  exam: require('../../assets/lessons/4-4-17/exam.webp'),
  river: require('../../assets/lessons/4-4-17/river.webp'),
  singer: require('../../assets/lessons/4-4-17/singer.webp'),
  bus: require('../../assets/lessons/4-4-17/bus.webp'),
  repairs: require('../../assets/lessons/4-4-17/repairs.webp'),
  team: require('../../assets/lessons/4-4-17/team.webp'),
  practise: require('../../assets/lessons/4-4-17/practise.webp'),
  dad: require('../../assets/lessons/4-4-17/dad.webp'),
} satisfies Record<string, ImageSource>;
type Art4417 = keyof typeof ART_4417;

const ART_4418 = {
  dad: require('../../assets/lessons/4-4-18/dad.webp'),
  clouds: require('../../assets/lessons/4-4-18/clouds.webp'),
  guests: require('../../assets/lessons/4-4-18/guests.webp'),
  boss: require('../../assets/lessons/4-4-18/boss.webp'),
  napkins: require('../../assets/lessons/4-4-18/napkins.webp'),
} satisfies Record<string, ImageSource>;
type Art4418 = keyof typeof ART_4418;

const ART_4419 = {
  hotel: require('../../assets/lessons/4-4-19/hotel.webp'),
  village: require('../../assets/lessons/4-4-19/village.webp'),
  bird: require('../../assets/lessons/4-4-19/bird.webp'),
  friends: require('../../assets/lessons/4-4-19/friends.webp'),
} satisfies Record<string, ImageSource>;
type Art4419 = keyof typeof ART_4419;

const ART_4420 = {
  principal: require('../../assets/lessons/4-4-20/principal.webp'),
  children: require('../../assets/lessons/4-4-20/children.webp'),
  hand: require('../../assets/lessons/4-4-20/hand.webp'),
  cakes: require('../../assets/lessons/4-4-20/cakes.webp'),
  shelf: require('../../assets/lessons/4-4-20/shelf.webp'),
} satisfies Record<string, ImageSource>;
type Art4420 = keyof typeof ART_4420;

const ART_4421 = {
  busstop: require('../../assets/lessons/4-4-21/busstop.webp'),
  crossing: require('../../assets/lessons/4-4-21/crossing.webp'),
  dishes: require('../../assets/lessons/4-4-21/dishes.webp'),
  jar: require('../../assets/lessons/4-4-21/jar.webp'),
  notice: require('../../assets/lessons/4-4-21/notice.webp'),
} satisfies Record<string, ImageSource>;
type Art4421 = keyof typeof ART_4421;

const ART_4422 = {
  clipboard: require('../../assets/lessons/4-4-22/clipboard.webp'),
  news: require('../../assets/lessons/4-4-22/news.webp'),
  bridge: require('../../assets/lessons/4-4-22/bridge.webp'),
  nani: require('../../assets/lessons/4-4-22/nani.webp'),
  station: require('../../assets/lessons/4-4-22/station.webp'),
} satisfies Record<string, ImageSource>;
type Art4422 = keyof typeof ART_4422;

const ART_4423 = {
  languages: require('../../assets/lessons/4-4-23/languages.webp'),
  temple: require('../../assets/lessons/4-4-23/temple.webp'),
  kite: require('../../assets/lessons/4-4-23/kite.webp'),
  wonder: require('../../assets/lessons/4-4-23/wonder.webp'),
  shop: require('../../assets/lessons/4-4-23/shop.webp'),
  tickets: require('../../assets/lessons/4-4-23/tickets.webp'),
} satisfies Record<string, ImageSource>;
type Art4423 = keyof typeof ART_4423;

const ART_4424 = {
  traffic: require('../../assets/lessons/4-4-24/traffic.webp'),
  tears: require('../../assets/lessons/4-4-24/tears.webp'),
  exhibition: require('../../assets/lessons/4-4-24/exhibition.webp'),
  bridge: require('../../assets/lessons/4-4-24/bridge.webp'),
  umbrella: require('../../assets/lessons/4-4-24/umbrella.webp'),
  shop: require('../../assets/lessons/4-4-24/shop.webp'),
} satisfies Record<string, ImageSource>;
type Art4424 = keyof typeof ART_4424;

const ART_4425 = {
  clauses: require('../../assets/lessons/4-4-25/clauses.webp'),
  mangoes: require('../../assets/lessons/4-4-25/mangoes.webp'),
  wallet: require('../../assets/lessons/4-4-25/wallet.webp'),
  books: require('../../assets/lessons/4-4-25/books.webp'),
  backpack: require('../../assets/lessons/4-4-25/backpack.webp'),
} satisfies Record<string, ImageSource>;
type Art4425 = keyof typeof ART_4425;

const ART_451 = {
  monsoon: require('../../assets/lessons/4-5-1/monsoon.webp'),
  chocolate: require('../../assets/lessons/4-5-1/chocolate.webp'),
  terrace: require('../../assets/lessons/4-5-1/terrace.webp'),
  wings: require('../../assets/lessons/4-5-1/wings.webp'),
  snowman: require('../../assets/lessons/4-5-1/snowman.webp'),
  chennai: require('../../assets/lessons/4-5-1/chennai.webp'),
} satisfies Record<string, ImageSource>;
type Art451 = keyof typeof ART_451;

const ART_452 = {
  film: require('../../assets/lessons/4-5-2/film.webp'),
  bridge: require('../../assets/lessons/4-5-2/bridge.webp'),
  heater: require('../../assets/lessons/4-5-2/heater.webp'),
  flat: require('../../assets/lessons/4-5-2/flat.webp'),
} satisfies Record<string, ImageSource>;
type Art452 = keyof typeof ART_452;

const ART_453 = {
  fan: require('../../assets/lessons/4-5-3/fan.webp'),
  lemon: require('../../assets/lessons/4-5-3/lemon.webp'),
  plants: require('../../assets/lessons/4-5-3/plants.webp'),
} satisfies Record<string, ImageSource>;
type Art453 = keyof typeof ART_453;

const ART_454 = {
  train: require('../../assets/lessons/4-5-4/train.webp'),
  contest: require('../../assets/lessons/4-5-4/contest.webp'),
  umbrella: require('../../assets/lessons/4-5-4/umbrella.webp'),
  fair: require('../../assets/lessons/4-5-4/fair.webp'),
  wire: require('../../assets/lessons/4-5-4/wire.webp'),
} satisfies Record<string, ImageSource>;
type Art454 = keyof typeof ART_454;

const ART_455 = {
  garden: require('../../assets/lessons/4-5-5/garden.webp'),
  ravi: require('../../assets/lessons/4-5-5/ravi.webp'),
  lakh: require('../../assets/lessons/4-5-5/lakh.webp'),
  cats: require('../../assets/lessons/4-5-5/cats.webp'),
  sister: require('../../assets/lessons/4-5-5/sister.webp'),
} satisfies Record<string, ImageSource>;
type Art455 = keyof typeof ART_455;

const ART_456 = {
  train: require('../../assets/lessons/4-5-6/train.webp'),
  exam: require('../../assets/lessons/4-5-6/exam.webp'),
  cake: require('../../assets/lessons/4-5-6/cake.webp'),
  bike: require('../../assets/lessons/4-5-6/bike.webp'),
  umbrellas: require('../../assets/lessons/4-5-6/umbrellas.webp'),
  alarm: require('../../assets/lessons/4-5-6/alarm.webp'),
} satisfies Record<string, ImageSource>;
type Art456 = keyof typeof ART_456;

const ART_457 = {
  mumbai: require('../../assets/lessons/4-5-7/mumbai.webp'),
  bus: require('../../assets/lessons/4-5-7/bus.webp'),
  garden: require('../../assets/lessons/4-5-7/garden.webp'),
  meeting: require('../../assets/lessons/4-5-7/meeting.webp'),
  drama: require('../../assets/lessons/4-5-7/drama.webp'),
} satisfies Record<string, ImageSource>;
type Art457 = keyof typeof ART_457;

const ART_458 = {
  groups: require('../../assets/lessons/4-5-8/groups.webp'),
  board: require('../../assets/lessons/4-5-8/board.webp'),
  dinosaurs: require('../../assets/lessons/4-5-8/dinosaurs.webp'),
  signpost: require('../../assets/lessons/4-5-8/signpost.webp'),
  number: require('../../assets/lessons/4-5-8/number.webp'),
} satisfies Record<string, ImageSource>;
type Art458 = keyof typeof ART_458;

const ART_459 = {
  bakery: require('../../assets/lessons/4-5-9/bakery.webp'),
  seeds: require('../../assets/lessons/4-5-9/seeds.webp'),
  seats: require('../../assets/lessons/4-5-9/seats.webp'),
  match: require('../../assets/lessons/4-5-9/match.webp'),
  grandpa: require('../../assets/lessons/4-5-9/grandpa.webp'),
} satisfies Record<string, ImageSource>;
type Art459 = keyof typeof ART_459;

const ART_4510 = {
  camera: require('../../assets/lessons/4-5-10/camera.webp'),
  agreement: require('../../assets/lessons/4-5-10/agreement.webp'),
  trip: require('../../assets/lessons/4-5-10/trip.webp'),
  trains: require('../../assets/lessons/4-5-10/trains.webp'),
  fair: require('../../assets/lessons/4-5-10/fair.webp'),
  museum: require('../../assets/lessons/4-5-10/museum.webp'),
} satisfies Record<string, ImageSource>;
type Art4510 = keyof typeof ART_4510;

const ART_4511 = {
  oven: require('../../assets/lessons/4-5-11/oven.webp'),
  bridge: require('../../assets/lessons/4-5-11/bridge.webp'),
  deal: require('../../assets/lessons/4-5-11/deal.webp'),
  laptop: require('../../assets/lessons/4-5-11/laptop.webp'),
  hall: require('../../assets/lessons/4-5-11/hall.webp'),
} satisfies Record<string, ImageSource>;
type Art4511 = keyof typeof ART_4511;

const ART_4512 = {
  car: require('../../assets/lessons/4-5-12/car.webp'),
  sorry: require('../../assets/lessons/4-5-12/sorry.webp'),
  curry: require('../../assets/lessons/4-5-12/curry.webp'),
} satisfies Record<string, ImageSource>;
type Art4512 = keyof typeof ART_4512;

const ART_4513 = {
  gate: require('../../assets/lessons/4-5-13/gate.webp'),
  plant: require('../../assets/lessons/4-5-13/plant.webp'),
  event: require('../../assets/lessons/4-5-13/event.webp'),
  refund: require('../../assets/lessons/4-5-13/refund.webp'),
} satisfies Record<string, ImageSource>;
type Art4513 = keyof typeof ART_4513;

const ART_4514 = {
  boat: require('../../assets/lessons/4-5-14/boat.webp'),
  fee: require('../../assets/lessons/4-5-14/fee.webp'),
  coach: require('../../assets/lessons/4-5-14/coach.webp'),
  fair: require('../../assets/lessons/4-5-14/fair.webp'),
  mural: require('../../assets/lessons/4-5-14/mural.webp'),
} satisfies Record<string, ImageSource>;
type Art4514 = keyof typeof ART_4514;

const ART_4515 = {
  torch: require('../../assets/lessons/4-5-15/torch.webp'),
  card: require('../../assets/lessons/4-5-15/card.webp'),
  taxi: require('../../assets/lessons/4-5-15/taxi.webp'),
  pakoras: require('../../assets/lessons/4-5-15/pakoras.webp'),
} satisfies Record<string, ImageSource>;
type Art4515 = keyof typeof ART_4515;

const ART_4516 = {
  bus: require('../../assets/lessons/4-5-16/bus.webp'),
  shop: require('../../assets/lessons/4-5-16/shop.webp'),
  sports: require('../../assets/lessons/4-5-16/sports.webp'),
  wallet: require('../../assets/lessons/4-5-16/wallet.webp'),
  hills: require('../../assets/lessons/4-5-16/hills.webp'),
} satisfies Record<string, ImageSource>;
type Art4516 = keyof typeof ART_4516;

const ART_4517 = {
  ferry: require('../../assets/lessons/4-5-17/ferry.webp'),
  party: require('../../assets/lessons/4-5-17/party.webp'),
  bridge: require('../../assets/lessons/4-5-17/bridge.webp'),
  paint: require('../../assets/lessons/4-5-17/paint.webp'),
  diver: require('../../assets/lessons/4-5-17/diver.webp'),
  train: require('../../assets/lessons/4-5-17/train.webp'),
} satisfies Record<string, ImageSource>;
type Art4517 = keyof typeof ART_4517;

const ART_4518 = {
  exam: require('../../assets/lessons/4-5-18/exam.webp'),
  kitchen: require('../../assets/lessons/4-5-18/kitchen.webp'),
  grandma: require('../../assets/lessons/4-5-18/grandma.webp'),
  camera: require('../../assets/lessons/4-5-18/camera.webp'),
  bus: require('../../assets/lessons/4-5-18/bus.webp'),
} satisfies Record<string, ImageSource>;
type Art4518 = keyof typeof ART_4518;

const ART_4519 = {
  rabbit: require('../../assets/lessons/4-5-19/rabbit.webp'),
  sea: require('../../assets/lessons/4-5-19/sea.webp'),
  music: require('../../assets/lessons/4-5-19/music.webp'),
  revise: require('../../assets/lessons/4-5-19/revise.webp'),
  samosa: require('../../assets/lessons/4-5-19/samosa.webp'),
} satisfies Record<string, ImageSource>;
type Art4519 = keyof typeof ART_4519;

const ART_4520 = {
  bell: require('../../assets/lessons/4-5-20/bell.webp'),
  flight: require('../../assets/lessons/4-5-20/flight.webp'),
  phone: require('../../assets/lessons/4-5-20/phone.webp'),
  captain: require('../../assets/lessons/4-5-20/captain.webp'),
  shop: require('../../assets/lessons/4-5-20/shop.webp'),
} satisfies Record<string, ImageSource>;
type Art4520 = keyof typeof ART_4520;

export const LESSON_VISUALS: Record<string, LessonVisuals> = {
  '1.1.1.EP001': {
    pages: {
      PAGE001: {
        layout: 'wide',
        art: {
          source: require('../../assets/lessons/1.1.1.EP001/bird.webp'),
          aspect: 390 / 350,
          label: 'A little bird singing on a stack of books',
        },
      },
      PAGE002: {
        layout: 'wide',
        art: {
          source: require('../../assets/lessons/1.1.1.EP001/girl.webp'),
          aspect: 420 / 350,
          label: 'A happy girl reading a book',
        },
      },
      PAGE003: {
        layout: 'wide',
        art: {
          source: require('../../assets/lessons/1.1.1.EP001/teams.webp'),
          aspect: 960 / 400,
          label: 'Three teams of smiling word cards, each team with its own flag',
        },
      },
      PAGE004: {
        layout: 'wide',
        art: {
          source: require('../../assets/lessons/1.1.1.EP001/cards.webp'),
          aspect: 445 / 400,
          label: 'Two cards: Noun, which names people, places or things, and Verb, which expresses action',
        },
      },
      PAGE005: {
        layout: 'wide',
        art: {
          source: require('../../assets/lessons/1.1.1.EP001/puzzle.webp'),
          aspect: 520 / 440,
          label:
            'Three puzzle pieces fitting together: Who or what (a person or thing), What happens (an action) and More detail (extra information)',
        },
      },
      PAGE006: {
        layout: 'wide',
        art: {
          source: require('../../assets/lessons/1.1.1.EP001/chase.webp'),
          aspect: 900 / 318,
          label: 'A cat chasing a mouse, with the sentence: The cat chased the mouse.',
        },
      },
      PAGE007: {
        sentenceArt: [
          {
            source: require('../../assets/lessons/1.1.1.EP001/drink.webp'),
            aspect: 270 / 192,
            label: 'A boy drinking a glass of water',
          },
          {
            source: require('../../assets/lessons/1.1.1.EP001/water.webp'),
            aspect: 330 / 192,
            label: 'A boy watering a plant',
          },
        ],
      },
      PAGE008: {
        art: {
          source: require('../../assets/lessons/1.1.1.EP001/pencil.webp'),
          aspect: 246 / 420,
          label: 'A smiling pencil giving a thumbs up on a stack of books',
        },
      },
    },
    exampleArt: {
      BLOCK008: [{ source: require('../../assets/lessons/1.1.1.EP001/dog.webp'), aspect: 262 / 290, label: 'A dog barking' }],
    },
    annotations: {
      BLOCK010: [
        { text: 'My brother', label: 'tells who', note: 'the subject' },
        { text: 'plays', label: 'tells what happens', note: 'the action' },
        { text: 'football.', label: 'tells what', note: 'the object' },
      ],
      BLOCK012: [
        { text: 'The cat', label: 'Who chased?' },
        { text: 'chased', label: 'What happened?' },
        { text: 'the mouse.', label: 'Who was chased?' },
      ],
    },
    resultArt: {
      source: require('../../assets/lessons/1.1.1.EP001/pencil.webp'),
      aspect: 246 / 420,
      label: 'A smiling pencil giving a thumbs up on a stack of books',
    },
  },
  '1-1-2': {
    pages: {
      PAGE001: { art: {
          source: require('../../assets/lessons/1-1-2/thinking.webp'),
          aspect: 640 / 224,
          label: 'A boy thinking about a school, a ball, a tree and a book',
        } },
      PAGE002: { art: {
          source: require('../../assets/lessons/1-1-2/reading.webp'),
          aspect: 183 / 178,
          label: 'A girl happily reading a book',
        } },
      PAGE003: { art: {
          source: require('../../assets/lessons/1-1-2/bookkid.webp'),
          aspect: 215 / 153,
          label: 'A boy laughing as he reads a book',
        } },
      PAGE004: { art: {
          source: require('../../assets/lessons/1-1-2/nouns.webp'),
          aspect: 650 / 150,
          label: 'A boy, a school, a football and a light bulb',
        } },
      PAGE005: { art: {
          source: require('../../assets/lessons/1-1-2/pointer.webp'),
          aspect: 158 / 143,
          label: 'A boy pointing up as he talks',
        } },
      PAGE006: { art: {
          source: require('../../assets/lessons/1-1-2/verbs.webp'),
          aspect: 660 / 195,
          label: 'A boy kicking a football and a girl daydreaming happily',
        } },
      PAGE007: { art: {
          source: require('../../assets/lessons/1-1-2/apple.webp'),
          aspect: 210 / 160,
          label: 'A shiny red apple',
        } },
      PAGE008: { art: {
          source: require('../../assets/lessons/1-1-2/runner.webp'),
          aspect: 245 / 205,
          label: 'A boy running fast',
        } },
      PAGE009: { art: {
          source: require('../../assets/lessons/1-1-2/tablecat.webp'),
          aspect: 255 / 195,
          label: 'A cat sitting under a table',
        } },
      PAGE010: { art: {
          source: require('../../assets/lessons/1-1-2/bulbgirl.webp'),
          aspect: 212 / 285,
          label: 'A girl with an idea, pointing up under a light bulb',
        } },
      PAGE016: { art: {
          source: require('../../assets/lessons/1-1-2/cheer.webp'),
          aspect: 233 / 320,
          label: 'A boy cheering, with a speech bubble saying Wow!',
        } },
    },
    comparisonArt: {
      BLOCK027: [
        {
          source: require('../../assets/lessons/1-1-2/cups.webp'),
          aspect: 220 / 145,
          label: 'Two cups, one of tea and one of coffee',
        },
        {
          source: require('../../assets/lessons/1-1-2/gift.webp'),
          aspect: 175 / 135,
          label: 'A wrapped gift box',
        },
      ],
    },
    resultArt: {
          source: require('../../assets/lessons/1-1-2/cheer.webp'),
          aspect: 233 / 320,
          label: 'A boy cheering, with a speech bubble saying Wow!',
        },
  },
  '1-1-3': {
    pages: {
      PAGE001: { art: art113('blocks', 852 / 392, 'A boy arranging word blocks while a little bird sings on a branch') },
      PAGE002: { art: art113('girlread', 276 / 244, 'A girl happily reading a book') },
      PAGE003: { art: art113('boybook', 279 / 245, 'A boy holding a book and pointing up') },
      PAGE004: { art: art113('girlbook', 257 / 190, 'A smiling girl reading a book') },
      PAGE005: { art: art113('pointbook', 229 / 207, 'A boy with a book, pointing up') },
      PAGE006: { art: art113('girlopen', 305 / 283, 'A girl reading a book with a big smile') },
      PAGE007: { art: art113('boyclosed', 280 / 345, 'A boy with a book, pointing up with an idea') },
      PAGE008: { art: art113('magnifier', 342 / 324, 'A boy looking through a magnifying glass') },
      PAGE009: { art: art113('chingirl', 218 / 260, 'A girl resting her chin on her hand, thinking') },
      PAGE010: { art: art113('spotboy', 281 / 248, 'A boy searching with a magnifying glass') },
      PAGE011: { art: art113('teamgirl', 325 / 248, 'A girl pointing up as she explains') },
      PAGE012: { art: art113('readboy', 285 / 305, 'A boy smiling as he reads a book') },
      PAGE013: { art: art113('shortgirl', 310 / 304, 'A girl pointing up with a smile') },
      PAGE014: { art: art113('thinkboy', 295 / 315, 'A boy thinking, with a question mark in a thought bubble') },
      PAGE015: { art: art113('thumbs', 450 / 315, 'A boy and a girl giving thumbs up') },
    },
    exampleArt: {
      BLOCK004: [art113('maya', 262 / 205, 'A girl singing into a microphone')],
      BLOCK006: [art113('tablecat', 228 / 190, 'A cat sitting under a table')],
      BLOCK012: [
        art113('selfie', 220 / 190, 'A laptop showing the word selfie'),
        art113('google', 192 / 214, 'A phone showing the word google and a search bar'),
      ],
    },
    comparisonArt: {
      BLOCK014: [
        art113('plant', 140 / 141, 'A small plant sprouting from the soil'),
        art113('lock', 135 / 125, 'A closed padlock'),
      ],
      BLOCK017: [art113('books', 309 / 113, 'A stack of books'), art113('puzzle', 354 / 113, 'Two puzzle pieces fitting together')],
    },
    resultArt: art113('thumbs', 450 / 315, 'A boy and a girl giving thumbs up'),
  },
  // The 1.1.4 mockup is one small collage, so its characters reuse the matching (sharper) 1.1.3 artwork;
  // only the devices and word blocks are new.
  '1-1-4': {
    pages: {
      PAGE001: { art: art113('readboy', 285 / 305, 'A boy smiling as he reads a book') },
      PAGE002: { art: art113('girlopen', 305 / 283, 'A girl reading a book with a big smile') },
      PAGE003: { art: art113('thinkboy', 295 / 315, 'A boy thinking, with a question mark in a thought bubble') },
      PAGE010: {
        art: { source: require('../../assets/lessons/1-1-4/devices.webp'), aspect: 652 / 273, label: 'A laptop downloading a file next to a phone full of apps' },
      },
      PAGE011: {
        art: {
          source: require('../../assets/lessons/1-1-4/wordblocks.webp'),
          aspect: 288 / 366,
          label: 'A stack of word blocks: the, and, in, she',
        },
      },
      PAGE013: { art: art113('shortgirl', 310 / 304, 'A girl pointing up with a smile') },
      PAGE015: { art: art113('thumbs', 450 / 315, 'A boy and a girl giving thumbs up') },
    },
    exampleArt: {
      BLOCK004: [
        art113('google', 192 / 214, 'A phone showing the word google and a search bar'),
        art113('selfie', 220 / 190, 'A laptop showing the word selfie'),
      ],
    },
    comparisonArt: {
      BLOCK013: [
        art113('plant', 140 / 141, 'A small plant sprouting from the soil'),
        art113('lock', 135 / 125, 'A closed padlock'),
      ],
    },
    resultArt: art113('thumbs', 450 / 315, 'A boy and a girl giving thumbs up'),
  },
  // Characters that match 1.1.3 artwork reuse it; the objects and scenes are cut from the 1.1.5 mockups.
  '1-1-5': {
    pages: {
      PAGE001: { art: art115('wordjobs', 669 / 384, 'A boy wondering whether a word is a noun, a thing, or a verb, an action') },
      PAGE002: { art: art113('girlread', 276 / 244, 'A girl happily reading a book') },
      PAGE003: { art: art113('magnifier', 342 / 324, 'A boy looking through a magnifying glass') },
      PAGE012: { art: art113('thinkboy', 295 / 315, 'A boy thinking, with a question mark in a thought bubble') },
      PAGE015: { art: art113('books', 309 / 113, 'A stack of books') },
      PAGE016: { art: art115('runninggirl', 300 / 273, 'A girl running fast') },
      PAGE018: { art: art113('thumbs', 450 / 315, 'A boy and a girl giving thumbs up') },
    },
    exampleArt: {
      BLOCK008: [art115('masks', 233 / 158, 'Theatre masks on a stage'), art115('ballboy', 270 / 191, 'A boy playing football outside')],
      BLOCK013: [art115('family', 255 / 190, 'A grandfather, a child and a mother together'), art115('poorman', 180 / 174, 'A sad man in old clothes')],
      BLOCK016: [art115('room', 300 / 240, 'A clean, tidy room'), art115('cleaner', 324 / 255, 'A boy mopping the floor')],
      BLOCK019: [art115('runnergirl', 345 / 267, 'A girl ready to run'), art115('fastgirl', 332 / 270, 'A girl running fast')],
      BLOCK024: [art115('catbox', 283 / 276, 'A cat inside a box'), art115('sleepcat', 355 / 255, 'A cat curled up asleep indoors')],
      BLOCK033: [art115('tvboy', 375 / 255, 'A boy watching television'), art115('watch', 216 / 267, 'A wristwatch')],
    },
    comparisonArt: {
      BLOCK011: [
        art115('glass', 133 / 161, 'A glass of water'),
        art115('watering', 216 / 230, 'A watering can watering a plant'),
        art115('question', 197 / 152, 'A speech bubble with question marks'),
        art115('handshake', 193 / 176, 'Two people shaking hands, with a question in a speech bubble'),
      ],
      BLOCK022: [art115('car', 270 / 210, 'A yellow car'), null, art115('train', 294 / 225, 'A train'), null],
      BLOCK031: [
        art115('lamp', 216 / 216, 'A desk lamp'),
        art115('feather', 192 / 174, 'A light feather'),
        art115('candle', 168 / 186, 'A lit candle'),
      ],
    },
    resultArt: art113('thumbs', 450 / 315, 'A boy and a girl giving thumbs up'),
  },
  // The regenerated 1.1.6 came without mockups: its pages reuse artwork from earlier lessons and the first 1.1.6 mockups.
  '1-1-6': {
    pages: {
      PAGE001: { art: art116('jobtags', 643 / 236, 'A boy wondering about the labels noun, verb and adjective') },
      PAGE002: { art: art113('girlread', 276 / 244, 'A girl happily reading a book') },
      PAGE004: { art: art113('magnifier', 342 / 324, 'A boy looking through a magnifying glass') },
      PAGE005: { art: art116('runboy', 609 / 244, 'A boy running') },
      PAGE006: { art: art113('chingirl', 218 / 260, 'A girl resting her chin on her hand, thinking') },
      PAGE007: { art: art116('boxboy', 462 / 409, 'A child happily opening a box') },
      PAGE008: { art: art116('smallbrown', 657 / 219, 'A small dog and three brown birds on a branch') },
      PAGE009: { art: art116('friends', 564 / 318, 'A girl and a boy, friends, side by side') },
      PAGE010: {
        art: { source: require('../../assets/lessons/1-1-4/wordblocks.webp'), aspect: 288 / 366, label: 'A stack of word blocks: the, and, in, she' },
      },
      PAGE011: { art: art113('blocks', 852 / 392, 'A boy arranging word blocks while a little bird sings on a branch') },
      PAGE012: { art: art113('thinkboy', 295 / 315, 'A boy thinking, with a question mark in a thought bubble') },
      PAGE013: { art: art113('pointbook', 229 / 207, 'A boy with a book, pointing up') },
      PAGE014: { art: art113('spotboy', 281 / 248, 'A boy searching with a magnifying glass') },
      PAGE017: { art: art113('shortgirl', 310 / 304, 'A girl pointing up with a smile') },
      PAGE018: { art: art113('girlbook', 257 / 190, 'A smiling girl reading a book') },
      PAGE019: { art: art113('readboy', 285 / 305, 'A boy smiling as he reads a book') },
      PAGE020: { art: art116('cheerboy', 326 / 456, 'A boy cheering, with a tick in a speech bubble') },
    },
    exampleArt: {
      BLOCK022: [null, { source: require('../../assets/lessons/1-1-2/cups.webp'), aspect: 220 / 145, label: 'Two cups, one of tea and one of coffee' }],
    },
    comparisonArt: {
      BLOCK037: [art115('lamp', 216 / 216, 'A desk lamp'), null],
      BLOCK038: [
        art115('room', 300 / 240, 'A clean, tidy room'),
        art115('cleaner', 324 / 255, 'A boy mopping the floor'),
        art115('train', 294 / 225, 'A train'),
        null,
      ],
    },
    resultArt: art116('cheerboy', 326 / 456, 'A boy cheering, with a tick in a speech bubble'),
  },
  // The mockups were drawn for an earlier draft (watch, light, clean, fast, before): only art that still fits is used.
  '1-1-7': {
    pages: {
      PAGE001: { art: art117('magnifytags', 650 / 216, 'A boy with a magnifying glass, wondering whether a word is a noun, verb, adjective or adverb') },
      PAGE002: { art: art117('pointgirl', 299 / 336, 'A girl pointing up with a smile') },
      PAGE004: { art: art113('thinkboy', 295 / 315, 'A boy thinking, with a question mark in a thought bubble') },
      PAGE012: { art: art117('calendar', 158 / 307, 'A calendar') },
      PAGE014: { art: art117('chef', 472 / 230, 'A young cook stirring dinner at the stove') },
      PAGE016: { art: art113('readboy', 285 / 305, 'A boy smiling as he reads a book') },
      PAGE018: { art: art113('shortgirl', 310 / 304, 'A girl pointing up with a smile') },
      PAGE019: { art: art117('cheerbooks', 868 / 394, 'A boy cheering beside a stack of books and a light bulb') },
    },
    exampleArt: {
      BLOCK018: [art113('plant', 140 / 141, 'A small plant sprouting from the soil'), null],
    },
    resultArt: art113('thumbs', 450 / 315, 'A boy and a girl giving thumbs up'),
  },
  // Cut from the 1.2.1 mockups. Page 7 is a side-by-side comparison, so it has no picture.
  '1-2-1': {
    pages: {
      PAGE001: { art: art121('bird', 155 / 148, 'A little bird sitting on a stack of books') },
      PAGE002: { art: art121('wedding', 155 / 138, 'A bride and groom under an arch of flowers') },
      PAGE003: { art: art121('seasons', 166 / 135, 'A calendar showing spring, summer, autumn and winter') },
      PAGE004: { art: art121('nurse', 195 / 132, 'A nurse beside a History book') },
      PAGE005: { art: art121('thinker', 143 / 146, 'A boy wondering whether a word names a person or a place') },
      PAGE006: { art: art121('lighthouse', 84 / 175, 'A lighthouse on a rocky island') },
      PAGE008: { art: art121('market', 188 / 144, 'A baker handing bread to a tourist at a market stall') },
      PAGE009: { art: art121('magnifier', 132 / 133, 'A boy looking through a magnifying glass') },
      PAGE010: { art: art121('toolkit', 168 / 168, 'A toolbox labelled Noun Toolkit, with a wrench, a pencil and a checklist') },
    },
    resultArt: art121('toolkit', 168 / 168, 'A toolbox labelled Noun Toolkit, with a wrench, a pencil and a checklist'),
  },
  // Cut from the 1.2.2 mockups. Page 4's dogs sit in its comparison cards. Page 9's small lake pictures are
  // drawn on tinted cards, so that page uses the Lotus Lake scene instead.
  '1-2-2': {
    pages: {
      PAGE001: { art: art122('city', 184 / 144, 'A boy thinking of tall city buildings and of a pink palace') },
      PAGE002: { art: art122('doctor', 200 / 122, 'A doctor beside a hospital, and a puppy chewing a slipper') },
      PAGE003: { art: art122('boycat', 158 / 132, 'A boy sitting with his grey and white cat') },
      PAGE005: { art: art122('neha', 89 / 97, 'A smiling girl holding a book') },
      PAGE006: { art: art122('diwali', 197 / 114, 'A Diwali lamp beside a November calendar') },
      PAGE007: { art: art122('films', 214 / 123, 'A film clapperboard, a book called Jungle Friends, and children with a Green Club sign') },
      PAGE008: { art: art122('school', 208 / 123, 'A school building beside a Park Road sign') },
      PAGE009: { art: art122('lotuslake', 182 / 185, 'A lake with lotus flowers and a sign saying Lotus Lake') },
      PAGE010: { art: art122('recap', 155 / 166, 'A boy holding up a checklist with ticks') },
    },
    comparisonArt: {
      BLOCK007: [art122('dog', 107 / 86, 'A dog'), art122('bruno', 136 / 91, 'A dog with a bone-shaped tag saying Bruno')],
    },
    resultArt: art122('clipboard', 132 / 136, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 1.2.3 mockups. Pages 3, 5 and 7 draw their icons inside list rows and tinted cards, so they
  // have no picture of their own.
  '1-2-3': {
    pages: {
      PAGE001: { art: art123('drummer', 207 / 184, 'A boy playing a drum, thinking of the word courage') },
      PAGE002: { art: art123('soup', 197 / 158, 'A bowl of hot soup, and a thundercloud over a sleeping baby') },
      PAGE004: { art: art123('hug', 165 / 122, 'A mother with her hand on her son’s shoulder, and a heart in a speech bubble') },
      PAGE008: { art: art123('nurse', 222 / 114, 'A nurse talking kindly with an old woman') },
      PAGE009: { art: art123('recap', 134 / 125, 'A boy holding up a checklist with ticks') },
    },
    exampleArt: {
      BLOCK008: [null, art123('cave', 96 / 88, 'A child peeking out of a cave')],
      BLOCK012: [
        art123('honesty', 111 / 96, 'A boy with his hand on his heart'),
        art123('victory', 136 / 95, 'Three children cheering behind a gold trophy'),
      ],
    },
    resultArt: art123('clipboard', 138 / 132, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 1.2.4 mockups. Pages 3 and 7 draw their sailors and elephants inside comparison and mistake cards,
  // so they have no picture. Pages 4–6 start with a list, so their group pictures join the Key Takeaway.
  '1-2-4': {
    pages: {
      PAGE001: { art: art124('team', 206 / 158, 'A cricket team cheering around a gold trophy') },
      PAGE002: { art: art124('audience', 190 / 145, 'An audience clapping in their seats') },
      PAGE004: { art: art124('people', 156 / 177, 'Two students with school bags, three singers with song books, and two soldiers') },
      PAGE005: { art: art124('animals', 166 / 200, 'Elephants, sheep, wolves and fish, each in a group') },
      PAGE006: { art: art124('things', 177 / 218, 'Flowers, keys, books, clothes, a ship, a bus and a bundle of sticks') },
      PAGE009: { art: art124('recap', 160 / 133, 'A boy holding up a checklist with ticks') },
    },
    exampleArt: {
      BLOCK004: [null, art124('bees', 149 / 72, 'Bees flying around a hive')],
      BLOCK015: [
        art124('doctors', 149 / 92, 'Three doctors in white coats'),
        art124('papers', 110 / 90, 'A pile of newspapers tied with string'),
      ],
    },
    resultArt: art124('clipboard', 148 / 136, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 1.2.5 mockups. Page 5 draws its icons on tinted list rows, so it has no picture. Page 8's six tile
  // pictures are put together as one grid. Page 9's coffee pot and cup were cut from tinted comparison cards.
  '1-2-5': {
    pages: {
      PAGE001: { art: art125('mangorice', 174 / 125, 'A mango beside a bowl of rice') },
      PAGE002: { art: art125('kittens', 300 / 102, 'One kitten, and two kittens sitting together') },
      PAGE004: { art: art125('window', 192 / 116, 'Wind blowing in through an open window') },
      PAGE008: { art: art125('units', 312 / 140, 'A glass of milk, a loaf of bread, a bowl of rice, a bottle of oil, cheese and an armchair') },
      PAGE010: { art: art125('books', 80 / 68, 'A stack of two books') },
    },
    exampleArt: {
      BLOCK004: [null, art125('pencils', 80 / 82, 'Pencils in a pot')],
      BLOCK005: [art125('bottles', 74 / 75, 'Two water bottles'), art125('sand', 86 / 61, 'A pile of sand with a toy spade')],
      BLOCK007: [null, art125('salt', 84 / 86, 'A salt shaker')],
      BLOCK011: [
        art125('luggage', 113 / 90, 'A blue suitcase and an orange bag'),
        art125('furniture', 127 / 98, 'A chair, and a lamp on a bedside table'),
      ],
      BLOCK013: [
        art125('flour', 108 / 79, 'Two bags of flour'),
        art125('advice', 116 / 98, 'A note saying Advice, with a light bulb'),
      ],
    },
    comparisonArt: {
      BLOCK016: [art125('coffeepot', 100 / 81, 'A pot of hot coffee and coffee beans'), art125('cup', 98 / 81, 'A cup of hot coffee')],
    },
    resultArt: art125('clipboard', 86 / 68, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 1.2.6 mockups. Page 3's four source pictures (cut from tinted list tiles) are put together as one
  // grid. Pages 4 and 7 draw their pictures in tinted comparison cards, cut out the same way.
  '1-2-6': {
    pages: {
      PAGE001: { art: art126('doorlogs', 340 / 138, 'A wooden door beside a pile of logs') },
      PAGE003: { art: art126('sources', 312 / 148, 'Rocks, logs and cotton, a sheep with silk and leather, and a factory') },
      PAGE008: { art: art126('recap', 122 / 208, 'A boy thinking over a book, with a light bulb above him') },
    },
    exampleArt: {
      BLOCK004: [art126('gold', 110 / 77, 'Shining gold bars'), art126('potter', 140 / 80, 'Hands shaping a clay pot on a potter’s wheel')],
      BLOCK010: [art126('tracks', 110 / 70, 'A railway track'), art126('iron', 124 / 82, 'A clothes iron')],
      BLOCK012: [art126('dress', 98 / 107, 'A pink dress with white spots'), art126('bench', 167 / 71, 'A stone bench on grass')],
    },
    comparisonArt: {
      BLOCK008: [art126('window', 104 / 99, 'A window with four glass panes'), art126('lemonade', 89 / 87, 'A glass of lemonade')],
      BLOCK013: [art126('plainring', 117 / 78, 'A plain silver ring'), art126('diamondring', 107 / 74, 'A silver ring with a diamond')],
    },
    resultArt: art126('clipboard', 61 / 56, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 1.2.7 mockups. Pages 2–6 keep their pictures beside the examples (page 6's sit with the rule's
  // examples); page 7's houseboat and boathouse were cut from tinted comparison cards.
  '1-2-7': {
    pages: {
      PAGE001: { art: art127('toothbrush', 310 / 88, 'A toothbrush and a folded towel') },
      PAGE008: { art: art127('recap', 344 / 128, 'A toothbrush, a post office, a silver medal, a teacup, a houseboat and a boathouse') },
    },
    exampleArt: {
      BLOCK004: [art127('postman', 116 / 100, 'A postman holding a parcel'), art127('busstop', 160 / 73, 'A bus stop with a sign and a bench')],
      BLOCK006: [art127('sunflower', 112 / 97, 'A sunflower'), art127('classroom', 154 / 77, 'A classroom with a blackboard, desks and big windows')],
      BLOCK008: [art127('postoffice', 150 / 93, 'A post office building'), art127('icecream', 101 / 80, 'A strawberry ice cream cone')],
      BLOCK010: [art127('brother', 86 / 86, 'A smiling man'), art127('medal', 86 / 74, 'A silver medal with the number 2')],
      BLOCK012: [art127('teacup', 102 / 53, 'A teacup on a saucer'), art127('schoolbus', 120 / 51, 'A yellow school bus')],
    },
    comparisonArt: {
      BLOCK013: [
        art127('houseboat', 169 / 76, 'A houseboat on the water among palm trees'),
        art127('boathouse', 160 / 72, 'A boathouse with a boat inside'),
      ],
    },
    resultArt: art127('clipboard', 72 / 68, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 1.2.8 mockups. Page 3's two sisters come from a quiz explanation; page 9's row puts together the
  // four icons of the recap tiles (cut from tinted tiles).
  '1-2-8': {
    pages: {
      PAGE001: { art: art128('stars', 334 / 108, 'One star in a little cloud, and a cloud full of stars') },
      PAGE003: { art: art128('parrots', 318 / 118, 'Three parrots sitting on a branch') },
      PAGE009: { art: art128('recap', 383 / 62, 'A book, a stack of books, a pair of scissors and a newspaper') },
    },
    exampleArt: {
      BLOCK004: [art128('parrot', 150 / 116, 'A parrot sitting on a branch'), art128('girl', 162 / 122, 'A smiling girl')],
      BLOCK006: [null, art128('sisters', 132 / 106, 'Two smiling sisters')],
      BLOCK008: [art128('cake', 198 / 109, 'A cake with candles'), art128('beans', 150 / 117, 'Green bean pods')],
      BLOCK010: [art128('bus', 162 / 86, 'A yellow bus'), art128('painter', 158 / 118, 'A girl painting a picture on an easel')],
      BLOCK012: [art128('glasses', 184 / 68, 'A pair of glasses'), art128('scissors', 146 / 104, 'A pair of red scissors')],
      BLOCK014: [art128('jeans', 118 / 115, 'A pair of blue jeans'), art128('shorts', 218 / 82, 'Three pairs of shorts')],
      BLOCK016: [art128('news', 180 / 105, 'A newspaper'), art128('maths', 142 / 116, 'A maths book')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 1.2.9 mockups. Pages 2 and 10 open with a rule, so their main picture sits under the rule. Page 8's
  // children come from a quiz explanation. The mockups have no clipboard, so the Lesson Complete screen reuses 1.2.8's.
  '1-2-9': {
    pages: {
      PAGE001: { art: art129('kids', 330 / 110, 'A girl and a boy holding a box with a teddy bear in it') },
      PAGE002: { art: art129('kites', 316 / 113, 'Two kites flying over bushes, with clouds') },
      PAGE008: { art: art129('oxen', 347 / 126, 'Two oxen pulling a cart full of hay') },
      PAGE009: { art: art129('sheep', 355 / 108, 'Three sheep on the grass') },
      PAGE010: { art: art129('busstop', 347 / 115, 'A bus stop with a bench, between bushes') },
      PAGE011: { art: art129('boy', 108 / 228, 'A boy holding a book, with one finger raised') },
    },
    exampleArt: {
      BLOCK003: [null, art129('gate', 105 / 66, 'A gate between two posts')],
      BLOCK004: [art129('dishes', 182 / 102, 'A stack of plates and a cup'), art129('fox', 164 / 107, 'A fox peeping out of a bush')],
      BLOCK005: [null, art129('monkey', 88 / 90, 'A monkey holding bananas')],
      BLOCK006: [art129('leaves', 187 / 75, 'Autumn leaves'), art129('knife', 146 / 83, 'A kitchen knife')],
      BLOCK008: [art129('produce', 233 / 83, 'A tomato and some potatoes'), art129('camera', 116 / 87, 'A camera')],
      BLOCK011: [art129('geese', 134 / 142, 'Two geese walking on the grass')],
      BLOCK013: [null, art129('children', 142 / 118, 'A boy and a girl with school bags')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 1.2.10 mockups. Pages 2 and 9 put together the icons of their list tiles (cut from tinted tiles) as one
  // row. Pages 4 and 6 open with a list, so their pictures close the page with the takeaway.
  '1-2-10': {
    pages: {
      PAGE001: { art: art1210('classroom', 357 / 110, 'A boy and a girl carrying a chair to their teacher') },
      PAGE002: { art: art1210('genders', 369 / 72, 'A man, a woman, a boy and a girl, and a table') },
      PAGE003: { art: art1210('kite', 357 / 160, 'A man handing a kite to a boy') },
      PAGE004: { art: art1210('royals', 160 / 138, 'A king and a queen') },
      PAGE005: { art: art1210('prince', 357 / 106, 'A prince and a princess in front of a castle') },
      PAGE006: { art: art1210('hens', 170 / 148, 'A rooster and a hen') },
      PAGE007: { art: art1210('people', 352 / 104, 'A teacher, a doctor, a pilot and a student') },
      PAGE009: { art: art1210('recap', 297 / 68, 'A boy, a girl, a boy and a girl together, and a chair') },
    },
    comparisonArt: {
      BLOCK016: [art1210('fireman', 110 / 101, 'A man in a fire helmet'), art1210('firefighter', 98 / 86, 'A woman in a fire helmet')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 1.2.11 mockups. Pages 2, 4 and 5 open with a rule, so their main picture closes the page with the
  // takeaway; pages 7 and 9 draw theirs in their comparison cards.
  '1-2-11': {
    pages: {
      PAGE001: { art: art1211('bicycle', 355 / 144, 'A girl with her red bicycle') },
      PAGE002: { art: art1211('clinic', 350 / 100, 'A doctor beside a clinic') },
      PAGE003: { art: art1211('giraffe', 352 / 121, 'A giraffe with a long neck, and a baby’s sock') },
      PAGE004: { art: art1211('hostel', 366 / 106, 'Three girls beside a hostel') },
      PAGE005: { art: art1211('park', 360 / 106, 'A boy and a girl at the gate of a park') },
      PAGE006: { art: art1211('james', 306 / 128, 'Two boys talking; one wears a name tag that says James') },
      PAGE008: { art: art1211('doormountain', 336 / 80, 'A door with a handle, and a snowy mountain') },
    },
    exampleArt: {
      BLOCK003: [null, art1211('dog', 96 / 96, 'A puppy beside a red food bowl')],
      BLOCK006: [null, art1211('shirt', 84 / 62, 'A muddy blue football shirt')],
      BLOCK007: [null, art1211('trophy', 74 / 66, 'A gold trophy')],
    },
    comparisonArt: {
      BLOCK010: [art1211('house', 128 / 62, 'A house'), art1211('phones', 152 / 64, 'A boy and a girl, each with a phone')],
      BLOCK013: [art1211('cats', 156 / 74, 'Three cats'), art1211('catbowl', 138 / 84, 'A cat eating from its bowl')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 1.2.12 mockups. Pages 2, 3, 5 and 6 open with a list, so their picture closes the page with the
  // takeaway. Page 9's row puts together the five icons of the recap tiles (cut from tinted tiles); its clipboard is
  // also the Lesson Complete picture.
  '1-2-12': {
    pages: {
      PAGE001: { art: art1212('boyblocks', 355 / 113, 'A boy pointing at blocks that say enjoyment, darkness and artist') },
      PAGE002: { art: art1212('invitation', 140 / 122, 'An invitation card in an envelope') },
      PAGE003: { art: art1212('family', 202 / 143, 'A girl arriving at a door, where her family waves hello') },
      PAGE004: { art: art1212('calmgirl', 174 / 135, 'A calm girl with her eyes closed') },
      PAGE005: { art: art1212('fireplace', 154 / 140, 'A warm fire in a fireplace') },
      PAGE006: { art: art1212('people', 206 / 152, 'A teacher, an actor with a clapperboard, a scientist and a librarian') },
      PAGE007: { art: art1212('street', 166 / 142, 'Three friends in front of a house, with bunting') },
      PAGE008: { art: art1212('notepad', 228 / 142, 'A notepad listing laziness, creation and decision, with a pencil') },
      PAGE009: { art: art1212('recap', 380 / 58, 'A clipboard, a fiery mountain, a chef and a teacher, a handshake and a pencil') },
    },
    resultArt: art1212('clipboard', 50 / 55, 'A checklist on a clipboard'),
  },
  // Cut from the 1.2.13 mockups. Pages 2–6 keep one picture beside each example. The mockups have no clipboard, so the
  // Lesson Complete screen reuses 1.2.8's.
  '1-2-13': {
    pages: {
      PAGE001: { art: art1213('goalie', 345 / 97, 'A goalkeeper diving to stop a football') },
      PAGE007: { art: art1213('girl', 128 / 177, 'A girl holding a book, with one finger raised') },
      PAGE008: { art: art1213('books', 79 / 42, 'A stack of two books') },
    },
    exampleArt: {
      BLOCK004: [art1213('grandpa', 118 / 120, 'A grandfather with two children'), art1213('chef', 118 / 118, 'A girl in a chef’s hat holding a cake')],
      BLOCK006: [art1213('doormat', 166 / 97, 'A welcome mat with keys on it'), art1213('cyclists', 188 / 115, 'Two children cycling beside a river')],
      BLOCK008: [art1213('lawyer', 118 / 124, 'A woman in a suit holding a book'), art1213('coach', 174 / 126, 'A swimming coach with a whistle beside a pool')],
      BLOCK010: [art1213('kitten', 124 / 103, 'A smiling kitten with a red collar'), art1213('zoya', 132 / 112, 'A smiling girl wearing a badge')],
      BLOCK012: [art1213('mrsrao', 130 / 113, 'A teacher in a sari holding a book'), art1213('kabir', 144 / 102, 'A boy playing the flute')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 1.2.14 mockups. Pages that open with the mistake card (2, 4, 6, 7, 9) show their picture with the
  // takeaway. The recap uses the girl from the Lesson Complete mockup; the Lesson Complete screen reuses 1.2.8's clipboard.
  '1-2-14': {
    pages: {
      PAGE001: { art: art1214('girl', 154 / 195, 'A girl holding a book, with one finger raised') },
      PAGE002: { art: art1214('guide', 354 / 130, 'A tour guide showing children the mountains') },
      PAGE003: { art: art1214('girls', 300 / 90, 'Two girls chatting') },
      PAGE004: { art: art1214('puddle', 355 / 122, 'Three children splashing in a puddle') },
      PAGE005: { art: art1214('friends', 340 / 116, 'Three friends with their arms round each other') },
      PAGE006: { art: art1214('scissors', 352 / 124, 'A pair of scissors, a card with a heart and a bottle of glue') },
      PAGE007: { art: art1214('bananas', 356 / 140, 'A fruit stall with bananas and a sign saying Fresh bananas for sale!') },
      PAGE008: { art: art1214('cars', 354 / 78, 'Three cars parked outside a school') },
      PAGE009: { art: art1214('taj', 380 / 126, 'A boy pointing at the Taj Mahal') },
      PAGE010: { art: art1214('winkgirl', 166 / 202, 'A winking girl holding a book with a tick on it') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 1.3.1 mockups. The parcel sits with the "Without pronouns" side of page 2's comparison, as in the
  // mockup. The mockup draws pages 3, 4 and 6's pictures beside the examples; beside them the examples outgrow a
  // screen, so they sit under the intro text instead (page 3's two are put together as one row). Pages 5 and 7 have
  // none in the mockup. The Lesson Complete screen reuses 1.2.8's clipboard.
  '1-3-1': {
    pages: {
      PAGE001: { art: art131('kiran', 158 / 162, 'A boy holding fish food beside his goldfish bowl') },
      PAGE003: { art: art131('antecedents', 210 / 85, 'A smiling woman in glasses and a sari, and a yellow bus') },
      PAGE004: { art: art131('umbrella', 122 / 177, 'A girl in a yellow raincoat with a yellow umbrella, crossing the road') },
      PAGE006: { art: art131('ishita', 96 / 165, 'A smiling girl with a ponytail and a school bag') },
      PAGE008: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    comparisonArt: {
      BLOCK003: [art131('parcel', 92 / 102, 'A cardboard parcel'), null],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 1.3.2 mockups. Page 2's row puts together the three person icons of its list rows (cut from tinted
  // rows); it opens with the list, so the row closes the page with the takeaway. Pages 3, 4, 6, 7 and 8 keep a picture
  // beside each example (7 and 8 with the rule's examples). The recap's trophy closes page 9; the boy with the
  // clipboard is the Lesson Complete picture.
  '1-3-2': {
    pages: {
      PAGE001: { art: art132('crowd', 150 / 149, 'A girl waving to a crowd') },
      PAGE002: { art: art132('persons', 241 / 54, 'A boy pointing at himself, a girl pointing ahead, and a boy and a girl together') },
      PAGE009: { art: art132('trophy', 250 / 270, 'A gold trophy on a stack of books') },
    },
    exampleArt: {
      BLOCK006: [
        art132('train', 188 / 86, 'Three children laughing beside a yellow train'),
        art132('painter', 176 / 72, 'A boy painting a wall blue with a roller'),
      ],
      BLOCK008: [
        art132('coach', 165 / 93, 'A coach with his hand on a boy’s shoulder'),
        art132('ferry', 197 / 77, 'A girl and a boy sitting by the rail of a ferry'),
      ],
      BLOCK011: [
        art132('walkers', 176 / 84, 'A boy and a girl walking hand in hand'),
        art132('sofa', 140 / 78, 'A ball under an orange sofa'),
      ],
      BLOCK012: [art132('nani', 174 / 144, 'A girl and her grandmother mixing dough in a bowl')],
      BLOCK013: [
        art132('tulips', 180 / 77, 'A mother and her son planting tulips'),
        art132('librarian', 160 / 72, 'A librarian holding a book, talking to a boy'),
      ],
    },
    comparisonArt: {
      BLOCK009: [
        art132('pushing', 145 / 92, 'A boy pushing a girl on a swing'),
        art132('bumped', 118 / 90, 'A girl on a swing, swinging back'),
      ],
    },
    resultArt: art132('clipboard', 262 / 252, 'A boy holding a ticked checklist and giving a thumbs up'),
  },
  // Cut from the 1.3.3 mockups. Page 2's row puts together the six owner icons of its list tiles (cut from cream
  // tiles); it opens with the list, so the row closes the page with the takeaway, as does page 5's no-apostrophe sign
  // (the page opens with its rule). The recap's pencil is the same drawing as 1.3.1's. The mockups have no clipboard,
  // so the Lesson Complete screen reuses 1.2.8's.
  '1-3-3': {
    pages: {
      PAGE001: { art: art133('towels', 272 / 152, 'A boy holding up a blue towel and a striped orange towel') },
      PAGE002: { art: art133('owners', 482 / 58, 'Six children pointing to show who owns something: one boy, one girl, a boy in a cap, a girl, and two pairs') },
      PAGE003: { art: art133('easels', 278 / 124, 'Two paintings on easels: a mountain and a sunset over the sea') },
      PAGE004: { art: art133('whose', 318 / 155, 'A puzzled boy asking “Whose?” about a striped scarf on a bench') },
      PAGE005: { art: art133('nosign', 97 / 76, 'An apostrophe crossed out in a red circle') },
      PAGE007: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    exampleArt: {
      BLOCK009: [art133('pizza', 112 / 79, 'A slice of pizza on a plate')],
      BLOCK011: [art133('bees', 222 / 165, 'A grandfather and a boy beside a beehive among flowers, with bees flying')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 1.3.4 mockups. Page 2 opens with its list, so the pointing boy closes the page with the takeaway.
  // Pages 3 and 5 keep a picture beside each of the rule's examples, page 4's umbrellas sit in the comparison and
  // page 6's tortoise beside its example. The recap's pencil is the same drawing as 1.3.1's. The mockups have no
  // clipboard, so the Lesson Complete screen reuses 1.2.8's.
  '1-3-4': {
    pages: {
      PAGE001: { art: art134('kitchen', 297 / 173, 'A boy pointing at a kitchen with a pot on the stove') },
      PAGE002: { art: art134('pointer', 111 / 188, 'A smiling boy holding up one finger') },
      PAGE007: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    exampleArt: {
      BLOCK004: [art134('folder', 72 / 62, 'A blue folder'), art134('bags', 104 / 68, 'A yellow bag and a purple bag')],
      BLOCK006: [
        art134('raj', 150 / 79, 'A boy with a school bag beside his little sister'),
        art134('meera', 175 / 80, 'A girl handing a torch to her brother'),
      ],
      BLOCK008: [art134('tortoise', 182 / 170, 'A smiling tortoise')],
    },
    comparisonArt: {
      BLOCK005: [art134('yellow', 98 / 92, 'A yellow umbrella'), art134('pink', 90 / 86, 'A pink umbrella')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 1.3.5 mockups. Page 2's row icons are too small to reuse, so the list stands alone. Page 3 keeps a
  // picture beside each of the rule's examples and page 4's two scenes sit in the comparison. Page 5's party sits under
  // the intro text (the mockup draws it beside the first example). The recap's pencil is the same drawing as 1.3.1's.
  // The mockups have no clipboard, so the Lesson Complete screen reuses 1.2.8's.
  '1-3-5': {
    pages: {
      PAGE001: { art: art135('mirror', 207 / 167, 'A girl looking at herself in a mirror') },
      PAGE005: { art: art135('party', 186 / 165, 'Three friends at a party, sharing a plate of samosas') },
      PAGE006: { art: art135('shed', 372 / 147, 'A grandfather with a hammer beside the wooden shed he built') },
      PAGE007: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    exampleArt: {
      BLOCK004: [
        art135('kitten', 135 / 102, 'A kitten licking its paw'),
        art135('family', 150 / 106, 'A boy, his father and his mother saying hello'),
      ],
    },
    comparisonArt: {
      BLOCK005: [
        art135('blamed', 154 / 94, 'One girl pointing at another girl'),
        art135('blamedself', 118 / 96, 'A girl with her hand on her chest, eyes closed'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 1.3.6 mockups. Pages 2 and 3 keep a picture beside each example, page 4's two scenes sit in the
  // comparison and page 5's singers beside the rule's example. The recap's pencil is the same drawing as 1.3.1's. The
  // mockups have no clipboard, so the Lesson Complete screen reuses 1.2.8's.
  '1-3-6': {
    pages: {
      PAGE001: { art: art136('chef', 222 / 163, 'A chef carrying out a strawberry cake') },
      PAGE006: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    exampleArt: {
      BLOCK004: [
        art136('mayor', 177 / 131, 'A mayor cutting a ribbon outside a library'),
        art136('hut', 172 / 113, 'A mud hut with a thatched roof'),
      ],
      BLOCK006: [
        art136('baker', 190 / 129, 'A girl holding a lemon cake she baked'),
        art136('bike', 216 / 130, 'A boy fixing his bicycle tyre'),
      ],
      BLOCK008: [art136('singers', 145 / 122, 'Three children singing')],
    },
    comparisonArt: {
      BLOCK007: [
        art136('guitar', 148 / 110, 'A girl playing the guitar'),
        art136('teacher', 156 / 111, 'A teacher showing a class a picture of a guitar'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 1.3.7 mockups. Page 2's grid puts together the four icons of its list tiles (cut from cream tiles) in
  // the mockup's order: near on top, far below. It opens with the list, so the grid closes the page with the takeaway.
  // Pages 3, 4 and 6 keep a picture beside each example and page 5's boxes sit in the comparison. The recap's pencil
  // is the same drawing as 1.3.1's. The mockups have no clipboard, so the Lesson Complete screen reuses 1.2.8's.
  '1-3-7': {
    pages: {
      PAGE001: { art: art137('dish', 288 / 138, 'A boy pointing at a steaming bowl of food') },
      PAGE002: { art: art137('distance', 290 / 116, 'A cup and a pile of books close by; a house and hills far away') },
      PAGE007: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    exampleArt: {
      BLOCK005: [art137('park', 162 / 96, 'A bench under a tree in a park'), art137('keys', 108 / 95, 'Two keys on a ring')],
      BLOCK007: [art137('hawk', 140 / 114, 'A hawk sitting on top of a lamp post'), art137('mangoes', 136 / 80, 'Two ripe mangoes')],
      BLOCK010: [art137('boys', 205 / 133, 'Two boys with school bags, one thanking the other')],
    },
    comparisonArt: {
      BLOCK008: [art137('box', 134 / 77, 'A cardboard box'), art137('boxnoun', 130 / 77, 'A cardboard box')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 1.3.8 mockups. Pages 1–4 show their scene under the intro text and page 5's basket and drinks sit in
  // the comparison. Page 6 opens with its rule, so the girl and the paintings close the page with the takeaway (the
  // picture is too wide to sit beside the rule's example). The recap's pencil is the same drawing as 1.3.1's. The
  // mockups have no clipboard, so the Lesson Complete screen reuses 1.2.8's.
  '1-3-8': {
    pages: {
      PAGE001: { art: art138('gate', 312 / 133, 'A puzzled boy wondering who left a garden gate open') },
      PAGE002: { art: art138('goal', 333 / 162, 'A boy kicking a football into a goal') },
      PAGE003: { art: art138('committee', 342 / 163, 'A school committee at a table, thinking about a boy') },
      PAGE004: { art: art138('whose', 340 / 153, 'A boy asking “Whose?” about a muddy football, and a girl smiling') },
      PAGE006: { art: art138('paintings', 368 / 120, 'A girl looking at three paintings on easels') },
      PAGE007: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    comparisonArt: {
      BLOCK009: [
        art138('basket', 160 / 86, 'A basket of vegetables and fruit'),
        art138('drinks', 172 / 86, 'A cup of tea and a glass of lassi'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 1.3.9 mockups. Pages 2–5 keep a picture beside each example, page 6's fallen tree sits beside the
  // rule's example (its "which refers to the tree" callout is left out) and page 7's two scenes sit in the comparison.
  // The recap's pencil is the same drawing as 1.3.1's. The mockups have no clipboard, so the Lesson Complete screen
  // reuses 1.2.8's.
  '1-3-9': {
    pages: {
      PAGE001: { art: art139('bee', 320 / 160, 'A boy and a girl with a trophy under a Spelling Bee banner') },
      PAGE008: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    exampleArt: {
      BLOCK004: [
        art139('dentist', 160 / 104, 'A dentist checking a boy’s teeth'),
        art139('singer', 148 / 102, 'A girl singing into a microphone'),
      ],
      BLOCK006: [art139('bus', 172 / 194, 'A bus to the airport')],
      BLOCK008: [art139('pie', 205 / 200, 'A mother holding a freshly baked pie')],
      BLOCK010: [art139('dog', 166 / 162, 'A grandfather and his dog beside a ring the dog found')],
      BLOCK011: [art139('tree', 185 / 90, 'A tree fallen across a lane')],
    },
    comparisonArt: {
      BLOCK012: [
        art139('asker', 145 / 87, 'A boy wondering, with a question mark in a thought bubble'),
        art139('artist', 155 / 79, 'A girl painting a mural of the sun over hills'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 1.3.10 mockups. Page 2's row puts together the pictures of its two list tiles (people, and a box for
  // things); it opens with the list, so the row closes the page with the takeaway. Page 3 keeps a picture beside each
  // of the rule's examples. The recap's pencil is the same drawing as 1.3.1's. The mockups have no clipboard, so the
  // Lesson Complete screen reuses 1.2.8's.
  '1-3-10': {
    pages: {
      PAGE001: { art: art1310('wonder', 288 / 165, 'A boy wondering about some people he can’t name') },
      PAGE002: { art: art1310('kinds', 229 / 96, 'A family of four, and an empty cardboard box') },
      PAGE004: { art: art1310('nothing', 309 / 228, 'A girl saying “Nothing was left!” beside an empty plate') },
      PAGE005: { art: art1310('cheer', 380 / 121, 'Three children waving and cheering') },
      PAGE006: { art: art1310('apples', 330 / 75, 'Four red apples') },
      PAGE007: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    exampleArt: {
      BLOCK005: [art1310('juice', 102 / 100, 'A glass of orange juice'), art1310('drawer', 118 / 96, 'A drawer stuffed with clothes')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 1.3.11 mockups. Pages 1–4 show their scene under the intro text, page 5 keeps a picture beside each
  // of the rule's examples and page 6's two pictures sit in the comparison. The recap's pencil is the same drawing as
  // 1.3.1's. The mockups have no clipboard, so the Lesson Complete screen reuses 1.2.8's.
  '1-3-11': {
    pages: {
      PAGE001: { art: art1311('cousins', 335 / 146, 'Three cousins, each holding a gift') },
      PAGE002: { art: art1311('chutney', 345 / 144, 'A girl tasting from a row of five bowls of chutney') },
      PAGE003: { art: art1311('pens', 285 / 163, 'A boy holding up a red pen and a blue pen') },
      PAGE004: { art: art1311('raincoats', 340 / 150, 'A girl frowning at a yellow raincoat and a blue raincoat') },
      PAGE007: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    exampleArt: {
      BLOCK009: [
        art1311('parcels', 198 / 105, 'Three parcels, each with a red label'),
        art1311('samosa', 180 / 83, 'Two boys politely refusing a samosa on a plate'),
      ],
    },
    comparisonArt: {
      BLOCK010: [
        art1311('thumbs', 150 / 100, 'A boy giving a thumbs up'),
        art1311('roads', 214 / 103, 'A road splitting in two, with signs to A and B'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 1.3.12 mockups. Pages 2 and 3 keep a picture beside each example and page 4's two scenes sit in the
  // comparison. The mockup's page 5 pictures show other examples than the approved content (and page 3's books
  // picture a note the content doesn't have), so they are left out. The recap's pencil is the same drawing as 1.3.1's.
  // The mockups have no clipboard, so the Lesson Complete screen reuses 1.2.8's.
  '1-3-12': {
    pages: {
      PAGE001: { art: art1312('wave', 448 / 156, 'A boy and a girl waving to each other across a street') },
      PAGE006: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    exampleArt: {
      BLOCK004: [
        art1312('puppies', 246 / 100, 'Two puppies chasing each other on the grass'),
        art1312('team', 232 / 102, 'Three football players hugging'),
      ],
      BLOCK006: [art1312('twins', 240 / 124, 'A boy and a girl passing a sandal between them')],
    },
    comparisonArt: {
      BLOCK007: [
        art1312('blameother', 195 / 93, 'Two angry boys pointing at each other'),
        art1312('blameself', 192 / 93, 'Two sad boys, each with his hands on his own chest'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 1.3.13 mockups. Pages 2, 5, 6 and 7 keep a picture beside each example (2 with the rule's examples).
  // Beside page 3's two long examples Uncle Ravi and Aunt Rekha outgrow a screen, so they are put together as one row
  // under the intro text. Page 4 opens with its rule and its picture is too wide to sit beside the example, so it closes the page with the
  // takeaway. The recap's pencil is the same drawing as 1.3.1's. The mockups have no clipboard, so the Lesson Complete
  // screen reuses 1.2.8's.
  '1-3-13': {
    pages: {
      PAGE001: { art: art1313('bakery', 325 / 143, 'A bakery with a striped awning and bread in the window') },
      PAGE003: { art: art1313('relatives', 318 / 115, 'A man in glasses on the phone, and a woman in a sari holding a plate of sweets') },
      PAGE004: { art: art1313('meena', 318 / 158, 'A girl and her brother working on a laptop beside a pile of books') },
      PAGE008: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    exampleArt: {
      BLOCK003: [art1313('watch', 100 / 82, 'A wristwatch with a blue strap'), art1313('sandals', 131 / 100, 'A pair of blue sandals')],
      BLOCK008: [art1313('door', 145 / 160, 'A boy at an open door watching someone with a backpack walk away')],
      BLOCK010: [art1313('lunch', 220 / 160, 'Three children, each with a lunch bag')],
      BLOCK012: [
        art1313('committee', 170 / 88, 'A committee of three sitting behind a sign'),
        art1313('team', 191 / 92, 'Three football players pulling on their boots'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 1.3.14 mockups. Every page but the recap has one scene. Pages 2 and 4 open with the mistake card and
  // page 3 with its rule, so their picture closes the page with the takeaway. The recap's pencil is the same drawing
  // as 1.3.1's. The mockups have no clipboard, so the Lesson Complete screen reuses 1.2.8's.
  '1-3-14': {
    pages: {
      PAGE001: { art: art1314('boys', 290 / 168, 'A boy talking while his puzzled friend wonders “he?”') },
      PAGE002: { art: art1314('cooks', 332 / 120, 'A girl stirring a pot while her aunt chats beside her') },
      PAGE003: { art: art1314('chase', 330 / 188, 'A dog chasing a cat up a tree') },
      PAGE004: { art: art1314('news', 290 / 118, 'A newspaper called The Daily News with a picture of a road barrier') },
      PAGE005: { art: art1314('weather', 380 / 152, 'A puzzled boy wondering “They? Who?” beside a weather forecast on TV') },
      PAGE006: { art: art1314('museum', 438 / 158, 'Two children at a museum looking at a dinosaur skeleton and a moon rock') },
      PAGE007: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 1.3.15 mockups. Pages 2–8 open with the mistake card (page 4 after one line), so like 1.2.14 they show
  // their picture with the takeaway. Page 9's mockup picture belongs to a different example than the approved content,
  // so it is left out. The checklist's pencil is the same drawing as 1.3.1's. The mockups have no clipboard, so the
  // Lesson Complete screen reuses 1.2.8's.
  '1-3-15': {
    pages: {
      PAGE001: { art: art1315('magnifier', 148 / 170, 'A boy looking through a magnifying glass') },
      PAGE002: { art: art1315('stadium', 160 / 205, 'Two boys with backpacks outside a stadium') },
      PAGE003: { art: art1315('whisper', 160 / 158, 'A girl whispering a secret to her friend') },
      PAGE004: { art: art1315('parrot', 170 / 190, 'A parrot flapping its wings on a branch') },
      PAGE005: { art: art1315('boats', 145 / 170, 'Two boys sailing paper boats they made') },
      PAGE006: { art: art1315('books', 168 / 138, 'A girl passing a pile of books to a boy') },
      PAGE007: { art: art1315('door', 152 / 188, 'A boy looking at a door as someone knocks') },
      PAGE008: { art: art1315('sitar', 175 / 195, 'A girl playing the sitar') },
      PAGE010: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 1.4.1 mockups. Page 2's row puts together the three icons of its question rows (cut from white
  // cards). Pages 2 and 6 open with a list and page 5 with its rule, so their picture closes the page with the
  // takeaway. Page 4's pencils sit in the comparison (the single pencil was cut from a mint tile). The recap's pencil
  // is the same drawing as 1.3.1's. The mockups have no clipboard, so the Lesson Complete screen reuses 1.2.8's.
  '1-4-1': {
    pages: {
      PAGE001: { art: art141('squirrel', 330 / 132, 'A squirrel holding an acorn on a red roof') },
      PAGE002: { art: art141('questions', 468 / 70, 'A boy pointing at a book, three apples, and a boy pointing at a school bag labelled Ravi’s') },
      PAGE003: { art: art141('doorstep', 340 / 175, 'A key and an envelope on a doormat in front of a door') },
      PAGE005: { art: art141('gate', 430 / 148, 'A boy painting a tall wooden gate') },
      PAGE006: { art: art141('tree', 160 / 215, 'A tree with a sign saying Determiner Family') },
      PAGE007: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    comparisonArt: {
      BLOCK006: [art141('pencils', 150 / 66, 'Three coloured pencils'), art141('pencil', 125 / 60, 'One yellow pencil')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 1.4.2 mockups. Pages 1, 2, 4 and 5 show their scene under the intro text. Page 3 opens with its rule,
  // so the mango and chair close the page with the takeaway. The recap's pencil is the same drawing as 1.3.1's. The
  // mockups have no clipboard, so the Lesson Complete screen reuses 1.2.8's.
  '1-4-2': {
    pages: {
      PAGE001: { art: art142('rainbow', 383 / 182, 'A boy pointing at a rainbow over green hills') },
      PAGE002: { art: art142('kitten', 380 / 170, 'A girl smiling at a kitten beside a pet carrier') },
      PAGE003: { art: art142('mango', 345 / 128, 'A mango and a wooden chair') },
      PAGE004: { art: art142('pilot', 385 / 185, 'A pilot, a plane in the sky, and two boys playing football') },
      PAGE005: { art: art142('tulsi', 370 / 194, 'A girl watering a tulsi plant beside a calendar saying Twice a day') },
      PAGE006: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 1.4.3 mockups. Pages 2, 3, 4 and 6 keep a picture beside each example (2 and 6 with the rule's
  // examples); pages 1 and 5 show their scene under the intro text. The recap's pencil is the same drawing as 1.3.1's.
  // The mockups have no clipboard, so the Lesson Complete screen reuses 1.2.8's.
  '1-4-3': {
    pages: {
      PAGE001: { art: art143('oranges', 315 / 153, 'A boy peeling an orange beside two more oranges') },
      PAGE005: { art: art143('xray', 262 / 160, 'A doctor pointing at an X-ray of a hand') },
      PAGE007: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    exampleArt: {
      BLOCK003: [art143('earring', 108 / 76, 'A gold earring with a pink stone'), art143('lizard', 172 / 86, 'A green lizard on a rock')],
      BLOCK005: [
        art143('ferry', 198 / 118, 'A clock and a ferry on the sea'),
        art143('shopkeeper', 156 / 135, 'A smiling shopkeeper in front of his shelves'),
      ],
      BLOCK007: [
        art143('uniform', 170 / 110, 'A school shirt with a red tie'),
        art143('oneway', 172 / 124, 'A blue One-Way sign with an arrow'),
      ],
      BLOCK010: [art143('bicycle', 205 / 84, 'A blue bicycle'), art143('apple', 190 / 84, 'A big red apple')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 1.4.4 mockups. Pages 1–5 show their scene under the intro text; page 6 keeps a picture beside each
  // example (the biscuit tin and the glass of water). The recap's pencil is the same drawing as 1.3.1's. The mockups
  // have no clipboard, so the Lesson Complete screen reuses 1.2.8's.
  '1-4-4': {
    pages: {
      PAGE001: { art: art144('plant', 362 / 158, 'A boy watering a money plant on a balcony') },
      PAGE002: { art: art144('notebook', 358 / 146, 'A girl writing in a notebook beside books and a pen pot') },
      PAGE003: { art: art144('fan', 360 / 148, 'A boy pointing at a ceiling fan while his mother smiles') },
      PAGE004: { art: art144('moon', 356 / 158, 'A big orange moon in a starry night sky') },
      PAGE005: { art: art144('bag', 450 / 148, 'A pink bag on a chair beside a table with books and a plant') },
      PAGE007: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    exampleArt: {
      BLOCK012: [art144('biscuits', 146 / 98, 'A red tin full of biscuits'), art144('water', 134 / 84, 'A glass of water')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 1.4.5 mockups. Pages 1, 3 and 5 show their scene under the intro text; page 2's mangoes and honey sit
  // beside the rule's two examples. Page 4's tiles draw their icons from LIST_ICONS (meals, languages, subjects,
  // sports, days and months), matching the mockup's tile pictures. The recap's pencil is the same drawing as 1.3.1's.
  // The mockups have no clipboard, so the Lesson Complete screen reuses 1.2.8's.
  '1-4-5': {
    pages: {
      PAGE001: { art: art145('puppets', 370 / 194, 'A boy and a girl with lion and rabbit hand puppets at a puppet theatre') },
      PAGE003: { art: art145('travel', 370 / 212, 'A girl with a map beside signs to Chennai and Japan, with a plane overhead') },
      PAGE005: { art: art145('school', 200 / 238, 'A boy outside his school with a yellow school bus') },
      PAGE006: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    exampleArt: {
      BLOCK003: [art145('mangoes', 190 / 170, 'A basket of mangoes'), art145('honey', 162 / 168, 'A jar of honey with a honey dipper')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 1.4.6 mockups. Pages 1, 3 and 5 show their scene under the intro text; page 2 opens with its rule,
  // so the night owls close the page with the takeaway. Page 4's rice field and burnt rice sit in the comparison (cut
  // from tinted cards). The recap's pencil is the same drawing as 1.3.1's. The mockups have no clipboard, so the
  // Lesson Complete screen reuses 1.2.8's.
  '1-4-6': {
    pages: {
      PAGE001: { art: art146('bees', 365 / 168, 'Bees flying round flowers near a beehive') },
      PAGE002: { art: art146('night', 378 / 172, 'Owls flying and perching under a full moon') },
      PAGE003: { art: art146('temple', 378 / 206, 'Two owls on a wall in front of an old stone temple') },
      PAGE005: { art: art146('koala', 355 / 182, 'A koala asleep on a branch') },
      PAGE006: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    comparisonArt: {
      BLOCK006: [art146('field', 184 / 108, 'A rice field with hills behind'), art146('burnt', 180 / 100, 'A plate of burnt rice')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 1.4.7 mockups. Pages 1 and 4 show their scene under the intro text; pages 2 and 3 open with a rule,
  // so their scene closes the page with the takeaway. Page 5's tiles draw icons from LIST_ICONS (a pen, a pencil box,
  // a bottle), standing in for the mockup's pen, pens and ink. Page 6's newspaper and paper stack sit in the
  // comparison (cut from tinted cards). The recap's pencil is the same drawing as 1.3.1's. The mockups have no
  // clipboard, so the Lesson Complete screen reuses 1.2.8's.
  '1-4-7': {
    pages: {
      PAGE001: { art: art147('umbrella', 290 / 195, 'A boy packing an umbrella and sunscreen into his bag') },
      PAGE002: { art: art147('scooter', 270 / 170, 'A boy with his blue scooter') },
      PAGE003: { art: art147('box', 286 / 168, 'A girl and a boy carrying a box together') },
      PAGE004: { art: art147('guavas', 268 / 200, 'A girl picking guavas from a tree into a basket') },
      PAGE007: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    comparisonArt: {
      BLOCK008: [art147('newspaper', 150 / 72, 'A folded newspaper'), art147('paper', 150 / 90, 'A stack of blank paper')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 1.4.8 mockups. Every page but the recap shows one scene under its intro text; page 3 opens with its
  // rule, so the river, sea and desert panels close the page with the takeaway. The recap's pencil is the same drawing
  // as 1.3.1's. The mockups have no clipboard, so the Lesson Complete screen reuses 1.2.8's.
  '1-4-8': {
    pages: {
      PAGE001: { art: art148('ganga', 366 / 140, 'A boy rowing a boat on the Ganga past the temples of Varanasi') },
      PAGE002: { art: art148('everest', 345 / 118, 'A snowy mountain beside a globe showing Asia') },
      PAGE003: { art: art148('water', 354 / 103, 'A river, a sailing boat on the sea, and a desert with a cactus') },
      PAGE004: { art: art148('islands', 352 / 98, 'A mountain range and a small island with palm trees') },
      PAGE005: { art: art148('countries', 458 / 122, 'A globe beside a signpost to the United Kingdom and the Maldives') },
      PAGE006: { art: art148('fort', 450 / 130, 'The Red Fort with an Indian flag') },
      PAGE007: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 1.4.9 mockups. Pages 1, 4 and 6 show their scene under the intro text. Page 2 keeps a picture beside
  // each of the rule's examples. Beside page 3's two examples the calendar and memory bubble outgrow a screen, so they
  // are put together as one row under the intro text. Page 5's sandals overlap the mango basket in the mockup, so the
  // pointing hand, mangoes and sandals stay one picture; the page opens with its rule, so it closes the page with the
  // takeaway. The recap's pencil is the same drawing as 1.3.1's. The mockups have no clipboard, so the Lesson Complete
  // screen reuses 1.2.8's.
  '1-4-9': {
    pages: {
      PAGE001: { art: art149('jackets', 312 / 164, 'A boy pointing at a yellow jacket nearby and a blue coat farther away') },
      PAGE003: { art: art149('time', 310 / 150, 'A desk calendar saying This Week, and a memory of two children laughing outside a house') },
      PAGE004: { art: art149('beach', 300 / 176, 'A girl on the beach pointing at small shells in the sand') },
      PAGE005: { art: art149('mangoes', 380 / 122, 'A hand pointing at a basket of mangoes, with a pair of pink sandals') },
      PAGE006: { art: art149('school', 392 / 210, 'Two girls with school bags outside their school') },
      PAGE007: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    exampleArt: {
      BLOCK004: [art149('marbles', 138 / 116, 'A glass bowl of marbles'), art149('milk', 126 / 126, 'A carton of milk and a glass of milk')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 1.4.10 mockups. Pages 1, 3 and 5 show their scene under the intro text; page 2 opens with its rule, so
  // the umbrella closes the page with the takeaway. The mockup's page 4 picture
  // shows "Tara's Book" but the approved example is Tara's lunchbox, and its hurt-ankle boy on page 6 belongs to a
  // different example, so both are left out; page 6 keeps the shoes beside the shoes example. The recap's pencil is the
  // same drawing as 1.3.1's. The mockups have no clipboard, so the Lesson Complete screen reuses 1.2.8's.
  '1-4-10': {
    pages: {
      PAGE001: { art: art1410('kite', 354 / 150, 'A boy flying a kite beside a mango tree') },
      PAGE002: { art: art1410('umbrella', 358 / 146, 'A girl under a bright red umbrella in the rain') },
      PAGE003: { art: art1410('friends', 356 / 98, 'Two girls chatting, one introducing the other') },
      PAGE005: { art: art1410('twins', 444 / 120, 'Twin boys giving a thumbs up in their bedroom') },
      PAGE007: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    exampleArt: {
      BLOCK011: [null, art1410('shoes', 224 / 134, 'A girl holding up her blue shoes')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 1.4.11 mockups. Pages 1 and 5 show their scene under the intro text. Pages 2 and 4 keep a picture
  // beside each example (2 with the rule's examples), and page 3's helpers and lone digger sit in the comparison (cut
  // from tinted cards). The recap's pencil is the same drawing as 1.3.1's. The mockups have no clipboard, so the Lesson
  // Complete screen reuses 1.2.8's.
  '1-4-11': {
    pages: {
      PAGE001: { art: art1411('tickets', 374 / 180, 'A boy pointing at a clock and two tickets') },
      PAGE005: { art: art1411('homework', 384 / 122, 'A girl doing homework beside a tin of paint and an empty egg box') },
      PAGE006: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    exampleArt: {
      BLOCK003: [art1411('cousins', 232 / 145, 'Three smiling cousins'), art1411('petrol', 112 / 140, 'A red petrol can')],
      BLOCK007: [art1411('rice', 186 / 130, 'A bowl with a little rice in it'), art1411('cloud', 175 / 130, 'A grey cloud over dry, cracked land')],
    },
    comparisonArt: {
      BLOCK005: [art1411('afew', 186 / 132, 'Three children ready to help'), art1411('few', 176 / 132, 'One boy digging alone')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 1.4.13 mockups. Pages 1, 3, 4 and 6 show their scene under the intro text (page 6's hotel room, triple
  // jump and dozen eggs stay one row, as in the mockup). Page 2 keeps a picture beside each of the rule's examples; page
  // 5 opens with its rule, so the book closes the page with the takeaway. The recap's pencil is the same drawing as
  // 1.3.1's. The mockups have no clipboard, so the Lesson Complete screen reuses 1.2.8's.
  '1-4-13': {
    pages: {
      PAGE001: { art: art1413('kittens', 350 / 140, 'Two kittens sitting on stone steps') },
      PAGE003: { art: art1413('hall', 348 / 142, 'A hall full of red seats facing a screen saying 300 seats') },
      PAGE004: { art: art1413('school', 356 / 156, 'A school beside a sign for the 1st, 2nd and 3rd floors') },
      PAGE005: { art: art1413('book', 452 / 138, 'An open book with chapters 1 to 3 ticked off, beside two books and a plant') },
      PAGE006: { art: art1413('sets', 466 / 122, 'A hotel double room, a boy doing the triple jump, and a dozen eggs') },
      PAGE007: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    exampleArt: {
      BLOCK003: [art1413('balcony', 163 / 108, 'A balcony with a flower pot'), art1413('saplings', 192 / 108, 'Three young saplings')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 1.4.14 mockups. Pages 1, 2 and 4 show a scene under the intro text. The mockup's page 3 picture asks
  // "Whose bag is this?", but the approved example is about a ringing phone, so page 3 has none. The recap's pencil is
  // the same drawing as 1.3.1's. The mockups have no clipboard, so the Lesson Complete screen reuses 1.2.8's.
  '1-4-14': {
    pages: {
      PAGE001: { art: art1414('bus', 490 / 178, 'A girl at a bus stop, thinking about a bus') },
      PAGE002: { art: art1414('kurta', 476 / 124, 'A boy and a girl choosing between a yellow kurta and a green kurta') },
      PAGE004: { art: art1414('thinker', 135 / 222, 'A boy with one finger raised') },
      PAGE005: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 1.4.15 mockups. Page 1 shows its scene under the intro text. Page 2's row puts together the cup,
  // children and gloves of its list tiles (cut from white cards); it opens with the list, so the row closes the page
  // with the takeaway. Pages 3 and 4 keep a picture beside each example and page 5's puppies sit in the comparison. The
  // mockup's pizza "Half" card is not in the approved content. The recap's pencil is the same drawing as 1.3.1's. The
  // mockups have no clipboard, so the Lesson Complete screen reuses 1.2.8's.
  '1-4-15': {
    pages: {
      PAGE001: { art: art1415('samosa', 376 / 188, 'A boy asking for another samosa') },
      PAGE002: { art: art1415('others', 342 / 92, 'A teacup, three children, and a pair of pink gloves') },
      PAGE006: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    exampleArt: {
      BLOCK006: [
        art1415('queue', 182 / 178, 'A long queue at a ticket counter'),
        art1415('hilltop', 184 / 178, 'A girl gazing at a view of mountains'),
      ],
      BLOCK008: [
        art1415('teams', 190 / 140, 'Two footballers in different team shirts, arm in arm'),
        art1415('museum', 183 / 140, 'Visitors queuing to enter a museum'),
      ],
    },
    comparisonArt: {
      BLOCK010: [art1415('whole', 152 / 104, 'A puppy eating a sandwich'), art1415('all', 172 / 104, 'A happy puppy beside an empty plate')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 1.4.16 mockups. Pages 1 and 5 show their scene under the intro text. Pages 2 (a list) and 3 (a rule)
  // open with their card, so the slot-order picture and the kittens close the page with the takeaway. Page 4 keeps the
  // mangoes and the cake beside their examples; the mockup's "Both my grandparents" row is not in the approved content.
  // The recap's pencil is the same drawing as 1.3.1's. The mockups have no clipboard, so the Lesson Complete screen
  // reuses 1.2.8's.
  '1-4-16': {
    pages: {
      PAGE001: { art: art1416('tabla', 382 / 190, 'A boy pointing at his two older brothers playing the tabla') },
      PAGE002: { art: art1416('slots', 372 / 166, 'First, middle, last and noun in order, with a girl pointing at them') },
      PAGE003: { art: art1416('kittens', 376 / 122, 'Two kittens and a girl smiling at them') },
      PAGE005: { art: art1416('puzzle', 372 / 190, 'A boy with an idea, working on a jigsaw puzzle') },
      PAGE006: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    exampleArt: {
      BLOCK006: [art1416('mangoes', 172 / 86, 'A crate of ripe mangoes'), art1416('cake', 172 / 88, 'A chocolate cake with half of it gone')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 1.5.1 mockups. Page 1 shows its scene under the intro text. Pages 2–5 open with a list, rule or
  // comparison, so their scene closes the page with the takeaway (page 2 keeps the boy and the word tiles; its
  // question rows are drawn by the list itself). Page 6's tile icons are too small to reuse. The recap's pencil is the
  // same drawing as 1.3.1's. The mockups have no clipboard, so the Lesson Complete screen reuses 1.2.8's.
  '1-5-1': {
    pages: {
      PAGE001: { art: art151('kitten', 356 / 146, 'A grey kitten asleep on a cushion by a sunny window') },
      PAGE002: { art: art151('words', 352 / 252, 'A thinking boy behind word tiles saying spicy, yellow, tiny and soft') },
      PAGE003: { art: art151('rasam', 354 / 134, 'A boy tasting a bowl of rasam') },
      PAGE004: { art: art151('grandpa', 356 / 132, 'A grandfather telling a story to a smiling boy') },
      PAGE005: { art: art151('owls', 452 / 152, 'One shy owl, and three shy owls on a branch') },
      PAGE007: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 1.5.2 mockups. Pages 1, 4 and 5 show their scene under the intro text and page 3's two concert halls
  // sit in the comparison. Page 2's tiles draw their icons from LIST_ICONS (an elephant-sized arrow, a ball, a palette,
  // a temple, a hand, a lemon, a megaphone and a smiley), matching the mockup's tile pictures. The recap's pencil is the
  // same drawing as 1.3.1's. The mockups have no clipboard, so the Lesson Complete screen reuses 1.2.8's.
  '1-5-2': {
    pages: {
      PAGE001: { art: art152('parrot', 370 / 196, 'A green parrot on a mango tree branch') },
      PAGE004: { art: art152('stream', 370 / 132, 'A boy with a backpack beside a rushing mountain stream') },
      PAGE005: { art: art152('biryani', 252 / 192, 'A steaming bowl of biryani with raita and sliced onion') },
      PAGE006: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    comparisonArt: {
      BLOCK004: [
        art152('opinion', 176 / 134, 'A girl admiring a concert hall'),
        art152('fact', 172 / 134, 'A round concert hall'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 1.5.3 mockups. Pages 1, 3 and 5 show their scene under the intro text and page 4's papayas sit in the
  // comparison (cut from cream cards). Page 2's six names are too long for tiles, so they show as rows and the mockup's
  // tile icons are not used. The recap's pencil is the same drawing as 1.3.1's. The mockups have no clipboard, so the
  // Lesson Complete screen reuses 1.2.8's.
  '1-5-3': {
    pages: {
      PAGE001: { art: art153('kites', 380 / 190, 'A boy and a girl flying kites') },
      PAGE003: { art: art153('guavas', 380 / 186, 'A girl picking guavas into a basket') },
      PAGE005: { art: art153('tiffin', 370 / 192, 'A boy with his school bag beside a steel tiffin') },
      PAGE006: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    comparisonArt: {
      BLOCK006: [art153('ripe', 144 / 80, 'A ripe papaya cut in half'), art153('several', 128 / 64, 'Two papayas')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 1.5.9 mockups (a plain white page, so `art:cutout --page white`). Pages 1 and 5 show their scene
  // under the intro text, page 3's two examples each show their picture beside the explanation, and page 4's rule
  // card is followed by its scene. Page 2's place → adjective pairs show as chips, so the mockup's landmark icons are
  // not used, and page 4's Indian / indian marks aren't in the content. The recap's pencil is the same drawing as
  // 1.3.1's. The mockups have no clipboard, so the Lesson Complete screen reuses 1.2.8's.
  '1-5-9': {
    pages: {
      PAGE001: { art: art159('fair', 379 / 224, 'A boy and a girl slurping noodles at a food fair') },
      PAGE004: { art: art159('shawls', 378 / 154, 'A boy holding up a patterned shawl at a stall in Srinagar') },
      PAGE005: { art: art159('tea', 380 / 197, 'A cup of tea in front of green tea gardens and a Darjeeling Tea sign') },
      PAGE006: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    exampleArt: {
      BLOCK005: [
        art159('cooking', 170 / 134, 'A woman stirring a pot of food'),
        art159('wedding', 170 / 162, 'A smiling bride and groom in wedding clothes'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 1.5.10 mockups (a plain white page, so `art:cutout --page white`). Pages 1 and 3 show their scene
  // under the intro text, page 4's rule examples each show their picture (a tent, a path to the park), and page 5's
  // girl and boy sit in the comparison (the boy's hair overlapped the purple header, which was painted out first).
  // Page 2's pattern names are too long for tiles, so they show as rows and the mockup's tile icons are not used. The
  // recap's pencil is the same drawing as 1.3.1's. The mockups have no clipboard, so the Lesson Complete screen
  // reuses 1.2.8's.
  '1-5-10': {
    pages: {
      PAGE001: { art: art1510('author', 379 / 220, 'An old writer with glasses at his desk beside a Ruskin Bond sign and books') },
      PAGE003: { art: art1510('curly', 382 / 241, 'A smiling girl with long curly hair and a backpack') },
      PAGE006: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    exampleArt: {
      BLOCK006: [
        art1510('tent', 202 / 104, 'A yellow tent among trees'),
        art1510('path', 188 / 92, 'A path winding between trees to a park'),
      ],
    },
    comparisonArt: {
      BLOCK007: [
        art1510('girl', 152 / 104, 'Meena pointing and smiling'),
        art1510('boy', 150 / 113, "Meena's brother smiling"),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 1.5.11 mockups (a plain white page, so `art:cutout --page white`). Page 1 shows its scene under the
  // intro text, pages 2 and 3 follow their rule card with the puppet show, page 5's speaker and sleepy audience sit in
  // the comparison, and page 6's two examples each show their picture (a fallen tree, frozen peas). Page 4's pairs
  // show as chips, so the mockup's row icons are not used. The recap's pencil is the same drawing as 1.3.1's. The
  // mockups have no clipboard, so the Lesson Complete screen reuses 1.2.8's.
  '1-5-11': {
    pages: {
      PAGE001: { art: art1511('stadium', 359 / 181, 'A boy and a girl with painted faces cheering at a stadium final') },
      PAGE002: { art: art1511('puppets', 353 / 179, 'Children laughing at a clown and a princess puppet on a stage') },
      PAGE003: { art: art1511('audience', 354 / 197, 'Three children clapping and laughing in front of a puppet stage') },
      PAGE007: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    comparisonArt: {
      BLOCK006: [
        art1511('speech', 208 / 100, 'A man giving a speech at a podium'),
        art1511('sleepy', 204 / 99, 'A yawning boy and a sleepy girl in the audience'),
      ],
    },
    exampleArt: {
      BLOCK008: [
        art1511('tree', 218 / 118, 'A fallen tree lying across a road'),
        art1511('peas', 219 / 118, 'A bag of frozen peas beside a bowl of peas'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 1.5.12 mockups (a plain white page, so `art:cutout --page white`). Pages 1, 2, 3 and 5 show their
  // scene under the intro text (page 3's one scene pictures both examples: the dal and the stormy sky), and page 4's
  // rule card is followed by its sleeping baby. The beach's pale surf and wet sand run into the picture's edges, so
  // it was filled from the top only and its bottom corners rounded by hand. The recap's pencil is the same drawing
  // as 1.3.1's. The mockups have no clipboard, so the Lesson Complete screen reuses 1.2.8's.
  '1-5-12': {
    pages: {
      PAGE001: { art: art1512('kitten', 372 / 189, 'A striped kitten asleep on a pink cushion') },
      PAGE002: { art: art1512('beach', 372 / 187, 'A boy in a straw hat smiling at the sea') },
      PAGE003: { art: art1512('dal', 376 / 182, 'A steaming bowl of dal under a dark, stormy sky') },
      PAGE004: { art: art1512('baby', 371 / 177, 'A baby asleep in a wooden cot under a starry blanket') },
      PAGE005: { art: art1512('gate', 375 / 179, 'A school building behind a closed gate with a Main Gate sign') },
      PAGE006: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 1.5.13 mockups (a plain white page, so `art:cutout --page white`; the pebble beach's surf runs into
  // its sides, so those edges were kept). Pages 1, 4 and 5 show their scene under the intro text and page 3's rule
  // card is followed by its pebble beach. Page 2's eight groups show as tiles with icons from LIST_ICONS (a thumb, an
  // arrow, a temple, a ball, a palette, a flag, a texture and a steaming pot), standing in for the mockup's pictures.
  // Page 4's right/wrong chips aren't in the content. The recap's pencil is the same drawing as 1.3.1's. The mockups
  // have no clipboard, so the Lesson Complete screen reuses 1.2.8's.
  '1-5-13': {
    pages: {
      PAGE001: { art: art1513('dupatta', 378 / 228, 'A girl holding up a purple silk dupatta in a cloth shop') },
      PAGE003: { art: art1513('pebble', 380 / 203, 'A boy on a beach holding up a smooth round pebble') },
      PAGE004: { art: art1513('car', 377 / 185, 'A smiling grandfather driving a small old blue car') },
      PAGE005: { art: art1513('spicy', 378 / 175, 'A happy boy making an OK sign over a steaming bowl of curry') },
      PAGE006: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 1.5.14 mockups (a plain white page, so `art:cutout --page white`). Page 1 shows its scene under the
  // intro text, page 3's two examples each show their picture (Nani's rose, Leela's chess), page 4's angry mum and
  // broken vase sit in the comparison (their pale blue and pink column tints were painted out first, and the hole in
  // the vase's handle cleared), and page 5's rule card is followed by Arjun's coin jar. Page 2's tiles draw their
  // icons from LIST_ICONS (a heart, a trophy, binoculars, a handshake, a globe and a star), as in the mockup. The
  // recap's pencil is the same drawing as 1.3.1's. The mockups have no clipboard, so the Lesson Complete screen
  // reuses 1.2.8's.
  '1-5-14': {
    pages: {
      PAGE001: { art: art1514('thunder', 380 / 199, 'A startled boy at a window watching a thunderstorm') },
      PAGE005: { art: art1514('coins', 386 / 140, 'A smiling boy dropping a coin into a jar of coins') },
      PAGE006: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    exampleArt: {
      BLOCK005: [
        art1514('rose', 190 / 205, 'A smiling grandmother holding a red rose in her garden'),
        art1514('chess', 181 / 210, 'A girl in glasses thinking over a chessboard'),
      ],
    },
    comparisonArt: {
      BLOCK006: [
        art1514('angry', 196 / 124, 'An angry mother pointing at her sulking son'),
        art1514('vase', 170 / 125, 'A cracked blue vase'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 1.5.15 mockups (a plain white page, so `art:cutout --page white`; the kite scene's word clouds touch
  // its sides, so those edges were kept). Pages 1 and 5 show their scene under the intro text, page 2's puppy and
  // kitten sit in the comparison, and page 4's rule examples each show their picture (a sun, a star; their cream and
  // lavender card tints were painted out first). Page 3's endings show as tiles with icons from LIST_ICONS (rain, a
  // warning sign, a runner, a shirt, a leaf, a child, a medal and gold), as in the mockup. The recap's pencil is the
  // same drawing as 1.3.1's. The mockups have no clipboard, so the Lesson Complete screen reuses 1.2.8's.
  '1-5-15': {
    pages: {
      PAGE001: { art: art1515('kites', 379 / 200, 'A boy flying colourful kites beside clouds saying colourful and homeless') },
      PAGE005: { art: art1515('opposites', 366 / 160, 'A boy and a girl saying unkind means not kind and impossible means not possible') },
      PAGE006: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    comparisonArt: {
      BLOCK003: [
        art1515('puppy', 172 / 130, 'A playful puppy chasing a ball'),
        art1515('kitten', 172 / 135, 'A small grey kitten sitting alone by a doorway'),
      ],
    },
    exampleArt: {
      BLOCK005: [art1515('sun', 118 / 76, 'A bright sun'), art1515('star', 122 / 74, 'A shining star')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 1.5.16 mockups (a plain white page, so `art:cutout --page white`). The mockups cover pages 1–8:
  // page 1 shows the boy writing (cut left of the mockup's Form / Choice / Position tiles, which aren't in the content;
  // his open book runs off the crop, so those edges were kept), and each mistake page 2–8 shows its scene with the
  // warning card. Page 9 has no mockup, so it has no picture. The checklist's pencil is the same drawing as 1.3.1's.
  // The mockups have no clipboard, so the Lesson Complete screen reuses 1.2.8's.
  '1-5-16': {
    pages: {
      PAGE001: { art: art1516('writer', 172 / 193, 'A smiling boy writing in an open book') },
      PAGE002: { art: art1516('apples', 330 / 143, 'A basket of red apples') },
      PAGE003: { art: art1516('boy', 331 / 150, 'A smiling boy with a school bag') },
      PAGE004: { art: art1516('momos', 334 / 132, 'A steamer of momos with a bowl of chutney and a palace in the mountains') },
      PAGE005: { art: art1516('cinema', 334 / 146, 'A bored boy slumped in a cinema seat with popcorn') },
      PAGE006: { art: art1516('painting', 331 / 148, 'A girl painting a mountain picture on an easel') },
      PAGE007: { art: art1516('bucket', 331 / 127, 'A new blue plastic bucket') },
      PAGE008: { art: art1516('baby', 334 / 120, 'A baby asleep under a starry blanket with a teddy bear') },
      PAGE010: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.1.1 mockups (a plain white page, so `art:cutout --page white`; the ferry's wake and the beach's
  // clouds touch their sides, so those edges were kept). Pages 1 and 4 show their scene under the intro text, page 2's
  // comparison is followed by the boy flying kites, and page 3's rule examples each show their picture (Grandma
  // knitting, the firefighter). Page 5's verb kinds are too long for tiles, so they show as rows and the mockup's tile
  // icons are not used. The recap's pencil is the same drawing as 1.3.1's. The mockups have no clipboard, so the Lesson
  // Complete screen reuses 1.2.8's.
  '2-1-1': {
    pages: {
      PAGE001: { art: art211('ferry', 370 / 175, 'A red and white ferry speeding across the water') },
      PAGE002: { art: art211('kites', 360 / 186, 'A boy flying two kites over a beach') },
      PAGE004: { art: art211('giggle', 371 / 170, 'A baby giggling and clapping at a puppy') },
      PAGE006: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    exampleArt: {
      BLOCK004: [
        art211('grandma', 156 / 125, 'A grandmother knitting a pink scarf'),
        art211('firefighter', 156 / 135, 'A smiling firefighter in front of a fire engine'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.1.2 mockups (a plain white page, so `art:cutout --page white`). Pages 1 and 4 show their scene under
  // the intro text (the white fence runs into every edge of page 1's picture, so its corners were rounded by hand),
  // page 2's rule examples each show their picture (the chef, the cousins), page 3's tiles are followed by the three
  // friends, and page 5's comparison shows Riya with her homework and with her tortoise (the cream column tint was
  // painted out first). Page 3's tiles take icons from LIST_ICONS; "Others" has none, since 1.4.1 uses that label for
  // determiners. The recap's pencil is the same drawing as 1.3.1's. The mockups have no clipboard, so the Lesson
  // Complete screen reuses 1.2.8's.
  '2-1-2': {
    pages: {
      PAGE001: { art: art212('painting', 374 / 179, 'A boy painting a white garden fence') },
      PAGE003: { art: art212('helpers', 370 / 163, 'Three friends putting their hands together') },
      PAGE004: { art: art212('mangoes', 374 / 185, 'A girl asking "Does your brother like mangoes?" beside a basket of mangoes') },
      PAGE006: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    exampleArt: {
      BLOCK003: [
        art212('chef', 142 / 133, 'A chef chopping onions'),
        art212('cousins', 144 / 142, 'Two cousins with school bags beside a bus'),
      ],
    },
    comparisonArt: {
      BLOCK007: [
        art212('homework', 176 / 114, 'Riya writing in her homework book'),
        art212('tortoise', 182 / 112, 'Riya smiling at her pet tortoise'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.1.3 mockups (a plain white page, so `art:cutout --page white`; the swing's clouds touch its sides, so
  // those edges were kept, and Mira's thought bubble touches every edge, so her corners were rounded by hand). Page 1
  // shows its scene under the intro text, pages 2 and 4 each show one picture per example (the goalkeeper and Mira; the
  // honey jar and Arjun), and page 5's rule card is followed by the orchestra's pianos. Page 3's tiles take icons from
  // LIST_ICONS (a smiley, a brain, a house, an eye and a link), standing in for the mockup's. The recap's pencil is the
  // same drawing as 1.3.1's. The mockups have no clipboard, so the Lesson Complete screen reuses 1.2.8's.
  '2-1-3': {
    pages: {
      PAGE001: { art: art213('swing', 370 / 218, 'A toddler laughing on a swing under a tree') },
      PAGE005: { art: art213('orchestra', 382 / 156, 'Three grand pianos on a stage under an Orchestra sign') },
      PAGE006: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    exampleArt: {
      BLOCK004: [
        art213('goalkeeper', 199 / 147, 'A goalkeeper diving for a football'),
        art213('choir', 200 / 158, 'A girl thinking about singing in a choir'),
      ],
      BLOCK007: [
        art213('honey', 196 / 148, 'A jar of honey between two flowers'),
        art213('ghost', 199 / 163, 'A boy thinking about a ghost'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.1.4 mockups (a plain white page, so `art:cutout --page white`). Page 1 shows its scene under the intro
  // text, pages 3 and 4 picture each example (the puppy and the girl with an idea; the milk and the height chart), and
  // page 5's comparison shows the curry and Dad tasting it (their mint and pink column tints were painted out first).
  // Where white in the drawing runs into the frame (the puppy's fur, the height chart, the curry's steam, Dad's bowl) the
  // edges were kept and the corners rounded by hand. Page 2's tiles take icons from LIST_ICONS (a link, an eye and a
  // sprout), standing in for the mockup's pictures. The recap's pencil is the same drawing as 1.3.1's. The mockups have no
  // clipboard, so the Lesson Complete screen reuses 1.2.8's.
  '2-1-4': {
    pages: {
      PAGE001: { art: art214('teacher', 373 / 194, 'A teacher pointing at a blackboard that says Teacher') },
      PAGE006: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    exampleArt: {
      BLOCK004: [
        art214('puppy', 157 / 124, 'A hungry puppy with its tongue out'),
        art214('idea', 160 / 135, 'A girl with a light bulb idea'),
      ],
      BLOCK006: [
        art214('milk', 179 / 130, 'A bottle and a glass of milk'),
        art214('taller', 177 / 126, 'A boy beside a height chart with an arrow pointing up'),
      ],
    },
    comparisonArt: {
      BLOCK007: [art214('curry', 176 / 124, 'A steaming bowl of curry'), art214('dad', 182 / 132, 'A man tasting curry from a spoon')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.1.5 mockups (a plain white page, so `art:cutout --page white`; the cat's white body and Ravi's pillow
  // touch their frames, so those edges were kept and the cat's corners rounded by hand). Page 1 shows its scene under
  // the intro text, pages 2 and 3 picture each example (the cat and the coach; the train and the clapping hall), and
  // page 4's comparison shows Ravi reading a comic and reading in his room. The recap's pencil is the same drawing as
  // 1.3.1's. The mockups have no clipboard, so the Lesson Complete screen reuses 1.2.8's.
  '2-1-5': {
    pages: {
      PAGE001: { art: art215('kite', 371 / 211, 'A girl holding a kite beside her laughing brother') },
      PAGE005: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    exampleArt: {
      BLOCK003: [
        art215('cat', 191 / 142, 'A cat leaping at a moth'),
        art215('coach', 195 / 143, 'A coach giving a thumbs up beside his smiling team'),
      ],
      BLOCK005: [
        art215('train', 198 / 149, 'A train pulling in at platform two'),
        art215('hall', 203 / 136, 'Three children clapping in a hall'),
      ],
    },
    comparisonArt: {
      BLOCK006: [art215('comic', 180 / 137, 'Ravi reading a comic'), art215('room', 183 / 137, 'Ravi reading a book in his bedroom')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.1.6 mockups (a plain white page, so `art:cutout --page white`; the swimmer's splash touches both sides,
  // so those edges were kept and the corners rounded by hand). Pages 1–4 each show their scene (the swimmer, the
  // Base / Past / Past Participle stepping stones, Grandpa fixing the clock, the children at the bus), page 5's three
  // patterns show as tiles with icons from LIST_ICONS (scissors, a shopping bag, a microphone), as in the mockup, and
  // page 6 pictures each example (the choir, Mum's marigolds). The recap's pencil is the same drawing as 1.3.1's. The
  // mockups have no clipboard, so the Lesson Complete screen reuses 1.2.8's.
  '2-1-6': {
    pages: {
      PAGE001: { art: art216('swimmer', 308 / 132, 'A boy in goggles swimming happily') },
      PAGE002: { art: art216('stones', 312 / 204, 'A boy stepping across stones labelled Base, Past and Past Participle') },
      PAGE003: { art: art216('clock', 309 / 158, 'A grandfather fixing a wall clock with a screwdriver') },
      PAGE004: { art: art216('bus', 321 / 111, 'Two children hurrying to a yellow bus') },
      PAGE007: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    exampleArt: {
      BLOCK009: [
        art216('choir', 216 / 144, 'Three children singing in a choir'),
        art216('marigolds', 218 / 139, 'A mother holding a bunch of marigolds'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.1.7 mockups (a plain white page, so `art:cutout --page white`; the bike's and Pune's clouds touch their
  // frames, so those edges were kept and the corners rounded by hand). Page 1 shows Asha painting, page 2's rule examples
  // each show their picture (the brother cycling, the family in Pune), page 3's tiles are followed by the lake, and page
  // 4's comparison shows Neha singing and Neha in the choir. Page 3's tiles take the verb-form icons from LIST_ICONS
  // (shared with 2.1.9), not the mockup's swimmers. Page 5's mockup pictures a different example ("I read a book in the library"), so
  // that page has no picture. The recap's pencil is the same drawing as 1.3.1's. The mockups have no clipboard, so the
  // Lesson Complete screen reuses 1.2.8's.
  '2-1-7': {
    pages: {
      PAGE001: { art: art217('mural', 370 / 171, 'A girl painting a flower on an easel') },
      PAGE003: { art: art217('lake', 373 / 123, 'A boy and a girl in life jackets pointing at a lake') },
      PAGE006: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    exampleArt: {
      BLOCK003: [
        art217('bike', 184 / 148, 'A boy cycling to school'),
        art217('pune', 194 / 144, 'Two children in front of a building that says Pune'),
      ],
    },
    comparisonArt: {
      BLOCK006: [art217('sings', 177 / 122, 'Neha singing into a microphone'), art217('choir', 176 / 123, 'Neha singing in a choir')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.1.8 mockups (a plain white page, so `art:cutout --page white`). White clouds, Grandpa's thought bubble
  // and the doctor's coat run into their frames, so those edges were kept and the corners rounded by hand (Grandpa's
  // bubble loses the few pixels that rose above his frame). Pages 1 and 5 show their scene (Rahul with his French book,
  // the doctor), pages 2 and 4 picture each example (the pencil and Meena's tea; the idea and Grandpa), and page 3's
  // comparison shows the garden and the family having lunch. The recap's pencil is the same drawing as 1.3.1's. The
  // mockups have no clipboard, so the Lesson Complete screen reuses 1.2.8's.
  '2-1-8': {
    pages: {
      PAGE001: { art: art218('french', 370 / 193, 'A boy reading a French book, thinking of the French flag') },
      PAGE005: { art: art218('doctor', 374 / 166, 'A doctor with a clipboard seeing a boy and his mother') },
      PAGE006: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    exampleArt: {
      BLOCK003: [art218('pencil', 182 / 147, 'A boy writing with a sharp pencil'), art218('tea', 182 / 132, 'A girl enjoying a cup of tea')],
      BLOCK006: [
        art218('idea', 186 / 154, 'A boy with a light bulb idea'),
        art218('grandpa', 189 / 157, 'A grandfather thinking about his old school'),
      ],
    },
    comparisonArt: {
      BLOCK004: [
        art218('garden', 171 / 132, 'A house with a big flower garden'),
        art218('lunch', 195 / 133, 'A family eating lunch in the garden'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.1.9 mockups (a plain white page, so `art:cutout --page white`; Isha's open book runs off the bottom of
  // her frame, so that edge was kept and the corners rounded by hand). Pages 1–4 each show their scene (Kabir jogging,
  // the "Verb Forms" board, Nani with her clock at the fair, the kids running), and page 5's example shows Isha writing.
  // Page 2's five forms show as tiles with icons from LIST_ICONS shared with 2.1.7 (text, an S, history, a double tick
  // and a clock); the mockup draws plain coloured labels. The recap's pencil is the same drawing as 1.3.1's. The mockups
  // have no clipboard, so the Lesson Complete screen reuses 1.2.8's.
  '2-1-9': {
    pages: {
      PAGE001: { art: art219('jogger', 372 / 214, 'A boy jogging beside a lake') },
      PAGE002: { art: art219('board', 373 / 118, 'A girl pointing at a board that says Verb Forms') },
      PAGE003: { art: art219('clocks', 377 / 152, 'A grandmother fixing a clock near a fair') },
      PAGE004: { art: art219('racket', 372 / 119, 'A boy and a girl running and laughing') },
      PAGE006: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    exampleArt: {
      BLOCK010: [art219('poems', 206 / 158, 'A girl writing poems in a notebook')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.1.10 mockups (a plain white page, so `art:cutout --page white`). Page 1 shows Riya at the fridge,
  // page 3's rule card is followed by Arjun placing the vase, page 4 pictures each example (the ferry in the rain, the
  // puppy), and page 5's comparison shows Riya wondering and Riya at the bookshelf (her rose column tint was painted out
  // first; the shelf's clouds touch its frame top, so that edge was kept). Page 2's kinds are too long for tiles, so they
  // show as rows and the mockup's icons are not used. The recap's pencil is the same drawing as 1.3.1's. The mockups
  // have no clipboard, so the Lesson Complete screen reuses 1.2.8's.
  '2-1-10': {
    pages: {
      PAGE001: { art: art2110('fridge', 374 / 183, 'A girl putting a carton of milk in the fridge') },
      PAGE003: { art: art2110('vase', 369 / 181, 'A boy placing a vase of flowers on a windowsill') },
      PAGE006: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    exampleArt: {
      BLOCK006: [art2110('ferry', 197 / 88, 'A ferry on the water in the rain'), art2110('puppy', 180 / 87, 'A happy puppy')],
    },
    comparisonArt: {
      BLOCK007: [
        art2110('wonder', 178 / 158, 'A girl wondering, with a question mark'),
        art2110('shelf', 188 / 150, 'A girl putting books on the top shelf'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.1.11 mockups (a plain white page, so `art:cutout --page white`). Pages 1 and 4 show their scene under
  // the intro text (Leena with her guitar, the teacher and the line of children), pages 2 and 3 picture each example
  // (the storm and the vet; packing and the reading room), page 5's rule card is followed by the fireworks, and page 6's
  // comparison is followed by the boy feeling the drizzle (the mockup draws one picture for both sentences). The recap's
  // pencil is the same drawing as 1.3.1's. The mockups have no clipboard, so the Lesson Complete screen reuses 1.2.8's.
  '2-1-11': {
    pages: {
      PAGE001: { art: art2111('guitar', 338 / 113, 'A girl singing and playing the guitar') },
      PAGE004: { art: art2111('teacher', 336 / 141, 'A teacher asking a line of children to line up') },
      PAGE005: { art: art2111('fireworks', 396 / 140, 'A mother and son watching fireworks at night') },
      PAGE006: { art: art2111('drizzle', 204 / 165, 'A boy in a raincoat holding out his hand to feel the drizzle') },
      PAGE007: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    exampleArt: {
      BLOCK004: [art2111('storm', 204 / 116, 'A boy indoors watching a rainstorm'), art2111('vet', 204 / 127, 'A girl with a puppy and a paw sign')],
      BLOCK006: [
        art2111('packing', 210 / 118, 'A boy packing a suitcase'),
        art2111('quiet', 212 / 125, 'A girl with a finger to her lips beside a Reading Room sign'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.1.12 mockups (a plain white page, so `art:cutout --page white`; the "give up?" and radio speech
  // bubbles touch their frames, so every edge was kept and the corners rounded by hand). Page 1 shows the girl with her
  // puzzle, page 2's comparison shows the boy looking up at the stars and looking up a word (cropped above the mockup's
  // caption strips), page 4's rule example shows the fan, and page 5's rule card is followed by the girl and the radio.
  // Page 3's phrasal verbs show as tiles with icons from LIST_ICONS, standing in for the mockup's pictures. The recap's
  // pencil is the same drawing as 1.3.1's. The mockups have no clipboard, so the Lesson Complete screen reuses 1.2.8's.
  '2-1-12': {
    pages: {
      PAGE001: { art: art2112('puzzle', 372 / 194, 'A girl at a jigsaw puzzle wondering whether to give up') },
      PAGE005: { art: art2112('radio', 366 / 163, 'A girl pointing at a loud radio, saying turn it down') },
      PAGE006: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    comparisonArt: {
      BLOCK003: [
        art2112('stars', 209 / 113, 'A boy looking up at the night sky'),
        art2112('dictionary', 210 / 129, 'A boy reading a dictionary'),
      ],
    },
    exampleArt: {
      BLOCK005: [art2112('fan', 122 / 148, 'A desk fan')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.1.13 mockups (a plain white page, so `art:cutout --page white`). Pages 2 and 3's comparisons and page
  // 5's make / do pictures sat on tinted columns (rose, cream, aqua), painted out first, with the column border lines
  // cleared. Page 1 shows the umbrella scene, pages 2 and 3 picture each column (borrow / lend, bring / take), pages 4,
  // 6 and 7 picture each example (Grandpa and the closed shop; thunder and the rainbow; the cat and the plates), and
  // page 5's girl baking and boy doing homework are joined into one picture under its two tiles. Page 7's rise / raise
  // note has no picture (the note block takes none). The recap's pencil is the same drawing as 1.3.1's. The mockups have
  // no clipboard, so the Lesson Complete screen reuses 1.2.8's.
  '2-1-13': {
    pages: {
      PAGE001: { art: art2113('umbrella', 337 / 143, 'A boy asking a girl to lend him her umbrella') },
      PAGE005: { art: art2113('makedo', 345 / 128, 'A girl making a cake, and a boy doing his homework') },
      PAGE008: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    comparisonArt: {
      BLOCK003: [art2113('borrow', 164 / 129, 'A boy asking for a scooter'), art2113('lend', 162 / 132, 'A boy offering his scooter')],
      BLOCK004: [
        art2113('bring', 168 / 128, 'A boy bringing his notebook to his teacher'),
        art2113('take', 163 / 126, 'A boy walking away under an umbrella'),
      ],
    },
    exampleArt: {
      BLOCK005: [
        art2113('tell', 214 / 102, 'A boy telling his grandfather some news'),
        art2113('said', 217 / 108, 'A girl saying the shop is closed'),
      ],
      BLOCK009: [art2113('thunder', 219 / 100, 'A boy hearing thunder in a storm'), art2113('rainbow', 220 / 112, 'A girl looking at a rainbow')],
      BLOCK011: [art2113('cat', 167 / 102, 'A cat asleep in the sun'), art2113('plates', 162 / 103, 'A boy laying plates on a table')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.1.14 mockups (two sheets: pages 1–8, and the page 9 checklist; a plain white page, so
  // `art:cutout --page white`). Page 1 shows the boy checking for verbs, each mistake page 2–8 shows its scene with the
  // warning card (page 2's thought bubble rises above its frame, so the crop starts above it), and the checklist shows the
  // girl reading that its mockup draws instead of the usual pencil (cut free of the checklist rows beside her; the pale
  // glow under her desk is part of the drawing). The mockups have no clipboard, so the Lesson Complete screen reuses
  // 1.2.8's.
  '2-1-14': {
    pages: {
      PAGE001: { art: art2114('magnifier', 342 / 134, 'A boy with a magnifying glass checking a list of verbs') },
      PAGE002: { art: art2114('tall', 338 / 159, 'A girl thinking about her tall sister') },
      PAGE003: { art: art2114('guavas', 341 / 148, 'A boy holding a guava at a fruit stall') },
      PAGE004: { art: art2114('bookfair', 343 / 151, 'A boy arriving at a book fair') },
      PAGE005: { art: art2114('riddle', 341 / 154, 'A girl with an idea beside a riddle board') },
      PAGE006: { art: art2114('laptop', 341 / 166, 'A father letting two children use his laptop') },
      PAGE007: { art: art2114('trip', 342 / 163, 'Three children beside a School Trip poster') },
      PAGE008: { art: art2114('tv', 343 / 154, 'A boy turning down a noisy television with the remote') },
      PAGE009: { art: art2114('reader', 400 / 660, 'A girl with a pen, thinking over an open book') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.2.1 mockups (a plain white page, so `art:cutout --page white`). Pages 1, 2, 3 and 5 show their scene
  // (the giggling baby, the rain stopping before the match, the old clock, Sunday afternoon), page 4's rule example shows
  // Meena with the gift, and page 7's kinds are followed by the boy with the Adverbs Map (cut clear of the list rows beside
  // him in the mockup). Page 6's items each hold a question ("Manner – how? gently, well"), so they show as question rows
  // with answer chips, and the mockup's icons are not used. The recap's pencil is the same drawing as 1.3.1's. The mockups
  // have no clipboard, so the Lesson Complete screen reuses 1.2.8's.
  '2-2-1': {
    pages: {
      PAGE001: { art: art221('baby', 341 / 127, 'A baby giggling in her cot beside a teddy bear') },
      PAGE002: { art: art221('rain', 338 / 126, 'Two children cheering as the rain clears over a football pitch') },
      PAGE003: { art: art221('clock', 341 / 139, 'An old mantel clock between books and a potted plant') },
      PAGE005: { art: art221('sunday', 341 / 110, 'Two children meeting beside a Sun Afternoon sign') },
      PAGE007: { art: art221('map', 152 / 322, 'A boy thinking over an open Adverbs Map') },
      PAGE008: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    exampleArt: {
      BLOCK007: [art221('meena', 158 / 152, 'Meena with a neatly wrapped gift')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.2.2 mockups (a plain white page, so `art:cutout --page white`; the nurse's white uniform touches her
  // frame, so its edges were kept). Page 1 shows the nurse with the newborn, page 3 the boys drawing a house well and
  // badly, and page 7 three faces showing feelings (cropped above the mockup's adverb labels, which differ from the
  // content's). Pages 4–6 picture other sentences than the content's (a girl reading, a cake, a girl walking), so they
  // have no picture. The recap shows the boy writing that its mockup draws instead of the pencil (cut clear of the list
  // beside him). The mockups have no clipboard, so the Lesson Complete screen reuses 1.2.8's.
  '2-2-2': {
    pages: {
      PAGE001: { art: art222('nurse', 341 / 152, 'A nurse gently holding a newborn baby') },
      PAGE003: { art: art222('drawings', 343 / 134, 'One boy proud of his house drawing, another unhappy with his scribble') },
      PAGE007: { art: art222('feelings', 340 / 118, 'A cheerful boy, a nervous girl and an angry boy') },
      PAGE008: { art: art222('writer', 152 / 246, 'A boy with a pen, smiling over an open book') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.2.3 mockups (a plain white page, so `art:cutout --page white`). Page 1 shows the plumber with the
  // Tomorrow sign, page 3 pictures each time phrase (the cousins; the vegetable seller), page 5's rule example shows the
  // school bus, and page 6 shows Mum with her Next Month calendar under the rule, where its mockup draws it. Page 5's
  // paint pot pictures its note ("The paint isn't dry yet."), and the note block takes no picture. Page 2's books and
  // clock are decoration, and pages 4 and 7 have no pictures in the mockup. The recap's pencil is the same drawing as
  // 1.3.1's. The mockups have no clipboard, so the Lesson Complete screen reuses 1.2.8's.
  '2-2-3': {
    pages: {
      PAGE001: { art: art223('plumber', 346 / 177, 'A plumber with a toolbox waving beside a Tomorrow sign') },
      PAGE006: { art: art223('job', 343 / 181, 'Mum happy about her new job, beside a Next Month calendar') },
      PAGE008: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    exampleArt: {
      BLOCK005: [
        art223('cousins', 216 / 130, 'Three smiling cousins'),
        art223('seller', 206 / 137, 'A vegetable seller with crates of greens and tomatoes'),
      ],
      BLOCK008: [art223('bus', 210 / 116, 'A yellow school bus')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.2.4 mockups (a plain white page, so `art:cutout --page white`; the keys and kite pictures have white
  // clouds on their right edge, so they were cropped just inside it and cut with `--keep-edge right`). Page 1 shows the
  // twins playing outside, page 3 the boy heading home at dusk under the rule (cropped below the rule card's tail), pages
  // 4, 5 and 7 picture each example (stepping back from the platform, the lift going down; the lost keys, the party
  // balloons; the bus arriving, the kite flying off), and page 6's rule example shows the boy carrying a box (cut clear of
  // the mockup's speech bubble, which repeats the example sentence). Page 6's put + the boxes + downstairs chips aren't
  // used: annotations must spell out the whole sentence ("Please" too) and replace the example's picture. Page 2's icons
  // are decoration. The recap's pencil is the same drawing as 1.3.1's. The mockups have no clipboard, so the Lesson
  // Complete screen reuses 1.2.8's.
  '2-2-4': {
    pages: {
      PAGE001: { art: art224('twins', 340 / 188, 'A boy and a girl playing football outside') },
      PAGE003: { art: art224('home', 339 / 98, 'A boy with a school bag walking home as the sun sets') },
      PAGE008: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    exampleArt: {
      BLOCK007: [
        art224('back', 181 / 100, 'A boy stepping back from the railway track'),
        art224('lift', 181 / 104, 'Lift doors with a down arrow'),
      ],
      BLOCK009: [
        art224('keys', 200 / 91, 'A worried boy thinking about his keys'),
        art224('balloons', 204 / 96, 'A girl waving at a party, with balloons and bunting'),
      ],
      BLOCK011: [art224('boxes', 150 / 132, 'A boy carrying a cardboard box')],
      BLOCK013: [
        art224('bus', 212 / 98, 'A boy waving as a yellow bus arrives'),
        art224('kite', 208 / 93, 'A girl waving as her kite flies away'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.2.5 mockups (a plain white page, so `art:cutout --page white`). The grandmother's pillow, the boy's
  // white shirt (page 4) and the dog's white chest run into the bottom of their frames, so those three were cropped just
  // inside it and cut with `--keep-edge bottom`. Page 1 shows the grandmother waking at five, and pages 4, 5 and 6 show
  // their scene under the rule, where the mockups draw it (Arun and his forgotten lunch box, the girl reading in the
  // library, the boy watching dolphins from the pier). Pages 3 and 7 picture each example (the restaurant, the dog and
  // the postman; the newspaper boy, the girl at her easel). Page 2's scale shows as tiles (always – every time …), and its
  // arrow and pages 4–6's word chips aren't used. The recap's pencil is the same drawing as 1.3.1's. The mockups have no
  // clipboard, so the Lesson Complete screen reuses 1.2.8's.
  '2-2-5': {
    pages: {
      PAGE001: { art: art225('grandma', 340 / 160, 'A grandmother stretching in bed beside a clock showing five') },
      PAGE004: { art: art225('lunchbox', 340 / 151, 'A boy at school remembering his lunch box') },
      PAGE005: { art: art225('library', 340 / 138, 'A girl reading quietly in a library') },
      PAGE006: { art: art225('dolphins', 340 / 133, 'A boy with binoculars watching dolphins jump from the sea') },
      PAGE008: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    exampleArt: {
      BLOCK004: [
        art225('restaurant', 212 / 111, 'A boy eating a meal at a restaurant table'),
        art225('dog', 212 / 104, 'A calm dog in the garden as the postman brings a letter'),
      ],
      BLOCK009: [
        art225('newspaper', 198 / 100, 'A newspaper boy holding the news'),
        art225('easel', 198 / 115, 'A girl painting a flower at an easel'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.2.6 mockups (a plain white page, so `art:cutout --page white`). Page 3's puzzle and fan sat on pale
  // blue example cards and page 4's boys on the mint (very) and pink (too) columns: that tint was flood-filled to white
  // from the crop edge first, then cut as usual (the boys and the puzzle with `--keep-edge bottom`, as the text cards
  // below cut through them). Page 1 shows the boy with his hot tea, page 3 pictures each example, page 4 each column, and
  // pages 5, 6 and 7 show their scene where the mockups draw it (the boy shivering by the river, the girl measuring the
  // rope, the boy at the sunset). Page 2's scale shows as tiles, and its arrow isn't used. The recap's pencil is the
  // same drawing as 1.3.1's. The mockups have no clipboard, so the Lesson Complete screen reuses 1.2.8's.
  '2-2-6': {
    pages: {
      PAGE001: { art: art226('tea', 342 / 188, 'A happy boy holding a steaming cup of tea') },
      PAGE005: { art: art226('river', 342 / 133, 'A boy shivering beside a cold river') },
      PAGE006: { art: art226('rope', 341 / 131, 'A girl holding a rope up to a measuring post') },
      PAGE007: { art: art226('sunset', 341 / 128, 'A delighted boy watching the sun set over a lake') },
      PAGE008: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    exampleArt: {
      BLOCK005: [art226('puzzle', 130 / 77, 'Three jigsaw puzzle pieces'), art226('fan', 166 / 80, 'A ceiling fan turning')],
    },
    comparisonArt: {
      BLOCK006: [
        art226('very', 150 / 118, 'A smiling boy carrying a heavy box'),
        art226('too', 160 / 117, 'A boy straining under a box that is too heavy'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.2.7 mockups (a plain white page, so `art:cutout --page white`). Page 1 shows the boy thinking about
  // rain, page 3 the boy dreaming of the cricket match (the page's one picture, drawn with its comparison), page 4 each
  // rule example (the girl at the puppet show, the chemist outside his shop), and pages 5 and 6 their scene under the
  // rule (Raju at his laptop, the girl outside the bakery). Cut edges: the cricket dream bubble and Raju's desk run into
  // their frames (`--keep-edge top,bottom` / `bottom`); the chemist's white coat joins the page under his frame, so his
  // crop stops inside it (`--keep-edge bottom,left`). Page 7's pictures are two children whose speech bubbles hold the
  // dialogue itself, so that page has none; page 5's crossed-out "won't probably" row and page 2's scale arrow aren't
  // used (the scale shows as tiles). The recap's pencil is the same drawing as 1.3.1's. The mockups have no clipboard,
  // so the Lesson Complete screen reuses 1.2.8's.
  '2-2-7': {
    pages: {
      PAGE001: { art: art227('rain', 340 / 168, 'A boy thinking about a rain cloud') },
      PAGE003: { art: art227('cricket', 344 / 124, 'A boy in a cricket cap dreaming of a match at the stadium') },
      PAGE005: { art: art227('raju', 338 / 128, 'A boy working at his laptop') },
      PAGE006: { art: art227('bakery', 338 / 140, 'A girl wondering outside a bakery') },
      PAGE008: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    exampleArt: {
      BLOCK005: [
        art227('puppet', 165 / 82, 'A smiling girl beside a puppet'),
        art227('chemist', 162 / 72, 'A chemist outside his shop'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.2.8 mockups (a plain white page, so `art:cutout --page white`; Ravi's pale pillow runs into the left
  // of his frame, so that picture was cropped just inside it and cut with `--keep-edge left`). Page 1 shows the children
  // waiting for the ferry, page 4 Ravi asleep at nine, and pages 5 and 7 their scene under the rule, where the mockups
  // draw it (the grandfather on his bicycle, cropped below the rule card; the boy outside Chennai station). Pages 3 and 6
  // picture each example (the principal at assembly, the closed bridge; Mrs Rao at the school, the corner shop's No Kites
  // sign). Page 2's words show as tiles, and their icons aren't used. The recap's pencil is the same drawing as 1.3.1's.
  // The mockups have no clipboard, so the Lesson Complete screen reuses 1.2.8's.
  '2-2-8': {
    pages: {
      PAGE001: { art: art228('ferry', 341 / 173, 'Two children by the railing, watching a ferry arrive') },
      PAGE004: { art: art228('asleep', 339 / 141, 'A boy asleep in bed beside a clock showing nine') },
      PAGE005: { art: art228('grandpa', 341 / 171, 'A grandfather riding a red bicycle') },
      PAGE007: { art: art228('chennai', 341 / 114, 'A boy in front of a Chennai sign and a red station building') },
      PAGE008: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    exampleArt: {
      BLOCK005: [
        art228('principal', 197 / 117, 'A principal speaking at a microphone to the school'),
        art228('bridge', 197 / 110, 'A bridge blocked by a Bridge Closed sign'),
      ],
      BLOCK010: [
        art228('teacher', 201 / 89, 'Mrs Rao in front of the school'),
        art228('shop', 201 / 88, 'A corner shop with a No Kites sign'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.2.9 mockups (a plain white page, so `art:cutout --page white`). Page 6's boys sat on the cream (on
  // purpose) and pink (by accident) columns: that tint was flood-filled to white from the crop edge first, then cut as
  // usual. Page 1 shows the boy outside the flooded school, page 3's rule example the popcorn and clapperboard beside it,
  // page 4 and 7 picture each example (the ferry, Nikhil's savings jar; the goalkeeper, the deleted photos), page 5 the
  // girl hushing beside the sleeping baby, and page 6 each column. Page 3's "semicolon before / comma after" labels and
  // page 4's "Why?" tags aren't used. Page 2's words show as tiles. The recap's pencil is the same drawing as 1.3.1's.
  // The mockups have no clipboard, so the Lesson Complete screen reuses 1.2.8's.
  '2-2-9': {
    pages: {
      PAGE001: { art: art229('flood', 340 / 172, 'A boy in the rain outside a flooded school with a School Closed sign') },
      PAGE005: { art: art229('whisper', 338 / 133, 'A girl with a finger to her lips beside a sleeping baby') },
      PAGE008: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    exampleArt: {
      BLOCK005: [art229('popcorn', 90 / 79, 'Popcorn and a film clapperboard')],
      BLOCK008: [
        art229('ferry', 197 / 112, 'A boy with a backpack watching a ferry'),
        art229('savings', 197 / 134, 'A boy holding a savings jar and dreaming of a cricket bat'),
      ],
      BLOCK013: [
        art229('goalie', 200 / 92, 'A goalkeeper waving in front of the goal'),
        art229('deleted', 203 / 92, 'A worried girl looking at a tablet that says Deleted'),
      ],
    },
    comparisonArt: {
      BLOCK011: [
        art229('purpose', 152 / 106, 'A smiling boy pushing over a tower of blocks'),
        art229('accident', 156 / 106, 'A surprised boy as a tower of blocks topples'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.2.10 mockups (a plain white page, so `art:cutout --page white`). Page 1 shows the girl wondering, with
  // her When? Where? Why? How? bubbles (cropped from above the thought bubble, which rises over the frame, so its white
  // stays). Page 3 draws four question rows where the content has two, so only the askers of its two questions are used
  // (the boy for the concert, the boy in glasses for why). Page 4 shows the boy pointing, cut clear of the mockup's chip
  // list, which repeats the page's tiles (its clouds run into the page above the frame, so the crop starts below and is
  // cut with `--keep-edge top`). Page 7's calendar and hourglass sat on the blue and pink columns, painted white first.
  // Page 5 pictures other questions (a hill, practising) and page 6 has no picture, so neither has one. Page 2's icons
  // aren't used. The recap's pencil is the same drawing as 1.3.1's. The mockups have no clipboard, so the Lesson Complete
  // screen reuses 1.2.8's.
  '2-2-10': {
    pages: {
      PAGE001: { art: art2210('wonder', 339 / 155, 'A girl wondering, beside When, Where, Why and How bubbles') },
      PAGE004: { art: art2210('pointing', 157 / 227, 'A boy with a backpack pointing up with an idea') },
      PAGE008: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    exampleArt: {
      BLOCK004: [art2210('concert', 74 / 78, 'A smiling boy asking a question'), art2210('glasses', 74 / 80, 'A boy in glasses asking a question')],
    },
    comparisonArt: {
      BLOCK009: [art2210('calendar', 77 / 64, 'A calendar page showing December 10'), art2210('hourglass', 52 / 68, 'An hourglass with sand running')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.2.11 mockups (a plain white page, so `art:cutout --page white`). Page 1 shows the boy cycling in the
  // park (cropped below the text card above it), page 2 the girl at Kochi under the rule, page 3 each example (the
  // puppy, the lights going out), page 5 the boy outside the watch shop under the rule, and pages 6 and 7 their example
  // scene (the stamp tin, the Sunday calendar). Page 4's question boy and Grandpa's village sat on the pink and mint
  // columns, painted white first; the boy's "?" bubble runs off the right of his crop, so it was cut with
  // `--keep-edge right`, and the big speech bubbles beside both are left out (they repeat the example sentences). Pages
  // 6 and 7's "in which / on which" rows aren't used. The recap's pencil is the same drawing as 1.3.1's. The mockups
  // have no clipboard, so the Lesson Complete screen reuses 1.2.8's.
  '2-2-11': {
    pages: {
      PAGE001: { art: art2211('park', 342 / 137, 'A boy on his bike in the park, beside a Park sign') },
      PAGE002: { art: art2211('kochi', 338 / 150, 'A girl by the water at Kochi, with a houseboat behind her') },
      PAGE005: { art: art2211('watchshop', 340 / 136, 'A boy outside a watch shop') },
      PAGE008: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    exampleArt: {
      BLOCK005: [
        art2211('puppy', 181 / 98, 'A happy boy hugging his new puppy'),
        art2211('lights', 181 / 101, 'A puzzled girl beside a lamp in the dark'),
      ],
      BLOCK008: [art2211('tin', 340 / 118, 'A boy opening a tin full of stamps')],
      BLOCK010: [art2211('sunday', 340 / 115, 'A girl pointing at a calendar showing Sunday')],
    },
    comparisonArt: {
      BLOCK006: [
        art2211('asking', 128 / 86, 'A puzzled boy with a question mark'),
        art2211('village', 178 / 100, 'Grandpa beside a village house'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.2.12 mockups (a plain white page, so `art:cutout --page white`). Each example's drawing runs into its
  // speech bubble (which repeats the sentence), so every crop stops just left of the bubble's tail; Karan's sky cloud
  // touches that edge, so his was cut with `--keep-edge right`. Page 1 shows the teacher laughing with the children,
  // page 3 each example (the grandmother's smartphone, the mangoes), page 4 each column (Mina with the cake, Mina eating
  // only the cake), page 5 the boy at the 10:00 clock under the rule, and pages 6 and 7 their rule examples (Priya with
  // the tabla; Karan and his sister singing). Page 6's school-band picture belongs to its note, which takes no picture,
  // so it isn't used. The recap's pencil is the same drawing as 1.3.1's. The mockups have no clipboard, so
  // the Lesson Complete screen reuses 1.2.8's.
  '2-2-12': {
    pages: {
      PAGE001: { art: art2212('teacher', 340 / 155, 'A teacher laughing with two children in front of a blackboard') },
      PAGE005: { art: art2212('clock', 338 / 143, 'A boy pointing at a clock showing 10:00') },
      PAGE008: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    exampleArt: {
      BLOCK004: [
        art2212('grandma', 149 / 106, 'A grandmother smiling at her smartphone'),
        art2212('mangoes', 188 / 112, 'A girl eating a mango beside a plate of mangoes'),
      ],
      BLOCK007: [art2212('tabla', 183 / 109, 'A girl playing the tabla')],
      BLOCK009: [
        art2212('karan', 173 / 109, 'A boy singing into a microphone'),
        art2212('sister', 166 / 114, 'A girl singing into a microphone'),
      ],
    },
    comparisonArt: {
      BLOCK005: [
        art2212('onlymina', 173 / 104, 'A girl smiling with a slice of cake'),
        art2212('onlycake', 196 / 108, 'A girl eating a slice of cake'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.2.13 mockups (a plain white page, so `art:cutout --page white`). As in 2.2.12, each example's drawing
  // runs into a speech or thought bubble that repeats the sentence, so the crops stop short of it. Page 4's girl points
  // up at her thought bubble: the bubble's edge above her finger was painted over with the sky beside it, and she was
  // cut with `--keep-edge right`; page 3's two pictures were cropped short (sky and confetti above, the medal below) so
  // the page fits one screen, and cut with `--keep-edge top,bottom` (the knee bandage runs off the bottom). Page 1
  // shows the boy at the station, page 3 each example (the boy after his fall, the shy boy's trophy), page 4 the girl in
  // the rain under the rule, page 5 Leela with the puzzle, page 6 each column (the fallen banyan tree, the girl waving
  // from the bus), and page 7's rule example the boy answering honestly. Page 7's form picture belongs to its note,
  // which takes no picture, and page 2's icons aren't used (its words show as tiles). The recap's pencil is the same
  // drawing as 1.3.1's. The mockups have no clipboard, so the Lesson Complete screen reuses 1.2.8's.
  '2-2-13': {
    pages: {
      PAGE001: { art: art2213('train', 340 / 140, 'A worried boy on a station platform beside a train') },
      PAGE004: { art: art2213('hopeful', 174 / 186, 'A girl in the rain pointing up hopefully') },
      PAGE005: { art: art2213('puzzle', 340 / 125, 'A girl holding a jigsaw piece over a finished puzzle') },
      PAGE008: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    exampleArt: {
      BLOCK004: [
        art2213('fall', 164 / 116, 'A smiling boy with a bandaged knee giving a thumbs up'),
        art2213('trophy', 172 / 112, 'A smiling boy holding a trophy'),
      ],
      BLOCK009: [art2213('honest', 136 / 80, 'A boy raising his hand')],
    },
    comparisonArt: {
      BLOCK008: [
        art2213('tree', 182 / 94, 'A sad boy beside a fallen banyan tree'),
        art2213('bus', 180 / 102, 'A girl waving from a bus window'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.2.14 mockups (a plain white page, so `art:cutout --page white`). Page 1 shows the boy and the barking
  // dog (the dog's white chest runs off the bottom, so `--keep-edge bottom`), page 3 the girl by the sea, page 4 the girl
  // singing at the concert under the rule, page 5 the boy at the zoo gate under the rule, page 6's rule example Anil
  // with his thumb up, and page 7 the boy before the creaking door. Anil sat on the mint "right" card beside a check
  // icon: the icon was blanked and the green card painted white before the cut. Page 6's wrong-way boy belongs to its
  // note, which takes no picture; the How? / Where? / When? and Place / Time chips under pages 4 and 5's sentences
  // aren't used. Page 2's kinds show as tiles, without the icons. The recap's pencil is the same drawing as 1.3.1's.
  // The mockups have no clipboard, so the Lesson Complete screen reuses 1.2.8's.
  '2-2-14': {
    pages: {
      PAGE001: { art: art2214('dog', 342 / 134, 'A boy pointing up as his dog barks happily') },
      PAGE003: { art: art2214('sea', 345 / 113, 'A girl smiling by the sea, with a lighthouse behind her') },
      PAGE004: { art: art2214('concert', 345 / 132, 'A girl singing into a microphone outside a concert hall') },
      PAGE005: { art: art2214('zoo', 345 / 137, 'A boy pointing at the zoo gate, with an elephant inside') },
      PAGE007: { art: art2214('door', 345 / 120, 'A startled boy watching an old wooden door creak open') },
      PAGE008: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    exampleArt: {
      BLOCK008: [art2214('anil', 126 / 94, 'A boy in glasses giving a thumbs up')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.2.15 mockups (a larger 1774×887 sheet; a plain white page, so `art:cutout --page white`). Each
  // drawing runs into a speech bubble that repeats its sentence, so the crops stop short of it; Grandpa's thumb and the
  // shopkeeper's hand reach under their bubbles, so the bubble's edge above them was painted over with the scenery
  // beside it (Grandpa then cut with `--keep-edge top,right`, keeping the pale window and sky). Page 1 shows the girl,
  // the loud radio and Dad; pages 2 and 4 each column (Kavya and her chess; the boy on his daily walk); page 3 Grandpa
  // feeling well; page 5 each example (the high wall, the eagle); page 6's example the boy straining to hear the radio;
  // page 7's rule example the friendly shopkeeper (the girl he speaks to sits under his bubble, so she is left out).
  // Page 3's feel good / feel well icons belong to its note, and page 6's pairs show as rows. The recap's pencil is
  // the same drawing as 1.3.1's. The mockups have no clipboard, so the Lesson Complete screen reuses 1.2.8's.
  '2-2-15': {
    pages: {
      PAGE001: { art: art2215('music', 420 / 105, 'A girl and her dad beside a loud radio') },
      PAGE003: { art: art2215('grandpa', 225 / 136, 'A smiling grandfather in a blanket giving a thumbs up') },
      PAGE008: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    exampleArt: {
      BLOCK008: [art2215('wall', 155 / 90, 'A boy looking up at a high stone wall'), art2215('eagle', 155 / 90, 'An eagle flying over green hills')],
      BLOCK011: [art2215('radio', 182 / 76, 'A boy leaning in to hear a radio')],
      BLOCK012: [art2215('shopkeeper', 212 / 165, 'A smiling shopkeeper reaching out a friendly hand')],
    },
    comparisonArt: {
      BLOCK003: [
        art2215('goodplayer', 120 / 92, 'A girl smiling beside a chess board'),
        art2215('playswell', 120 / 84, 'A girl moving a chess piece'),
      ],
      BLOCK007: [
        art2215('dailywalk', 133 / 96, 'A boy walking along a riverside path'),
        art2215('walkdaily', 133 / 92, 'A boy walking by the river'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.2.16 mockups (a plain white page, so `art:cutout --page white`). Page 1 shows the boy watching the
  // boat on a calm sea, page 3's example the happy puppy (cut from beside the word list, which covers the rest of its
  // scene), page 5 each example (the car rolling backwards, the fans heading home), page 6's example the hand turning
  // the jar lid, and page 7 the boy arriving as the guests wait. Several crops cut through white parts of the drawing
  // (the road's edge line, the fans' bunting and collars, the puppy's chest and clouds), so those edges were kept out of
  // the fill (`--keep-edge`). The crops stop short of the speech bubbles, which repeat the sentences. Pages 2–4's word
  // lists show as chips or rows, without the mockup's check marks. The recap's pencil is the same drawing as 1.3.1's.
  // The mockups have no clipboard, so the Lesson Complete screen reuses 1.2.8's.
  '2-2-16': {
    pages: {
      PAGE001: { art: art2216('boat', 342 / 144, 'A boy smiling at a boat on a calm blue sea') },
      PAGE007: { art: art2216('guests', 340 / 112, 'A boy arriving at a house where two guests are waiting') },
      PAGE008: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    exampleArt: {
      BLOCK006: [art2216('puppy', 122 / 176, 'A happy puppy with its tongue out')],
      BLOCK010: [
        art2216('car', 190 / 93, 'A red car rolling down a slope'),
        art2216('fans', 190 / 80, 'Cheering fans in caps with painted faces'),
      ],
      BLOCK013: [art2216('jar', 202 / 134, 'A hand turning the lid of a jam jar')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.2.17 mockups (a plain white page, so `art:cutout --page white`). Page 1 shows the boy pointing (cut
  // clear of the Watch out for board beside him, which repeats the page's list), and each common-mistake page 2–8 its
  // scene (the choir, Uncle Joe driving in the rain, the bakery, Tanvi at English Club, the library, Sunil studying, the
  // party). Pages 3 and 4 have two-line titles, so their frames start lower. Mistake pages open with their warning card,
  // so the picture sits with the Key Takeaway, as in 2.1.14. The checklist page has no mockup picture, so it uses
  // 1.3.1's pencil, and the mockups have no clipboard, so the Lesson Complete screen reuses 1.2.8's.
  '2-2-17': {
    pages: {
      PAGE001: { art: art2217('pointing', 168 / 195, 'A boy with a backpack pointing up') },
      PAGE002: { art: art2217('choir', 346 / 153, 'A girl singing into a microphone in front of the school choir') },
      PAGE003: { art: art2217('driving', 346 / 128, 'Uncle Joe driving on a wet road in the rain') },
      PAGE004: { art: art2217('bakery', 346 / 131, 'A girl smelling fresh bread outside a bakery') },
      PAGE005: { art: art2217('tanvi', 346 / 133, 'A girl beside an English Club blackboard') },
      PAGE006: { art: art2217('library', 346 / 133, 'A boy with a backpack outside the library') },
      PAGE007: { art: art2217('sunil', 346 / 133, 'A boy writing at his desk under a lamp, beside a pile of books') },
      PAGE008: { art: art2217('party', 346 / 133, 'Three friends clapping at a party with balloons') },
      PAGE009: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.3.1 mockups (a plain white page, so `art:cutout --page white`). Page 1 shows the boy beside the
  // rooftop tomato plants, the whole scene with its speech bubble (rule 4: a bubble inside a scene stays in the crop). Page 2 pictures each column (one temple bell, two bells), cut clear of the bubbles' tails.
  // Page 4 shows the smiling girl (cut just left of her speech bubble, so her pointing hand runs off the edge), page 5
  // the boy in glasses (the bubbles beside his hand were painted out), page 6 the boy wondering who does the action
  // (without his thought bubble, which repeats the rule), and page 7 the book stack. Page 3's agreement table has no
  // drawing. The recap's pencil is the same drawing as 1.3.1's, and the mockups have no clipboard, so the Lesson
  // Complete screen reuses 1.2.8's.
  '2-3-1': {
    pages: {
      PAGE001: { art: art231('tomatoes', 428 / 153, 'A boy pointing up beside tomato plants on a roof, saying the example sentence') },
      PAGE004: { art: art231('girl', 131 / 142, 'A smiling girl in a pink headband') },
      PAGE005: { art: art231('glasses', 148 / 130, 'A smiling boy in glasses holding out his hand') },
      PAGE006: { art: art231('thinking', 111 / 158, 'A boy with his hand on his chin, thinking') },
      PAGE007: { art: art231('books', 128 / 75, 'A stack of three books') },
      PAGE008: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    comparisonArt: {
      BLOCK003: [
        art231('bell', 118 / 104, 'One golden bell hanging in a wooden temple frame'),
        art231('bells', 118 / 106, 'Two golden bells hanging in a wooden temple frame'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.3.2 mockups (a larger 1312×1199 sheet; a plain white page, so `art:cutout --page white`). Page 1
  // shows the boy pointing at the postman by the post box, pages 2, 3 and 7 a picture per rule or example (the kettle and
  // the kites; the two children and the crowd of people; the newspaper and the atom), page 5 each column (the boy
  // telling Rahul he is late, cut clear of his speech bubble; the group of children, cut clear of theirs), page 6 the
  // jeans, scissors and glasses (the pale yellow glow of the example card beneath them painted out), and the recap
  // the girl with her book and a thumbs up. Page 4's pronoun table has no drawing. The mockups have no clipboard, so
  // the Lesson Complete screen reuses 1.2.8's.
  '2-3-2': {
    pages: {
      PAGE001: { art: art232('postman', 309 / 157, 'A boy pointing up beside a postman reading a letter by a red post box') },
      PAGE006: { art: art232('jeans', 295 / 112, 'A pair of jeans, a pair of scissors and a pair of glasses') },
      PAGE008: { art: art232('thumbsup', 122 / 292, 'A smiling girl holding a book and giving a thumbs up') },
    },
    exampleArt: {
      BLOCK003: [
        art232('kettle', 144 / 112, 'A steel kettle letting off steam'),
        art232('kites', 144 / 116, 'Four kites flying above a green field'),
      ],
      BLOCK005: [
        art232('children', 145 / 115, 'A boy and a girl waving happily'),
        art232('people', 138 / 112, 'A crowd of smiling people'),
      ],
      BLOCK011: [
        art232('news', 146 / 117, 'A folded newspaper with NEWS on the front'),
        art232('physics', 147 / 119, 'An atom with three orbits'),
      ],
    },
    comparisonArt: {
      BLOCK008: [
        art232('rahul', 140 / 112, 'A boy pointing and smiling'),
        art232('group', 177 / 111, 'A group of four smiling children'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.3.3 mockups (a plain white page, so `art:cutout --page white`). The mockups were drawn from an
  // earlier draft, so pictures go where they still fit the lesson: page 1 shows Riya and her brother at the fair, page 2
  // the cat and dog asleep by the fire, page 4 the crossed fork and spoon (a pair that goes together; its pale blue
  // card was painted white from the edge before the cut), page 5's "one meal" column the plate of idli and sambar (its bubble's tail painted over with the sky;
  // the "two separate things" column has no picture), page 6 the neighbour (head and shoulders, above the mockup's
  // examples box) and the recap the girl giving a thumbs up (the recap list's last line painted out beside her thumb).
  // Page 3's boy and girl share a speech bubble that covers both their heads, so it is left text-only, as is page 7
  // (a table in the mockup). The mockups have no clipboard, so the Lesson Complete screen reuses 1.2.8's.
  '2-3-3': {
    pages: {
      PAGE001: { art: art233('fair', 416 / 139, 'A girl and her brother smiling at a fair, with a Ferris wheel behind them') },
      PAGE002: { art: art233('pets', 417 / 141, 'A cat and a dog sleeping side by side in front of a fire') },
      PAGE004: { art: art233('cutlery', 86 / 52, 'A fork and a spoon crossed') },
      PAGE006: { art: art233('neighbour', 162 / 102, 'A smiling man in glasses') },
      PAGE008: { art: art233('thumbsup', 103 / 234, 'A smiling girl giving a thumbs up') },
    },
    comparisonArt: {
      BLOCK008: [null, art233('idli', 243 / 118, 'A plate of idli with a bowl of sambar')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.3.4 mockups (a plain white page, so `art:cutout --page white`). Page 1 shows the class beside the zoo
  // bus and page 2 the orchestra (both cut above the sentence pill over their lower edge), pages 3 and 5 a picture per
  // example (the committee and the herd; the two police officers and the grazing cattle), page 4 each column (the jury
  // agreeing, then arguing; cut above their caption pills), page 6 the football team (cut with `--keep-edge bottom` so
  // the ball's white patches stay, and a speck of the bubble's tail painted out), page 7 the family packing (cut from
  // beside the mistake cards) and the recap the boy giving a thumbs up (the recap list's tinted card beside his head
  // painted out). All crops stop short of the speech bubbles, which repeat the sentences. The mockups have no
  // clipboard, so the Lesson Complete screen reuses 1.2.8's.
  '2-3-4': {
    pages: {
      PAGE001: { art: art234('classtrip', 418 / 142, 'Four smiling children with backpacks beside a yellow zoo bus') },
      PAGE002: { art: art234('orchestra', 417 / 134, 'A conductor leading children playing violins and a cello') },
      PAGE006: { art: art234('team', 254 / 105, 'Four boys in blue football kits, arm in arm') },
      PAGE007: { art: art234('family', 132 / 200, 'A mother, father and son packing a purple suitcase') },
      PAGE008: { art: art234('thumbsup', 115 / 234, 'A smiling boy in a blue hoodie giving a thumbs up') },
    },
    exampleArt: {
      BLOCK004: [
        art234('committee', 241 / 89, 'Three people in a meeting around a table'),
        art234('herd', 242 / 90, 'A herd of cows walking across a field'),
      ],
      BLOCK006: [
        art234('police', 225 / 92, 'Two smiling police officers in a park'),
        art234('cattle', 233 / 88, 'Two cows grazing beside a stream'),
      ],
    },
    comparisonArt: {
      BLOCK005: [
        art234('jurydecides', 247 / 79, 'Three jurors sitting calmly together'),
        art234('juryargues', 255 / 86, 'Three jurors arguing with each other'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.3.5 mockups (a plain white page, so `art:cutout --page white`). Page 1 shows the boy pointing up (cut
  // clear of his speech bubble), page 3 the children on the school bus, page 7 the bundle of tickets, and the recap the
  // girl giving a thumbs up. Pages 2, 4 and 5 picture each rule example (the pickle jar and the lemonade; the two
  // sisters with their veenas and the crowd at the gate; the milk jug and the three guests), and page 6 each column
  // (the whole cake, then two slices). The whole cake's white plate and cream run close to the crop's top and bottom,
  // so it was cut with `--keep-edge top,bottom`. All crops stop short of the speech bubbles, which repeat the
  // sentences. The mockups have no clipboard, so the Lesson Complete screen reuses 1.2.8's.
  '2-3-5': {
    pages: {
      PAGE001: { art: art235('pointing', 204 / 164, 'A smiling boy with a backpack pointing up') },
      PAGE003: { art: art235('bus', 264 / 137, 'Four children smiling from the windows of a school bus') },
      PAGE007: { art: art235('tickets', 188 / 99, 'A bundle of pink tickets') },
      PAGE008: { art: art235('thumbsup', 125 / 236, 'A smiling girl giving a thumbs up') },
    },
    exampleArt: {
      BLOCK003: [
        art235('pickle', 164 / 91, 'A jar of mango pickle beside two mangoes'),
        art235('lemonade', 164 / 88, 'A glass of cold lemonade with a straw'),
      ],
      BLOCK007: [
        art235('sisters', 247 / 97, 'Two sisters each playing a veena'),
        art235('gate', 260 / 80, 'A crowd of children waiting at a closed gate'),
      ],
      BLOCK008: [
        art235('milk', 182 / 89, 'A jug and a glass of milk'),
        art235('guests', 202 / 82, 'Three smiling guests'),
      ],
    },
    comparisonArt: {
      BLOCK009: [
        art235('cake', 207 / 68, 'A whole chocolate cake on a plate'),
        art235('slices', 207 / 69, 'Two slices of chocolate cake on plates'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.3.6 mockups (a 1536×1024 sheet of 384×512 screens; a plain white page, so `art:cutout --page white`).
  // Pages 1, 3, 5 and 6 show their scene above the sentence pill (the girl by the numbered seats, the boy and girl with
  // library cards, the bus at the stop, the twins with their bicycles); pages 2 and 4 picture each rule example (the
  // boy with his medal and the shop; the ceiling fan and the three uncles); page 7 each column (the boy with his
  // backpack, then three children). Page 7's boy and the recap girl sat on cream cards: the card was painted white from
  // the edge before the cut, and by hand beside the girl's thumb, whose skin is the card's colour. All crops stop short
  // of the speech bubbles and pills, which repeat the sentences. The mockups have no clipboard, so the Lesson Complete
  // screen reuses 1.2.8's.
  '2-3-6': {
    pages: {
      PAGE001: { art: art236('seats', 363 / 150, 'A girl pointing at a row of numbered red seats') },
      PAGE003: { art: art236('library', 363 / 150, 'A boy and a girl holding library cards beside a bookshelf') },
      PAGE005: { art: art236('bus', 363 / 114, 'A yellow bus beside a bus stop sign') },
      PAGE006: { art: art236('twins', 363 / 129, 'Twin boys smiling with a red bicycle and a blue bicycle') },
      PAGE008: { art: art236('thumbsup', 115 / 268, 'A smiling girl with a backpack giving a thumbs up') },
    },
    exampleArt: {
      BLOCK003: [
        art236('medal', 170 / 88, 'A smiling boy holding up a gold medal'),
        art236('shop', 176 / 95, 'A small shop with a striped awning'),
      ],
      BLOCK005: [
        art236('fan', 194 / 99, 'A ceiling fan in a room'),
        art236('uncles', 195 / 104, 'A man in glasses beside two older men'),
      ],
    },
    comparisonArt: {
      BLOCK009: [
        art236('boy', 97 / 120, 'A smiling boy with a red backpack'),
        art236('children', 158 / 112, 'Three smiling children with backpacks'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.3.7 mockups (a plain white page, so `art:cutout --page white`). Page 1 shows the boy in the old
  // living room (above the sentence pill), page 3 the boy in glasses pointing (beside the word list; its cream card and
  // stray letters painted out), and the recap the girl giving a thumbs up (her cream
  // card painted out). Page 3's book stack sits beside a sentence the lesson gives as a note, which takes no picture. Pages 2, 4, 5 and 6 picture each example (the girl in fresh air, cut short of her
  // speech bubble, and the traffic; the jigsaw and the luggage on the belt; the bottle of water and the bread; the wallet
  // and the alarm clock at the fair), and page 7 each column (a sheet of paper under a tree, the morning papers). All
  // crops stop short of the speech bubbles, which repeat the sentences. The mockups have no clipboard, so the Lesson
  // Complete screen reuses 1.2.8's.
  '2-3-7': {
    pages: {
      PAGE001: { art: art237('furniture', 418 / 165, 'A boy pointing at an old sofa, lamp and bookcase') },
      PAGE003: { art: art237('advice', 130 / 140, 'A boy in glasses pointing up') },
      PAGE008: { art: art237('thumbsup', 124 / 227, 'A smiling girl giving a thumbs up') },
    },
    exampleArt: {
      BLOCK003: [
        art237('fresh', 178 / 92, 'A girl breathing fresh air in a green valley'),
        art237('traffic', 228 / 93, 'Three cars in a city street'),
      ],
      BLOCK006: [
        art237('jigsaw', 200 / 93, 'Jigsaw pieces with one missing'),
        art237('luggage', 200 / 92, 'Two suitcases on a baggage belt'),
      ],
      BLOCK008: [
        art237('water', 181 / 90, 'A bottle and a glass of water'),
        art237('bread', 181 / 87, 'Three slices of bread on a plate'),
      ],
      BLOCK009: [
        art237('money', 208 / 92, 'A wallet with notes beside stacks of coins'),
        art237('time', 228 / 93, 'An alarm clock beside a Ferris wheel at a fair'),
      ],
    },
    comparisonArt: {
      BLOCK010: [
        art237('paper', 203 / 72, 'A sheet of paper lying under a tree'),
        art237('papers', 203 / 85, 'A pile of newspapers'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.3.8 mockups (a plain white page, so `art:cutout --page white`). Pages 1, 2, 3, 5 and 6 show their
  // "this or that" scene above the sentence pill (tea or coffee; the girl thinking of a pen or a pencil; apples or
  // bananas; a sandwich or biscuits; the twins and Asha); pages 4 and 7 picture each example (the brother, then the
  // cousins; Grandpa and Grandma, then the parents), cut short of the speech bubbles; and the recap shows the boy giving
  // a thumbs up (his cream card and a stray word painted out). The wide scenes' white clouds run into their top edge,
  // so they start just below the page margin and were cut with `--keep-edge top`. Page 7's two pictures are cropped to
  // head and shoulders so the page fits one screen, from just inside their scene's border (the clouds run off its
  // edges); the grandparents' scene touches no page at all, so its rounded corners were made transparent by hand. The
  // mockups have no clipboard, so the Lesson Complete screen reuses 1.2.8's.
  '2-3-8': {
    pages: {
      PAGE001: { art: art238('tea', 420 / 129, 'A boy pointing at a cup of tea and a cup of coffee') },
      PAGE002: { art: art238('pencil', 418 / 149, 'A girl at her desk thinking of a pen or a pencil') },
      PAGE003: { art: art238('apples', 420 / 141, 'A boy showing a plate of apples and a bunch of bananas') },
      PAGE005: { art: art238('sandwich', 418 / 90, 'A sandwich on one plate and biscuits on another') },
      PAGE006: { art: art238('twins', 420 / 129, 'Twin boys and a girl smiling together') },
      PAGE008: { art: art238('thumbsup', 141 / 237, 'A smiling boy with a backpack giving a thumbs up') },
    },
    exampleArt: {
      BLOCK005: [
        art238('brother', 200 / 93, 'A boy beside his two cousins'),
        art238('cousins', 196 / 82, 'Two cousins beside a boy'),
      ],
      BLOCK009: [
        art238('grandparents', 137 / 84, 'A grandfather and grandmother in glasses'),
        art238('parents', 135 / 84, 'A father and mother smiling'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.3.9 mockups (a plain white page, so `art:cutout --page white`). Pages 1–4 show their scene above the
  // sentence pill (Priya, the cat and her brothers; the bus and the train; the closed shops and bank; the boy and girl
  // with the bags), page 5 each example (the girl, then the boy and girl; cut short of their speech bubbles), page 6
  // the boy giving a thumbs up (beside the mistake cards, whose edges were painted out), page 7 each column (the coach
  // and the captain, then the coach at the microphone), and the recap the girl giving a thumbs up (her cream card
  // painted out). The scenes' white clouds run into their top and right edges, so those crops start just inside the
  // scene and were cut with `--keep-edge top` (and `right` for the small ones and the shops). The mockups have no
  // clipboard, so the Lesson Complete screen reuses 1.2.8's.
  '2-3-9': {
    pages: {
      PAGE001: { art: art239('cat', 420 / 137, 'A girl pointing at a cat beside her two brothers') },
      PAGE002: { art: art239('train', 420 / 137, 'A yellow bus on a road beside a red train') },
      PAGE003: { art: art239('closed', 416 / 137, 'A shop and a bank, both with Closed signs') },
      PAGE004: { art: art239('bags', 422 / 137, 'A boy and a girl smiling, each with a bag') },
      PAGE006: { art: art239('thumbsup', 122 / 195, 'A smiling boy giving a thumbs up') },
      PAGE008: { art: art239('girl', 130 / 230, 'A smiling girl giving a thumbs up') },
    },
    exampleArt: {
      BLOCK006: [
        art239('she', 148 / 88, 'A smiling girl'),
        art239('theyshe', 148 / 85, 'A boy in glasses and a girl'),
      ],
    },
    comparisonArt: {
      BLOCK008: [
        art239('coach', 186 / 85, 'A coach in a cap beside the team captain'),
        art239('mic', 188 / 85, 'A coach in a cap at a microphone'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.3.10 mockups (a plain white page, so `art:cutout --page white`). The mockups' examples differ from the
  // lesson's on several pages, so only matching pictures are used: page 1 the boy pointing at the lizard (the whole
  // scene, its speech bubble included), page 2 each rule example (the rice, its white grains
  // kept with `--keep-edge top,right`; the three kittens), page 4 the girl wondering (a question page; her books
  // illustrate other sentences, so they aren't used), page 7's first example the class of students (the second example
  // is about sugar, not the mockup's water), and the recap the boy giving a thumbs up (his cream card painted out).
  // Pages 3, 5 and 6 picture other sentences (a tree and ruins; fruit; cars), so they are text-only. The mockups have
  // no clipboard, so the Lesson Complete screen reuses 1.2.8's.
  '2-3-10': {
    pages: {
      PAGE001: { art: art2310('lizard', 420 / 160, 'A boy pointing up at a lizard on the ceiling, saying the example sentence') },
      PAGE004: { art: art2310('wondering', 126 / 185, 'A girl with her finger on her chin and a question mark') },
      PAGE008: { art: art2310('thumbsup', 130 / 220, 'A smiling boy with a backpack giving a thumbs up') },
    },
    exampleArt: {
      BLOCK003: [
        art2310('rice', 200 / 81, 'A blue bowl full of rice'),
        art2310('kittens', 206 / 90, 'Three kittens sitting in a row'),
      ],
      BLOCK009: [art2310('students', 156 / 77, 'Three students smiling at their desks'), null],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.3.11 mockups (a 1536×1024 sheet of 384×512 screens; a plain white page, so `art:cutout --page
  // white`). Pages 1, 5 and 6 show their scene above the sentence pill (the boy at the fort, the voters with their sign,
  // the boy at Mysuru Palace); pages 2, 3 and 7 picture each example (the rain cloud and the running children; the cake
  // and the children by the school; the flat tyre and the hen on her eggs); page 4 each column (three students, then
  // the falling bar chart, kept on its pale blue card like the mint blobs elsewhere); and the recap shows the girl giving a
  // thumbs up (her cream card and the list's last letters painted out). The school and hen scenes' clouds run into their
  // top edge, so those two were cut with `--keep-edge top`. The mockups have no clipboard, so the Lesson Complete
  // screen reuses 1.2.8's.
  '2-3-11': {
    pages: {
      PAGE001: { art: art2311('fort', 362 / 150, 'A boy pointing at an old stone fort') },
      PAGE005: { art: art2311('vote', 362 / 146, 'Three voters smiling, one holding a Vote sign') },
      PAGE006: { art: art2311('mysuru', 358 / 130, 'A boy showing Mysuru Palace behind a Mysuru sign') },
      PAGE008: { art: art2311('girl', 114 / 205, 'A smiling girl giving a thumbs up') },
    },
    exampleArt: {
      BLOCK003: [
        art2311('rain', 192 / 96, 'A dark cloud raining on green leaves'),
        art2311('children', 196 / 110, 'Three children running in a park'),
      ],
      BLOCK004: [
        art2311('cake', 204 / 104, 'A chocolate cake with half of it gone'),
        art2311('school', 204 / 99, 'A boy and a girl walking to school'),
      ],
      BLOCK008: [
        art2311('tyre', 200 / 116, 'A blue car with a flat tyre'),
        art2311('hen', 200 / 115, 'A hen sitting on two eggs in a nest'),
      ],
    },
    comparisonArt: {
      BLOCK005: [
        art2311('students', 186 / 82, 'Three smiling students'),
        art2311('chart', 186 / 80, 'A bar chart on a clipboard with an arrow going down'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.3.12 mockups (a plain white page, so `art:cutout --page white`). Page 1 shows the boy with Little
  // Women, page 2 each title (the Gulliver's Travels book, The Three Musketeers clapperboard), page 3 the Philippines'
  // islands beside its example (the mockup draws "The United States" with the Sydney Opera House, so that example has
  // no picture), page 4 each amount (the stack of notes, the road to the 10 km stone), page 5 the stack of coins under
  // the "separate things" column (the lesson's coins in a jar; the "one amount" column has no picture), page 6 the boy at
  // the blackboard of sums, and the recap the girl giving a thumbs up (her cream card painted out). Page 7's sums are
  // drawn as plain boxes, so it is text-only. The small scenes' clouds run into their top edge, so they were cut with
  // `--keep-edge top`. The mockups have no clipboard, so the Lesson Complete screen reuses 1.2.8's.
  '2-3-12': {
    pages: {
      PAGE001: { art: art2312('novel', 418 / 150, 'A boy pointing at a big copy of Little Women') },
      PAGE006: { art: art2312('blackboard', 416 / 133, 'A boy in glasses pointing at sums on a blackboard') },
      PAGE008: { art: art2312('girl', 116 / 162, 'A smiling girl giving a thumbs up') },
    },
    exampleArt: {
      BLOCK003: [
        art2312('gulliver', 208 / 87, "A copy of Gulliver's Travels with a ship on the cover"),
        art2312('musketeers', 206 / 86, 'A film clapperboard reading The Three Musketeers'),
      ],
      BLOCK004: [art2312('islands', 224 / 87, 'Green islands in a blue sea'), null],
      BLOCK006: [
        art2312('notes', 192 / 56, 'A stack of five-hundred-rupee notes'),
        art2312('road', 192 / 60, 'A winding road beside a 10 km stone'),
      ],
    },
    comparisonArt: {
      BLOCK007: [null, art2312('coins', 115 / 73, 'Two stacks of gold coins')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.3.13 mockups (a 1536×1024 sheet; seven screens, the bottom three wider; a plain white page, so
  // `art:cutout --page white`). Pages 1 and 4 show their scene above the sentence pill (the boy who speaks four
  // languages, with flags in his thought bubble; Ali playing in the band), page 6 Ravi with his dog (cut short of the
  // speech bubble), pages 2 and 3 a picture per example (the girl drawing and the kite shop; the mangoes and the
  // backpacks), page 5 each column (the girl singing alone, then Meera with two girls), and the recap the girl giving a
  // thumbs up (her cream card painted out, by hand beside her thumb, whose skin is the card's colour). Crops stop short
  // of the speech bubbles; scenes whose clouds run into their top edge were cut with `--keep-edge top`. The mockups have
  // no clipboard, so the Lesson Complete screen reuses 1.2.8's.
  '2-3-13': {
    pages: {
      PAGE001: { art: art2313('languages', 366 / 156, 'A boy thinking of flags from four countries') },
      PAGE004: { art: art2313('band', 364 / 155, 'A boy playing guitar in a band with a drummer and a singer') },
      PAGE006: { art: art2313('ravi', 272 / 187, 'A laughing boy hugging his dog') },
      PAGE007: { art: art2313('thumbsup', 166 / 228, 'A smiling girl giving a thumbs up') },
    },
    exampleArt: {
      BLOCK003: [
        art2313('girl', 168 / 104, 'A girl drawing in a notebook'),
        art2313('kites', 176 / 98, 'A kite shop by the beach'),
      ],
      BLOCK004: [
        art2313('mango', 182 / 106, 'A basket of ripe mangoes'),
        art2313('bags', 192 / 92, 'A blue backpack and a pink backpack'),
      ],
    },
    comparisonArt: {
      BLOCK006: [
        art2313('sings', 132 / 86, 'A girl singing into a microphone'),
        art2313('meera', 164 / 100, 'A girl singing beside two other girls'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.3.14 mockups (a plain white page, so `art:cutout --page white`). Page 1 shows the boy pointing at the
  // box of crayons (above the sentence pill); pages 2–7 picture each rule example (the yellow leaves and the curtains;
  // the captain with his players; the girl wondering about her keys and the boy wondering about his uncle, cut short of
  // the bubbles that hold the keys and laptop; the twins and the ferry; the swimmer and the girl eating salad; the socks
  // on the line); and the recap shows the boy giving a thumbs up (his cream card painted out). Pages 3 and 7's second
  // pictures (the captain and the players; the socks on the ground) belong to their notes, which take no picture. The
  // scenes' clouds run into their top edge, so they were cut with `--keep-edge top`. The mockups have no clipboard, so
  // the Lesson Complete screen reuses 1.2.8's.
  '2-3-14': {
    pages: {
      PAGE001: { art: art2314('crayons', 416 / 129, 'A boy pointing at a box of crayons on a shelf') },
      PAGE008: { art: art2314('thumbsup', 130 / 181, 'A smiling boy with a backpack giving a thumbs up') },
    },
    exampleArt: {
      BLOCK003: [
        art2314('leaves', 200 / 90, 'A branch of yellow leaves'),
        art2314('curtains', 196 / 82, 'Pink curtains at a window'),
      ],
      BLOCK004: [art2314('captain', 244 / 96, 'A ship captain beside three players in blue')],
      BLOCK006: [
        art2314('keys', 128 / 88, 'A girl with a question mark, thinking'),
        art2314('uncle', 128 / 86, 'A boy in glasses with a question mark'),
      ],
      BLOCK007: [
        art2314('twins', 224 / 79, 'Twin children with backpacks, waving'),
        art2314('ferry', 236 / 78, 'A white ferry on the water'),
      ],
      BLOCK008: [
        art2314('swimming', 240 / 82, 'A boy in goggles swimming in the sea'),
        art2314('eating', 240 / 90, 'A girl eating a bowl of salad'),
      ],
      BLOCK009: [art2314('socks', 240 / 94, 'Two blue socks pegged on a washing line')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.4.1 mockups (a 1217×1293 sheet of five screens; a plain white page, so `art:cutout --page white`).
  // The mockups cover pages 1–5 only. Page 1 shows the boy and the Kerala monsoon (above the sentence pill), page 2 the
  // girl under the thundercloud (the whole
  // scene, with the sentence pill and its subject / verb labels), page 3 the bell with the children lining up beside its example, and the
  // fragment page 5 the boy pointing (its speech bubble's tail and the pill border above him painted out). Page 4's
  // three small pictures belong to its list, which takes no picture; pages 6–8 have no mockup. The recap's pencil is
  // the same drawing as 1.3.1's, and the Lesson Complete screen reuses 1.2.8's clipboard.
  '2-4-1': {
    pages: {
      PAGE001: { art: art241('monsoon', 384 / 160, 'A boy pointing at monsoon rain over palm trees') },
      PAGE002: { art: art241('thunder', 380 / 206, 'A girl under a thundercloud, with Thunder rumbled labelled subject and verb') },
      PAGE003: { art: art241('bell', 172 / 104, 'A school bell ringing') },
      PAGE005: { art: art241('pointing', 172 / 138, 'A smiling boy pointing up') },
      PAGE009: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    exampleArt: {
      BLOCK006: [art241('lineup', 210 / 110, 'Three children lining up outside school')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.4.2 mockups (a plain white page, so `art:cutout --page white`). Page 1 shows the boy and the old
  // fisherman mending his net, and page 7 the class playing kabaddi (both above their sentence pills); page 2 the little
  // brother with his stone, page 4 the smiling teacher and page 5 the puppy with the slipper (each cut short of its
  // speech bubble, above the subject / predicate labels); page 3 a picture per example (the boy's head, the parrot's
  // upper half, cropped short so the page fits one screen); and page
  // 6's rule example the gate (the boy beside it shares his space with the speech bubble, so he is left out). The scenes'
  // clouds run into their top edge, so they were cut with `--keep-edge top`. The recap shows the girl giving a thumbs up
  // (her cream card painted out). The mockups have no clipboard, so the Lesson Complete screen reuses 1.2.8's.
  '2-4-2': {
    pages: {
      PAGE001: { art: art242('fisherman', 418 / 115, 'A boy pointing at an old fisherman mending his net by the sea') },
      PAGE002: { art: art242('brother', 184 / 168, 'A smiling boy holding up a shiny stone') },
      PAGE004: { art: art242('teacher', 160 / 120, 'A smiling teacher in glasses holding a book') },
      PAGE005: { art: art242('puppy', 172 / 139, 'A happy puppy with a pink slipper') },
      PAGE007: { art: art242('kabaddi', 418 / 89, 'Three children playing kabaddi on a field') },
      PAGE008: { art: art242('girl', 134 / 188, 'A smiling girl giving a thumbs up') },
    },
    exampleArt: {
      BLOCK004: [
        art242('boy', 86 / 66, 'A smiling boy'),
        art242('parrot', 119 / 86, 'A red parrot on a branch'),
      ],
      BLOCK009: [art242('gate', 150 / 108, 'A tall iron gate between two pillars')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.4.3 mockups (a 1536×1024 sheet of 384×512 screens; a plain white page, so `art:cutout --page
  // white`). Page 1 shows the boy pointing at the ducks (the whole scene,
  // speech bubble included); page 3 a picture per example (the boy with the watermelon, the girl with her
  // kite); pages 4 and 6 each column (the boy, then the clock, its pale blue card painted out; Priya, then the boy who
  // stands for "became"); page 5's rule example the temple (the umbrella belongs to its note, which takes no picture);
  // page 7 the boy hugging the stray puppy; and the recap the girl giving a thumbs up (her cream card, in three shades,
  // and the list's last letters painted out). Crops stop short of the speech bubbles; scenes whose clouds run into their
  // top edge were cut with `--keep-edge top`. Page 2's list has no drawing. The mockups have no clipboard, so the Lesson
  // Complete screen reuses 1.2.8's.
  '2-4-3': {
    pages: {
      PAGE001: { art: art243('ducks', 370 / 208, 'A boy pointing at three ducklings by a pond, saying the example sentence') },
      PAGE007: { art: art243('puppy', 166 / 177, 'A laughing boy hugging a puppy') },
      PAGE008: { art: art243('girl', 142 / 182, 'A smiling girl giving a thumbs up') },
    },
    exampleArt: {
      BLOCK004: [
        art243('watermelon', 182 / 140, 'A boy carrying a big watermelon'),
        art243('kite', 192 / 130, 'A girl flying a kite'),
      ],
      BLOCK006: [art243('temple', 96 / 86, 'A small golden temple')],
    },
    comparisonArt: {
      BLOCK005: [
        art243('umbrellaboy', 160 / 146, 'A smiling boy'),
        art243('clock', 112 / 112, 'A wall clock'),
      ],
      BLOCK008: [
        art243('met', 162 / 144, 'A smiling girl pointing'),
        art243('became', 162 / 134, 'A smiling boy pointing'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.4.4 mockups (a 1536×1024 sheet of 384×512 screens; a plain white page, so `art:cutout --page
  // white`). Pages 1, 2, 3 and 5 show the whole scene with its speech bubble (Nani handing over the card; the waiter with the menu and the boy; Leela and the parrot;
  // the girl giving away her bicycle). Page 4 shows Dad with the cricket bat and the boy; page 7 a picture per example
  // (the teacher's class and the boy asking Arun, each the whole scene with its bubble); and the
  // recap the boy pointing up (the list's last line and his cream card painted out). Page 6's verb list has no
  // drawing. The mockups have no clipboard, so the Lesson Complete screen reuses 1.2.8's.
  '2-4-4': {
    pages: {
      PAGE001: { art: art244('nani', 356 / 168, 'A grandmother handing a girl a birthday card, saying the example sentence') },
      PAGE004: { art: art244('dad', 196 / 130, 'A father holding a cricket bat beside his son') },
      PAGE005: { art: art244('bicycle', 356 / 162, 'A girl handing her pink bicycle to a friend, saying the example sentence') },
      PAGE008: { art: art244('pointing', 168 / 92, 'A smiling boy pointing up') },
    },
    exampleArt: {
      BLOCK003: [art244('waiter', 356 / 160, 'A waiter holding a menu for a smiling boy, with the example sentence')],
      BLOCK004: [art244('parrot', 356 / 244, 'A girl holding out a green chilli to a parrot, with the example sentence')],
      BLOCK009: [
        art244('teacher', 356 / 128, 'A teacher telling her class a story, with the example sentence'),
        art244('arun', 356 / 100, 'A boy asking Arun for his pencil, with the example sentence'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.4.5 mockups (a 1536×1024 sheet of 384×512 screens; a plain white page, so `art:cutout --page
  // white`). The mockups' examples differ from the lesson's on pages 3 and 5–7 (a list; reading and helping; soup and
  // a book; a room full of books), so only matching pictures are used: page 1 the boy at the lighthouse and page 4 the
  // girl saying "It's me" (both the
  // whole scene with its speech bubble), page 2 Aunt Rekha under each column (the dentist, then calm; their pale blue and green cards painted
  // out), and the recap the boy giving a thumbs up (his cream card painted out). The mockups have no clipboard, so the
  // Lesson Complete screen reuses 1.2.8's.
  '2-4-5': {
    pages: {
      PAGE001: { art: art245('lighthouse', 360 / 177, 'A boy pointing at an old lighthouse by the sea, saying the example sentence') },
      PAGE004: { art: art245('me', 356 / 236, 'A smiling girl pointing at herself, saying It’s me') },
      PAGE008: { art: art245('thumbsup', 160 / 88, 'A smiling boy giving a thumbs up') },
    },
    comparisonArt: {
      BLOCK003: [
        art245('dentist', 106 / 114, 'A smiling woman in glasses and a white coat'),
        art245('calm', 108 / 114, 'A woman in a white coat, smiling calmly with her eyes closed'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.4.6 mockups (a 1536×1024 sheet of 384×512 screens; a plain white page, so `art:cutout --page
  // white`). Page 1 shows the boy pointing at the car on the wet road (the whole scene
  // with its speech bubble); pages 2, 3 and 5 a picture per example, each cut short of its speech bubble (Asha and Dadu; Grandpa
  // with his newspaper and the boy opening the window; the boy after his walk and the girl who painted the fence, cropped to head and shoulders so the page fits one
  // screen); page
  // 4's rule example the whole scene of Kiran with his trophy, speech bubble included; page 6's rule example the two children
  // with the puzzle (the right-way picture; the confused pair belongs to the note); page 7 each column (the tidy bed,
  // then the 7:00 clock); and the recap the boy pointing up. Cream, green and blue cards behind the small pictures were
  // painted out before the cut. The mockups have no clipboard, so the Lesson Complete screen reuses 1.2.8's.
  '2-4-6': {
    pages: {
      PAGE001: { art: art246('rain', 356 / 174, 'A boy pointing at a car on a wet road in the rain, saying the example sentence') },
      PAGE008: { art: art246('pointing', 156 / 70, 'A smiling boy pointing up') },
    },
    exampleArt: {
      BLOCK003: [
        art246('asha', 96 / 94, 'A smiling girl in a school uniform'),
        art246('dadu', 100 / 90, 'A smiling grandfather in glasses'),
      ],
      BLOCK004: [
        art246('news', 104 / 96, 'A happy grandfather reading a newspaper'),
        art246('window', 192 / 86, 'A boy opening a window'),
      ],
      BLOCK005: [art246('kiran', 360 / 150, 'A girl announcing that Kiran, holding a gold trophy, is the winner')],
      BLOCK006: [
        art246('walks', 82 / 62, 'A smiling boy'),
        art246('painted', 76 / 60, 'A smiling girl in a pink headband'),
      ],
      BLOCK007: [art246('puzzle', 147 / 93, 'A boy and a girl doing a jigsaw puzzle')],
    },
    comparisonArt: {
      BLOCK009: [
        art246('bed', 177 / 82, 'A neatly made pink bed'),
        art246('clock', 129 / 68, 'A red alarm clock showing 7:00'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.4.7 mockups (a 1536×1024 sheet of 384×512 screens; a plain white page, so `art:cutout --page
  // white`). The mockups' examples differ from the lesson's on pages 4–7 (a boy with a telescope, hot soup, Arjun
  // running for the bus, the bus that walks), so only matching pictures are used: page 1 the girl pointing at the girl
  // with the red kite, and page 3 the peanut seller in his white cap (both the
  // whole scene with its speech bubble), and the recap the boy pointing up (his cream card painted out). Page 2's list has no
  // drawing. The mockups have no clipboard, so the Lesson Complete screen reuses 1.2.8's.
  '2-4-7': {
    pages: {
      PAGE001: { art: art247('kite', 370 / 151, 'A girl pointing at another girl flying a red kite, saying the example sentence') },
      PAGE003: { art: art247('peanuts', 362 / 181, 'A smiling man in a white cap selling peanuts, with the example sentence') },
      PAGE008: { art: art247('pointing', 164 / 84, 'A smiling boy pointing up') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.4.8 mockups (a 1536×1024 sheet of 384×512 screens; a plain white page, so `art:cutout --page
  // white`). Pages 1, 4 and 5 show their whole scene with its speech bubble (the boy and
  // the hissing pressure cooker; the girl and the baby giggling in her pram; Grandpa reading on the porch); page 3
  // the whole scene of Rahul looking nervous, with his thought bubble and the verb notebook (its pale sky would be lost
  // to the cutout, so it was cut with every edge kept and `--round 10`); page 6 the boy pointing up (beside step 4 of
  // the list, its card and the row's last word painted out); page 7 the boy detective on his own pale card, a clean
  // rounded rectangle stopping short of the steps panel (`--keep-edge` on every side, `--round 8`); and the recap the girl giving a thumbs up.
  // Page 2's five small babies belong to its list rows, which take no picture. The mockups have no clipboard, so the
  // Lesson Complete screen reuses 1.2.8's.
  '2-4-8': {
    pages: {
      PAGE001: { art: art248('cooker', 360 / 154, 'A boy pointing at a hissing pressure cooker, saying the example sentence') },
      PAGE003: { art: art248('rahul', 362 / 222, 'A worried boy thinking Rahul seems nervous, beside a notebook naming the verb, its type and the SVC pattern') },
      PAGE004: { art: art248('pram', 368 / 152, 'A girl smiling at a laughing baby in a pram, saying the example sentence') },
      PAGE005: { art: art248('grandpa', 363 / 150, 'A grandfather reading the newspaper on the porch, with the example sentence') },
      PAGE006: { art: art248('step4', 138 / 88, 'A smiling boy pointing up') },
      PAGE007: { art: art248('detective', 128 / 168, 'A laughing boy in a detective hat holding a magnifying glass') },
      PAGE008: { art: art248('girl', 130 / 168, 'A smiling girl giving a thumbs up') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.4.9 mockups (a 1536×1024 sheet of 384×512 screens; a plain white page, so `art:cutout --page
  // white`). Every scene is cut whole with its speech bubble (rule 4): the yawning toddler, the creaking ceiling fan,
  // the children giggling in the back seat (their bubble rises above the scene into the intro card, whose pink was
  // cleared first), the grandparents near Udupi, page 5's two dogs (one per column), page 6's volcano and visitors (one
  // per example; the volcano's sky is too pale for the cutout, so it is a clean rounded card: every edge kept,
  // `--round 10`) and the girl pointing at the bell. Crops stop above the caption pills under the scenes. The recap
  // shows the boy giving a thumbs up (his cream card, the list line beside his hair and the card's divider painted
  // out). The mockups have no clipboard, so the Lesson Complete screen reuses 1.2.8's.
  '2-4-9': {
    pages: {
      PAGE001: { art: art249('toddler', 370 / 182, 'A tired toddler yawning in bed, saying the example sentence') },
      PAGE002: { art: art249('fan', 370 / 196, 'A boy looking up at a creaking ceiling fan, with the example sentence') },
      PAGE003: { art: art249('car', 366 / 256, 'Three children giggling in the back seat of a car, with the example sentence') },
      PAGE004: { art: art249('udupi', 372 / 187, 'A grandfather and grandmother outside a village house, with the example sentence') },
      PAGE007: { art: art249('bell', 362 / 176, 'A girl pointing at a ringing bell, saying Please listen to the bell') },
      PAGE008: { art: art249('thumbsup', 150 / 92, 'A smiling boy giving a thumbs up') },
    },
    exampleArt: {
      BLOCK008: [
        art249('volcano', 360 / 84, 'An erupting volcano, with Volcanoes erupt'),
        art249('visitors', 368 / 88, 'Two visitors walking away with their bags, with Our visitors have left'),
      ],
    },
    comparisonArt: {
      BLOCK006: [
        art249('barked', 236 / 112, 'A dog barking in a yard, with The dog barked in the yard'),
        art249('lives', 236 / 116, 'A dog beside its kennel, with The dog lives in the yard'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.4.10 mockups (a 1536×1024 sheet of 384×512 screens; a plain white page, so `art:cutout --page
  // white`). Every scene is cut whole with its speech bubble (rule 4): the boy and the goat with his homework, the hen
  // and the rooster (one per column), Grandma feeding the sparrows, the boy in the red cap catching the ball (his bubble
  // runs to the scene's edge, so that edge was kept and the corner rounded), the class planting saplings, and Mum
  // peeling mangoes. Page 6's sentence pill only runs along the bottom of its scene (Asha and Ravi at the sink), so that
  // crop stops above it. Crops stop above the word tiles under the scenes. The recap shows the boy giving a thumbs up
  // (his cream card painted out). The mockups have no clipboard, so the Lesson Complete screen reuses 1.2.8's.
  '2-4-10': {
    pages: {
      PAGE001: { art: art2410('goat', 370 / 174, 'A boy pointing at a goat eating his homework, saying the example sentence') },
      PAGE003: { art: art2410('grandma', 366 / 168, 'A grandmother feeding sparrows, saying the example sentence') },
      PAGE004: { art: art2410('cap', 368 / 156, 'A boy in a red cap catching a cricket ball, with the example sentence') },
      PAGE005: { art: art2410('class', 370 / 159, 'A girl and a boy planting saplings, with the example sentence') },
      PAGE006: { art: art2410('cups', 366 / 120, 'A girl washing cups and a boy drying them at the sink') },
      PAGE007: { art: art2410('mum', 366 / 172, 'A mother slicing mangoes, with the example sentence') },
      PAGE008: { art: art2410('thumbsup', 156 / 92, 'A smiling boy giving a thumbs up') },
    },
    comparisonArt: {
      BLOCK003: [
        art2410('hen', 366 / 98, 'A hen pecking a rooster, with The hen pecked the rooster'),
        art2410('rooster', 366 / 100, 'A rooster pecking a hen, with The rooster pecked the hen'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.4.11 mockups (a 1536×1024 sheet of 384×512 screens; a plain white page, so `art:cutout --page
  // white`). Page 1 is the whole scene of the girl and the rooftop garden with its speech bubble (the bubble runs to
  // the scene's edge, so that edge was kept and the corner rounded). On pages 2–7 the sentence sits on a card along the
  // scene's left edge, so each picture is the clean rectangle of drawing beside it (rule 4), cut with every edge kept and
  // `--round 10`: the library, the puppy and the dark sky (one per example), the police officer and the boy with a star
  // (one per column), the two friends, Grandma (head and shoulders, above the card below her) and the icy lake. The
  // recap shows the boy giving a thumbs up (his cream card and the list text beside him painted out). The mockups have
  // no clipboard, so the Lesson Complete screen reuses 1.2.8's.
  '2-4-11': {
    pages: {
      PAGE001: { art: art2411('garden', 362 / 166, 'A girl pointing at a rooftop garden, saying the example sentence') },
      PAGE005: { art: art2411('girls', 168 / 174, 'Two smiling girls, arm in arm') },
      PAGE007: { art: art2411('lake', 172 / 142, 'A frozen lake among snowy pine trees') },
      PAGE008: { art: art2411('thumbsup', 128 / 112, 'A smiling boy giving a thumbs up') },
    },
    exampleArt: {
      BLOCK003: [art2411('library', 126 / 152, 'A big new library building')],
      BLOCK004: [
        art2411('puppy', 168 / 112, 'A strong puppy running on the grass'),
        art2411('sky', 168 / 114, 'Dark clouds over a line of trees'),
      ],
      BLOCK007: [art2411('grandma', 108 / 112, 'A tired, smiling grandmother resting her cheek on her hand')],
    },
    comparisonArt: {
      BLOCK005: [
        art2411('police', 128 / 126, 'A smiling police officer in uniform'),
        art2411('famous', 128 / 122, 'A happy boy beside a gold star'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.4.12 mockups (a 1536×1024 sheet of 384×512 screens; a plain white page, so `art:cutout --page
  // white`). Every scene is cut whole with its speech bubbles (rule 4), as a clean rounded rectangle from just inside its
  // frame (every edge kept, `--round 10`): Nikhil and his neighbour with both sentences, the coach throwing the ball,
  // Ammu at the post box and Papa cooking (one per example), the boy passing the book to Grandpa, the boy with the gift
  // and the boy with the globe (one per example), the teacher at the board and the two boys thinking about the thief.
  // The Grandpa and teacher bubbles rise above their scenes, so those crops start higher and the bubbles' insides were
  // protected before the cut (their thin outlines let the page fill leak in). Crops stop above the caption pills and
  // the "Not this" cards. The recap shows the boy giving a thumbs up (his cream card painted out). The mockups have no
  // clipboard, so the Lesson Complete screen reuses 1.2.8's.
  '2-4-12': {
    pages: {
      PAGE001: { art: art2412('nikhil', 362 / 206, 'Nikhil lending his neighbour a ladder, with both example sentences') },
      PAGE004: { art: art2412('grandpa', 358 / 166, 'A boy passing a book to Grandpa, saying Please pass it to Grandpa') },
      PAGE007: { art: art2412('thief', 354 / 136, 'A boy describing a thief to his friend') },
      PAGE008: { art: art2412('thumbsup', 124 / 88, 'A smiling boy giving a thumbs up') },
    },
    exampleArt: {
      BLOCK003: [art2412('coach', 358 / 160, 'A coach throwing a ball to Arjun, with the example sentence')],
      BLOCK004: [
        art2412('ammu', 354 / 102, 'A girl posting a letter, with the example sentence'),
        art2412('papa', 354 / 98, 'A father cooking dinner for two guests, with the example sentence'),
      ],
      BLOCK007: [
        art2412('bought', 360 / 126, 'A boy giving a gift to his sister, with the example sentence'),
        art2412('show', 360 / 132, 'A boy holding a globe in front of the class, with the example sentence'),
      ],
      BLOCK008: [art2412('teacher', 358 / 175, 'A boy asking his teacher to explain the rule')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.4.13 mockups (a 1536×1024 sheet of 384×512 screens; a plain white page, so `art:cutout --page
  // white`). Every scene is cut whole with its speech bubble (rule 4), as a clean rounded rectangle from just inside its
  // frame (every edge kept, `--round 10`): the girl and the cosy puppy; the grumpy queue and the gate (pages 2–4 picture
  // each rule example: the queue and the gate, the villagers and uncle Bablu, the teachers with Arjun's painting and the
  // film); page 5 each column (the girl with the trophy, the girl with the cake), cut short of the label cards on their
  // right; page 6 Dad giving Meena the dress, below the sentence pill and above the is-test card; and page 7 each
  // example (the sunlit walls, Tara singing), above their word-pattern pills. The recap mockup has no character, so it
  // uses 1.3.1's pencil, and the Lesson Complete screen reuses 1.2.8's clipboard.
  '2-4-13': {
    pages: {
      PAGE001: { art: art2413('blanket', 362 / 154, 'A girl tucking a sleepy puppy under a warm blanket, saying the example sentence') },
      PAGE008: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    exampleArt: {
      BLOCK003: [
        art2413('queue', 360 / 128, 'A grumpy boy in a long queue, with the example sentence'),
        art2413('gate', 360 / 112, 'A boy pointing at a wooden gate, with the example sentence'),
      ],
      BLOCK004: [
        art2413('villagers', 356 / 130, 'A villager pointing at Mrs Iyer, with the example sentence'),
        art2413('bablu', 356 / 106, 'A boy beside his uncle Bablu, with the example sentence'),
      ],
      BLOCK005: [
        art2413('teachers', 360 / 134, "A teacher praising Arjun's painting, with the example sentence"),
        art2413('film', 360 / 100, 'A boy thinking about a film, with the example sentence'),
      ],
      BLOCK007: [art2413('dad', 360 / 96, 'A father giving a girl a new pink dress')],
      BLOCK008: [
        art2413('sun', 356 / 92, 'The bright sun shining on white walls, with the example sentence'),
        art2413('tara', 356 / 100, 'A girl singing beside a Best Singer sign, with the example sentence'),
      ],
    },
    comparisonArt: {
      BLOCK006: [
        art2413('captain', 214 / 104, 'A girl holding a trophy as her teammates cheer'),
        art2413('cake', 214 / 134, 'A girl holding a birthday cake as her friends smile'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.4.14 mockups (a 1536×1024 sheet of 384×512 screens; a plain white page, so `art:cutout --page
  // white`). The mockups' examples differ from the lesson's on pages 4, 6 and 7 (other never / rarely / seldom
  // sentences; "I like this book"; "I can't swim"), so those pages are text-only. Page 1 is the boy and the kite and
  // page 2 the postwoman at the post box, each the whole scene with its speech bubble (the postwoman's bubble rises above
  // her scene, so the crop starts higher and the bubble's inside was protected before the cut); page 3 the bus scene,
  // with "Here comes the bus!", which the page's text mentions; page 5 only the trophy beside the bubble, since the
  // mockup's bubble says "he" where the lesson has Meera; and the recap the boy giving a thumbs up (his cream card
  // painted out). Scene crops are clean rounded rectangles (`--round 10`). The mockups have no clipboard, so the Lesson
  // Complete screen reuses 1.2.8's.
  '2-4-14': {
    pages: {
      PAGE001: { art: art2414('kite', 360 / 142, 'A boy pointing at a kite, saying the example sentence') },
      PAGE003: { art: art2414('bus', 244 / 112, 'A school bus arriving, with Here comes the bus') },
      PAGE005: { art: art2414('trophy', 70 / 130, 'A gold trophy with a star') },
      PAGE008: { art: art2414('thumbsup', 150 / 70, 'A smiling boy giving a thumbs up') },
    },
    exampleArt: {
      BLOCK003: [art2414('postwoman', 360 / 178, 'A postwoman holding a letter by a post box, with the example sentence')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.4.15 mockups (a 1536×1024 sheet of 384×512 screens; a plain white page, so `art:cutout --page
  // white`). Scenes are clean rounded rectangles from just inside their frames (every edge kept, `--round 10`), each
  // with its whole speech bubble (rule 4): the boy and his cousin's scooter, the class at the planetarium (the list page),
  // the bus scene with the full sentence, the boy at the beach beside the mistake cards, the rain cloud and the station
  // (one per example; the cloud's pale card painted out), Priya's statement bubble, and the shop and the puppy (one per
  // example). The puppy's bubble rises into the shop scene above it, so that crop starts higher, the bits of the shop
  // scene beside the bubble were filled with this scene's sky, and the bubble's inside was protected before the cut.
  // The recap shows the boy giving a thumbs up (his cream card painted out). The mockups have no clipboard, so the
  // Lesson Complete screen reuses 1.2.8's.
  '2-4-15': {
    pages: {
      PAGE001: { art: art2415('cousin', 360 / 150, 'A boy pointing at his cousin’s pink scooter, saying the example sentence') },
      PAGE002: { art: art2415('planetarium', 360 / 128, 'Three children outside the planetarium') },
      PAGE004: { art: art2415('beach', 90 / 198, 'A smiling boy giving a thumbs up at the beach') },
      PAGE008: { art: art2415('thumbsup', 140 / 72, 'A smiling boy giving a thumbs up') },
    },
    exampleArt: {
      BLOCK004: [art2415('bus', 360 / 200, 'The class arriving at the planetarium by bus, with the example sentence')],
      BLOCK007: [
        art2415('cloud', 86 / 74, 'A rain cloud'),
        art2415('station', 122 / 80, 'A railway station'),
      ],
      BLOCK009: [art2415('priya', 360 / 103, 'A girl thinking of Priya, saying It’s a statement, so use normal word order')],
      BLOCK011: [
        art2415('shop', 360 / 104, 'A boy asking what time the shop opens'),
        art2415('puppy', 360 / 114, 'A girl wondering why the puppy is whimpering'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.4.16 mockups (a 1536×1024 sheet of 384×512 screens; a plain white page, so `art:cutout --page
  // white`). The mockups' examples differ from the lesson's on pages 3, 4, 5 and 7 (mangoes, guitar and zoo; "Where do
  // you live?"; "Where you go?"; "Who called you?"), so those pages are text-only. Pages 1 and 2 are whole scenes with
  // their speech bubbles, as clean rounded rectangles (every edge kept, `--round 10`): the boy asking about his sister's
  // bicycle, and the library and the guests (one per example). Page 6's rule example shows the plate of samosas (its
  // pale cyan row tint painted out; the bubble beside it is a text card). The recap shows the boy giving a thumbs up
  // (his cream card painted out). The mockups have no clipboard, so the Lesson Complete screen reuses 1.2.8's.
  '2-4-16': {
    pages: {
      PAGE001: { art: art2416('bicycle', 360 / 160, 'A boy asking about his sister on her bicycle, with the example question') },
      PAGE008: { art: art2416('thumbsup', 130 / 72, 'A smiling boy giving a thumbs up') },
    },
    exampleArt: {
      BLOCK003: [
        art2416('library', 356 / 102, 'A boy asking about the library, with the example question'),
        art2416('guests', 356 / 122, 'A girl asking about the guests who have arrived, with the example question'),
      ],
      BLOCK007: [art2416('samosa', 128 / 66, 'A plate of samosas with chutney')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.4.17 mockups (a 1536×1024 sheet of 384×512 screens; a plain white page, so `art:cutout --page
  // white`). Every scene is cut whole with its speech bubble (rule 4), as a clean rounded rectangle from just inside its
  // frame (every edge kept, `--round 10`): the girl and the sleeping baby (above the pill under it), the project and
  // Tara's birthday (one per example), the shops, the okra and the doorbell (one per example), the girl explaining the
  // double negative beside the warning cards, and the bus stop and the tiger (one per example). Page 5 shows the boy
  // beside the short-form list, and the recap the boy cheering (his cream card painted out). The mockups have no
  // clipboard, so the Lesson Complete screen reuses 1.2.8's.
  '2-4-17': {
    pages: {
      PAGE001: { art: art2417('baby', 362 / 206, 'A girl beside her sleeping baby brother, saying the example sentence') },
      PAGE003: { art: art2417('shops', 360 / 220, 'A boy pointing at a quiet shop, saying the example sentence') },
      PAGE005: { art: art2417('shortforms', 116 / 226, 'A smiling boy giving a thumbs up') },
      PAGE006: { art: art2417('trip', 360 / 104, 'A girl explaining that don’t is already negative, beside a backpack and map') },
      PAGE008: { art: art2417('cheer', 176 / 118, 'A smiling boy cheering with his fist up') },
    },
    exampleArt: {
      BLOCK003: [
        art2417('project', 360 / 104, 'A boy beside his laptop, with the example sentence'),
        art2417('tara', 360 / 112, 'A girl beside a birthday cake and present, with the example sentence'),
      ],
      BLOCK005: [
        art2417('okra', 362 / 102, 'A boy beside a plate of okra, with the example sentence'),
        art2417('doorbell', 362 / 108, 'A girl beside a doorbell, with the example sentence'),
      ],
      BLOCK009: [
        art2417('busstop', 360 / 98, 'A boy beside an empty bus stop, with the example sentence'),
        art2417('tiger', 360 / 90, 'A girl beside a picture of a tiger, with the example sentence'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.5.1 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Every picture is a scene cut as a clean rounded rectangle from just inside its frame (every edge kept,
  // `--keep-edge top,bottom,left,right --round 10`), since the scenes' pale skies join the bubbles' white to the edge:
  // the girl asking for the pickle jar, whole with her speech bubble; the guest bedroom under page 4's two speakers
  // (their bubbles have no frame, and the comparison already shows both sentences); the two children leaving school;
  // and the two children at the Sentence Classification signpost. Pages 2 and 3 draw their pictures on tinted rows, and
  // the recap's boy is half hidden by a button, so those pages are text-only. The Lesson Complete screen reuses 1.2.8's
  // clipboard.
  '2-5-1': {
    pages: {
      PAGE001: { art: art251('pickle', 360 / 152, 'A girl pointing at a pickle jar, saying Please pass the pickle jar') },
      PAGE004: { art: art251('guestroom', 362 / 68, 'A tidy guest bedroom with a bed, a lamp and a plant') },
      PAGE005: { art: art251('school', 102 / 132, 'Two children with school bags running out of school') },
      PAGE006: { art: art251('map', 420 / 88, 'Two children beside a signpost that says Sentence Classification') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.5.2 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Every picture is cut whole with its speech bubble (rule 4), as a clean
  // rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`): the bubbles' white joins
  // the page through their tails, so a fill from the edge would empty them. Page 1 is the boy at the museum; the rules
  // on pages 3 and 5 show the grandmother on her way to market and the "Are you coming to the party?" bubble beside a
  // notepad; page 4 the boy asking for water and the girl by the open window (one per example); and page 6 the calm
  // boy and the amazed girl before the hills (one per comparison item, the label pills left out). Page 2's pictures sit
  // in tinted rows and the recap's boy is half hidden by a button, so those pages are text-only. The Lesson Complete
  // screen reuses 1.2.8's clipboard.
  '2-5-2': {
    pages: {
      PAGE001: { art: art252('museum', 364 / 180, 'A boy pointing at a museum, saying The museum is closed on Mondays') },
    },
    exampleArt: {
      BLOCK004: [art252('grandma', 362 / 204, 'A grandmother with a basket walking to the market, saying the example sentence')],
      BLOCK006: [
        art252('water', 286 / 118, 'A boy asking for a glass of water, beside a glass on a table'),
        art252('chilly', 284 / 80, 'A girl saying It’s chilly in here, beside an open window'),
      ],
      BLOCK007: [art252('party', 336 / 82, 'The question Are you coming to the party, beside a notepad and pen')],
    },
    comparisonArt: {
      BLOCK009: [
        art252('calm', 372 / 100, 'A boy calmly saying the view from the hill is beautiful'),
        art252('amazed', 372 / 106, 'An amazed girl saying What a beautiful view this is'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.5.3 mockup (a 1536×1024 sheet of eight 384×512 screens; a plain white page). Its sentences match the
  // lesson's. Every picture is cut whole with its speech bubbles (rule 4), as a clean rounded rectangle with every edge
  // kept (`--keep-edge top,bottom,left,right --round 10`), since a fill from the edge would empty the bubbles. Page 1 is
  // the boy and the goldfish; the rules on pages 3, 4 and 6 show the girl at the bus stop, Ravi and the football, and the
  // girl wondering where the cat is; page 5 the chemist and the skates (one per example); and page 7 the direct question
  // and the one inside a statement (one per comparison item, the label pills left out). Page 2's pictures sit in tinted
  // rows and the recap's boy is half hidden by a button, so those pages are text-only. The Lesson Complete screen reuses
  // 1.2.8's clipboard.
  '2-5-3': {
    pages: {
      PAGE001: { art: art253('goldfish', 366 / 162, 'A boy beside a goldfish bowl, asking Have you fed the goldfish') },
    },
    exampleArt: {
      BLOCK004: [art253('bus', 358 / 166, 'A girl at a bus stop, asking Shall we walk or take the bus')],
      BLOCK005: [art253('football', 366 / 168, 'A boy asking Does Ravi like football, and a girl answering Yes, he does')],
      BLOCK006: [
        art253('chemist', 368 / 92, 'A boy asking Is the chemist open, beside a shop, with the answer No, it isn’t'),
        art253('skate', 368 / 92, 'A girl asking Can your brother skate, beside roller skates, with the answer No, he can’t'),
      ],
      BLOCK007: [art253('wonder', 364 / 136, 'A girl wondering where the cat is hiding, thinking of a cat under a table')],
    },
    comparisonArt: {
      BLOCK008: [
        art253('direct', 250 / 92, 'A boy asking Where is the cat hiding, beside a question mark'),
        art253('inside', 250 / 106, 'A girl saying Tell me where the cat is hiding, beside a full stop'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.5.4 mockup (a 1536×1024 sheet of eight 384×512 screens; a plain white page). Its sentences match the
  // lesson's. Every picture is cut whole with its speech bubble (rule 4), as a clean rounded rectangle with every edge
  // kept (`--keep-edge top,bottom,left,right --round 10`), since a fill from the edge would empty the bubbles. Page 1 is
  // the girl stirring the dal; page 3's example the boy folding paper beside the Fold / Cut steps (part of the scene);
  // the rules on pages 4, 5 and 6 show the monkeys and their sign, the carrom game, and the waiting area; and page 7 the
  // direct command and the polite request (one per comparison item, the label pills left out). Page 2's pictures sit in
  // tinted rows and the recap's boy is half hidden by a button, so those pages are text-only. The Lesson Complete screen
  // reuses 1.2.8's clipboard.
  '2-5-4': {
    pages: {
      PAGE001: { art: art254('dal', 364 / 205, 'A girl stirring a pot of dal, saying Stir the dal gently') },
    },
    exampleArt: {
      BLOCK004: [art254('fold', 362 / 190, 'A boy folding paper, saying the example sentence, beside the steps Fold and Cut')],
      BLOCK005: [art254('monkeys', 366 / 155, 'A boy saying Don’t feed the monkeys, beside monkeys and a Do not feed sign')],
      BLOCK007: [art254('carrom', 364 / 196, 'Three children at a carrom board, one saying Let’s play carrom after dinner')],
      BLOCK009: [art254('waiting', 362 / 212, 'A receptionist in a waiting area, saying Please wait here for a moment, to a girl')],
    },
    comparisonArt: {
      BLOCK010: [
        art254('carry', 276 / 98, 'A boy holding a box, told Carry these bags upstairs, beside the stairs'),
        art254('could', 276 / 110, 'A man asking a boy Could you carry these bags upstairs, please'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.5.5 mockup (a 1536×1024 sheet of eight 384×512 screens; a plain white page). Its sentences match the
  // lesson's. Every picture is cut whole with its speech bubble (rule 4), as a clean rounded rectangle with every edge
  // kept (`--keep-edge top,bottom,left,right --round 10`), since a fill from the edge would empty the bubbles. Page 1 is
  // the girl at the noisy market; the rules on pages 2, 3, 4 and 6 show the watermelon, the mangoes and the rain (one
  // per example), the holidays, and the lucky escape from the bus. Page 5's warning has no picture slot (its sunset
  // strip is cut by the rows above it), page 7's pictures sit in tinted rows and the recap's boy is half hidden by a
  // button, so those pages are text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '2-5-5': {
    pages: {
      PAGE001: { art: art255('market', 364 / 178, 'A surprised girl at a busy market, saying What a noisy market this is') },
    },
    exampleArt: {
      BLOCK003: [art255('watermelon', 364 / 208, 'A boy amazed by a huge watermelon, saying What an enormous watermelon')],
      BLOCK004: [
        art255('mangoes', 362 / 112, 'A girl pointing at a basket of mangoes, saying What delicious mangoes these are'),
        art255('weather', 362 / 110, 'A boy in the rain, saying What awful weather we’re having'),
      ],
      BLOCK005: [art255('holidays', 366 / 206, 'A boy with open arms by a seaside school, saying How quickly the holidays went')],
      BLOCK007: [art255('escape', 364 / 212, 'A relieved girl beside a passing bus, saying What a lucky escape we had')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.5.6 mockup (a 1536×1024 sheet of eight 384×512 screens; a plain white page). The mockup's examples
  // differ from the lesson's on pages 3 to 7 (Aren't you coming…?; umbrellas and time; tea and an exam; hardly saw him;
  // He did not hardly eat), so those pages are text-only, as are page 2 (pictures in tinted rows) and the recap (its
  // boy half hidden by a button). Page 1 shows the boy beside the bus with the Affirmative and Negative bubbles (The bus
  // has come. / The bus hasn't come., both sentences of page 2), cut whole as a clean rounded rectangle with every edge
  // kept (`--keep-edge top,bottom,left,right --round 10`). The Lesson Complete screen reuses 1.2.8's clipboard.
  '2-5-6': {
    pages: {
      PAGE001: { art: art256('bus', 368 / 206, 'A boy beside a bus, with an affirmative and a negative sentence about it') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.5.7 mockup (a 1536×1024 sheet of eight 384×512 screens; a plain white page). Its sentences match the
  // lesson's. Every picture is cut whole with its speech bubble (rule 4), as a clean rounded rectangle with every edge
  // kept (`--keep-edge top,bottom,left,right --round 10`), since a fill from the edge would empty the bubbles. Page 1 is
  // the boy and the peacock; page 3's example the girl and the rooster; and the rules on pages 2, 4, 5 and 6 show the
  // uncle on his tractor, Ravi and Asha singing, the children laughing and clapping, and the children asleep in the car
  // (its bubble rises above the scene, so the crop starts higher). Page 7's pictures are tinted text cards that repeat
  // the comparison, and the recap's boy is half hidden by a button, so those pages are text-only. The Lesson Complete
  // screen reuses 1.2.8's clipboard.
  '2-5-7': {
    pages: {
      PAGE001: { art: art257('peacock', 364 / 176, 'A boy pointing at a peacock, saying The peacock spread its feathers') },
    },
    exampleArt: {
      BLOCK003: [art257('tractor', 364 / 196, 'A man driving a red tractor on a farm, with the example sentence')],
      BLOCK004: [art257('rooster', 362 / 190, 'A girl beside a rooster on a fence at sunrise, with the example sentence')],
      BLOCK005: [art257('festival', 366 / 196, 'A boy and a girl singing into microphones at a festival, with the example sentence')],
      BLOCK006: [art257('laughed', 364 / 166, 'A boy laughing and a girl clapping, with the example sentence')],
      BLOCK007: [art257('asleep', 364 / 206, 'Two children asleep in the back of a car after the fair, with the example sentence')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.5.8 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its examples differ from the lesson's on pages 3 to 6 (It was raining…; The power went off…; The dog barked…;
  // Rohan finished his project…), so no example is pictured there. Page 1 is the boy, the bus stop and the auto, with
  // the lesson's sentence; pages 3 and 5 show the boy whose bubble only states the page's rule ("Use a comma before the
  // joining word." and "A compound sentence has two clauses; a simple sentence has one."). Each is cut whole with its
  // bubble as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`). Page 2's
  // girl sits on the FANBOYS rows and the recap's boy is half hidden by a button, so those pages are text-only, as are
  // pages 4 and 6. The Lesson Complete screen reuses 1.2.8's clipboard.
  '2-5-8': {
    pages: {
      PAGE001: { art: art258('auto', 364 / 180, 'A boy at a bus stop beside an auto, saying The bus was late, so we took an auto') },
      PAGE003: { art: art258('comma', 356 / 124, 'A boy saying Use a comma before the joining word') },
      PAGE005: { art: art258('count', 424 / 120, 'A boy saying a compound sentence has two clauses and a simple sentence has one') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.5.9 mockup (a 1536×1024 sheet of eight 384×512 screens; a plain white page). Its sentences match the
  // lesson's. Every picture is cut whole with its speech bubble (rule 4), as a clean rounded rectangle with every edge
  // kept (`--keep-edge top,bottom,left,right --round 10`), since a fill from the edge would empty the bubbles. Page 1 is
  // the boy and the floodlights (stopping short of the clause cards under the scene); the rules on pages 3, 4 and 5 show
  // the boy thinking about rain (with the scene's own strip giving the whole sentence), the girl and the snacks, and the
  // boy with the scene's own "No comma needed here." pill; and page 6's example the girl with her quiz trophy (stopping
  // short of the arrow and cards under the bubble). Page 2's girl leans into the word pills, page 7's halves are text
  // cards and the recap's boy is half hidden by a button, so those pages are text-only. The Lesson Complete screen
  // reuses 1.2.8's clipboard.
  '2-5-9': {
    pages: {
      PAGE001: { art: art259('floodlights', 364 / 140, 'A boy beside a football ground, saying The match stopped because the floodlights failed') },
    },
    exampleArt: {
      BLOCK004: [art259('picnic', 362 / 200, 'A worried boy thinking If it rains tomorrow, beside rain clouds and a picnic basket')],
      BLOCK005: [art259('guests', 366 / 208, 'A girl beside a table of snacks and juice, saying the example sentence')],
      BLOCK006: [art259('snacks', 364 / 210, 'A boy beside a plate of snacks, saying the example sentence, with No comma needed here')],
      BLOCK008: [art259('quiz', 364 / 128, 'A girl holding a trophy, with the example sentence')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.5.10 mockup (a 1536×1024 sheet of eight 384×512 screens; a plain white page). Its sentences match the
  // lesson's. Every picture is a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right
  // --round 10`), the speech bubbles cut whole (rule 4), since a fill from the edge would empty them. Page 1 is the boy
  // by the school; the rules on pages 2 and 4 and page 5's example show the girl by the closed pool, the boy saying
  // Ravi's sentence, and the girl by the museum (each stopping short of the legend or list under it). Pages 6 and 7
  // picture their rule with the scene strips at the foot of the mockup screens (the children after the storm, and at the
  // cinema), stopping short of the Key Takeaway pill over their lower edge. Page 3 is a text table and the recap's boy is
  // half hidden by a button, so those pages are text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '2-5-10': {
    pages: {
      PAGE001: { art: art2510('school', 364 / 172, 'A boy beside a school, saying the example sentence') },
    },
    exampleArt: {
      BLOCK003: [art2510('pool', 364 / 186, 'A girl beside a closed swimming pool, saying the example sentence')],
      BLOCK005: [art2510('ravi', 366 / 154, 'A boy saying Ravi stayed home because he was ill, so Asha brought him his homework')],
      BLOCK006: [art2510('museum', 364 / 138, 'A girl thinking beside a museum, saying the example sentence')],
      BLOCK007: [art2510('storm', 362 / 66, 'Two children by a row of shops as the rain clouds move away')],
      BLOCK008: [art2510('cinema', 356 / 68, 'Three children with popcorn watching a film')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.5.11 mockup (a 1536×1024 sheet of eight 384×512 screens; a plain white page; two screens' headers say
  // 2-5-12 by mistake, but no header is cut). Its sentences match the lesson's. Every picture is a clean rounded
  // rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`), the speech bubbles cut whole (rule
  // 4), since a fill from the edge would empty them. Page 1 is the boy at the elephant enclosure; page 2's example the
  // girl searching for the key (above the "Who is searching?" pill); page 3 the girl with the trophy and page 5 the boy
  // with the fruit basket (each under its warning's rows); page 4 the boy with both add-on bubbles, the kite and the
  // calendar (one picture, as the boy spans both examples); page 6 the market strip; and page 7 the spoken exchange and
  // the written sentence by the library (one per comparison item). The recap's boy is half hidden by a button, so that
  // page is text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '2-5-11': {
    pages: {
      PAGE001: { art: art2511('elephants', 364 / 144, 'A boy at a zoo gate beside elephants, saying the example sentences') },
      PAGE003: { art: art2511('prize', 356 / 96, 'A happy girl beside a trophy and a pile of books') },
      PAGE004: { art: art2511('kites', 370 / 186, 'A boy saying Such as kites and marbles and Especially on Sundays, beside a kite and a calendar') },
      PAGE005: { art: art2511('fruits', 340 / 92, 'A basket of mangoes and guavas beside a boy giving a thumbs up') },
      PAGE006: { art: art2511('market', 362 / 80, 'A girl showing a busy market with striped stalls') },
    },
    exampleArt: {
      BLOCK004: [art2511('key', 364 / 158, 'A girl thinking about a lost key, saying Searching everywhere for the lost key')],
    },
    comparisonArt: {
      BLOCK010: [
        art2511('talk', 186 / 160, 'A boy asking Where are you going, and a girl answering To the library'),
        art2511('library', 170 / 160, 'I am going to the library, written above a library'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.5.12 mockup (a 1536×1024 sheet of eight 384×512 screens; a plain white page). Its sentences match the
  // lesson's. Every picture is cut whole with its speech bubble (rule 4), as a clean rounded rectangle with every edge
  // kept (`--keep-edge top,bottom,left,right --round 10`), since a fill from the edge would empty the bubbles. Page 1 is
  // the boy and the children running out after the rain; pages 2 and 3's examples the girl beside a cricket bat and the
  // boy outside the closed bakery; and the four fixes on pages 4 to 7 the milkman at the door, the library steps, the
  // flooded road and the alarm clock (each stopping short of the word pills or note under it). The recap's boy is half
  // hidden by a button, so that page is text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '2-5-12': {
    pages: {
      PAGE001: { art: art2512('rain', 364 / 190, 'A boy pointing at children running out after the rain, saying the example sentence') },
    },
    exampleArt: {
      BLOCK004: [art2512('cricket', 364 / 190, 'A girl beside a cricket bat and ball, saying the example sentence')],
      BLOCK006: [art2512('bakery', 362 / 198, 'A boy outside a closed bakery, saying the example sentence')],
      BLOCK007: [art2512('milkman', 362 / 193, 'A girl pointing at a milkman at the door, saying the example sentences')],
      BLOCK008: [art2512('library', 364 / 144, 'A boy beside a library, saying the example sentence')],
      BLOCK009: [art2512('flooded', 364 / 143, 'A girl beside a flooded road with a bus in the water, saying the example sentence')],
      BLOCK011: [art2512('alarm', 362 / 152, 'A boy beside a ringing alarm clock, saying the example sentence')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.5.13 mockup (a 1774×887 sheet of eight square screens; a plain white page). Its sentences match the
  // lesson's. Every picture is a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right
  // --round 10`), the speech bubbles cut whole (rule 4), since a fill from the edge would empty them. Page 1 is the boy
  // and the farmer; page 2 the girl with her checklist; page 3's example the boy and Grandma knitting (above the check
  // table). Pages 4 to 7 are warnings, so each shows its character beside the mistake rows as the page's picture: the
  // boy saying "Add the helper is.", the boy thinking "Add a subject and a real verb.", the girl with the soup, and the
  // boy with the cricket bat asking "Enjoys what?". The recap's girl reaches under the checklist rows, so that page is
  // text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '2-5-13': {
    pages: {
      PAGE001: { art: art2513('farmer', 426 / 136, 'A boy pointing at a farmer planting rice, saying the example sentence') },
      PAGE002: { art: art2513('checklist', 124 / 236, 'A girl holding a checklist') },
      PAGE004: { art: art2513('helper', 150 / 174, 'A boy saying Add the helper is') },
      PAGE005: { art: art2513('tryto', 186 / 128, 'A boy thinking Add a subject and a real verb') },
      PAGE006: { art: art2513('soup', 188 / 124, 'A girl beside a steaming bowl of soup') },
      PAGE007: { art: art2513('enjoys', 178 / 134, 'A boy with a cricket bat and ball asking Enjoys what') },
    },
    exampleArt: {
      BLOCK004: [art2513('grandma', 418 / 116, 'A boy beside his grandmother knitting, saying the example sentence')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 2.5.14 mockup (a 1536×1024 sheet of eight 384×512 screens; a plain white page). Its sentences match the
  // lesson's. Every picture is a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right
  // --round 10`), each "before → after" pair of bubbles cut whole (rule 4), since a fill from the edge would empty them.
  // Page 1's example is the museum question; the rules on pages 2, 4, 6 and 7 show the plumber, the tall boy, the rain
  // and the drizzle; page 5 the cousin and the corner shop (one per example). Page 3's boy spans both exclamations, so
  // its scene is one page picture. The recap's girl is half hidden by a button, so that page is text-only. The Lesson
  // Complete screen reuses 1.2.8's clipboard.
  '2-5-14': {
    pages: {
      PAGE003: { art: art2514('exclaim', 362 / 212, 'A boy turning two statements into exclamations, beside a smiling sun') },
    },
    exampleArt: {
      BLOCK002: [art2514('museum', 364 / 182, 'A boy beside a museum, turning The museum opens at ten into a question')],
      BLOCK003: [art2514('plumber', 364 / 172, 'A girl beside a tap, turning The plumber has fixed the tap into a question')],
      BLOCK005: [art2514('tall', 366 / 200, 'A girl pointing at a tall boy with a basketball, combining two sentences into one')],
      BLOCK006: [
        art2514('cousin', 364 / 124, 'A boy combining My cousin lives in Pune and She is a doctor into one sentence'),
        art2514('shop', 364 / 108, 'A shop beside two sentences combined into The shop on the corner sells kites'),
      ],
      BLOCK007: [art2514('rain', 364 / 194, 'A girl under a rain cloud, joining two sentences with so')],
      BLOCK008: [art2514('drizzle', 362 / 190, 'A boy by a rainy window, turning a compound sentence into a complex one')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.1.1 mockup (a 1536×1024 sheet of eight 384×512 screens; a plain white page). Every picture is a clean
  // rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`), the speech bubbles cut whole
  // (rule 4). Page 1's bubble misspells "grandmother" (and highlights old), so that page is text-only. Page 2's example
  // is the girl and the school bus; page 6 the boy saying "Time words are clues…" (under the time-word rows); and page 7
  // the girl at the signpost of the coming tense lessons. Pages 3 to 5 are text tables, and the recap's boy is half
  // hidden by a button, so those pages are text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '3-1-1': {
    pages: {
      PAGE006: { art: art311('clues', 336 / 94, 'A boy saying time words are clues that help you choose the right tense') },
      PAGE007: { art: art311('signpost', 364 / 240, 'A girl beside a signpost to the simple, continuous, perfect and perfect continuous tenses') },
    },
    exampleArt: {
      BLOCK004: [art311('bus', 364 / 160, 'A girl beside a school bus, saying The school bus leaves at 7.30 tomorrow')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.1.2 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Every picture is cut whole with its speech bubble (rule 4), as a clean
  // rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`), since a fill from the edge
  // would empty the bubbles. Page 1 is the boy and the newspaper boy; page 2's rule the girl and the idli; page 3 the
  // aunt and Dad (one per example); page 4's rule the ice; page 5's example the bank; and page 6's rule Ananya and the
  // open book (one per example). Each stops short of the note card under it. The recap's girl reaches under the
  // checklist rows, so that page is text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '3-1-2': {
    pages: {
      PAGE001: { art: art312('news', 366 / 180, 'A boy holding a newspaper beside a newspaper boy, saying the example sentence') },
    },
    exampleArt: {
      BLOCK003: [art312('idli', 364 / 196, 'A girl beside a plate of idli and sambar, saying Our family eats idli on Sundays')],
      BLOCK004: [
        art312('aunt', 362 / 96, 'A girl beside an office building, saying My aunt usually walks to the office'),
        art312('dad', 362 / 118, 'A boy beside a pot on the stove, saying Dad cooks dinner on Saturdays'),
      ],
      BLOCK005: [art312('ice', 366 / 190, 'A boy pointing at ice cubes and a thermometer at zero, saying the example sentence')],
      BLOCK006: [art312('bank', 432 / 156, 'A boy beside a bank, saying My uncle works at a bank in Pune')],
      BLOCK007: [
        art312('ananya', 398 / 86, 'A girl beside a bowl of spicy curry, saying Ananya loves spicy food'),
        art312('understand', 398 / 88, 'A boy beside an open book, saying I understand the question now'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.1.3 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its examples differ from the lesson's on pages 3 to 6 (We are staying with my aunt…; The river is getting
  // wider.; I read / am reading the newspaper; My uncle lives / is staying in Kolkata), so those pages are text-only, as
  // is the recap (its boy reaches under the checklist rows). Page 1 is the boy and the monkeys and page 2's rule Grandpa
  // feeding the parrots, each cut whole with its speech bubble as a clean rounded rectangle with every edge kept
  // (`--keep-edge top,bottom,left,right --round 10`). The Lesson Complete screen reuses 1.2.8's clipboard.
  '3-1-3': {
    pages: {
      PAGE001: { art: art313('monkeys', 366 / 190, 'A boy pointing at a monkey eating bananas, saying the example sentence') },
    },
    exampleArt: {
      BLOCK003: [art313('parrots', 364 / 186, 'A girl pointing at her grandfather feeding two parrots, saying the example sentence')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.1.4 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Every picture is cut whole with its speech bubble (rule 4), as a clean
  // rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`), since a fill from the edge
  // would empty the bubbles. Page 1 is the boy who has lost his key; page 2's rule the jackfruit and the grandmother with
  // the plane (one per example); pages 3 and 4's rules the broken window and the three glasses of water; page 5's rule
  // the flat and Asha and Meera (one per example, each with the scene's own for / since card); and page 6 Aunt Rekha
  // gone to Delhi and back home (one per comparison item, stopping short of the caption cards under them). The recap's
  // boy reaches under the checklist rows, so that page is text-only. The Lesson Complete screen reuses 1.2.8's
  // clipboard.
  '3-1-4': {
    pages: {
      PAGE001: { art: art314('key', 366 / 172, 'A worried boy thinking of a key, saying Oh no, I have lost my house key') },
    },
    exampleArt: {
      BLOCK003: [
        art314('jackfruit', 364 / 102, 'A girl beside a jackfruit, asking Have you ever eaten jackfruit'),
        art314('flown', 364 / 104, 'A grandmother beside a plane, with My grandmother has never flown in a plane'),
      ],
      BLOCK004: [art314('window', 362 / 170, 'A boy beside a broken classroom window, saying the example sentence')],
      BLOCK006: [art314('water', 366 / 176, 'A girl with three glasses of water and a Today calendar, saying the example sentence')],
      BLOCK007: [
        art314('flat', 450 / 104, 'A boy beside a block of flats, saying We have lived in this flat for six years'),
        art314('asha', 450 / 116, 'Two girls together beside a 2019 calendar, with Asha has known Meera since 2019'),
      ],
    },
    comparisonArt: {
      BLOCK008: [
        art314('gone', 432 / 90, 'A girl saying Aunt Rekha has gone to Delhi, beside her aunt at India Gate'),
        art314('been', 432 / 78, 'A boy saying Aunt Rekha has been to Delhi, beside his aunt back at home'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.1.5 mockup (a 1312×1199 sheet: four narrow screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Every picture is cut whole with its speech bubble (rule 4), as a clean
  // rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`), since a fill from the edge
  // would empty the bubbles. Page 1 is the boy in the drizzle; page 2's rule Nikhil and his guitar; page 3's example the
  // girl at the bus stop; page 4's rule the muddy hands and the boy out of breath (one per example); page 5 the girl
  // reading and the pile of books (one per comparison item, above their captions); and page 6's rule Dad's four emails.
  // The recap's girl reaches under the checklist rows, so that page is text-only. The Lesson Complete screen reuses
  // 1.2.8's clipboard.
  '3-1-5': {
    pages: {
      PAGE001: { art: art315('drizzle', 312 / 236, 'A boy in a raincoat holding out his hand in the drizzle, saying the example sentence') },
    },
    exampleArt: {
      BLOCK003: [art315('guitar', 310 / 244, 'A boy tuning his guitar, with Nikhil has been tuning his guitar for twenty minutes')],
      BLOCK004: [art315('bus', 310 / 224, 'A girl at a bus stop, with How long have you been waiting for the bus')],
      BLOCK006: [
        art315('muddy', 312 / 104, 'Two muddy hands, with Your hands are muddy. Have you been gardening?'),
        art315('breath', 312 / 146, 'A tired boy holding his head, saying I’m out of breath because I have been running'),
      ],
      BLOCK008: [art315('emails', 384 / 262, 'A boy holding up four fingers beside four envelopes, saying Dad has written four emails this morning')],
    },
    comparisonArt: {
      BLOCK007: [
        art315('reading', 206 / 84, 'A girl reading a book'),
        art315('chapters', 196 / 84, 'A pile of books'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.1.6 mockup (a 1536×1024 sheet of eight 384×512 screens; a plain white page). Its sentences match the
  // lesson's. Every picture is cut whole with its speech bubble (rule 4), as a clean rounded rectangle with every edge
  // kept (`--keep-edge top,bottom,left,right --round 10`), since a fill from the edge would empty the bubbles. Page 1 is
  // the boy at the Diwali fair; page 2's rule Grandpa's mango tree and the night train (one per example); page 3's
  // example the girl hugging her brother; page 4 the boy with the notepad of time words (the page's own list); and
  // page 5's rule the children walking to school. Page 6's second bubble is garbled ("I have lost but puss pass."), page
  // 7's icons sit beside its rows and the recap's girl reaches under the checklist, so those pages are text-only. The
  // Lesson Complete screen reuses 1.2.8's clipboard.
  '3-1-6': {
    pages: {
      PAGE001: { art: art316('diwali', 368 / 212, 'A boy pointing at a Diwali fair with a big wheel, saying the example sentence') },
      PAGE004: { art: art316('timewords', 362 / 240, 'A boy pointing at a notepad listing past time words') },
    },
    exampleArt: {
      BLOCK003: [
        art316('mango', 362 / 108, 'A grandfather planting a mango tree, with Grandpa planted this mango tree in 1990'),
        art316('train', 362 / 116, 'A boy beside a train to Kolkata, saying We took the night train to Kolkata'),
      ],
      BLOCK004: [art316('box', 362 / 212, 'A girl with a gift box hugging her brother, with the example sentence')],
      BLOCK006: [art316('school', 364 / 166, 'Two children beside a school, saying As children, we walked to school every day')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.1.7 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Every picture is cut whole with its speech bubble (rule 4), as a clean
  // rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`), since a fill from the edge
  // would empty the bubbles. Page 1 is the boy doing his homework; the rules on pages 2, 3, 4 and 6 show the farmers
  // resting, the girl in the storm, the boy in the bath and Dad cooking while Mum sets the table; and page 5 the when
  // and while dinners (one per comparison item, the side notes left out). The recap's boy reaches under the checklist
  // rows, so that page is text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '3-1-7': {
    pages: {
      PAGE001: { art: art317('homework', 366 / 206, 'A boy at his desk at night, saying the example sentence') },
    },
    exampleArt: {
      BLOCK003: [art317('farmers', 368 / 208, 'Two farmers resting under a tree, with At noon, the farmers were resting under the trees')],
      BLOCK004: [art317('storm', 362 / 204, 'A girl at a window in a storm, with the example sentence')],
      BLOCK005: [art317('bath', 366 / 204, 'A boy in the bath as the doorbell rings, saying the example sentence')],
      BLOCK007: [art317('cooking', 436 / 184, 'A father cooking while a mother sets the table, with the example sentence')],
    },
    comparisonArt: {
      BLOCK006: [
        art317('when', 306 / 104, 'A boy at dinner, saying When the lights went out, we were eating dinner'),
        art317('while', 306 / 120, 'A girl at dinner, saying While we were eating dinner, the lights went out'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.1.8 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Every picture is cut whole with its speech bubble (rule 4), as a clean
  // rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`), since a fill from the edge
  // would empty the bubbles. Page 1 is the boy at the station; page 2's rule Meena's lunch and the bell; page 3's
  // example the boy and the man on TV (its bubble rises into the intro card, so a faint pink tint stays along the top);
  // page 4's rule the doctor; page 5's rule the guests and Asha at the sea (one per example); and page 6 the two cinema
  // scenes (one per comparison item, above their captions). The recap's boy reaches under the checklist rows, so that
  // page is text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '3-1-8': {
    pages: {
      PAGE001: { art: art318('train', 366 / 206, 'A boy on a station platform as a train leaves, saying the example sentence') },
    },
    exampleArt: {
      BLOCK003: [art318('lunch', 366 / 220, 'A girl eating lunch beside a ringing bell, with the example sentence')],
      BLOCK004: [art318('tv', 362 / 242, 'A boy pointing at a man on TV, saying the example sentence')],
      BLOCK005: [art318('doctor', 366 / 212, 'A boy in bed beside a smiling doctor, with the example sentence')],
      BLOCK006: [
        art318('guests', 452 / 112, 'A family eating at a table, with The guests had already eaten when we got home'),
        art318('sea', 452 / 126, 'A girl at the beach, with Asha had never seen the sea before that trip'),
      ],
    },
    comparisonArt: {
      BLOCK007: [
        art318('started', 214 / 216, 'Two children at the cinema as the film starts, with When we arrived, the film started'),
        art318('already', 216 / 216, 'Two children at the cinema with the film already on, with the example sentence'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.1.9 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Every picture is cut whole with its speech bubble (rule 4), as a clean
  // rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`), since a fill from the edge
  // would empty the bubbles. Page 1 is the children at the bus stop; page 2's rule the sleeping baby; page 3's example
  // the two children by the Shimla sign; page 4's rule Asha after her run; page 5's example the boy with sore eyes; and
  // page 6 the girl with blue hands and the freshly painted room (one per comparison item, below the text cards that
  // repeat its sentences). The recap's boy reaches under the checklist rows, so that page is text-only. The Lesson
  // Complete screen reuses 1.2.8's clipboard.
  '3-1-9': {
    pages: {
      PAGE001: { art: art319('bus', 366 / 218, 'Three children at a bus stop as the bus comes, with the example sentence') },
    },
    exampleArt: {
      BLOCK003: [art319('baby', 364 / 226, 'A baby asleep in a cot with a teddy, with the example sentence')],
      BLOCK004: [art319('shimla', 364 / 236, 'Two children by a Shimla sign in the hills, with the example question')],
      BLOCK005: [art319('asha', 366 / 240, 'A tired girl wiping her face after a run, with the example sentence')],
      BLOCK006: [art319('eyes', 436 / 258, 'A boy rubbing his eyes over a book by a lamp, with the example sentence')],
    },
    comparisonArt: {
      BLOCK007: [
        art319('painting', 228 / 120, 'A girl with blue paint on her hands beside a half-painted wall'),
        art319('painted', 224 / 120, 'A girl showing a freshly painted room'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.1.10 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its examples differ from the lesson's on pages 4 to 6 (It's raining… I'll take a taxi; the project and the
  // homework; tea and the waterfall), so those pages are text-only, as is the recap (its boy reaches under the checklist
  // rows). Page 1 is the boy and the metro; page 2's rule the girl and the trophy (stopping above the Negative note; its
  // bubble ends "I'm sure!" where the lesson has a full stop); and page 3's example the boy thinking of Grandma's shawl.
  // Each is cut whole with its speech bubble as a clean rounded rectangle with every edge kept (`--keep-edge
  // top,bottom,left,right --round 10`). The Lesson Complete screen reuses 1.2.8's clipboard.
  '3-1-10': {
    pages: {
      PAGE001: { art: art3110('metro', 366 / 212, 'A boy pointing at a metro line and station sign, saying the example sentence') },
    },
    exampleArt: {
      BLOCK003: [art3110('trophy', 364 / 176, 'A girl beside a trophy and a football, saying Our team will win the final')],
      BLOCK005: [art3110('shawl', 364 / 214, 'A boy thinking beside his grandmother holding a purple shawl, with the example sentence')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.1.11 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Every picture is cut whole with its speech bubble (rule 4), as a clean
  // rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`), since a fill from the edge
  // would empty the bubbles. Page 1 is the family flying to Goa; page 2's rule Dad driving home; page 3's example the
  // boy at Arrivals (above the note); page 4's rule the boy and the laptop; and pages 5 and 6 one picture per comparison
  // item (the bicycle request and question, the six o'clock call and the cooking), above their captions. The recap's
  // boy reaches under the checklist rows, so that page is text-only. The Lesson Complete screen reuses 1.2.8's
  // clipboard.
  '3-1-11': {
    pages: {
      PAGE001: { art: art3111('goa', 368 / 212, 'A boy at the airport with his family, saying the example sentence') },
    },
    exampleArt: {
      BLOCK003: [art3111('dad', 364 / 218, 'A father driving at night, with At nine tonight, Dad will be driving home from work')],
      BLOCK004: [art3111('arrivals', 364 / 164, 'A boy at the airport arrivals, saying When you arrive, I will be waiting at the gate')],
      BLOCK006: [art3111('laptop', 364 / 216, 'A boy asking a girl at a laptop, Will you be using the laptop tonight')],
    },
    comparisonArt: {
      BLOCK007: [
        art3111('lend', 228 / 168, 'A boy beside a bicycle, asking Will you lend me your bicycle'),
        art3111('using', 228 / 168, 'A girl asking Will you be using your bicycle tomorrow'),
      ],
      BLOCK008: [
        art3111('call', 212 / 164, 'A boy on the phone beside a 6:00 PM clock, saying I will call you at six'),
        art3111('cooking', 220 / 164, 'A girl cooking beside a 6:00 PM clock, saying I will be cooking dinner at six'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.1.12 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its examples differ from the lesson's on pages 4 to 6 (By the time you arrive…; the meeting; the exam and
  // football), so those pages are text-only, as is the recap (its boy reaches under the checklist rows). Page 1 is the
  // boy and his science project; page 2's rule the girl and the new airport; and page 3's example the children by the
  // fort. Each is cut whole with its speech bubble as a clean rounded rectangle with every edge kept (`--keep-edge
  // top,bottom,left,right --round 10`). The Lesson Complete screen reuses 1.2.8's clipboard.
  '3-1-12': {
    pages: {
      PAGE001: { art: art3112('project', 364 / 220, 'A boy at his laptop beside a Friday calendar, saying the example sentence') },
    },
    exampleArt: {
      BLOCK003: [art3112('airport', 364 / 226, 'A girl beside a new airport, with By 2030, the city will have built a new airport')],
      BLOCK004: [art3112('forts', 364 / 234, 'Two children looking at a hill fort, with the example sentence')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.1.13 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Every mockup sentence matches the lesson's. Page 1 is Mrs Rao and her pupils; page 2's rule the players
  // training by the six o'clock board; page 3's example the grandparents in their village; page 5 one picture per
  // comparison item (the girl typing, the boy with ten pages), above their captions; and page 6's rule the wedding
  // dance. Each is cut whole with its speech bubble as a clean rounded rectangle with every edge kept (`--keep-edge
  // top,bottom,left,right --round 10`). Page 4's girl and the recap's boy sit against the checklist rows, so those
  // pages are text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '3-1-13': {
    pages: {
      PAGE001: { art: art3113('rao', 366 / 222, 'A teacher talking to two pupils, saying By June, Mrs Rao will have been teaching for twenty years') },
    },
    exampleArt: {
      BLOCK003: [art3113('players', 366 / 230, 'Boys running on a field beside an At six, 6:00 PM board, with the example sentence')],
      BLOCK004: [art3113('village', 366 / 232, 'A boy with his grandparents in their village, saying the example sentence')],
      BLOCK007: [art3113('wedding', 454 / 208, 'Guests dancing at a wedding at night, with the example sentence')],
    },
    comparisonArt: {
      BLOCK006: [
        art3113('typing', 234 / 174, 'A girl at a laptop, saying By noon, I will have been typing for three hours'),
        art3113('typed', 214 / 174, 'A boy at a laptop beside a pile of pages, saying By noon, I will have typed ten pages'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.1.14 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its three sentences match the lesson's. Page 1 is the teacher and her pupils; page 3's example the girl with a
  // magnifying glass and her sister at karate (the bubble sits on the page above the scene, so the cut keeps that strip
  // of white page in the rectangle); and page 5's example the children and the puppy. Each stops short of the caption
  // pill that only touches the scene's foot, and is cut as a clean rounded rectangle with every edge kept (`--keep-edge
  // top,bottom,left,right --round 10`). Pages 2, 4 and 6 are tables and the recap's boy sits against its rows, so those
  // pages are text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '3-1-14': {
    pages: {
      PAGE001: { art: art3114('guests', 368 / 200, 'A teacher talking to two pupils, saying The guests had already gone home when we arrived') },
    },
    exampleArt: {
      BLOCK004: [art3114('karate', 372 / 290, 'A girl with a magnifying glass, thinking of her sister doing karate, with the example sentence')],
      BLOCK006: [art3114('puppy', 442 / 206, 'A boy pointing at a puppy chasing its tail, saying Look! The puppy is chasing its tail')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.1.15 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Page 1 is the children at the beach; page 2's rule the school bell and the
  // students rushing out; page 3's rule the boy and the village pond; and page 6's rule the boy remembering Pune beside
  // the Chennai sign. Each stops short of the Key Takeaway pill and is cut whole with its speech bubble as a clean
  // rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`). Pages 4 and 5 are
  // common-mistake cards (the player draws no picture with a warning), and the recap's boy sits against its rows, so
  // those pages are text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '3-1-15': {
    pages: {
      PAGE001: { art: art3115('beach', 372 / 222, 'Three children at the beach, with We reached the beach, spread our mat and opened the picnic basket') },
    },
    exampleArt: {
      BLOCK003: [art3115('bell', 360 / 244, 'A school bell ringing as students rush out, with the example sentence')],
      BLOCK004: [art3115('village', 368 / 240, 'A boy beside a village pond where children swim, with the example sentence')],
      BLOCK007: [art3115('chennai', 470 / 200, 'A boy thinking of Pune beside a Chennai sign, saying As a child I lived in Pune, but now I live in Chennai')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.1.16 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Page 1 is the boy and the girl with an umbrella; page 2's rule Asha by the
  // closed shop; and page 5's rule a strip of the girl and the boy under the rain and sun, stopped short of the caption
  // and the time-words box that sit on the scene's foot. Each is cut as a clean rounded rectangle with every edge kept
  // (`--keep-edge top,bottom,left,right --round 10`). Page 3 is text-only: its two examples share one scene, and a
  // picture beside each would only fit cut down to its bubble. Page 4's shop sign is misspelt ("FAMOUS FSHOPD"), so
  // that page is text-only too; page 6 is a common-mistake card and the recap's boy sits against its rows, so those are
  // as well. The Lesson Complete screen reuses 1.2.8's clipboard.
  '3-1-16': {
    pages: {
      PAGE001: { art: art3116('umbrella', 370 / 200, 'A boy and a girl with an umbrella, with I thought it would rain, so I took an umbrella') },
    },
    exampleArt: {
      BLOCK003: [art3116('shop', 364 / 194, 'A girl beside a shop with a Closed at 9 PM sign, saying Asha knew that the shop closed at nine')],
      BLOCK006: [art3116('rain', 466 / 116, 'A girl and a boy between rain and sun, with As soon as the rain stops, we’ll go out')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.1.17 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Page 1 is the teacher, the twins and their bags; page 3's rule the girl
  // asking Have you been waiting long?, with the HAVE / you been waiting diagram that sits inside the scene; and page 4's
  // rule the boy and the postman, stopped short of the Not this card below. Each is cut whole with its speech bubble as a
  // clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`). Page 2 is a table;
  // pages 5 and 6 picture each example as a wide two-person strip, which would be too small to read in the example
  // card's narrow picture column; and the recap's boy sits against its rows: those pages are text-only. The Lesson
  // Complete screen reuses 1.2.8's clipboard.
  '3-1-17': {
    pages: {
      PAGE001: { art: art3117('twins', 370 / 210, 'A teacher beside two children and their bags, saying Have the twins packed their bags?') },
    },
    exampleArt: {
      BLOCK004: [art3117('waiting', 368 / 210, 'A girl asking Have you been waiting long?, beside a card showing Have moved before you been waiting')],
      BLOCK005: [art3117('postman', 368 / 122, 'A boy asking a postman, Did the postman come today?')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.1.18 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Page 1 is the boy and the girl by the café; page 2's rule the cousins and
  // the Friday calendar; page 4's rule the boy at the station by the train timetable; page 5's two examples its two
  // panels (the exam timetable, the cinema); and page 6 one picture per comparison item (the boy with his racket, the
  // girl deciding), below their labels and clear of the VS badge between them. Each is cut whole with its speech bubble
  // as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`). Page 3's two
  // examples share one scene, with their bubbles above it and the diary, so that page is text-only, as is the recap (its
  // boy sits against the rows). The Lesson Complete screen reuses 1.2.8's clipboard.
  '3-1-18': {
    pages: {
      PAGE001: { art: art3118('cafe', 368 / 220, 'A boy and a girl outside a café, with We’re meeting Asha at the café at six') },
    },
    exampleArt: {
      BLOCK003: [art3118('cousins', 366 / 226, 'Three children beside suitcases and a Friday calendar, with My cousins are arriving on Friday morning')],
      BLOCK005: [art3118('train', 370 / 226, 'A boy at a station beside a train timetable, saying The train to Mysuru leaves at 7.15')],
      BLOCK006: [
        art3118('exam', 232 / 186, 'A boy beside an exam timetable, saying The exam starts at ten tomorrow'),
        art3118('cinema', 232 / 186, 'A girl at a cinema showing 8:30 PM, saying The film begins at 8.30 tonight'),
      ],
    },
    comparisonArt: {
      BLOCK007: [
        art3118('arranged', 204 / 136, 'A boy with a racket, saying I’m playing badminton with Ravi tomorrow'),
        art3118('decided', 214 / 136, 'A girl saying I’ll play badminton with you tomorrow, then'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.1.19 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its examples differ from the lesson's on pages 3 to 5 (the dark clouds; the taxi and the uncle; the school
  // bus), so those pages are text-only, as are the tables on pages 6 and 7. Page 1 is the boy and the girl with the
  // cloud of future forms and the swimming bubble; page 2's rule Priya dreaming of medicine. Each is cut whole with its
  // bubbles as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`). The
  // Lesson Complete screen reuses 1.2.8's clipboard.
  '3-1-19': {
    pages: {
      PAGE001: { art: art3119('swim', 370 / 236, 'A boy and a girl under a cloud of future forms, with I’m going to learn to swim this summer') },
    },
    exampleArt: {
      BLOCK003: [art3119('priya', 368 / 244, 'A girl dreaming of being a doctor, with Priya is going to study medicine')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.1.20 mockup (a 1448×1086 sheet: four screens on top, three wider ones below; a plain white page).
  // Its sentences match the lesson's. Page 1 is the boy telling the girl about Meena; page 2's rule Grandpa in his shop;
  // page 4's rule the boy missing the joke; page 5's rule the boy and the jacket (each stopped short of the Not this
  // card below it); and page 6 one picture per comparison item (the boy, the brother pulling a face), above their
  // captions. The first panel keeps a thin strip of the second's lilac so its bubble stays whole. Each is cut as a
  // clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`). Page 3's two examples
  // share one scene, so that page is text-only, as is the recap (its boy sits against the rows). The Lesson Complete
  // screen reuses 1.2.8's clipboard.
  '3-1-20': {
    pages: {
      PAGE001: { art: art3120('meena', 346 / 232, 'A boy talking to a girl, saying I have known Meena since we were six') },
    },
    exampleArt: {
      BLOCK003: [art3120('grandpa', 344 / 170, 'A grandfather in his shop, with Grandpa has owned this shop for forty years')],
      BLOCK006: [art3120('joke', 344 / 172, 'A puzzled boy beside a laughing girl, saying At that moment, I didn’t understand the joke')],
      BLOCK008: [art3120('jacket', 442 / 162, 'A boy beside a blue jacket, saying You will need a jacket tonight')],
    },
    comparisonArt: {
      BLOCK010: [
        art3120('silly', 232 / 166, 'A boy saying My brother is silly'),
        art3120('being', 214 / 166, 'A boy pulling a face in sunglasses, with My brother is being silly today'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.2.1 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Only page 1 is pictured: the boy and the girl over their lunch box, cut whole with its bubble as a clean
  // rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`), stopped short of the
  // caption on its foot. Page 3's mockup examples differ from the lesson's (You should see a doctor; three rows), and
  // so does page 5's; the other pages are lists. The Lesson Complete screen reuses 1.2.8's clipboard.
  '3-2-1': {
    pages: {
      PAGE001: { art: art321('lunch', 366 / 194, 'A boy and a girl beside a lunch box, with The children have finished their lunch') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.2.2 mockup (a 1536×1024 sheet of eight 384×512 screens; a plain white page). Its sentences match the
  // lesson's. Page 1 is the boy and the girl and the guests at the hall; page 4's rule the girl at the bakery, with the
  // Passive label inside its scene; and page 7 one picture per comparison item (the girl reading a comic, the girl with
  // her pile of comics), above their captions. Each is cut as a clean rounded rectangle with every edge kept
  // (`--keep-edge top,bottom,left,right --round 10`). Pages 3 and 5 set each example in a wide row with its bubble, and
  // even the small drawing that opens each row would push those pages past the screen, so they are text-only; so are
  // pages 2 and 6 (lists) and the recap (its boy sits against the rows). The Lesson Complete screen reuses 1.2.8's
  // clipboard.
  '3-2-2': {
    pages: {
      PAGE001: { art: art322('guests', 368 / 188, 'A boy and a girl outside a hall as guests walk in, with The guests are waiting in the hall') },
    },
    exampleArt: {
      BLOCK005: [art322('bakery', 370 / 180, 'A girl pointing at a bakery, with Fresh bread is baked here every morning')],
    },
    comparisonArt: {
      BLOCK009: [
        art322('reading', 176 / 176, 'A girl reading a comic, saying She’s reading a comic'),
        art322('read', 180 / 176, 'A girl beside a pile of comics, saying She’s read that comic twice'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.2.3 mockup (a 1536×1024 sheet of eight 384×512 screens; a plain white page). Its sentences match the
  // lesson's. Page 1 is the boy and Grandma with her cake; page 2's rule the class planting a sapling, with its bubble
  // inside the scene; and page 4's rule the girl with a sore throat, stopped short of the Also correct card inside the
  // scene's lower corner. Each is cut whole as a clean rounded rectangle with every edge kept (`--keep-edge
  // top,bottom,left,right --round 10`). Page 3's two examples are wide strips, too small to read in the example card's
  // picture column; pages 5 and 7 are text comparisons, page 6 a list, and the recap's boy sits against its rows: those
  // pages are text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '3-2-3': {
    pages: {
      PAGE001: { art: art323('cake', 368 / 216, 'A boy beside his grandmother holding a cake, with Grandma has baked a cake for us') },
    },
    exampleArt: {
      BLOCK003: [art323('saplings', 362 / 218, 'Three children planting a sapling, with Our class has planted fifty saplings this year')],
      BLOCK005: [art323('throat', 366 / 162, 'A girl holding her throat, saying I’ve got a sore throat')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.2.4 mockup (a 1448×1086 sheet: four screens on top, three below; a plain white page). Only page 1 is
  // pictured: the boy and the girl by the vegetable patch, cut whole with its bubble as a clean rounded rectangle with
  // every edge kept (`--keep-edge top,bottom,left,right --round 10`), stopped short of the caption on its foot. Page 3's
  // two examples are wide strips, too small to read in the example card's picture column; pages 4 to 6 are rows of
  // ticks and crosses with small icons; page 2 is a list and the recap's boy sits against its rows. The Lesson Complete
  // screen reuses 1.2.8's clipboard.
  '3-2-4': {
    pages: {
      PAGE001: { art: art324('uncle', 346 / 214, 'A boy and a girl by a vegetable patch, with Does your uncle grow vegetables?') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.2.5 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Page 1 is the boy and the electrician; page 4's example the boy at the
  // bakery; and page 5's rule the boy back from Japan and the girl asking Oh, have you?. Each stops short of the caption
  // on its foot and is cut whole with its bubbles as a clean rounded rectangle with every edge kept (`--keep-edge
  // top,bottom,left,right --round 10`). Pages 3 and 6 picture their two examples as wide strips, too small to read in
  // the example card's picture column; page 2 is a list and the recap's boy sits against its rows: those pages are
  // text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '3-2-5': {
    pages: {
      PAGE001: { art: art325('electrician', 368 / 166, 'A boy beside an electrician with a toolbox, with Has the electrician come yet?') },
    },
    exampleArt: {
      BLOCK005: [art325('samosas', 368 / 168, 'A boy beside a bakery window of samosas, saying Does the bakery sell samosas?')],
      BLOCK006: [art325('japan', 464 / 196, 'A boy saying I’ve been to Japan and a girl replying Oh, have you?')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.2.6 mockup (a 1536×1024 sheet of eight 384×512 screens; a plain white page). Its sentences match the
  // lesson's. Page 1 is the boy and the girl by the football goal; page 4's rule the sleepy-looking boy by his bed;
  // page 5's rule the girl asking Aren't I lucky…?; and page 6's rule the boy and the empty bread basket. Each stops
  // short of the caption or card below it and is cut whole with its bubble as a clean rounded rectangle with every edge
  // kept (`--keep-edge top,bottom,left,right --round 10`). Pages 2 and 7 set their two sentences in wide rows, too small
  // to read at picture size; page 3 is a list and the recap's boy sits against its rows: those pages are text-only. The
  // Lesson Complete screen reuses 1.2.8's clipboard.
  '3-2-6': {
    pages: {
      PAGE001: { art: art326('team', 368 / 190, 'A boy and a girl beside a football goal, with Our team isn’t playing today') },
    },
    exampleArt: {
      BLOCK005: [art326('sleepy', 368 / 186, 'A boy beside his bed, saying I’m not sleepy at all')],
      BLOCK006: [art326('lucky', 370 / 148, 'A girl saying Aren’t I lucky to have you as a friend?')],
      BLOCK008: [art326('bread', 356 / 178, 'A boy beside an empty bread basket, saying We haven’t got any bread for breakfast')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.2.7 mockup (a 1536×1024 sheet of eight 384×512 screens; a plain white page). Its sentences match the
  // lesson's. Page 1 is the boy, the girl and the cat; page 2's rule Are you ready? / Yes, I am.; page 3's example the
  // boy and the girl at the lift; page 5's rule Has Meena got a sister? / No, she hasn't.; and page 6's rule the rainy-
  // day pair. Each stops short of the caption below it and is cut whole with both bubbles as a clean rounded rectangle
  // with every edge kept (`--keep-edge top,bottom,left,right --round 10`). Pages 4 and 7 picture their two exchanges as
  // wide strips, too small to read at picture size, and the recap's boy sits against its rows, so those pages are
  // text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '3-2-7': {
    pages: {
      PAGE001: { art: art327('cat', 370 / 192, 'A boy and a girl with a cat, with Have you fed the cat? Yes, I have.') },
    },
    exampleArt: {
      BLOCK003: [art327('ready', 362 / 136, 'A boy asking Are you ready? and a girl answering Yes, I am.')],
      BLOCK005: [art327('lift', 364 / 196, 'A boy at a lift asking Is the lift working? and a girl answering No, it isn’t.')],
      BLOCK007: [art327('meena', 370 / 134, 'A girl asking Has Meena got a sister? and a boy answering No, she hasn’t.')],
      BLOCK009: [art327('rainy', 362 / 162, 'A boy saying I enjoy rainy days and a girl answering I do too!')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.2.8 mockup (a 1448×1086 sheet: four screens on top, three wider ones below; a plain white page). Its
  // sentences match the lesson's. Page 1 is the boy praising the girl's drawing; page 3's example the pair by the sink
  // (You never help at home. / I DO help!); and page 5's rule the boy by the vase. Each stops short of the caption below
  // it and is cut whole with its bubbles as a clean rounded rectangle with every edge kept (`--keep-edge
  // top,bottom,left,right --round 10`). Pages 2, 4 and 6 picture their two examples as strips or one shared scene, too
  // small to read in the example card's picture column, and the recap's boy sits against its rows: those pages are
  // text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '3-2-8': {
    pages: {
      PAGE001: { art: art328('drawing', 346 / 222, 'A boy giving a thumbs up to a girl’s drawing, saying I do like your drawing!') },
    },
    exampleArt: {
      BLOCK004: [art328('doubt', 340 / 256, 'A boy saying You never help at home and a girl at the sink answering I do help! I washed the dishes')],
      BLOCK006: [art328('vase', 440 / 208, 'A boy beside a vase of flowers, saying I didn’t break the vase, but I did move it')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.2.9 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Page 1 is the boy and the girl over a cup of tea; page 2's rule the boy
  // pointing at his uncle's photo; and page 3's rule the boy, the girl and Ravi in the pool. Each stops short of the
  // caption below it and is cut whole with its bubble as a clean rounded rectangle with every edge kept (`--keep-edge
  // top,bottom,left,right --round 10`). Page 4 pictures its two examples as strips and page 6 its comparison as wide
  // rows, too small to read at picture size; page 5 is a list and the recap's boy sits against its rows: those pages
  // are text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '3-2-9': {
    pages: {
      PAGE001: { art: art329('tea', 368 / 182, 'A boy and a girl beside a cup of tea, with The tea is too sweet, isn’t it?') },
    },
    exampleArt: {
      BLOCK003: [art329('uncle', 366 / 188, 'A boy pointing at a photo of his uncle, saying You’ve met my uncle, haven’t you?')],
      BLOCK004: [art329('ravi', 364 / 184, 'A boy and a girl beside a pool where a boy swims, with Ravi can’t swim, can he?')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.2.10 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Only page 1 is pictured: the boy and the girl on their hike, cut whole with its bubble as a clean rounded
  // rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`), stopped short of the caption on its
  // foot. Pages 5 and 6 of the mockup use other sentences (We will have been waiting…; She has been reading…), page 3
  // pictures its two examples as strips too small to read at picture size, and pages 2, 4 and 7 are lists. The Lesson
  // Complete screen reuses 1.2.8's clipboard.
  '3-2-10': {
    pages: {
      PAGE001: { art: art3210('hiking', 368 / 206, 'A boy and a girl on a hike, with By noon, we will have been hiking for three hours') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.2.11 mockup (a 1536×1024 sheet of eight 384×512 screens; a plain white page). Its sentences match
  // the lesson's. Page 1 is the boy telling the girl about Dad; page 2's rule the boy and the twins playing; page 3's
  // example Ravi at the sink; page 4's rule the girl and the crossword; page 5's rule the boy and his lunch; and page
  // 6's rule the girl and the nurse. Each stops short of the labels or caption below it and is cut whole with its
  // bubble as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`). Page 7
  // pictures its two questions as strips, too small to read at picture size, and the recap's boy sits against its
  // rows, so those pages are text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '3-2-11': {
    pages: {
      PAGE001: { art: art3211('cold', 368 / 166, 'A boy talking to a girl, saying Dad has a cold, but he has gone to work') },
    },
    exampleArt: {
      BLOCK003: [art3211('twins', 362 / 180, 'A boy pointing at twins playing football, saying The twins are playing in the garden')],
      BLOCK004: [art3211('dishes', 362 / 178, 'A boy washing plates at the sink, with Ravi does the dishes after dinner')],
      BLOCK005: [art3211('crossword', 366 / 166, 'A girl beside a crossword, asking Did you do the crossword today?')],
      BLOCK006: [art3211('lunch', 370 / 136, 'A boy beside a sandwich and an apple, asking Have you had your lunch yet?')],
      BLOCK007: [art3211('nurse', 362 / 136, 'A girl beside a nurse, asking Is your sister a nurse?')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.2.12 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Only page 1 is pictured: the boy and the girl by the road and the red car, cut whole with both bubbles as a
  // clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`), stopped short of the
  // caption on its foot. Page 3 pictures its two comparisons as strips, too small to read at picture size; pages 4 to
  // 6 are common-mistake cards (the player draws no picture with a warning); page 2 is a list and the recap's boy sits
  // against its rows. The Lesson Complete screen reuses 1.2.8's clipboard.
  '3-2-12': {
    pages: {
      PAGE001: { art: art3212('asha', 368 / 182, 'A boy asking Does Asha drive? and a girl answering Yes, she does, and she loves it') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.2.13 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Page 1 is the boy who can whistle; page 2's rule the boy and Asha by the
  // laptop; page 5's rule the boy and the girl after cooking; and page 6 one picture per comparison item (the boy asking
  // You coming to the match?, the girl writing Are you coming…?), below their labels. Each stops short of the caption
  // below it and is cut whole with its bubble as a clean rounded rectangle with every edge kept (`--keep-edge
  // top,bottom,left,right --round 10`). Pages 3 and 4 picture their two examples as strips, too small to read at
  // picture size, and the recap's boy sits against its rows, so those pages are text-only. The Lesson Complete screen
  // reuses 1.2.8's clipboard.
  '3-2-13': {
    pages: {
      PAGE001: { art: art3213('whistle', 368 / 180, 'A boy talking to a girl, saying I can whistle a tune, but my brother can’t') },
    },
    exampleArt: {
      BLOCK003: [art3213('project', 362 / 188, 'A boy beside a laptop, saying Asha has finished her project, but Ravi hasn’t')],
      BLOCK006: [art3213('cooked', 448 / 170, 'A boy and a girl with a cooking pot, with She has cooked and cleaned all morning')],
    },
    comparisonArt: {
      BLOCK007: [
        art3213('casual', 216 / 152, 'A boy with a football, asking You coming to the match?'),
        art3213('writing', 216 / 152, 'A girl writing in a notebook, with Are you coming to the match?'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.3.1 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Page 1 is the boy and the girl by the visitors' register, stopped short of
  // the caption on its foot; page 4 pictures each of its two examples (the boy whose sister can count, the girl asking
  // Should we wait…?), stopped short of the green note card on their right. Each is cut whole with its bubble as a
  // clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`). Pages 2, 3, 5 and 6
  // are lists with a lone pointing figure, and the recap's boy sits against its rows, so those pages are text-only.
  // The Lesson Complete screen reuses 1.2.8's clipboard.
  '3-3-1': {
    pages: {
      PAGE001: { art: art331('visitors', 366 / 180, 'A boy and a girl by a visitors’ register, with Visitors must sign the register at the gate') },
    },
    exampleArt: {
      BLOCK005: [
        art331('count', 236 / 122, 'A boy saying My little sister can count to a hundred'),
        art331('wait', 236 / 126, 'A girl asking Should we wait for the others?'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.3.2 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Page 1 is Meera juggling; page 2's rule the boy and his grandfather with
  // the language books; page 3's example the boy and the puppy at the stairs; page 4's rule the girl asking Can I sit
  // next to you?; and page 5's rule the boy asking for the chutney. Each stops short of the caption below it (on page
  // 2 the caption overlaps the foot of the book pile) and is cut whole with its bubble as a clean rounded rectangle
  // with every edge kept (`--keep-edge top,bottom,left,right --round 10`). Page 6 sets its two sentences in pills
  // between small icons, not scenes, and the recap's boy sits against its rows, so those pages are text-only. The
  // Lesson Complete screen reuses 1.2.8's clipboard.
  '3-3-2': {
    pages: {
      PAGE001: { art: art332('juggle', 368 / 161, 'A girl juggling five balls, with Meera can juggle five balls') },
    },
    exampleArt: {
      BLOCK003: [art332('grandfather', 368 / 194, 'A boy beside his grandfather holding language books, saying My grandfather can speak four languages')],
      BLOCK004: [art332('puppy', 368 / 203, 'A boy pointing at a puppy by the stairs, saying Our puppy can’t climb the stairs yet')],
      BLOCK006: [art332('sit', 368 / 216, 'A girl at a table asking a boy Can I sit next to you?')],
      BLOCK007: [art332('chutney', 460 / 180, 'A boy at a table asking a girl Can you pass me the chutney?')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.3.3 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Page 1 is the boy who could read at four; page 2's rule pictures each of
  // its two examples (the grandmother by the coconut tree, the boy at the back of the theatre); page 3's rule the girl
  // at the gate; page 4's rule the boy suggesting the ferry; page 5's rule the boy, the jacket and the night sky; and
  // page 6 one picture per comparison item (Asha could swim…, Asha could be at the pool…), below their labels. Each
  // stops short of the caption or label below it and is cut whole with its bubble as a clean rounded rectangle with
  // every edge kept (`--keep-edge top,bottom,left,right --round 10`). The recap's boy sits against its rows, so that
  // page is text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '3-3-3': {
    pages: {
      PAGE001: { art: art333('read', 368 / 182, 'A boy talking to a girl beside some books, saying I could read when I was four') },
    },
    exampleArt: {
      BLOCK003: [
        art333('grandmother', 368 / 113, 'A grandmother by a coconut tree, with My grandmother could climb coconut trees as a girl'),
        art333('stage', 368 / 122, 'A boy at the back of a theatre, saying We couldn’t see the stage from the back row'),
      ],
      BLOCK004: [art333('gate', 368 / 199, 'A girl by a gate asking a boy Could you close the gate behind you?')],
      BLOCK005: [art333('ferry', 368 / 208, 'A boy by the sea with a ferry, saying We could take the ferry instead of the bus')],
      BLOCK006: [art333('jacket', 440 / 164, 'A boy pointing at a jacket under a night sky, saying Take a jacket; it could get cold tonight')],
    },
    comparisonArt: {
      BLOCK007: [
        art333('swim', 224 / 122, 'A girl saying Asha could swim when she was six'),
        art333('pool', 242 / 122, 'A thoughtful boy saying Asha could be at the pool right now'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.3.4 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Page 1 is the girl asking her teacher May I leave the room, please?; page
  // 2's rule the boy and the manager; page 3's rule the examiner and the boy writing; page 4's rule the girl and the
  // train in the fog; page 5 one picture per comparison item (the teacher and the crossed-out phone, Ravi wondering),
  // below their labels and descriptions; and page 6's rule the boy and the girl (Can I join you? / Of course!). Each
  // stops short of the caption below it and is cut whole with its bubbles as a clean rounded rectangle with every edge
  // kept (`--keep-edge top,bottom,left,right --round 10`). The recap's boy sits against its rows, so that page is
  // text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '3-3-4': {
    pages: {
      PAGE001: { art: art334('leave', 368 / 183, 'A girl asking her teacher May I leave the room, please?') },
    },
    exampleArt: {
      BLOCK003: [art334('manager', 368 / 182, 'A boy asking a man at a desk May I speak to the manager?')],
      BLOCK004: [art334('examiner', 368 / 192, 'An examiner telling a boy at a desk You may start writing now')],
      BLOCK005: [art334('train', 368 / 202, 'A girl thinking The train may be late because of the fog, as a train comes through the fog')],
      BLOCK007: [art334('join', 452 / 172, 'A boy asking Can I join you? and a girl answering Of course!')],
    },
    comparisonArt: {
      BLOCK006: [
        art334('phones', 242 / 146, 'A teacher beside a crossed-out phone, saying You may not use phones during the exam'),
        art334('ravi', 216 / 150, 'A boy wondering Ravi may not come to the party'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.3.5 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Page 1 is the boy and the girl by the tent; page 2's rule the boy and the parcel; and page 6's example the
  // boy suggesting a different plan to the man at the meeting. Each stops short of the caption below it and is cut
  // whole with its bubble as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round
  // 10`). Pages 4 and 5 of the mockup use other sentences (It might not rain this evening; You might try the other
  // shop), page 3 sets May and Might in two text panels around one figure, and the recap's boy sits against its rows:
  // those pages are text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '3-3-5': {
    pages: {
      PAGE001: { art: art335('camping', 368 / 195, 'A boy and a girl by a tent, with We might go camping next month') },
    },
    exampleArt: {
      BLOCK003: [art335('parcel', 368 / 192, 'A boy pointing at a parcel, saying The parcel might arrive today')],
      BLOCK007: [art335('plan', 452 / 182, 'A boy asking a man at a meeting Might I suggest a different plan?')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.3.6 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Page 1 is the boy and the girl at her easel; page 2's rule the boy on
  // the phone to Grandma; page 3's rule the flight attendant and the boy in his seat; page 4's rule the boy by the No
  // Swimming sign; page 5's rule the girl and the yawning boy at the airport; and page 6 one picture per comparison
  // item (the counter, Ravi's car), below their labels. Each stops short of the caption below it (page 1 also starts
  // just under the pink text above its bubble) and is cut whole with its bubble as a clean rounded rectangle with
  // every edge kept (`--keep-edge top,bottom,left,right --round 10`). The recap's boy sits against its rows, so that
  // page is text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '3-3-6': {
    pages: {
      PAGE001: { art: art336('painting', 368 / 196, 'A boy talking to a girl at her easel, saying I must finish this painting today') },
    },
    exampleArt: {
      BLOCK003: [art336('grandma', 368 / 197, 'A boy on the phone to his grandmother, saying I must call Grandma tonight')],
      BLOCK004: [art336('seatbelts', 368 / 208, 'A flight attendant telling a boy in his seat Passengers must keep their seat belts on')],
      BLOCK005: [art336('lake', 368 / 209, 'A boy pointing at a No Swimming sign by a lake, saying You mustn’t swim in this lake')],
      BLOCK006: [art336('tired', 458 / 174, 'A girl telling a yawning boy at the airport You must be tired after the long trip')],
    },
    comparisonArt: {
      BLOCK007: [
        art336('bags', 230 / 162, 'A woman at a counter saying Visitors must leave their bags at the counter'),
        art336('car', 220 / 162, 'A boy pointing at a car with a sticker, saying That must be Ravi’s car; it has his sticker'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.3.7 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Page 1 is the boy and the girl by the taxi; page 2's rule the boy and the
  // picnic basket; page 3 one strip per example (the girl and the school, the boy and the clock; the second strip's
  // bubble overlaps the first by a few pixels, so the first stops just above it and the second just below the girl's
  // sleeve); page 4's rule the man and the rules board; page 5's example the boy and the house, stopped short of the
  // note below it; and page 6 one picture per comparison item (the boy offering, the girl asking), split at the
  // panels' divider. Each is cut whole with its bubble as a clean rounded rectangle with every edge kept
  // (`--keep-edge top,bottom,left,right --round 10`). The recap's boy sits against its rows, so that page is
  // text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '3-3-7': {
    pages: {
      PAGE001: { art: art337('taxi', 368 / 199, 'A boy and a girl by a taxi near the station, with Shall we share a taxi to the station?') },
    },
    exampleArt: {
      BLOCK003: [art337('picnic', 366 / 199, 'A boy beside a picnic basket, wondering What shall I bring to the picnic?')],
      BLOCK004: [
        art337('meet', 372 / 102, 'A girl beside a school, asking Where shall we meet after school?'),
        art337('time', 372 / 98, 'A boy beside a clock, asking What time shall I come over?'),
      ],
      BLOCK005: [art337('fee', 368 / 200, 'A man beside a rules board, saying Members shall pay the fee by June')],
      BLOCK006: [art337('tenant', 460 / 156, 'A boy beside a house and garden, saying The tenant shall keep the garden tidy')],
    },
    comparisonArt: {
      BLOCK008: [
        art337('offer', 230 / 132, 'A boy beside shopping bags, asking Shall I carry the shopping?'),
        art337('ask', 224 / 132, 'A girl beside shopping bags, asking Will you carry the shopping?'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.3.8 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Page 1 is the boy and the girl with her water bottle; page 2's rule the
  // girl on the beach; page 3 one panel per example (the boy and the sweets, the girl in a doctor's coat), split at the
  // panels' divider and stopped short of the ticked notes below; page 4's rule the boy, the girl and the dog; page 5's
  // rule the boy, the calendar and the parcel; and page 6 one picture per comparison item (the girl and the traffic,
  // the boy at the bus stop), below their labels. Each stops short of the caption below it and is cut whole with its
  // bubble as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`). The
  // recap's boy sits against its rows, so that page is text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '3-3-8': {
    pages: {
      PAGE001: { art: art338('water', 368 / 182, 'A boy talking to a girl with a water bottle, saying You should drink more water in summer') },
    },
    exampleArt: {
      BLOCK003: [art338('sunscreen', 368 / 200, 'A girl on a beach beside sunscreen, saying You should wear sunscreen at the beach')],
      BLOCK004: [
        art338('sweets', 186 / 185, 'A boy pointing at a cupcake and a doughnut, saying You shouldn’t eat so many sweets'),
        art338('doctor', 174 / 185, 'A girl in a doctor’s coat beside a medical chart, saying I think you should see a doctor'),
      ],
      BLOCK005: [art338('animals', 368 / 204, 'A boy stroking a dog beside a girl, saying Children should be kind to animals')],
      BLOCK006: [art338('tomorrow', 450 / 176, 'A boy beside a calendar and a parcel, saying The parcel should arrive tomorrow')],
    },
    comparisonArt: {
      BLOCK007: [
        art338('leave', 230 / 167, 'A girl beside cars in traffic, saying You should leave at seven to avoid the traffic'),
        art338('bus', 242 / 167, 'A boy at a bus stop, saying The bus should be here in five minutes'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.3.9 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Page 1 is the boy and the broken-down car; page 2's rule one strip per
  // example (the brother and his vegetables, the girl at the stuck window), each stopped short of the note card on its
  // right; page 3's rule the boy, his kite and Grandpa; page 4's rule the cat asleep in the sun; and page 5's rule the
  // girl, the door and the boy (Someone's at the door. / That will be the plumber.). Each stops short of the caption
  // below it and is cut whole with its bubbles as a clean rounded rectangle with every edge kept (`--keep-edge
  // top,bottom,left,right --round 10`). Page 6 sets its two sentences in text boxes under small icons, and the recap's
  // boy sits against its rows, so those pages are text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '3-3-9': {
    pages: {
      PAGE001: { art: art339('car', 370 / 204, 'A puzzled boy beside a red car with its bonnet open, saying The old car won’t start this morning') },
    },
    exampleArt: {
      BLOCK003: [
        art339('brother', 274 / 124, 'A small boy pushing away a plate of vegetables, with My little brother won’t eat his vegetables'),
        art339('window', 274 / 118, 'A girl pulling at a window handle, with The window won’t open; it’s stuck'),
      ],
      BLOCK004: [art339('kite', 368 / 226, 'A boy holding a kite beside his grandfather with pliers, saying Ask Grandpa; he will fix your kite')],
      BLOCK005: [art339('cat', 366 / 222, 'A cat asleep on a rug in the sun, with Our cat will sleep in the sun for hours')],
      BLOCK006: [art339('plumber', 462 / 180, 'A girl saying Someone’s at the door and a boy answering That will be the plumber')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.3.10 mockup (a 1536×1024 sheet of eight 384×512 screens; a plain white page). Its sentences match
  // the lesson's. Page 1 is the boy and the woman with the rice; page 2's rule the girl asking the boy at the window;
  // page 3's rule the boy at the wheel offering the girl a lift; page 4's rule the boy and the flight attendant; page
  // 5's rule the boy by the bus stop; page 6's rule the children swimming in the river; and page 7's example the girl
  // dreaming of travel. Each stops short of the caption below it and is cut whole with its bubble as a clean rounded
  // rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`). The recap's boy sits against its
  // rows, so that page is text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '3-3-10': {
    pages: {
      PAGE001: { art: art3310('rice', 368 / 201, 'A boy at a table asking a woman holding rice Would you like some more rice?') },
    },
    exampleArt: {
      BLOCK003: [art3310('open', 368 / 220, 'A girl asking a boy by a window Would you open the window, please?')],
      BLOCK004: [art3310('lift', 370 / 211, 'A boy at the wheel of a car asking a girl Would you like a lift to the station?')],
      BLOCK005: [art3310('seat', 370 / 203, 'A boy on a plane telling a flight attendant I’d like a window seat, please')],
      BLOCK006: [art3310('rather', 368 / 186, 'A boy beside a bus stop and a bus, saying I’d rather walk than take the bus')],
      BLOCK008: [art3310('river', 368 / 206, 'Three children swimming in a river, with Every summer, we would swim in the river')],
      BLOCK009: [art3310('travel', 370 / 218, 'A girl dreaming of famous places, with With more money, I would travel the world')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.3.11 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Page 1 is the boy telling the girl to apologise; page 2's rule the girl,
  // the boy and the rain cloud; page 3's rule the boy by the ballot box; page 4's rule the boy, his plate and the bin,
  // stopped short of the note below; page 5's rule the boy, the house and the suitcase; and page 6 one picture per
  // comparison item (the boy with ought to, the girl with should), below their labels. Each stops short of the caption
  // below it and is cut whole with its bubble as a clean rounded rectangle with every edge kept (`--keep-edge
  // top,bottom,left,right --round 10`). The recap's boy sits against its rows, so that page is text-only. The Lesson
  // Complete screen reuses 1.2.8's clipboard.
  '3-3-11': {
    pages: {
      PAGE001: { art: art3311('apologise', 368 / 196, 'A boy talking to a girl, saying You ought to apologise to your sister') },
    },
    exampleArt: {
      BLOCK003: [art3311('rain', 368 / 210, 'A girl and a boy under a rain cloud, with We ought to leave before the rain starts')],
      BLOCK004: [art3311('vote', 366 / 207, 'A boy beside a ballot box, saying Every adult ought to vote')],
      BLOCK005: [art3311('waste', 368 / 187, 'A boy beside a plate of food and a bin, saying You ought not to waste food')],
      BLOCK007: [art3311('guests', 464 / 182, 'A boy beside a house and a suitcase, saying The guests ought to be here by now')],
    },
    comparisonArt: {
      BLOCK008: [
        art3311('ought', 222 / 142, 'A boy saying You ought to rest now'),
        art3311('should', 216 / 142, 'A girl saying You should rest now'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.3.12 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Page 1 is the boy and the girl at the party; page 2's rule the boy by the
  // cinema; page 3's example the girl and the boy at the bus stop; page 4's rule one strip per example (the boy and
  // the notebooks, the girl and the football; the second bubble reaches up into the dashed rule between them, so the
  // dashes and a 2px sliver of the first strip are painted white in the second crop, clear of the bubble); page 5's
  // rule the boy with his phone; and page 6's rule the whole scene (Do I need to…? / Need I…? either side of the
  // passport, which overlaps the formal bubble, so the two halves can't be split cleanly). Each stops short of the
  // caption below it and is cut whole with its bubbles as a clean rounded rectangle with every edge kept (`--keep-edge
  // top,bottom,left,right --round 10`). The recap's boy sits against its rows, so that page is text-only. The Lesson
  // Complete screen reuses 1.2.8's clipboard.
  '3-3-12': {
    pages: {
      PAGE001: { art: art3312('party', 368 / 203, 'A boy and a girl at a party with presents, with You needn’t bring anything to the party') },
    },
    exampleArt: {
      BLOCK003: [art3312('hurry', 368 / 206, 'A boy outside a cinema, saying We needn’t hurry; the film starts at nine')],
      BLOCK004: [art3312('wait', 366 / 262, 'A girl and a boy at a bus stop, with You needn’t wait for me')],
      BLOCK005: [
        art3312('notebook', 366 / 107, 'A boy beside some notebooks, saying I need to buy a new notebook'),
        art3312('match', 366 / 116, 'A girl beside a football, with She needs to rest after the match'),
      ],
      BLOCK006: [art3312('message', 464 / 174, 'A boy holding a phone, telling a girl You don’t need to call; just send a message')],
      BLOCK007: [art3312('passport', 458 / 170, 'A boy asking Do I need to bring my passport? and a girl asking Need I bring my passport?')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.3.13 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Only pages 2 and 3 match the lesson's sentences: page 2's rule is the boy by the tall tree and page 3's rule
  // the girl wondering Dare I ask what happened?, each stopped short of the caption below it and cut whole with its
  // bubble as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`). The
  // mockup's page 1 says only I daren't tell Dad!, its pages 4 and 5 use other sentences (I didn't dare to go alone;
  // How dare you!), and page 6 sets two phrases in panels where the lesson has a three-item list, so those pages are
  // text-only, as is the recap. The Lesson Complete screen reuses 1.2.8's clipboard.
  '3-3-13': {
    pages: {},
    exampleArt: {
      BLOCK003: [art3313('tree', 368 / 221, 'A worried boy by a tall tree, saying Ravi daren’t climb the tall tree')],
      BLOCK004: [art3313('ask', 368 / 218, 'A girl with a question mark, wondering Dare I ask what happened?')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.3.14 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page), each stopped short of the caption or Key Takeaway pill below it and cut whole with its bubbles as a clean
  // rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`). Pages 3, 5 and 6 stack two
  // strips whose bubbles cross or nearly touch the gap between them (page 6's touch), so each is one picture of both
  // strips. Page 4's tense table and the recap are text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '3-3-14': {
    pages: {
      PAGE001: { art: art3314('school', 370 / 200, 'A boy and a girl outside a school, with Students have to wear ID cards in school') },
    },
    exampleArt: {
      BLOCK003: [art3314('father', 366 / 196, 'A boy beside his father with a work bag, saying My father has to start work at seven')],
      BLOCK004: [art3314('goats', 370 / 250, 'A boy by two goats saying I have to feed the goats every morning, and a girl by a violinist with Meena has to practise the violin every day')],
      BLOCK006: [art3314('walk', 454 / 234, 'A boy by a broken-down bus saying We had to walk home, and a girl by a gatekeeper saying You will have to show your ticket at the gate')],
      BLOCK007: [art3314('lunch', 442 / 234, 'A boy by a lunchbox asking Do we have to bring lunch?, and a girl by a Sunday calendar saying She doesn’t have to work on Sundays')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.3.15 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Every scene matches the lesson's sentences; each is stopped short of the caption below it and cut whole with
  // its bubble as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`).
  // Page 5's two panels give the comparison its pictures: each panel's tyre and bubble, below its heading and
  // description. The recap is text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '3-3-15': {
    pages: {
      PAGE001: { art: art3315('umbrella', 352 / 197, 'A boy telling a girl in the rain You’d better take an umbrella') },
    },
    exampleArt: {
      BLOCK003: [art3315('train', 354 / 219, 'A boy and a girl on a station platform, with We had better leave now, or we’ll miss the train')],
      BLOCK004: [art3315('hurry', 348 / 172, 'A boy and a girl by a station clock, with You’d better hurry up')],
      BLOCK006: [art3315('passport', 353 / 234, 'A boy pointing at a girl’s passport, saying You’d better not forget your passport')],
      BLOCK008: [art3315('mum', 448 / 181, 'A boy on the phone at dusk, thinking of his mother, saying I’d better call Mum tonight')],
    },
    comparisonArt: {
      BLOCK007: [
        art3315('tyres', 222 / 121, 'A car tyre beside You should check the tyres'),
        art3315('puncture', 237 / 121, 'A car tyre with a warning sign beside You’d better check the tyres, or you might get a puncture'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.3.16 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene is stopped short of the Key Takeaway pill below it and cut whole
  // with its bubbles as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`).
  // Page 3's lower bubble rises into the upper strip and page 5's two panels share one frame split by a slanted line, so
  // each is one picture of both examples. Page 2 is a list of form panels. Page 6's daydream sits straight on the page
  // in a pale wash with no frame, so no clean cutout exists and the warning page is text-only, as is the recap. The
  // Lesson Complete screen reuses 1.2.8's clipboard.
  '3-3-16': {
    pages: {
      PAGE001: { art: art3316('walk', 370 / 227, 'A boy and a girl watching a baby take steps, with Soon, my baby brother will be able to walk') },
    },
    exampleArt: {
      BLOCK004: [art3316('sleep', 365 / 236, 'A tired boy in bed saying I haven’t been able to sleep this week, and a girl thinking of a house saying I hope to be able to visit you soon')],
      BLOCK005: [art3316('robot', 366 / 230, 'A boy pointing at a robot on a staircase, saying The new robot is able to climb stairs')],
      BLOCK006: [art3316('grandpa', 486 / 196, 'Grandpa on a bench saying Grandpa is unable to walk far, and a boy by a taxi saying We weren’t able to find a taxi')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.3.17 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Pages 1, 4 and 6 are scenes whose bubbles say the lesson's sentences; each is stopped short of the caption or
  // Key Takeaway pill below it and cut whole with its bubble as a clean rounded rectangle with every edge kept
  // (`--keep-edge top,bottom,left,right --round 10`); page 4's bubble rises above its frame, so that crop starts above
  // it. Page 3 sets its sentences as panel text (one garbled) beside small figures and page 5's comparison panels hold
  // only small figures under text, so both are text-only, as are page 2's list and the recap. The Lesson Complete screen
  // reuses 1.2.8's clipboard.
  '3-3-17': {
    pages: {
      PAGE001: { art: art3317('garden', 370 / 246, 'A boy with a camera and a girl in a garden, with Visitors are allowed to take photos in the garden') },
    },
    exampleArt: {
      BLOCK005: [art3317('phones', 367 / 277, 'A teacher raising her hand to a boy, beside a no-phones sign, with We aren’t allowed to use phones in class')],
      BLOCK007: [art3317('pool', 454 / 212, 'A boy by a swimming pool, wondering Are we allowed to swim here?')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.3.18 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene is stopped short of the pill below it and cut whole with its
  // bubbles as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`). Page 3 is
  // one scene (Riya beside both bubbles, with its Past ability / Future ability pills inside), so it is one picture of
  // both examples. Page 4's comparison rows each give a picture: the bubble and drawing to the right of the row's label,
  // the firefighter's started below the Dad bubble that dips into its row. Page 2's list and the recap are text-only.
  // The Lesson Complete screen reuses 1.2.8's clipboard.
  '3-3-18': {
    pages: {
      PAGE001: { art: art3318('swim', 368 / 221, 'A boy pointing at a swimmer in a pool, saying Last summer I couldn’t swim, but now I can') },
    },
    exampleArt: {
      BLOCK004: [art3318('riya', 360 / 240, 'Riya saying At five, Riya could count to ten and Next year, she will be able to do long division, beside her younger and older selves')],
      BLOCK006: [art3318('jar', 460 / 200, 'A boy beside an open cookie jar and three tries, saying After three tries, I managed to open the jar')],
      BLOCK007: [art3318('hotel', 441 / 198, 'A puzzled boy with a map outside a hotel at night, saying We couldn’t find the hotel in the dark')],
    },
    comparisonArt: {
      BLOCK005: [
        art3318('dad', 250 / 86, 'A young man climbing a tree, with Dad could climb trees when he was young'),
        art3318('cat', 249 / 80, 'A firefighter holding a cat, with The firefighter was able to rescue the cat'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.3.19 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene is stopped short of the caption pill below it and cut whole
  // with its bubble as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`).
  // Page 3's two strips each give their example a picture, cut short of the label panel beside them. Pages 4 and 5 are
  // reply lists beside a character, and page 2 a list of question cards, so they are text-only, as is the recap. The
  // Lesson Complete screen reuses 1.2.8's clipboard.
  '3-3-19': {
    pages: {
      PAGE001: { art: art3319('early', 367 / 200, 'A boy asking a girl outside school Could I leave a little early today?') },
    },
    exampleArt: {
      BLOCK004: [
        art3319('charger', 254 / 122, 'A boy holding out a charger, asking Could I use your charger for a minute?'),
        art3319('doctor', 284 / 119, 'A girl asking a doctor May I take a seat, Doctor?'),
      ],
      BLOCK008: [art3319('deer', 456 / 163, 'A boy by a deer and a Park Rules sign, asking Are visitors allowed to feed the deer?')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.3.20 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene is stopped short of the pill below it and cut whole with its
  // bubbles as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`). Page 3's
  // lower bubble rises into the upper strip, so both strips (with their Expected / Possible pills) are one picture of
  // both examples. Page 6's comparison panels each give their drawing, between the description and the sentence box.
  // Page 2's certainty ladder and the recap are text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '3-3-20': {
    pages: {
      PAGE001: { art: art3320('lights', 370 / 218, 'A boy and a girl at night by a dark house, with The lights are off, so they must be asleep') },
    },
    exampleArt: {
      BLOCK004: [art3320('asha', 367 / 250, 'A girl saying Asha should be at school by now, and a boy wondering Asha might be at the library')],
      BLOCK005: [art3320('thirsty', 365 / 238, 'A boy beside a sweating runner with a water bottle, saying He’s been running for an hour; he must be thirsty')],
      BLOCK006: [art3320('delhi', 471 / 206, 'A boy imagining his friend at India Gate, saying That can’t be Ravi; he’s in Delhi this week')],
    },
    comparisonArt: {
      BLOCK007: [
        art3320('story', 215 / 93, 'A boy thinking of the word TRUE crossed out'),
        art3320('lies', 216 / 89, 'A girl raising her hand beside a no-phones sign'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.3.21 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page), each a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`). Only
  // pages 1 and 2 match the lesson's sentences: page 1's scene, stopped short of its caption pill, and page 2's two
  // comparison drawings (the sleeping boy, the school), cut between each panel's description and sentence box. The
  // mockup's pages 3 to 6 use other sentences (homework and the bus; the phone and the book; the umbrella; walking home
  // in the rain), so they are text-only, as is the recap. The Lesson Complete screen reuses 1.2.8's clipboard.
  '3-3-21': {
    pages: {
      PAGE001: { art: art3321('birthday', 367 / 203, 'A boy and a girl by a school, with I must remember Mum’s birthday, and we have to wear uniforms') },
    },
    comparisonArt: {
      BLOCK003: [
        art3321('sleep', 161 / 64, 'A boy asleep in bed'),
        art3321('school', 147 / 66, 'A school building with a flag'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.3.22 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene is cut whole with its bubble as a clean rounded rectangle with
  // every edge kept (`--keep-edge top,bottom,left,right --round 10`): page 1's stopped short of its caption pill, page
  // 3's three strips (with their strength pills) and page 5's two (with their pattern pills) one picture per example,
  // each cut in the few pixels between one strip's pill and the next strip's bubble, and page 6's stopped short of the
  // Stage 4.5 note. Page 2's strength ladder, page 4's list of openers and the recap are text-only. The Lesson
  // Complete screen reuses 1.2.8's clipboard.
  '3-3-22': {
    pages: {
      PAGE001: { art: art3322('plaster', 362 / 227, 'A boy pointing at a first-aid kit beside a girl with a cut arm, saying You’d better put a plaster on that cut') },
    },
    exampleArt: {
      BLOCK004: [
        art3322('bakery', 365 / 95, 'A boy by a bakery, saying You could try the new bakery'),
        art3322('exercise', 365 / 95, 'A boy in a sweatband, saying You should get more exercise'),
        art3322('bus', 365 / 106, 'A boy pointing at a bus, saying You’d better hurry, or you’ll miss the bus'),
      ],
      BLOCK006: [
        art3322('picnic', 465 / 117, 'A boy by a lake with a picnic blanket, asking Why don’t we have a picnic by the lake?'),
        art3322('museum', 465 / 106, 'A girl pointing at a museum, asking How about going to the museum?'),
      ],
      BLOCK007: [art3322('apologise', 444 / 151, 'A boy advising a worried friend If I were you, I’d apologise')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.3.23 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene is stopped short of the caption pill or note below it and cut
  // whole with its bubble as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right
  // --round 10`): page 1's door, page 3's bag, and page 5's two side-by-side panels (the boxes, the water bottles), one
  // picture per example. Pages 2, 4 and 6 are lists (politeness ladder, offers, replies), so they are text-only, as is
  // the recap. The Lesson Complete screen reuses 1.2.8's clipboard.
  '3-3-23': {
    pages: {
      PAGE001: { art: art3323('door', 367 / 193, 'A boy asking a girl by an open door Would you mind closing the door?') },
    },
    exampleArt: {
      BLOCK004: [art3323('bag', 364 / 201, 'A boy asking a girl by a bag on a table Would you mind moving your bag?')],
      BLOCK007: [
        art3323('boxes', 242 / 182, 'A boy reaching for some boxes, asking Can I help you with those boxes?'),
        art3323('bottles', 223 / 182, 'A girl holding a pack of water bottles, saying I’ll carry the water bottles'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.3.24 mockup (a 1536×1024 sheet of eight 384×512 screens; a plain white page). Its sentences match
  // the lesson's. Each scene is stopped short of the caption or Key Takeaway pill below it and cut whole with its
  // bubbles as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`); several
  // bubbles rise above their frames, so those crops start above them. Pages 4 and 5 stack two strips whose bubbles
  // cross between them, so each is one picture of both examples. The recap is text-only. The Lesson Complete screen
  // reuses 1.2.8's clipboard.
  '3-3-24': {
    pages: {
      PAGE001: { art: art3324('rained', 367 / 186, 'A boy by a rain-soaked path, saying The ground is wet; it must have rained last night') },
    },
    exampleArt: {
      BLOCK003: [art3324('bus', 359 / 186, 'A boy by an empty bus stop, saying Ravi isn’t here; he must have missed the bus')],
      BLOCK004: [art3324('noon', 368 / 194, 'A girl by a clock and a pile of books, saying She can’t have finished already; she only started at noon')],
      BLOCK005: [art3324('parcel', 365 / 224, 'A boy by a parcel saying The parcel might have gone to the wrong address, and a girl by a school saying Asha could have left her phone at school')],
      BLOCK006: [art3324('test', 374 / 196, 'A boy by a marked test saying I should have studied more for the test, and a girl by two boys saying You shouldn’t have shouted at him')],
      BLOCK007: [art3324('won', 362 / 178, 'A boy by a football goal, saying We could have won, but we gave up')],
      BLOCK008: [art3324('gift', 365 / 184, 'A girl by a wrapped present, saying You needn’t have brought a gift; it isn’t my birthday!')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.3.25 mockup (a 1536×1024 sheet of eight 384×512 screens; a plain white page). Pages 2 to 7 are
  // common-mistake cards whose rows match the lesson's; each screen's scene sits under the rows, so it is the page's
  // picture, cut as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`),
  // stopped short of the Key Takeaway pill and started below the row above (page 3's and page 6's boys lose a sliver of
  // hair that overlaps the row). Page 1's picture is the boy and girl by the Watch out for: sign, whose three ticks are
  // the page's list. The checklist recap is text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '3-3-25': {
    pages: {
      PAGE001: { art: art3325('watch', 369 / 238, 'A boy and a girl by a Watch out for sign listing the form after a modal, mixed-up modals, and the past and the perfect') },
      PAGE002: { art: art3325('japanese', 362 / 127, 'A girl speaking Japanese to a boy, with Mount Fuji and cherry blossom') },
      PAGE003: { art: art3325('bicycle', 370 / 138, 'A boy fixing a red bicycle with a spanner') },
      PAGE004: { art: art3325('museum', 357 / 105, 'A girl and a boy outside a museum') },
      PAGE005: { art: art3325('eclipse', 371 / 120, 'A boy with a telescope pointing at an eclipse, beside a girl') },
      PAGE006: { art: art3325('yesterday', 362 / 122, 'A boy checking his watch beside a calendar marked Yesterday') },
      PAGE007: { art: art3325('asked', 370 / 122, 'A girl and a boy beside a list ticking should have, could have, would have') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.4.1 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene is stopped short of the caption pill below it and cut whole with
  // its bubbles as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`): page
  // 1's storm (with its ACTIVE pill), page 3's postman and page 5's scratched car. Page 2's comparison panels each give
  // their drawing (Grandpa planting, the grown tree), cut below the panel's sentence. Pages 4 and 6 are lists beside
  // small icons or a character, so they are text-only, as is the recap. The Lesson Complete screen reuses 1.2.8's
  // clipboard.
  '3-4-1': {
    pages: {
      PAGE001: { art: art341('storm', 368 / 212, 'A boy and a girl by a storm-damaged temple, saying A storm damaged the old temple roof') },
    },
    exampleArt: {
      BLOCK004: [art341('letters', 370 / 236, 'A boy beside a postman and a post box, saying The letters were delivered at noon')],
      BLOCK006: [art341('car', 460 / 218, 'A boy and a girl puzzling over a scratched blue car, saying Our car was scratched in the car park')],
    },
    comparisonArt: {
      BLOCK003: [
        art341('planting', 178 / 104, 'A grandfather planting a young neem tree'),
        art341('tree', 178 / 104, 'A tall, fully grown neem tree'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.4.2 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Pages 1 to 4 match the lesson's sentences. Each scene is stopped short of the part boxes or note pills below
  // it and cut whole with its bubble as a clean rounded rectangle with every edge kept (`--keep-edge
  // top,bottom,left,right --round 10`). Page 5's second panel misspells its bubble ("Asha smited at the baby"), and the
  // bubble sits inside the drawing, so page 5 is text-only; so are page 6's pronoun table and the recap. The Lesson
  // Complete screen reuses 1.2.8's clipboard.
  '3-4-2': {
    pages: {
      PAGE001: { art: art342('fan', 372 / 194, 'A boy and a girl watching Uncle Ravi fix a ceiling fan, with Uncle Ravi repaired the ceiling fan') },
    },
    exampleArt: {
      BLOCK003: [art342('puppy', 372 / 182, 'A boy and a girl by a puppy chewing a pink sandal, with The puppy chewed my sandal')],
      BLOCK004: [art342('mangoes', 372 / 178, 'A boy and a girl by two farmers with a crate of mangoes, with Every summer, the farmers harvest the mangoes by hand')],
      BLOCK005: [art342('train', 372 / 186, 'A boy pointing at a train by a platform, saying The train left on time')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.4.3 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene is stopped short of the Key Takeaway pill below it and cut whole
  // with its bubble as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round
  // 10`): page 1's trophy, page 2's door, page 4's grandmother and page 6's laughing baby. Page 5's two tiles (the
  // monkey, the mixing bowl) each picture their example; the bowl's is stopped short of its sentence card's tick, which
  // trims the jug's handle. Page 3's chef stands across both comparison rows, so it can't picture each item, and that
  // page is text-only, as is the recap. The Lesson Complete screen reuses 1.2.8's clipboard.
  '3-4-3': {
    pages: {
      PAGE001: { art: art343('trophy', 372 / 205, 'A boy and a girl under a gold trophy, saying Our school band won the state trophy') },
    },
    exampleArt: {
      BLOCK003: [art343('door', 372 / 203, 'A girl painting a door blue with a roller, with Meena painted the classroom door')],
      BLOCK005: [art343('grandmother', 372 / 207, 'A boy and a girl by a house and a picture of a grandmother, saying My grandmother built this house with her own hands')],
      BLOCK006: [
        art343('monkey', 201 / 106, 'A grinning monkey holding a peeled banana in the jungle'),
        art343('bowl', 211 / 94, 'A whisk in a mixing bowl of flour, beside a jug of milk'),
      ],
      BLOCK007: [art343('baby', 458 / 208, 'A laughing child beside a dog puppet, with The baby laughed at the puppet')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.4.4 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page), each a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`). Pages 1
  // to 3 match the lesson's sentences: page 1's parcel scene, stopped short of its caption pill, and page 2's windows
  // scene, stopped short of the be / past participle table, each cut whole with its bubble; page 3's two drawings (the
  // singing class, the letter in Hindi), cut from beside each sentence and stopped short of the participle pill under
  // it. The mockup's pages 4 and 5 use other sentences (the mural and the art club; the letters posted yesterday), and
  // page 6 is a table, so they are text-only, as is the recap. The Lesson Complete screen reuses 1.2.8's clipboard.
  '3-4-4': {
    pages: {
      PAGE001: { art: art344('parcel', 372 / 206, 'A boy and a girl by a parcel and a courier, saying The parcel was delivered by a courier') },
    },
    exampleArt: {
      BLOCK003: [art344('windows', 372 / 142, 'A boy beside a window cleaner, saying The windows are cleaned every month')],
      BLOCK004: [
        art344('song', 155 / 84, 'Three children singing, with music notes'),
        art344('letter', 136 / 82, 'A letter beginning in Hindi, with a pen'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.4.5 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene is stopped short of the pill below it and cut whole with its
  // bubble as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`): page 1's
  // kite stall, page 2's Kerala houseboat, page 4's metro site and page 5's sold-out tickets. Page 3's two cards each
  // give their drawing (the post box, the bamboo toy car), and page 6's comparison rows theirs (the roof on scaffolding,
  // the finished library), each cut from beside its sentence. The recap is text-only. The Lesson Complete screen
  // reuses 1.2.8's clipboard.
  '3-4-5': {
    pages: {
      PAGE001: { art: art345('kites', 372 / 212, 'A boy and a girl by a kite stall, saying Thousands of kites are sold here every January') },
    },
    exampleArt: {
      BLOCK003: [art345('kerala', 372 / 174, 'A boy pointing at a houseboat among palm trees, saying Malayalam is spoken in Kerala')],
      BLOCK004: [
        art345('post', 76 / 88, 'A red post box'),
        art345('toys', 108 / 94, 'A wooden toy car with bamboo leaves'),
      ],
      BLOCK005: [art345('metro', 372 / 216, 'A boy by an elevated metro line under construction, saying A new metro station is being built near our school')],
      BLOCK006: [art345('tickets', 453 / 140, 'A girl beside tickets stamped Sold Out, saying All the tickets have been sold')],
    },
    comparisonArt: {
      BLOCK007: [
        art345('scaffold', 160 / 72, 'A worker repairing a roof from scaffolding'),
        art345('library', 160 / 76, 'A library building with a finished roof'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.4.6 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page), each a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`). Pages 1
  // to 3 match the lesson's sentences: page 1's fort and page 2's rained-off stadium, each cut whole with its bubble and
  // stopped short of the pill below it, and page 3's two drawings (the trophy, the scientist at his microscope), cut
  // from beside each sentence. The mockup's pages 4 to 6 use other sentences (the bridge being repaired; the work
  // completed before we arrived; the room cleaned and used), so they are text-only, as is the recap. The Lesson
  // Complete screen reuses 1.2.8's clipboard.
  '3-4-6': {
    pages: {
      PAGE001: { art: art346('fort', 372 / 210, 'A boy and a girl by an old stone fort, saying This fort was built by a king in 1650') },
    },
    exampleArt: {
      BLOCK003: [art346('final', 372 / 164, 'A boy by a stadium in the rain, saying The final was cancelled because of the rain')],
      BLOCK004: [
        art346('prizes', 104 / 82, 'A gold trophy with red ribbons'),
        art346('penicillin', 134 / 98, 'A scientist looking through a microscope'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.4.7 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene is stopped short of the pill below it and cut whole with its
  // bubble as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`): page 1's
  // Friday calendar, page 2's city park, page 3's airport driver, page 4's cinema becoming a mall and page 5's bridge.
  // Page 6's comparison panels each give their house (with the paint roller; with the done tick), cut below the
  // panel's sentence. The recap is text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '3-4-7': {
    pages: {
      PAGE001: { art: art347('results', 372 / 229, 'A boy and a girl by a calendar with Friday circled, saying The results will be announced on Friday') },
    },
    exampleArt: {
      BLOCK003: [art347('park', 372 / 165, 'A boy by a City Park gateway, saying The new park will be opened next month')],
      BLOCK004: [art347('airport', 372 / 244, 'A boy by an airport and a driver holding a Welcome sign, saying You will be met at the airport by our driver')],
      BLOCK005: [art347('cinema', 372 / 219, 'A girl by an old cinema and the mall it becomes, saying The old cinema is going to be turned into a mall')],
      BLOCK006: [art347('bridge', 458 / 155, 'A boy by a new bridge with a crane, saying By June, the new bridge will have been finished')],
    },
    comparisonArt: {
      BLOCK007: [
        art347('painting', 202 / 92, 'A house beside a paint roller'),
        art347('painted', 186 / 76, 'A freshly painted house with a green tick'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.4.8 mockup (a 1536×1024 sheet: four screens on top, three wider ones below; a plain white page). Its
  // sentences match the lesson's. Each scene is stopped short of the pill below it and cut whole with its bubble as a
  // clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`): page 1's recycling
  // bin, page 2's medicines, page 4's told-too-late scene, page 5's letter to the old address and page 6's goats. Page
  // 3's two cards each give their drawing (the form on a clipboard, the locked door at night), cut from beside each
  // sentence. The recap is text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '3-4-8': {
    pages: {
      PAGE001: { art: art348('bottles', 374 / 218, 'A boy and a girl by a recycling bin of bottles, saying Plastic bottles can be recycled') },
    },
    exampleArt: {
      BLOCK003: [art348('medicines', 352 / 168, 'A boy by a medicine bottle and tablets, saying Medicines must be kept away from children')],
      BLOCK004: [
        art348('form', 114 / 88, 'A form on a clipboard, signed, with a pen'),
        art348('door', 114 / 98, 'A wooden door with a padlock, and a night sky'),
      ],
      BLOCK005: [art348('told', 366 / 160, 'A boy and a surprised girl, saying We should have been told about the change')],
      BLOCK006: [art348('letter', 430 / 140, 'A boy by an airmail letter to Old Address, saying The letter might have been sent to the old address')],
      BLOCK007: [art348('goats', 414 / 153, 'A girl pointing at two goats by a shed, saying The goats have to be fed twice a day')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.4.9 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene is stopped short of the pill below it and cut whole with its
  // bubble as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`): page 1's
  // broken window, page 2's shop, page 4's temple and page 6's song (both bubbles, Who … by? and By whom …?; its top
  // bubble rises into the pink intro box, so the crop starts just below the box and flattens the bubble's top edge).
  // Pages 3 and 5 give each card's drawing (the classroom being painted, the results online; the carpets, the
  // postponed concert), cut from beside each question. The recap is text-only. The Lesson Complete screen reuses
  // 1.2.8's clipboard.
  '3-4-9': {
    pages: {
      PAGE001: { art: art349('window', 372 / 194, 'A boy and a girl by a broken window and a football, asking Was the window broken by the ball?') },
    },
    exampleArt: {
      BLOCK003: [art349('shop', 372 / 206, 'A boy by a shop where a man is mopping, asking Is the shop cleaned every night?')],
      BLOCK004: [
        art349('classroom', 124 / 78, 'A painter rolling paint on a classroom wall'),
        art349('results', 124 / 96, 'A laptop showing Results with a tick'),
      ],
      BLOCK005: [art349('temple', 372 / 206, 'A boy and a girl by an old stone temple, asking When was this temple built?')],
      BLOCK006: [
        art349('carpets', 220 / 72, 'Rolled, brightly patterned carpets'),
        art349('concert', 232 / 81, 'A concert stage stamped Postponed, with a crowd'),
      ],
      BLOCK007: [art349('song', 444 / 182, 'A boy and a girl by sheet music, asking Who was this song written by? and By whom was this song written?')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.4.10 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene is stopped short of the pill below it and cut whole with its
  // bubble as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`): page 1's
  // locked gate, page 2's unsigned form and page 5's change notice. Pages 3 and 6 give each card's drawing (the
  // dishes, the no-entry door; the no-dogs café, the roadworks), cut from beside each sentence. Page 4's list of short
  // forms and the recap are text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '3-4-10': {
    pages: {
      PAGE001: { art: art3410('gate', 372 / 204, 'A boy and a girl by a padlocked gate, saying The gate wasn’t locked last night') },
    },
    exampleArt: {
      BLOCK003: [art3410('form', 372 / 172, 'A boy by a form on a clipboard marked with a cross, saying The form was not signed')],
      BLOCK004: [
        art3410('dishes', 123 / 76, 'A stack of plates with soap bubbles, beside washing-up liquid'),
        art3410('door', 110 / 112, 'A wooden door with a no-entry sign'),
      ],
      BLOCK006: [art3410('change', 456 / 142, 'A girl by a laptop showing a Change notice, saying We weren’t told about the change')],
      BLOCK007: [
        art3410('cafe', 236 / 92, 'A café with a no-dogs sign'),
        art3410('road', 218 / 106, 'Roadworks with cones, a digger and a Work in Progress sign'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.4.11 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene is stopped short of the pill below it and cut whole with its
  // bubble as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`): page 1's
  // ocean film, page 3's tourists with their map and page 4's keys. Page 2's comparison cards each give their drawing
  // (Asha with her trophy, the prize), and page 6's cards theirs (Meera with a football, the children singing), cut
  // from beside each sentence; Meera's head rises into the pink box above, so her crop starts below it and loses a
  // sliver of hair. Page 5's verb list and the recap are text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '3-4-11': {
    pages: {
      PAGE001: { art: art3411('film', 370 / 210, 'A boy and a girl by a screen showing a whale, saying Our class was shown a film about the ocean') },
    },
    exampleArt: {
      BLOCK004: [art3411('tourists', 370 / 210, 'A boy by two tourists with a map below a fort, saying The tourists were told the way to the fort')],
      BLOCK005: [art3411('keys', 370 / 210, 'A boy beside a man holding out a set of keys, saying The keys were handed to the new owner')],
      BLOCK007: [
        art3411('meera', 147 / 84, 'A girl in a team shirt with a football'),
        art3411('children', 187 / 95, 'Three children singing from a songbook'),
      ],
    },
    comparisonArt: {
      BLOCK003: [
        art3411('prize', 134 / 101, 'A girl holding a gold trophy'),
        art3411('gift', 108 / 100, 'A wrapped present with a red bow'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.4.12 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene is stopped short of the pill below it and cut whole with its
  // bubble as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`): page 1's
  // bus, page 3's bins (whose bubble rises into the empty pink intro band, kept as the scene's sky) and page 4's young
  // painter. Page 6's backpack, beside its mistake card, is cut out as an outlined figure (`--page white`) and is that
  // page's picture. Page 2 is a list; page 5's bridge and engineers are one scene across both comparison panels, so it
  // can't picture each item; they are text-only, as is the recap. The Lesson Complete screen reuses 1.2.8's clipboard.
  '3-4-12': {
    pages: {
      PAGE001: { art: art3412('phone', 372 / 208, 'A boy and a girl by a bus, saying My phone was stolen on the bus') },
      PAGE006: { art: art3412('backpack', 119 / 163, 'A pink backpack') },
    },
    exampleArt: {
      BLOCK004: [art3412('bins', 366 / 231, 'A boy by a green and a blue bin, saying Our bins are emptied on Tuesdays')],
      BLOCK005: [art3412('painting', 372 / 158, 'A girl pointing at a young girl painting at an easel, saying This painting was made by a nine-year-old girl')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.4.13 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene is stopped short of the Key Takeaway pill below it and cut whole
  // with its bubble as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round
  // 10`): page 1's kite in the tree and page 2's dented van. Pages 3 and 5 give each card's drawing (Ravi hurt, the
  // burnt roti; lost in the market, the wedding), cut from beside each sentence; Ravi's starts just below the pink
  // intro box he rises into. Page 4's list of phrases is text-only, and page 6's one broken window serves both
  // comparison rows, so it is too, as is the recap. The Lesson Complete screen reuses 1.2.8's clipboard.
  '3-4-13': {
    pages: {
      PAGE001: { art: art3413('kite', 366 / 198, 'A boy and a girl by a kite caught in a tree, saying My kite got stuck in the tree') },
    },
    exampleArt: {
      BLOCK003: [art3413('van', 368 / 196, 'A boy by a dented white van, saying Our new van got dented in the car park')],
      BLOCK004: [
        art3413('ravi', 146 / 101, 'A boy holding his hurt knee beside a football'),
        art3413('rotis', 148 / 86, 'A burnt roti smoking in a pan on the stove'),
      ],
      BLOCK006: [
        art3413('market', 241 / 94, 'A boy and a girl with a map in a busy market'),
        art3413('wedding', 239 / 92, 'A bride and groom among flowers'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.4.14 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene is stopped short of the Key Takeaway pill below it and cut whole
  // with its bubble as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round
  // 10`): page 1's fort, page 2's temple and page 4's banyan tree. Page 3's two cards each give their drawing (the
  // flooded villages, the comet), cut from beside each sentence. Page 5's corner shop stands beside both comparison
  // rows, so it is the page's picture; page 6's news screen pictures the minister sentence. The recap is text-only.
  // The Lesson Complete screen reuses 1.2.8's clipboard.
  '3-4-14': {
    pages: {
      PAGE001: { art: art3414('fort', 372 / 198, 'A boy and a girl below an old hilltop fort, saying It is said that the old fort is haunted') },
      PAGE005: { art: art3414('shop', 189 / 164, 'A corner shop selling ladoos, with the shopkeeper') },
    },
    exampleArt: {
      BLOCK003: [art3414('temple', 372 / 198, 'A boy by an ancient stone temple, saying It is believed that the temple is a thousand years old')],
      BLOCK004: [
        art3414('flood', 165 / 85, 'Houses standing in floodwater'),
        art3414('comet', 139 / 78, 'A comet streaking across the night sky'),
      ],
      BLOCK005: [art3414('banyan', 372 / 198, 'A boy by a huge banyan tree, saying The old banyan tree is said to be two hundred years old')],
      BLOCK007: [art3414('news', 129 / 150, 'A newsreader on a television screen')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.4.15 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page), each a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`). Pages 1
  // to 3 match the lesson: page 1's closed shop (cut whole with its bubble), page 2's guard locking the gate (with its
  // sentence card, stopped below the pink intro box the clock rises into) and page 3's closed window, cut from beside
  // its sentence. The mockup's pages 4 and 6 use other sentences (the room cleaned / clean; the table, the fort,
  // Kolkata and the hills), and page 5 is a list, so they are text-only, as is the recap. The Lesson Complete screen
  // reuses 1.2.8's clipboard.
  '3-4-15': {
    pages: {
      PAGE001: { art: art3415('shop', 372 / 202, 'A boy and a girl by a shop with a Closed sign, saying The shop was closed when we arrived') },
    },
    exampleArt: {
      BLOCK003: [art3415('gate', 368 / 162, 'A guard padlocking a gate beside a clock showing 9:00, with The gate was locked by the guard at nine')],
      BLOCK004: [art3415('windows', 157 / 132, 'A closed window in a brick wall')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.4.16 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene is stopped short of the pill below it and cut whole with its
  // bubble as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`): page 1's
  // accident by the bridge and page 2's wedding guests. Page 4's Raju on his scooter and page 5's two figure groups (the
  // girl and her grandmother, the boy and the green kurta) are cut from beside their sentences, and page 6's crashed car
  // under a warning sign, beside its mistake card, is that page's picture. Page 3's verb list and the recap are
  // text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '3-4-16': {
    pages: {
      PAGE001: { art: art3416('accident', 372 / 183, 'A boy and a girl by a car crash near a bridge, saying The accident happened near the bridge') },
      PAGE006: { art: art3416('car', 162 / 130, 'A dented blue car beside a warning sign') },
    },
    exampleArt: {
      BLOCK003: [art3416('wedding', 370 / 210, 'A boy by wedding guests under a flower arch at night, saying The wedding guests arrived after midnight')],
      BLOCK005: [art3416('scooter', 137 / 187, 'A man giving a thumbs up on his red scooter')],
      BLOCK007: [
        art3416('grandmother', 160 / 78, 'A girl beside her grandmother, looking alike'),
        art3416('kurta', 125 / 72, 'A green kurta on a hanger beside a smiling boy'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.4.17 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene is stopped short of the info pill below it and cut whole with
  // its bubble as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`):
  // page 1's rangoli, page 3's ice-cream shop (with the strip of pink intro box its bubble rises into) and page 5's
  // Grandpa watering the plants. Page 6's farmer milking the cows, beside the rule's example, is cut the same way from
  // inside its faded edge, since a cutout would eat the cow's white through gaps in its outline. Pages 2 and 4 (lists)
  // and the recap are text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '3-4-17': {
    pages: {
      PAGE001: { art: art3417('rangoli', 368 / 160, 'A boy and a girl by a colourful rangoli, saying The rangoli was drawn by my sister') },
    },
    exampleArt: {
      BLOCK004: [art3417('icecream', 362 / 203, 'A boy by an ice-cream shop where two children eat cones, saying The ice cream was eaten by the children')],
      BLOCK006: [art3417('plants', 458 / 158, 'A boy and Grandpa watering potted flowers, saying The plants have been watered by Grandpa')],
      BLOCK007: [art3417('farmer', 168 / 176, 'A farmer milking a cow into a pail in a cowshed')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.4.18 mockup (a 1536×1024 sheet of eight 384×512 screens, four on each row; a plain white page).
  // Pages 2 to 7 each pair a mistake card with a picture of its sentence, so each picture is that page's art: the house,
  // the aunt writing the letter, the invitations, the power-cut sign, the bicycle thief and the scissors. Each is cut
  // from inside its panel, clear of the cards on its left and the pill below, as a clean rounded rectangle with every
  // edge kept (`--keep-edge top,bottom,left,right --round 10`). Page 1's list is drawn on a clipboard and the checklist
  // recap is a list, so both are text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '3-4-18': {
    pages: {
      PAGE002: { art: art3418('house', 133 / 150, 'A two-storey house with a red roof among trees') },
      PAGE003: { art: art3418('aunt', 126 / 160, 'A smiling woman in a sari writing a letter') },
      PAGE004: { art: art3418('invitations', 140 / 158, 'A stack of invitation cards tied with a red bow') },
      PAGE005: { art: art3418('powercut', 145 / 158, 'A no-electricity sign reading Power Cut in front of tall buildings') },
      PAGE006: { art: art3418('bicycle', 157 / 157, 'A shadowy thief running from a blue bicycle by a wall at night') },
      PAGE007: { art: art3418('scissors', 114 / 150, 'Red scissors cutting a sheet of paper along a dotted line') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.5.1 mockup (a 1536×1024 sheet of eight 384×512 screens, four on each row; a plain white page). Its
  // sentences match the lesson's. Each scene is stopped short of the pill below it and cut whole with its bubble as a
  // clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`): page 1's Ravi, page
  // 2's Meena by the school bus and page 3's Grandpa (with the pink wall its bubble rises into). Page 5's Arjun in his
  // headphones, beside the comparison, is an outlined figure cut flat at the bottom above the Key Takeaway pill
  // (`--keep-edge bottom`); it is the page's picture, since `comparisonArt` pictures each column. Page 4's Meena raises
  // her hand into the rule card and her faded bush can't be cut cleanly, so that page is text-only, as are page 6's
  // change list, page 7's chapter map and the recap. The Lesson Complete screen reuses 1.2.8's clipboard.
  '3-5-1': {
    pages: {
      PAGE001: { art: art351('ravi', 368 / 158, 'A boy pointing at his friend eating noodles, saying Ravi said, I am starving') },
      PAGE005: { art: art351('arjun', 78 / 144, 'A boy in purple headphones, eyes closed, enjoying a song') },
    },
    exampleArt: {
      BLOCK003: [art351('meena', 366 / 192, 'A girl by a road jammed with cars and a school bus, saying The school bus is stuck in traffic, said Meena')],
      BLOCK004: [art351('grandpa', 361 / 240, 'A boy beside Grandpa at his reading table, saying Grandpa asked, Where are my reading glasses?')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.5.2 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene is stopped short of the pill below it and cut whole with its
  // bubble (or, on page 1, its chalkboard) as a clean rounded rectangle with every edge kept (`--keep-edge
  // top,bottom,left,right --round 10`): page 1's teacher, page 2's Ravi by his suitcase, page 3's Asha at the fair,
  // page 5's Mum by the vegetable stall and page 6's Mum by the clock. Page 4's aunt hugging the boy sits on a faded
  // tree and overlaps the mistake card, so it can't be cut cleanly; that page is text-only, as is the recap. The Lesson
  // Complete screen reuses 1.2.8's clipboard.
  '3-5-2': {
    pages: {
      PAGE001: { art: art352('teacher', 368 / 163, 'A teacher by a chalkboard reading The quiz is easy, with two pupils') },
    },
    exampleArt: {
      BLOCK003: [art352('ravi', 366 / 158, 'A boy with a backpack by a purple suitcase, saying I am ready to leave')],
      BLOCK004: [art352('asha', 364 / 162, 'A girl by a fair with a Ferris wheel, saying I am coming to the fair')],
      BLOCK007: [art352('market', 436 / 141, 'A mother by a vegetable stall, saying I am going to the vegetable market, said Mum')],
      BLOCK008: [art352('clock', 411 / 130, 'A mother at the door beside a clock, saying I will be back by six')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.5.3 mockup (a 1448×1086 sheet: four screens on top, three wider ones below; a plain white page).
  // Its sentences match the lesson's. Every picture is a clean rounded rectangle with every edge kept (`--keep-edge
  // top,bottom,left,right --round 10`), stopped short of the cards and pills around it: page 1's doctor, page 3's
  // guard at the gate, page 5's principal at the microphone and Asha replying, and page 6's boy with the cold soup and
  // with the broken vase. Page 2's two Meeras, one beside each column of the comparison, sit on the cards' pale
  // lavender, so they are cut as small tiles too. Page 4's verb list and the recap are text-only. The Lesson Complete
  // screen reuses 1.2.8's clipboard.
  '3-5-3': {
    pages: {
      PAGE001: { art: art353('doctor', 340 / 138, 'A doctor talking to a boy in a clinic') },
    },
    comparisonArt: {
      BLOCK003: [
        art353('meeraSaid', 102 / 100, 'A smiling girl in a pink hairband'),
        art353('meeraTold', 102 / 102, 'A smiling girl in a pink hairband, pointing'),
      ],
    },
    exampleArt: {
      BLOCK004: [art353('guard', 338 / 154, 'A guard pointing at a locked gate, talking to a boy and a girl')],
      BLOCK006: [
        art353('principal', 214 / 108, 'A principal at a microphone in front of a school'),
        art353('asha', 214 / 110, 'A boy asking a girl something, and the girl answering'),
      ],
      BLOCK007: [
        art353('soup', 180 / 84, 'A glum boy, chin in hand, beside a bowl of soup'),
        art353('vase', 180 / 86, 'A sorry-looking boy beside a broken pot and a vase'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.5.4 mockup (a 1536×1024 sheet of eight 384×512 screens, four on each row; a plain white page). Its
  // sentences match the lesson's. Each scene sits between the pink intro box and the example card, and is cut whole
  // (with its bubble, on pages 3 and 6) as a clean rounded rectangle with every edge kept (`--keep-edge
  // top,bottom,left,right --round 10`): page 1's tired Asha, page 2's Ravi with his cricket bat, page 3's Meena
  // thinking of her keys, page 4's Dad cooking, page 5's coach with the trophy team and page 6's Grandma thinking of a
  // visit. Page 7's backshift table and the recap are text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '3-5-4': {
    pages: {
      PAGE001: { art: art354('asha', 366 / 130, 'A boy talking to a tired girl resting her head on her hand') },
    },
    exampleArt: {
      BLOCK003: [art354('ravi', 366 / 126, 'A boy talking to a boy in a cap holding a cricket bat, by the stumps')],
      BLOCK004: [art354('meena', 366 / 144, 'A girl pointing, thinking of a bunch of keys, by a bag on a table')],
      BLOCK005: [art354('dad', 366 / 138, 'A father cooking at the stove while a boy watches')],
      BLOCK006: [art354('coach', 366 / 132, 'A coach giving a thumbs up to his smiling team holding a trophy')],
      BLOCK007: [art354('grandma', 366 / 117, 'A grandmother thinking of a house, talking to a boy')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.5.5 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Pages 1 to 3 match the lesson: each scene (a speaker, her or his words in a bubble, an arrow, the reporter)
  // is cut whole with its bubble as a clean rounded rectangle with every edge kept (`--keep-edge
  // top,bottom,left,right --round 10`): page 1's Meena and her umbrella, page 2's Ravi ready for the trip and page 3's
  // Asha and her brother. The mockup's pages 4 to 6 use other sentences (we finished our project; you are very kind;
  // can you help me), so they are text-only, as is the recap. The Lesson Complete screen reuses 1.2.8's clipboard.
  '3-5-5': {
    pages: {
      PAGE001: { art: art355('meena', 366 / 132, 'A girl saying I need my umbrella, with an arrow to a woman reporting it') },
    },
    exampleArt: {
      BLOCK003: [art355('ravi', 366 / 137, 'A boy saying I am ready for the trip, with an arrow to a boy reporting it')],
      BLOCK004: [art355('asha', 366 / 138, 'A girl saying My brother is unwell, with an arrow to a boy reporting it')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.5.6 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Every picture is a clean rounded rectangle with every edge kept
  // (`--keep-edge top,bottom,left,right --round 10`), cut whole with its bubble: page 1's Ravi thinking of tomorrow,
  // page 3's Meena (I'm busy now) and Dad (The shop is shut today), one beside each example (a figure cutout would eat
  // Dad's bubble through a gap in its outline, so they are tiles), page 4's Asha by the cinema and page 6's lunch with
  // the Today calendar. Page 5's coach and Grandpa overlap (his chin runs into Grandpa's hair), so neither cuts
  // cleanly and that page is text-only, as are page 2's list and the recap. The Lesson Complete screen reuses 1.2.8's
  // clipboard.
  '3-5-6': {
    pages: {
      PAGE001: { art: art356('ravi', 364 / 130, 'A boy thinking of a calendar page marked Tomorrow, talking to a girl') },
    },
    exampleArt: {
      BLOCK004: [
        art356('meena', 192 / 106, 'A girl saying I am busy now'),
        art356('dad', 192 / 132, 'A father saying The shop is shut today'),
      ],
      BLOCK005: [art356('asha', 366 / 89, 'A girl pointing at a cinema')],
      BLOCK007: [art356('lunch', 412 / 134, 'A boy and a girl at lunch, thinking of a calendar page marked Today')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.5.7 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Pages 1 to 5 match the lesson: each scene sits between the pink intro box and the example card and is cut
  // whole with its speech or thought bubble as a clean rounded rectangle with every edge kept (`--keep-edge
  // top,bottom,left,right --round 10`): page 1's Asha and the beach, page 2's Mum and her keys, page 3's Ravi in the
  // party hall, page 4's Meena and the wedding, and page 5's Dad and the box of sweets. Page 6's two panels carry their
  // own sentences, and the left one says He said that he would go there where the lesson has She, so that page is
  // text-only, as is the recap. The Lesson Complete screen reuses 1.2.8's clipboard.
  '3-5-7': {
    pages: {
      PAGE001: { art: art357('asha', 366 / 136, 'A girl saying I love it here, thinking of a sunny beach with a palm tree') },
    },
    exampleArt: {
      BLOCK003: [art357('mum', 366 / 142, 'A mother pointing, thinking of her keys on a wooden table')],
      BLOCK004: [art357('ravi', 366 / 144, 'A boy in a hall decorated with balloons and a Party Today banner')],
      BLOCK005: [art357('meena', 366 / 144, 'A girl thinking of a flower-covered wedding arch')],
      BLOCK006: [art357('dad', 446 / 124, 'A father pointing, thinking of a box of sweets')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.5.8 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Pages 1 and 2 match the lesson: each scene is cut whole with its bubble as a clean rounded rectangle with
  // every edge kept (`--keep-edge top,bottom,left,right --round 10`): page 1's Leela and the dress, page 2's Ravi and
  // his bike. The mockup's page 3 has a girl saying Grandma's words (These mangoes are from my garden), and its pages
  // 4 to 6 use other sentences (this morning / this week visits, I want this one, Ravi's book), so they are
  // text-only, as is the recap. The Lesson Complete screen reuses 1.2.8's clipboard.
  '3-5-8': {
    pages: {
      PAGE001: { art: art358('leela', 366 / 135, 'A girl saying I like this dress, pointing at a pink dress, with a boy') },
    },
    exampleArt: {
      BLOCK003: [art358('ravi', 366 / 139, 'A boy saying This bike is mine, beside a blue bicycle')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.5.9 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Every picture is a clean rounded rectangle with every edge kept
  // (`--keep-edge top,bottom,left,right --round 10`). Pages 1 to 4's scenes are cut whole with the question in their
  // bubble: Mum and the homework, the teacher asking Are you ready?, Ravi asking about cricket and Asha by the chemist.
  // Page 6's speakers (Grandpa, the girl wondering about rain) are near-square and boxed in by their example cards;
  // two of them make the page taller than a screen, so it is text-only, as are page 5's mistake card and the recap.
  // The Lesson Complete screen reuses 1.2.8's clipboard.
  '3-5-9': {
    pages: {
      PAGE001: { art: art359('mum', 366 / 141, 'A mother asking a boy Have you finished your homework?') },
    },
    exampleArt: {
      BLOCK003: [art359('teacher', 366 / 140, 'A teacher asking two pupils Are you ready?')],
      BLOCK004: [art359('ravi', 366 / 143, 'A boy asking his friend Do you like cricket?')],
      BLOCK005: [art359('asha', 366 / 144, 'A girl by a chemist shop asking Is the chemist open?')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.5.10 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page), each scene cut whole with its bubble as a clean rounded rectangle with every edge kept (`--keep-edge
  // top,bottom,left,right --round 10`): page 1's tourist asking for the station and page 5's inspector (whose cap rises
  // into the intro box, so the crop starts just below its text). The mockup gives some sentences the wrong speaker
  // (page 2's film question is asked by a moustached man, not Ravi; page 3's Why are you late? by a girl, not Mum;
  // page 4's window question by a boy, not Dad), so those pages are text-only. Page 6's woman points between the
  // mistake cards and can't be cut cleanly, and the recap is a list. The Lesson Complete screen reuses 1.2.8's
  // clipboard.
  '3-5-10': {
    pages: {
      PAGE001: { art: art3510('tourist', 366 / 139, 'A boy asking Where is the station?, by a station, with a girl') },
    },
    exampleArt: {
      BLOCK006: [art3510('inspector', 448 / 133, 'An inspector asking a boy and a girl Where have you been?')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.5.11 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene sits between the pink intro box and the example card and is
  // cut whole with its bubble as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right
  // --round 10`): page 1's coach (Run three laps), page 2's Mum (Tidy your room), page 3's teacher (Open your books),
  // page 4's Dad (Don't touch the wires), page 5's girl (Don't shout), which is the mistake page's picture, and page
  // 6's guard (Wait outside). The recap is text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '3-5-11': {
    pages: {
      PAGE001: { art: art3511('coach', 362 / 153, 'A coach on a running track telling a boy Run three laps') },
      PAGE005: { art: art3511('shout', 450 / 140, 'A girl telling a boy Don\'t shout, beside a red cross') },
    },
    exampleArt: {
      BLOCK003: [art3511('mum', 364 / 176, 'A mother pointing, telling her daughter Tidy your room')],
      BLOCK004: [art3511('teacher', 364 / 177, 'A teacher with a book telling the class Open your books')],
      BLOCK005: [art3511('dad', 364 / 177, 'A father holding up his hand by a fuse box, telling a boy Don\'t touch the wires')],
      BLOCK007: [art3511('guard', 438 / 144, 'A guard telling a boy and a girl Wait outside')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.5.12 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene sits between the pink intro box and the example card and is
  // cut whole with its bubble as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right
  // --round 10`): page 1's Asha and her bag, page 2's neighbour and her plants, page 3's librarian, page 4's child
  // asking for milk and page 6's neighbour asking about loud music. Page 5's two columns show the same Ravi and salt
  // shaker, so pictures wouldn't tell them apart; it is text-only, as is the recap. The Lesson Complete screen reuses
  // 1.2.8's clipboard.
  '3-5-12': {
    pages: {
      PAGE001: { art: art3512('asha', 366 / 141, 'A girl asking a boy Could you hold my bag?, beside a pink backpack') },
    },
    exampleArt: {
      BLOCK003: [art3512('neighbour', 366 / 144, 'A woman asking a boy Can you water my plants?, beside flower pots')],
      BLOCK004: [art3512('librarian', 366 / 142, 'A librarian saying Please speak quietly to a boy in a library')],
      BLOCK005: [art3512('milk', 366 / 142, 'A child asking Can I have a glass of milk?, and a woman holding a glass')],
      BLOCK007: [art3512('music', 436 / 130, 'A man asking a boy Please don\'t play loud music at night, by a no-sound sign')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.5.13 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene sits between the pink intro box and the example card and is
  // cut whole with its bubble as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right
  // --round 10`): page 1's doctor (You should drink more water), page 2's teacher (You should read more), page 3's Dad
  // (You shouldn't swim after lunch), page 4's Ravi (Let's go to the beach) and page 5's Asha (Why don't we leave at
  // six?). Page 6's two panels carry their own sentences inside the cards, so it is text-only, as is the recap. The
  // Lesson Complete screen reuses 1.2.8's clipboard.
  '3-5-13': {
    pages: {
      PAGE001: { art: art3513('doctor', 364 / 155, 'A doctor telling a boy You should drink more water, beside a glass of water') },
    },
    exampleArt: {
      BLOCK003: [art3513('teacher', 364 / 155, 'A teacher telling a boy You should read more, by a bookshelf')],
      BLOCK004: [art3513('dad', 366 / 155, 'A father telling a boy and a girl You shouldn\'t swim after lunch, by a pool')],
      BLOCK005: [art3513('beach', 364 / 142, 'A boy telling a girl Let\'s go to the beach, by the sea')],
      BLOCK006: [art3513('asha', 455 / 110, 'A girl asking a boy Why don\'t we leave at six?, beside a clock')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.5.14 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page), each scene cut whole as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right
  // --round 10`): page 1's officer (Move back!) and page 3's two scenes, the lifeguard pointing at the rocks by a
  // no-swimming sign and Mum thinking of the lunch box. Page 2's verb cards are the list itself, so it is text-only.
  // The mockup's pages 4 to 6 use other sentences (a teacher's three steps where the lesson has the chef and the
  // rice, Keep the entrance clear where it has not feeding the animals, twice a day where it has after meals), so
  // they are text-only, as is the recap. The Lesson Complete screen reuses 1.2.8's clipboard.
  '3-5-14': {
    pages: {
      PAGE001: { art: art3514('officer', 372 / 143, 'A police officer telling a crowd behind a barrier Move back!') },
    },
    exampleArt: {
      BLOCK004: [
        art3514('lifeguard', 364 / 101, 'A lifeguard pointing at rocks in the sea, beside a no-swimming sign'),
        art3514('lunchbox', 364 / 88, 'A mother pointing, thinking of a green lunch box, beside a boy'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.5.15 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene sits between the pink intro box and the example card and is
  // cut whole with its bubble as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right
  // --round 10`): page 1's Asha (What a beautiful view!), page 2's Ravi (What a brilliant goal!), page 3's Leela (How
  // cute the puppy is!), page 4's Meena (Ugh, this room is freezing!), page 5's Dad (Wow, the tree has grown so tall!)
  // and page 6's Kiran (Wow! Snow!). The recap is text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '3-5-15': {
    pages: {
      PAGE001: { art: art3515('asha', 367 / 143, 'A girl saying What a beautiful view!, by a lake and mountains') },
    },
    exampleArt: {
      BLOCK003: [art3515('ravi', 366 / 150, 'A boy cheering What a brilliant goal!, beside a football in a net')],
      BLOCK004: [art3515('leela', 365 / 150, 'A girl saying How cute the puppy is!, beside a puppy')],
      BLOCK005: [art3515('meena', 366 / 150, 'A shivering girl saying Ugh, this room is freezing!, beside a thermometer')],
      BLOCK006: [art3515('dad', 445 / 117, 'A father saying Wow, the tree has grown so tall!, beside a big tree')],
      BLOCK007: [art3515('kiran', 422 / 115, 'A boy saying Wow! Snow!, by snowy mountains')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.5.16 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene is cut whole with its bubble as a clean rounded rectangle with
  // every edge kept (`--keep-edge top,bottom,left,right --round 10`): page 1's Grandpa (Happy birthday!), page 2's
  // friends (Good luck!), page 3's neighbours (Happy Diwali!; the crop starts just above the bubble, below the
  // mockup's empty pink box), page 4's Leela and the present (Thank you!), page 5's Ravi (Sorry I kept you waiting!),
  // and page 6's two framed panels beside their sentences, the principal with the trophy and the host at the door.
  // The recap is text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '3-5-16': {
    pages: {
      PAGE001: { art: art3516('grandpa', 368 / 147, 'A grandfather saying Happy birthday! to a boy, beside a cake with candles') },
    },
    exampleArt: {
      BLOCK003: [art3516('friends', 368 / 161, 'Two friends giving a boy a thumbs-up and saying Good luck!')],
      BLOCK004: [art3516('diwali', 365 / 202, 'Neighbours saying Happy Diwali! to a boy, beside lit lamps')],
      BLOCK005: [art3516('leela', 368 / 161, 'A girl saying Thank you! as a boy hands her a present')],
      BLOCK006: [art3516('ravi', 455 / 145, 'A boy with joined hands saying Sorry I kept you waiting! to a girl')],
      BLOCK007: [
        art3516('principal', 231 / 92, 'A principal handing a boy a gold trophy'),
        art3516('host', 238 / 97, 'A host at a door welcoming a boy and a girl'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.5.17 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Page 1's Nisha (I can play the tabla.) is cut whole with her bubble as a clean rounded rectangle with every
  // edge kept (`--keep-edge top,bottom,left,right --round 10`). Page 2's two small panels (the forecaster, Uncle Raj)
  // match its sentences, but the rule and two long examples already fill the screen, so it is text-only. The
  // mockup's page 3 boy says a sentence the lesson doesn't have, its page 4 uses other sentences (the teacher's rules
  // and Ravi in the rain where the lesson has the coach and the team), page 5's boy has no example, and page 6 has a
  // boy offering water where the lesson has the shopkeeper and the gift, so those pages are text-only, as is the
  // recap. The Lesson Complete screen reuses 1.2.8's clipboard.
  '3-5-17': {
    pages: {
      PAGE001: { art: art3517('nisha', 367 / 154, 'A woman saying I can play the tabla., beside a tabla drum and a boy') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 3.5.18 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene is cut whole as a clean rounded rectangle with every edge kept
  // (`--keep-edge top,bottom,left,right --round 10`): page 1's teacher (Sound travels faster in water than in air.),
  // page 2's Grandpa and the moon, page 4's Miss Rao and the heart, and page 6's grandmother (A stitch in time saves
  // nine.). Page 3's two small panels (the guide by the river, the scientist with a plant) match its sentences, but
  // with both examples they make the page taller than a screen, so it is text-only. Page 5's comparison cards have
  // their pictures drawn into them, so it is text-only too, as is the recap.
  // The Lesson Complete screen reuses 1.2.8's clipboard.
  // Cut from the 3.5.19 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Each scene runs between the pink intro box and the example card and is cut as a clean rounded rectangle
  // with every edge kept (`--keep-edge top,bottom,left,right --round 10`): page 1's late bus, page 2's weather app
  // (Rain this evening), page 3's phone message (a picture for the page, since it shows neither Mum nor Ravi), page
  // 4's railway station and page 6's Meena at the bus stop. Page 5's comparison cards have their pictures drawn into
  // them, so it is text-only, as is the recap. The Lesson Complete screen reuses 1.2.8's clipboard.
  // Cut from the 3.5.20 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Each scene runs between the pink intro box and the example card and is cut whole with its bubble as a clean
  // rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`): page 1's Anil (a camera
  // in his bubble) and page 3's Riya (thinking of herself waiting on a bench). Pages 2 and 4 are lists. Page 5's Coach
  // Singh and page 6's Kavya are tall portrait figures pressed against their cards, far taller than a screen allows
  // as example pictures, so those pages are text-only, as is the recap. The Lesson Complete screen reuses 1.2.8's
  // clipboard.
  // Cut from the 3.5.21 mockup (a 1536×1024 sheet of eight 384×512 screens in two rows; a plain white page). Each
  // scene runs between the pink intro box and the first card and is cut whole as a clean rounded rectangle with every
  // edge kept (`--keep-edge top,bottom,left,right --round 10`): page 1's Neha and the checklist of earlier errors,
  // page 2's Vikram and the broken lift, page 3's stranger asking about the bank, page 4's Sunil thinking of a
  // sandwich, page 5's Mira by the dentist's, page 6's Farah with a quoted bubble crossed out, and page 7's driver by
  // the Station / Market signs. Pages 2 to 7 are each one Common mistake card with no intro text, so their picture
  // joins the Key Takeaway on a closing screen. The recap is text-only. The Lesson Complete screen reuses 1.2.8's
  // clipboard.
  // Cut from the 4.5.20 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene runs between the pink intro box (or the title, on pages 3 and
  // 5) and the first card and is cut whole as a clean rounded rectangle with every edge kept (`--keep-edge
  // top,bottom,left,right --round 10`), its thought bubble kept in the crop: page 1's PLEASE RING THE BELL sign under
  // a bell, page 2's FLIGHT DELAYED board at an airport, page 3's boy on the phone and girl writing under a TAKE A
  // MESSAGE note, page 4's dream of a team captain pointing, and page 5's dream of a short walk to the shop down a
  // street. Page 4's bubble rises above its scene, so its top is trimmed flat at the scene's edge (filling the page
  // away from the top would run in through a gap in the bubble's outline). Page 6 has only small loose pictures
  // beside its two example cards, so it and the recap are text-only. The Lesson Complete screen reuses 1.2.8's
  // clipboard.
  '4-5-20': {
    pages: {
      PAGE001: { art: art4520('bell', 374 / 147, 'A bell above a sign: Please ring the bell') },
      PAGE002: { art: art4520('flight', 372 / 157, 'A FLIGHT DELAYED board at an airport window') },
      PAGE003: { art: art4520('phone', 375 / 218, 'A boy on the phone and a girl writing under a TAKE A MESSAGE note') },
      PAGE004: { art: art4520('captain', 366 / 152, 'A boy imagining himself as the team captain') },
      PAGE005: { art: art4520('shop', 430 / 158, 'A boy imagining a short walk to the shop down the street') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.5.19 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene runs between the pink intro box and the first card and is
  // cut whole as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`), its
  // thought bubble kept in the crop: page 1's dream of a pet rabbit, page 2's dream of a beach with a palm tree, page
  // 3's neighbours dancing to loud music on a balcony, page 4's dream of books marked REVISE, and page 5's plate of
  // samosas beside an empty plate. Page 6's hope / wish comparison has only small figures inside its cards, so it and
  // the recap are text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-5-19': {
    pages: {
      PAGE001: { art: art4519('rabbit', 371 / 147, 'A boy dreaming of a white pet rabbit') },
      PAGE002: { art: art4519('sea', 370 / 148, 'A boy dreaming of a sunny beach with a palm tree') },
      PAGE003: { art: art4519('music', 370 / 145, 'Neighbours dancing to loud music on a balcony') },
      PAGE004: { art: art4519('revise', 369 / 144, 'A worried boy thinking of books marked REVISE') },
      PAGE005: { art: art4519('samosa', 455 / 137, 'A full boy beside a plate of samosas and an empty plate') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.5.18 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene runs between the pink intro box (or the title, on page 3) and
  // the first card. Page 2's kitchen and page 5's LAST BUS GONE night street are cut whole as clean rounded
  // rectangles with every edge kept (`--keep-edge top,bottom,left,right --round 10`). Page 1's thought bubble of an
  // EXAM and its worry rays, page 3's bubble of Grandma waving by her house and page 4's bubble of a camera rise above
  // their scene's top edge, so those crops start just under the box (or title) and the white page around them is
  // filled away from the top (`--keep-edge bottom,left,right --page white`), keeping each bubble whole. Page 6 has
  // only small loose pictures inside its two example cards, so it and the recap are text-only. The Lesson Complete
  // screen reuses 1.2.8's clipboard.
  '4-5-18': {
    pages: {
      PAGE001: { art: art4518('exam', 371 / 158, 'A boy wondering about an EXAM paper, with a question mark') },
      PAGE002: { art: art4518('kitchen', 370 / 144, 'A small kitchen with a stove and a window') },
      PAGE003: { art: art4518('grandma', 371 / 217, 'A boy thinking of Grandma waving by her faraway house') },
      PAGE004: { art: art4518('camera', 369 / 158, 'A boy holding his head, thinking of his camera') },
      PAGE005: { art: art4518('bus', 456 / 142, 'Two children watching a bus with a LAST BUS GONE sign drive away') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.5.17 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene runs between the pink intro box and the first card and is
  // cut whole as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`), its
  // thought bubble kept in the crop: page 1's dream of a ferry with a question mark, page 2's dream of a party with
  // a cake and balloons, page 3's BRIDGE CLOSED barrier, page 4's dream of a yellow room beside a paint roller, page
  // 5's two divers by a turtle and coral, and page 6's dream of a boy running for a train. (Filling the white page
  // from the top instead would eat into the bubbles and sky that reach the top edge.) The recap is text-only. The
  // Lesson Complete screen reuses 1.2.8's clipboard.
  '4-5-17': {
    pages: {
      PAGE001: { art: art4517('ferry', 371 / 158, 'A boy imagining a ferry, with a question mark') },
      PAGE002: { art: art4517('party', 370 / 156, 'A boy imagining his party with a cake and balloons') },
      PAGE003: { art: art4517('bridge', 370 / 156, 'A BRIDGE CLOSED barrier in front of a bridge') },
      PAGE004: { art: art4517('paint', 368 / 154, 'A boy imagining a yellow room, beside a paint roller') },
      PAGE005: { art: art4517('diver', 416 / 138, 'Two children in diving masks beside a turtle and coral') },
      PAGE006: { art: art4517('train', 426 / 136, 'A boy imagining someone running for a train') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.5.16 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene runs between the pink intro box and the first card and is
  // cut whole as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`), its
  // thought bubble kept in the crop: page 2's SHOP with a CLOSED sign, page 4's dream of a found wallet, and page 5's
  // cottage below the hills. Page 1's dream of a bus at a BUS STOP and page 3's SPORTS DAY in the rain have a curved
  // top edge, so their corners of white page are filled away from the top instead (`--keep-edge bottom,left,right
  // --page white`; page 2's white sky reaches its top edge, so it keeps the straight cut). Page 6's picture is its
  // two example sentences in speech bubbles, so it and the recap are text-only. The Lesson Complete screen reuses
  // 1.2.8's clipboard.
  '4-5-16': {
    pages: {
      PAGE001: { art: art4516('bus', 371 / 166, 'A boy imagining a yellow bus at a BUS STOP') },
      PAGE002: { art: art4516('shop', 370 / 167, 'A SHOP with its shutter down and a CLOSED sign') },
      PAGE003: { art: art4516('sports', 370 / 167, 'Rain clouds over a SPORTS DAY banner and track') },
      PAGE004: { art: art4516('wallet', 369 / 135, 'A boy imagining a brown wallet full of cards') },
      PAGE005: { art: art4516('hills', 458 / 139, 'A cottage among pine trees below the hills') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.5.15 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's (its page 5 title says Rotis, as the workbench did; the lesson's says
  // Pakoras, to match the sentence). Each scene runs between the pink intro box (or the title, on page 5) and the
  // first card and is cut whole as a clean rounded rectangle with every edge kept (`--keep-edge
  // top,bottom,left,right --round 10`): page 2's CARD MACHINE OUT OF ORDER sign at a shop counter, page 4's TAXI
  // BOOKED phone under a TRAINS LATE board, and page 5's Mum frying pakoras as visitors arrive. Page 1's dark room
  // with a torch has a curved top edge, so its corner of white page is filled away from the top instead
  // (`--keep-edge bottom,left,right --page white`). Page 3's comparison cards (like 4.5.8's) and page 6's small icons
  // stay text-only, as does the recap. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-5-15': {
    pages: {
      PAGE001: { art: art4515('torch', 371 / 171, 'A boy shining a torch in a dark room during a storm') },
      PAGE002: { art: art4515('card', 370 / 161, 'A CARD MACHINE OUT OF ORDER sign at a shop counter') },
      PAGE004: { art: art4515('taxi', 368 / 170, 'A phone showing TAXI BOOKED under a TRAINS LATE board') },
      PAGE005: { art: art4515('pakoras', 440 / 182, 'Mum frying pakoras as visitors arrive at the door') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.5.14 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene runs between the pink intro box (or the title, on page 3) and
  // the first card and is cut whole as a clean rounded rectangle with every edge kept (`--keep-edge
  // top,bottom,left,right --round 10`): page 1's fishermen rowing out between a rain cloud and the sun, page 2's
  // COURSE FEE board with Attend and Not Attend both ticked, page 3's smiling coach under a TEAM A 2–1 B scoreboard,
  // page 4's TOWN FAIR with its big wheel, and page 5's mural of hills and sun with paint pots. Page 6 has only small
  // weather icons inside its comparison cards and a loose thought bubble, so it and the recap are text-only. The
  // Lesson Complete screen reuses 1.2.8's clipboard.
  '4-5-14': {
    pages: {
      PAGE001: { art: art4514('boat', 372 / 132, 'Fishermen rowing out between a rain cloud and the sun') },
      PAGE002: { art: art4514('fee', 372 / 133, 'A COURSE FEE board with Attend and Not Attend both ticked') },
      PAGE003: { art: art4514('coach', 372 / 199, 'A smiling coach under a TEAM A 2–1 B scoreboard') },
      PAGE004: { art: art4514('fair', 372 / 132, 'A TOWN FAIR tent beside a big wheel') },
      PAGE005: { art: art4514('mural', 446 / 140, 'Two children painting a mural of hills and the sun') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.5.13 mockup (a 1312×1199 sheet: four 328-wide screens on top, three wider ones below; a plain
  // white page). Its sentences match the lesson's. Each scene runs between the pink intro box and the first card and
  // is cut whole as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`):
  // page 1's boy showing his PASS at the GATE, page 2's potted plant in full sun, page 3's GUEST LIST at the EVENT
  // ENTRANCE, and page 5's TICKET COUNTER with its REFUND ONLY IF CANCELLED sign (kept, it is inside the scene).
  // Page 4 has only a loose figure and thought bubble under its comparison cards, and page 6's picture is the example
  // sentence in a speech bubble, so they and the recap are text-only. The Lesson Complete screen reuses 1.2.8's
  // clipboard.
  '4-5-13': {
    pages: {
      PAGE001: { art: art4513('gate', 316 / 168, 'A boy showing his PASS at a GATE') },
      PAGE002: { art: art4513('plant', 312 / 158, 'A boy pointing at a potted plant in full sun') },
      PAGE003: { art: art4513('event', 316 / 178, 'A boy holding a GUEST LIST at an EVENT ENTRANCE') },
      PAGE005: { art: art4513('refund', 414 / 174, 'A ticket seller holding a sign: Refund only if cancelled') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.5.12 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Each scene runs between the pink intro box and the first card and is cut whole as a clean rounded
  // rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`): page 1's dream of a red car,
  // page 2's Ravi pleading beside a cross Meena, and page 3's bowl of curry under a thought bubble with a red cross
  // (the bubble overlaps the pink box, so its top is trimmed flat at the box's edge, not notched). The mockup's pages
  // 4 and 5 picture other sentences than the lesson's (a football in the rain, not a missed train; a dog at the VET,
  // not a cat), so they are text-only, as are the will / would comparison and the recap. The Lesson Complete screen
  // reuses 1.2.8's clipboard.
  '4-5-12': {
    pages: {
      PAGE001: { art: art4512('car', 372 / 134, 'A boy dreaming of a shiny red car') },
      PAGE002: { art: art4512('sorry', 372 / 134, 'Ravi pleading sorry while Meena folds her arms') },
      PAGE003: { art: art4512('curry', 372 / 142, 'A bowl of curry under a thought bubble with a red cross') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.5.11 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene runs between the pink intro box (or the title, on page 5) and
  // the first card and is cut whole as a clean rounded rectangle with every edge kept (`--keep-edge
  // top,bottom,left,right --round 10`): page 1's glowing oven, page 2's bus under an arched bridge, page 3's DEAL
  // with a handshake, page 4's laptop with a big tick, and page 5's HALL with its red chairs. Page 6 has only small
  // books and a homework sheet inside its comparison cards and a loose thought bubble, so it and the recap are
  // text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-5-11': {
    pages: {
      PAGE001: { art: art4511('oven', 372 / 130, 'A glowing oven with a dish baking inside') },
      PAGE002: { art: art4511('bridge', 372 / 131, 'A bus driving under an arched bridge') },
      PAGE003: { art: art4511('deal', 372 / 131, 'A DEAL document with a handshake') },
      PAGE004: { art: art4511('laptop', 372 / 132, 'A laptop showing a big green tick') },
      PAGE005: { art: art4511('hall', 442 / 130, 'A HALL with a row of red chairs') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.5.10 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene runs between the pink intro box (or the title, on pages 3 and
  // 5) and the first card and is cut whole as a clean rounded rectangle with every edge kept (`--keep-edge
  // top,bottom,left,right --round 10`; page 3's starts 5 px lower, clear of the pink box's edge), its thought bubble
  // kept in the crop: page 1's camera beside a FRI calendar,
  // page 2's AGREEMENT with a no-pets sign, page 3's Leela and her sister by the TRIP bus, page 4's dream of a train
  // at 9:00 PM, page 5's FAIR under a sunny thought bubble, and page 6's MUSEUM RULES sign (camera yes, flash no).
  // The recap is text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-5-10': {
    pages: {
      PAGE001: { art: art4510('camera', 372 / 130, 'A camera beside a calendar with Friday ticked') },
      PAGE002: { art: art4510('agreement', 372 / 130, 'A signed AGREEMENT beside a no-pets sign') },
      PAGE003: { art: art4510('trip', 372 / 187, 'Leela and her sister beside the TRIP bus') },
      PAGE004: { art: art4510('trains', 370 / 130, 'A boy imagining a train arriving at 9:00 PM') },
      PAGE005: { art: art4510('fair', 450 / 172, 'A queue at the FAIR, with a thought bubble of sunshine') },
      PAGE006: { art: art4510('museum', 444 / 120, 'A MUSEUM RULES sign: cameras allowed, no flash') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.5.9 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene runs between the pink intro box (or the title, on page 5) and
  // the first card and is cut whole as a clean rounded rectangle with every edge kept (`--keep-edge
  // top,bottom,left,right --round 10`): page 1's BAKERY with its OPENS EARLY? sign, page 2's seedling beside a
  // thermometer in the sun, page 3's BOOK TODAY! sign over rows of seats, page 4's football in the rain, and page 5's
  // thought bubble of Grandpa waving from his faraway house (kept in the crop). Page 6 has only a loose party bubble
  // and figure beside its cards, so it and the recap are text-only. The Lesson Complete screen reuses 1.2.8's
  // clipboard.
  '4-5-9': {
    pages: {
      PAGE001: { art: art459('bakery', 372 / 134, 'A BAKERY with a sign asking: Opens early?') },
      PAGE002: { art: art459('seeds', 372 / 134, 'A seedling sprouting beside a thermometer in the warm sun') },
      PAGE003: { art: art459('seats', 372 / 134, 'A BOOK TODAY! sign above rows of red seats') },
      PAGE004: { art: art459('match', 370 / 134, 'A football on a pitch in heavy rain') },
      PAGE005: { art: art459('grandpa', 462 / 134, 'A thought bubble of Grandpa waving outside his house') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.5.8 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's (page 1's card drops "it"; the lesson's text is right). Each scene runs
  // between the pink intro box (or the title, on page 3) and the first card and is cut whole as a clean rounded
  // rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`), its bubbles kept in the crop:
  // page 1's Real / Unreal thought bubble, page 2's Real / Unreal board, page 3's dream of dinosaurs at a ZOO, page
  // 4's First (likely) / Second (less likely) signpost, and page 6's girl thinking of a friend and a phone. Every
  // label in them matches the lesson. Page 5 has only loose trophies inside its comparison cards, so it and the recap
  // are text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-5-8': {
    pages: {
      PAGE001: { art: art458('groups', 372 / 158, 'A thought bubble: Real (zero and first), Unreal (second and third)') },
      PAGE002: {
        art: art458('board', 372 / 136, 'A board: Real (zero and first), true or possible; Unreal (second and third), imagined'),
      },
      PAGE003: { art: art458('dinosaurs', 372 / 190, 'A boy dreaming of dinosaurs at a zoo') },
      PAGE004: { art: art458('signpost', 370 / 142, 'A signpost: First (likely), Second (less likely)') },
      PAGE006: { art: art458('number', 444 / 128, 'A girl thinking of a friend and a phone') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.5.7 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's (page 1's card drops "in" and "by"; the lesson's text is right). Each
  // scene runs between the pink intro box and the first card and is cut whole as a clean rounded rectangle with every
  // edge kept (`--keep-edge top,bottom,left,right --round 10`): page 1's dream of MUMBAI by the sea (a thought bubble,
  // kept in the crop), page 2's bus at its stop, page 3's tree beside the bare patch where it would not be, page 4's
  // speaker at a meeting, and page 5's shy Arun outside the DRAMA CLUB stage. Page 6 has only loose figures inside its
  // comparison cards, so it and the recap are text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-5-7': {
    pages: {
      PAGE001: { art: art457('mumbai', 372 / 132, 'A boy dreaming of the Mumbai seafront') },
      PAGE002: { art: art457('bus', 372 / 132, 'A red bus at a BUS stop') },
      PAGE003: { art: art457('garden', 372 / 132, 'A tree in a garden beside the same garden left bare') },
      PAGE004: { art: art457('meeting', 370 / 132, 'A man presenting a chart at a meeting') },
      PAGE005: { art: art457('drama', 444 / 118, 'A shy boy standing outside the DRAMA CLUB stage') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.5.6 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene runs between the pink intro box (or the title, on page 5) and
  // the first card and is cut whole as a clean rounded rectangle with every edge kept (`--keep-edge
  // top,bottom,left,right --round 10`), its thought bubble kept in the crop: page 1's train with a MISSED! sign, page
  // 2's Kiran and his EXAM FAILED paper, page 3's cake in the oven, page 4's dream of a motorbike, page 5's friends
  // soaked in the rain, thinking of an umbrella, and page 6's 6:00 alarm ringing by a sleeping boy. The recap is
  // text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-5-6': {
    pages: {
      PAGE001: { art: art456('train', 372 / 132, 'A train pulling out beside a MISSED! sign') },
      PAGE002: { art: art456('exam', 372 / 136, 'Kiran at his desk beside an EXAM FAILED paper') },
      PAGE003: { art: art456('cake', 372 / 144, 'A cake baking in the oven, beside an oven glove') },
      PAGE004: { art: art456('bike', 370 / 130, 'A boy dreaming of a red motorbike') },
      PAGE005: { art: art456('umbrellas', 440 / 182, 'Two friends soaked in the rain, thinking of an umbrella') },
      PAGE006: { art: art456('alarm', 456 / 126, 'An alarm clock ringing at 6:00 beside a sleeping boy') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.5.5 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene runs between the pink intro box and the first card and is cut
  // whole as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`), its
  // thought or speech bubble kept in the crop: page 1's imagined tomato garden, page 2's Ravi waving by his house,
  // page 3's ₹1,00,000 money bag, page 4's talking cat, and page 6's "If my sister were here" bubble in a library.
  // Page 5's scene draws a real Prime Minister's likeness, so it is left out; it and the recap are text-only. The
  // Lesson Complete screen reuses 1.2.8's clipboard.
  '4-5-5': {
    pages: {
      PAGE001: { art: art455('garden', 372 / 134, 'A boy imagining a garden of tomato plants') },
      PAGE002: { art: art455('ravi', 372 / 122, 'A thought bubble of Ravi waving outside his house') },
      PAGE003: { art: art455('lakh', 372 / 130, 'A boy wondering about a money bag of ₹1,00,000') },
      PAGE004: { art: art455('cats', 370 / 132, 'A thought bubble of a cat talking') },
      PAGE006: {
        art: art455('sister', 448 / 128, 'Two friends in a library: If my sister were here, she would know the answer.'),
      },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.5.4 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene runs between the pink intro box and the first card and is cut
  // whole as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`): page 1's
  // train at the PUNE station sign, page 2's trophy on its CONTEST stand, page 3's yellow umbrella in the rain, page
  // 4's FAIR with its big wheel, and page 5's electric box with a warning sign. Page 6 has only milk glasses inside
  // its comparison cards and loose figures, so it and the recap are text-only. The Lesson Complete screen reuses
  // 1.2.8's clipboard.
  '4-5-4': {
    pages: {
      PAGE001: { art: art454('train', 372 / 140, 'A train arriving beside a PUNE station sign') },
      PAGE002: { art: art454('contest', 372 / 134, 'A gold trophy on a CONTEST stand') },
      PAGE003: { art: art454('umbrella', 372 / 140, 'A yellow umbrella in heavy rain') },
      PAGE004: { art: art454('fair', 370 / 140, 'A FAIR gate with a big wheel and tents') },
      PAGE005: { art: art454('wire', 432 / 132, 'An electric box with a warning sign and thick wires') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.5.3 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Each scene runs between the pink intro box and the first card and is cut whole as a clean rounded
  // rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`): page 1's ceiling fan and its
  // switch, page 2's lemon squeezed into a glass of milk, and page 3's healthy plant beside a wilted one. From page 4
  // on the mockup draws other examples than the lesson's (water freezing at 0°C for metal expanding, a girl's
  // drink-water routine for Grandpa's temple walk, the sun setting for the peanut sneezes), so those pages and the
  // recap are text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-5-3': {
    pages: {
      PAGE001: { art: art453('fan', 372 / 148, 'A ceiling fan turning above a wall switch') },
      PAGE002: { art: art453('lemon', 372 / 148, 'Lemon juice dripping into a glass of milk') },
      PAGE003: { art: art453('plants', 370 / 156, 'A healthy potted plant beside a wilted one') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.5.2 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene runs between the pink intro box and the first card and is cut
  // whole as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`): page 1's
  // laptop playing a film beside the homework books, page 3's stone bridge over a rushing river, page 4's glowing
  // heater by a night window, and page 5's dream of a bigger flat and a dog (a thought bubble, kept in the crop).
  // Page 2's clipboard only repeats the tense-pair table, and page 6 has only loose icons and figures beside its
  // cards, so they and the recap are text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-5-2': {
    pages: {
      PAGE001: { art: art452('film', 372 / 122, 'A laptop playing a film beside homework books and popcorn') },
      PAGE003: { art: art452('bridge', 372 / 124, 'An old stone bridge over a rushing river in the rain') },
      PAGE004: { art: art452('heater', 372 / 128, 'A glowing heater by a window on a starry night') },
      PAGE005: { art: art452('flat', 438 / 120, 'Two friends dreaming of a bigger flat and a dog') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.5.1 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene runs between the pink intro box and the first card and is cut
  // whole as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`): page 1's
  // farmer in the monsoon rain, page 2's chocolate melting in the sun, page 3's dinner on the terrace, and page 4's
  // boy dreaming of flying to school (a thought bubble, kept in the crop). Page 5 has one framed panel per comparison
  // item, so they are comparison pictures: the friends building a snowman, and the friends wondering by the CHENNAI
  // sign. Page 6 has only a loose figure beside its table, so it and the recap are text-only. The Lesson Complete
  // screen reuses 1.2.8's clipboard.
  '4-5-1': {
    pages: {
      PAGE001: { art: art451('monsoon', 372 / 126, 'A farmer in a green field under monsoon rain') },
      PAGE002: { art: art451('chocolate', 372 / 124, 'A bar of chocolate melting on a plate in the sun') },
      PAGE003: { art: art451('terrace', 372 / 138, 'Dinner for two on a terrace under string lights') },
      PAGE004: { art: art451('wings', 372 / 140, 'A boy dreaming of flying to school with wings') },
    },
    comparisonArt: {
      BLOCK006: [
        art451('snowman', 220 / 108, 'Two friends in woolly hats building a snowman'),
        art451('chennai', 220 / 106, 'Two friends wondering beside a CHENNAI sign'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.4.25 mockup (a 1536×1024 sheet: eight 384×512 screens, four on top and four below; a plain white
  // page). Each scene is cut as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right
  // --round 10`): page 1's two friends beside the 3 Clauses board (its clauses match the lesson's; the mockup's own
  // sentence card misspells "she" as "the"), page 3's MANGOES stall (cut just above the example bubble that overlaps
  // its bottom edge), and page 5's two friends with the wallet sentence in a speech bubble (kept in the crop). Pages 6
  // and 7 have the friends standing beside their mistake cards, so only the scene between them is cut: the Grammar
  // and Clauses books, and the backpack with a hole. Page 2's clipboard reads "Name the others of their job", so it is
  // text-only, as are page 4 (icons only) and the recap. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-4-25': {
    pages: {
      PAGE001: { art: art4425('clauses', 372 / 156, 'Two friends beside a board showing three clauses') },
      PAGE003: { art: art4425('mangoes', 372 / 156, 'A man selling mangoes at a market stall') },
      PAGE005: {
        art: art4425('wallet', 372 / 162, 'Two friends and a brown wallet: Whoever finds my wallet, which is brown, will get a reward when they return it.'),
      },
      PAGE006: { art: art4425('books', 186 / 80, 'Grammar and Clauses books beside a cup of pencils') },
      PAGE007: { art: art4425('backpack', 138 / 76, 'A blue backpack with a hole in it') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.4.24 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene runs between the pink intro box (or the title, on pages 3 and
  // 5) and the first card and is cut whole as a clean rounded rectangle with every edge kept (`--keep-edge
  // top,bottom,left,right --round 10`): page 1's heavy traffic, page 2's Asha in tears, page 3's queue at the SCIENCE
  // EXHIBITION gate, page 4's Bridge Closed barrier, page 5's man waving under his umbrella (cut at the scene's top
  // edge, which trims the umbrella's tip; a cutout above it ate into the pale sky), and page 6's owner at the SHOP
  // CLOSED door. The recap is text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-4-24': {
    pages: {
      PAGE001: { art: art4424('traffic', 370 / 124, 'Cars in heavy traffic on a city road') },
      PAGE002: { art: art4424('tears', 370 / 126, 'Asha bursting into tears') },
      PAGE003: { art: art4424('exhibition', 370 / 196, 'A crowd queueing at the SCIENCE EXHIBITION gate') },
      PAGE004: { art: art4424('bridge', 370 / 134, 'A Bridge Closed barrier in front of a bridge') },
      PAGE005: { art: art4424('umbrella', 446 / 156, 'A man holding an umbrella, waving') },
      PAGE006: { art: art4424('shop', 430 / 114, 'A shop owner opening the door beside a SHOP CLOSED sign') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.4.23 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene runs between the pink intro box (or the title, on pages 3 and
  // 5) and the first card and is cut whole as a clean rounded rectangle with every edge kept (`--keep-edge
  // top,bottom,left,right --round 10`): page 1's girl who speaks five languages (in a thought bubble, kept in the
  // crop), page 2's old temple, page 3's boy with his kite and trophy, page 4's boy wondering where Ravi has gone,
  // page 5's SHOP with its Closed on Sundays sign, and page 6's ₹450 movie tickets. The recap is text-only. The
  // Lesson Complete screen reuses 1.2.8's clipboard.
  '4-4-23': {
    pages: {
      PAGE001: { art: art4423('languages', 370 / 124, 'A thought bubble of a girl who speaks five languages') },
      PAGE002: { art: art4423('temple', 370 / 126, 'An old carved stone temple') },
      PAGE003: { art: art4423('kite', 370 / 192, 'A boy holding his kite and a trophy') },
      PAGE004: { art: art4423('wonder', 370 / 126, 'A boy wondering where his friend has gone') },
      PAGE005: { art: art4423('shop', 444 / 154, 'A shop with its shutter down and a Closed on Sundays sign') },
      PAGE006: { art: art4423('tickets', 442 / 114, 'Two movie tickets with a ₹450 price tag') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.4.22 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene runs between the pink intro box (or the title, on page 3) and
  // the first card and is cut whole as a clean rounded rectangle with every edge kept (`--keep-edge
  // top,bottom,left,right --round 10`): page 1's Clause in the Middle clipboard, page 2's neighbour with the NEWS,
  // page 3's old bridge with its Built in 1890 sign, page 4's Nani with the baked snacks, and page 6's STATION and
  // Café (cut just above the example card that overlaps its bottom edge). Page 5 has only loose figures and a broken
  // vase beside its mistake cards, so it and the recap are text-only. The Lesson Complete screen reuses 1.2.8's
  // clipboard.
  '4-4-22': {
    pages: {
      PAGE001: { art: art4422('clipboard', 370 / 122, 'A clipboard reading Clause in the Middle') },
      PAGE002: { art: art4422('news', 370 / 128, 'A neighbour hurrying over with a newspaper') },
      PAGE003: { art: art4422('bridge', 368 / 192, 'An old stone bridge with a sign: Built in 1890') },
      PAGE004: { art: art4422('nani', 370 / 128, 'Nani holding a plate of freshly baked snacks') },
      PAGE006: { art: art4422('station', 448 / 110, 'A railway station beside a café') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.4.21 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene runs between the pink intro box (or the title, on pages 3 and
  // 5) and the first card and is cut whole as a clean rounded rectangle with every edge kept (`--keep-edge
  // top,bottom,left,right --round 10`): page 1's bus stop, page 2's boy on the zebra crossing, page 3's Nisha humming
  // at the sink, page 4's boy with a jar by the fridge and its Once opened sign, and page 5's NOTICE board with the
  // page's two instructions. Page 6 has only loose figures beside its mistake cards, so it and the recap are
  // text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-4-21': {
    pages: {
      PAGE001: { art: art4421('busstop', 370 / 132, 'A yellow bus arriving at a bus stop') },
      PAGE002: { art: art4421('crossing', 370 / 130, 'A boy with a school bag on a zebra crossing') },
      PAGE003: { art: art4421('dishes', 368 / 192, 'Nisha humming as she washes the dishes') },
      PAGE004: { art: art4421('jar', 370 / 136, 'A boy holding a jar by the fridge, beside a sign: Once opened, keep in the fridge.') },
      PAGE005: { art: art4421('notice', 444 / 160, 'A notice: If needed, call the helpline. Unless told otherwise, wait here.') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.4.20 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Each scene runs between the pink intro box and the first card and is cut whole as a clean rounded
  // rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`): page 1's principal by the gate,
  // page 2's cold children waiting outside, page 3's girl raising her hand, page 4's Fresh Cakes stall, and page 5's
  // bookcase with its Top Shelf label. Page 6's bubbles show "the book reading" where the lesson's wrong example is
  // "The book borrowing …", so that page and the recap are text-only. The Lesson Complete screen reuses 1.2.8's
  // clipboard.
  '4-4-20': {
    pages: {
      PAGE001: { art: art4420('principal', 370 / 124, 'A principal standing by the school gate') },
      PAGE002: { art: art4420('children', 370 / 132, 'Three cold children waiting outside a gate') },
      PAGE003: { art: art4420('hand', 370 / 134, 'A girl raising her hand at a table') },
      PAGE004: { art: art4420('cakes', 370 / 130, 'Cupcakes at a stall with a Fresh Cakes sign') },
      PAGE005: { art: art4420('shelf', 448 / 126, 'A bookcase with a Top Shelf label') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.4.19 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's (its page 1 misspells "was" as "wae"; the lesson's text is right). Each
  // scene runs between the pink intro box (or the title, on page 3) and the first card and is cut whole as a clean
  // rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`): page 1's HOTEL with its
  // pool, page 2's village with its dirt road, page 3's bird with a bandaged wing, and page 4's two friends by the
  // ASSAM sign. Pages 5 and 6 have only loose figures (a stamp drawer, a library book) beside their mistake cards, so
  // they and the recap are text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-4-19': {
    pages: {
      PAGE001: { art: art4419('hotel', 370 / 124, 'A hotel with a swimming pool') },
      PAGE002: { art: art4419('village', 370 / 126, 'A village with an unpaved road') },
      PAGE003: { art: art4419('bird', 370 / 180, 'A blue bird with a bandaged wing') },
      PAGE004: { art: art4419('friends', 370 / 124, 'Two friends with backpacks beside an ASSAM sign') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.4.18 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene runs between the pink intro box (or the title, on page 3) and
  // the first card and is cut whole as a clean rounded rectangle with every edge kept (`--keep-edge
  // top,bottom,left,right --round 10`): page 1's Dad smiling with a treasure-chest thought bubble (kept in the crop),
  // page 2's storm clouds, page 3's guests arriving with suitcases, page 4's boy in a crown acting like the boss, and
  // page 6's Grandma showing the napkin fold. Page 5's figures are drawn inside its comparison cards, so it and the
  // recap are text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-4-18': {
    pages: {
      PAGE001: { art: art4418('dad', 364 / 126, 'Dad smiling, thinking of a treasure chest') },
      PAGE002: { art: art4418('clouds', 366 / 126, 'Dark rain clouds over green fields') },
      PAGE003: { art: art4418('guests', 360 / 178, 'Guests with suitcases arriving at the door') },
      PAGE004: { art: art4418('boss', 362 / 126, 'A boy in a crown with folded arms, acting like the boss') },
      PAGE006: { art: art4418('napkins', 428 / 126, 'Grandma showing a boy how to fold napkins') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.4.17 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene is cut whole as a clean rounded rectangle with every edge kept
  // (`--keep-edge top,bottom,left,right --round 10`): page 1's EXAM board, page 2's river, page 3's Leela singing
  // beside a LAST YEAR calendar, and page 4's crowded CITY BUS, each between the pink intro box and the first card.
  // Pages 5 and 6 have two framed panels each, one per example, so they are example pictures: the mechanic with the
  // ₹6,500 repairs bill and the team with the trophy; the boy practising at his desk and the angry dad under a clock.
  // The recap is text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-4-17': {
    pages: {
      PAGE001: { art: art4417('exam', 364 / 132, 'An EXAM board with ticks, beside a pile of books') },
      PAGE002: { art: art4417('river', 362 / 132, 'A river flowing between rocks and trees') },
      PAGE003: { art: art4417('singer', 370 / 134, 'Leela singing at a microphone beside a LAST YEAR calendar') },
      PAGE004: { art: art4417('bus', 370 / 116, 'A crowded yellow CITY BUS') },
    },
    exampleArt: {
      BLOCK006: [
        art4417('repairs', 222 / 128, 'A mechanic with a spanner beside a repairs bill of ₹6,500, expected ₹5,000'),
        art4417('team', 218 / 128, 'A cheering team holding up a trophy'),
      ],
      BLOCK007: [
        art4417('practise', 218 / 130, 'A boy practising at his desk'),
        art4417('dad', 218 / 130, 'An angry dad with folded arms under a clock, beside a boy'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.4.16 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene runs between the pink intro box (or the title, on pages 3 and
  // 5) and the first card and is cut whole as a clean rounded rectangle with every edge kept (`--keep-edge
  // top,bottom,left,right --round 10`): page 1's boy pulling at a stuck jar, page 2's Nani reading to the children,
  // page 3's boy folding a torn map, page 4's boy saying I won't change my mind. (the bubble kept in the crop), page
  // 5's girl singing at a microphone, and page 6's children cheering by a trophy. The recap is text-only. The Lesson
  // Complete screen reuses 1.2.8's clipboard.
  '4-4-16': {
    pages: {
      PAGE001: { art: art4416('jar', 370 / 128, 'A boy pulling hard at the lid of a cookie jar') },
      PAGE002: { art: art4416('nani', 370 / 128, 'Nani reading a story to two children') },
      PAGE003: { art: art4416('map', 368 / 190, 'A boy folding a map that has torn') },
      PAGE004: { art: art4416('mind', 370 / 128, "A boy saying I won't change my mind.") },
      PAGE005: { art: art4416('singer', 444 / 168, 'A girl singing at a microphone with a music stand') },
      PAGE006: { art: art4416('trophy', 444 / 112, 'Two children cheering beside a gold trophy') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.4.15 mockup (a 1536×1024 sheet: four taller screens on top, three below; a plain white page). Its
  // sentences match the lesson's. Each scene runs between the pink intro box and the first card and is cut whole as a
  // clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`): page 1's river in
  // the rain beside the village, page 2's ferry, page 3's door alarm, page 5's CINEMA with its ₹50 tickets sign, and
  // page 6's bowl of fruit. Page 4 has only a loose figure beside its list, so it and the recap are text-only. The
  // Lesson Complete screen reuses 1.2.8's clipboard.
  '4-4-15': {
    pages: {
      PAGE001: { art: art4415('river', 370 / 126, 'A river rising in the rain beside a village') },
      PAGE002: { art: art4415('ferry', 370 / 118, 'A ferry crossing the water from an island') },
      PAGE003: { art: art4415('alarm', 370 / 124, 'A flashing alarm on a door') },
      PAGE005: { art: art4415('cinema', 448 / 114, 'A cinema with a sign showing tickets cut from ₹100 to ₹50') },
      PAGE006: { art: art4415('fruit', 440 / 110, 'A boy pointing at a bowl of fruit') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.4.14 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene runs between the pink intro box (or the title, on page 3) and
  // the first card and is cut whole as a clean rounded rectangle with every edge kept (`--keep-edge
  // top,bottom,left,right --round 10`): page 1's salty soup, page 2's tent in the wind, page 3's Arjun losing a shoe
  // as he runs, page 4's funny film, and page 6's crowd at the stage beside a bowl of rice (one scene). Page 5's
  // teacups are drawn inside its comparison cards, so it and the recap are text-only. The Lesson Complete screen
  // reuses 1.2.8's clipboard.
  '4-4-14': {
    pages: {
      PAGE001: { art: art4414('soup', 370 / 126, 'A boy with a spoon, shocked by a salty bowl of soup') },
      PAGE002: { art: art4414('tent', 370 / 126, 'A strong wind blowing at a yellow tent') },
      PAGE003: { art: art4414('runner', 368 / 170, 'Arjun running so fast that a shoe flies off') },
      PAGE004: { art: art4414('film', 370 / 136, 'Children laughing at a funny film on a big screen') },
      PAGE006: { art: art4414('crowd', 440 / 116, 'A big crowd in front of a stage, beside a full bowl of rice') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.4.13 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene runs between the pink intro box (or the title, on page 3) and
  // the first card and is cut whole as a clean rounded rectangle with every edge kept (`--keep-edge
  // top,bottom,left,right --round 10`): page 1's sleeping baby, page 2's covered jar of sweets and the no-flies sign,
  // page 3's Grandpa labelling the Tea, Sugar and Salt jars, page 4's boy holding the stair rail, page 5's soldiers
  // marching at night, and page 6's girl hiding a letter in a drawer. The recap is text-only. The Lesson Complete
  // screen reuses 1.2.8's clipboard.
  '4-4-13': {
    pages: {
      PAGE001: { art: art4413('baby', 370 / 122, 'A baby sleeping in a cot at night') },
      PAGE002: { art: art4413('jar', 370 / 124, 'A covered jar of sweets beside a no-flies sign') },
      PAGE003: { art: art4413('jars', 368 / 198, 'Grandpa with a pen beside jars labelled Tea, Sugar and Salt') },
      PAGE004: { art: art4413('stairs', 370 / 118, 'A boy holding the rail as he climbs the stairs') },
      PAGE005: { art: art4413('soldiers', 438 / 124, 'Three soldiers marching quietly at night') },
      PAGE006: { art: art4413('letter', 440 / 126, 'A girl hiding a letter in a drawer') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.4.12 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene runs between the pink intro box and the first card and is cut
  // whole as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`): page 1's
  // EXAMS OVER board, page 2's Kabir on his new bike, page 3's children with a football as the rain stops, page 4's
  // laptop, camera and photos, page 5's ON TIME bus on a snowy road, and page 6's thought bubble of a climber
  // (kept in the crop). The recap is text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-4-12': {
    pages: {
      PAGE001: { art: art4412('exams', 366 / 122, 'An EXAMS OVER board beside a pile of books') },
      PAGE002: { art: art4412('bike', 368 / 132, 'Kabir riding his new red bike') },
      PAGE003: { art: art4412('football', 368 / 140, 'Children with a football, cheering as the rain cloud moves away') },
      PAGE004: { art: art4412('photos', 368 / 130, 'A laptop, a camera and printed photos on a table') },
      PAGE005: { art: art4412('bus', 452 / 127, 'A yellow bus with an ON TIME sign on a snowy road') },
      PAGE006: { art: art4412('climber', 448 / 118, 'A boy thinking of a climber reaching a flag on a rocky peak') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.4.11 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene runs between the pink intro box (or the title, on page 3) and
  // the first card and is cut whole as a clean rounded rectangle with every edge kept (`--keep-edge
  // top,bottom,left,right --round 10`): page 1's plant on a sunny window sill, page 2's tent where the river bends,
  // page 3's stage and audience, page 4's hiker in the hills, and page 5's children with umbrellas in the rain. Page
  // 6's comparison has only loose figures beside its cards, so it and the recap are text-only. The Lesson Complete
  // screen reuses 1.2.8's clipboard.
  '4-4-11': {
    pages: {
      PAGE001: { art: art4411('plant', 372 / 117, 'A potted plant on a sunny window sill') },
      PAGE002: { art: art4411('tent', 372 / 124, 'A yellow tent beside a bend in the river') },
      PAGE003: { art: art4411('stage', 372 / 197, 'Children performing on a stage, watched by an audience') },
      PAGE004: { art: art4411('hiker', 372 / 142, 'A boy with a backpack walking in green hills') },
      PAGE005: { art: art4411('rain', 448 / 132, 'Two children with umbrellas on a wet road in the rain') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.4.10 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene runs between the pink intro box and the first card and is cut
  // whole as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`): page 1's
  // stage curtain and audience, page 2's boy coming home to a ringing phone, page 3's NEWS speech bubble (kept in the
  // crop), page 4's Grandpa sneezing and the startled cat, page 5's OOTY sign in the rain, and page 6's Leela
  // swimming. The recap has only a loose figure beside its list, so it is text-only. The Lesson Complete screen reuses
  // 1.2.8's clipboard.
  '4-4-10': {
    pages: {
      PAGE001: { art: art4410('curtain', 372 / 119, 'A stage curtain rising in front of a quiet audience') },
      PAGE002: { art: art4410('phone', 372 / 130, 'A boy coming home with his school bag as the phone rings') },
      PAGE003: { art: art4410('news', 372 / 136, 'A girl on the phone, with a speech bubble showing a NEWS page') },
      PAGE004: { art: art4410('sneeze', 372 / 138, 'Grandpa sneezing into a handkerchief and the cat jumping') },
      PAGE005: { art: art4410('ooty', 446 / 120, 'An OOTY sign in green hills under a rain cloud') },
      PAGE006: { art: art4410('swim', 452 / 116, 'Leela swimming happily in the sea') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.4.9 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene runs between the pink intro box and the first card and is cut
  // whole as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`): page 1's
  // grandfather swimming, page 2's Taj Mahal, page 3's teacher with her cricketer son, page 4's blue bicycle, and page
  // 6's Ravi holding his DRIVING TEST PASSED sheet. Page 5's comparison has only loose figures beside its cards, so
  // it and the recap are text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-4-9': {
    pages: {
      PAGE001: { art: art449('swimmer', 372 / 122, 'A smiling grandfather in goggles swimming') },
      PAGE002: { art: art449('taj', 372 / 120, 'The Taj Mahal behind its long pool') },
      PAGE003: { art: art449('teacher', 372 / 124, 'A teacher with her son, who holds a cricket bat') },
      PAGE004: { art: art449('bicycle', 372 / 115, 'A blue bicycle in a park') },
      PAGE006: { art: art449('driving', 466 / 120, 'Ravi cheering with a DRIVING TEST PASSED sheet beside a learner car') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.4.8 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene runs between the pink intro box (or the title, on page 3) and
  // the first card and is cut whole as a clean rounded rectangle with every edge kept (`--keep-edge
  // top,bottom,left,right --round 10`): page 1's student with a medal, page 2's ROAD CLOSED barrier on the beach road,
  // page 3's OVERDUE book at the LIBRARY, page 4's red-handled knife, page 5's uncle by the DELHI sign, and page 6's
  // two children jogging. The recap is text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-4-8': {
    pages: {
      PAGE001: { art: art448('medal', 373 / 139, 'A student holding up a medal') },
      PAGE002: { art: art448('road', 372 / 128, 'A ROAD CLOSED barrier on the road to the beach') },
      PAGE003: { art: art448('library', 373 / 183, 'An overdue book in front of the library shelves') },
      PAGE004: { art: art448('knife', 373 / 138, 'A knife with a red handle') },
      PAGE005: { art: art448('delhi', 456 / 123, 'An uncle beside a DELHI sign') },
      PAGE006: { art: art448('joggers', 453 / 113, 'Two children jogging in the park') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.4.7 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene runs between the pink intro box (or the title, on page 5) and
  // the first card and is cut whole as a clean rounded rectangle with every edge kept (`--keep-edge
  // top,bottom,left,right --round 10`): page 1's mechanic and scooter at the MECHANIC SHOP, page 2's neighbour feeding
  // the cat, page 4's new blue sandals, and page 5's umbrella thought bubble by the STATION. Page 3's comparison has
  // small loose figures inside its cards and page 6 has only loose figures beside its common-mistake card, so they
  // and the recap are text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-4-7': {
    pages: {
      PAGE001: { art: art447('mechanic', 373 / 131, 'A mechanic beside a scooter at the mechanic shop') },
      PAGE002: { art: art447('cat', 372 / 129, 'A neighbour feeding a cat') },
      PAGE004: { art: art447('sandals', 373 / 135, 'A pair of blue sandals') },
      PAGE005: { art: art447('umbrella', 464 / 144, 'A purple umbrella remembered at the station') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.4.6 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene runs between the pink intro box (or the title, on pages 3 and
  // 5) and the first card and is cut whole as a clean rounded rectangle with every edge kept (`--keep-edge
  // top,bottom,left,right --round 10`): page 1's tailor at his sewing machine, page 2's red-roofed cottage, page 3's
  // Leela hugging her puppy, page 4's children at their homework, and page 5's queue at the TICKETS booth. Page 6 has
  // only loose figures beside its common-mistake card, so that page and the recap are text-only. The Lesson Complete
  // screen reuses 1.2.8's clipboard.
  '4-4-6': {
    pages: {
      PAGE001: { art: art446('tailor', 372 / 125, 'A tailor at his sewing machine') },
      PAGE002: { art: art446('cottage', 372 / 123, 'A cottage with a red roof') },
      PAGE003: { art: art446('puppy', 373 / 199, 'Leela hugging the puppy she adopted') },
      PAGE004: { art: art446('homework', 373 / 122, 'Two children working at a table') },
      PAGE005: { art: art446('tickets', 457 / 121, 'A queue at the TICKETS booth') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.4.5 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene runs between the pink intro box and the first card and is cut
  // whole as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`): page 1's
  // coach talking to his players, page 2's treasure chest by an old wall, page 3's Ravi on stage with his script, page
  // 4's BRIDGE CLOSED barrier, and page 5's SHOP with an OPEN? sign. Page 6 has only loose figures beside its cards, so
  // that page and the recap are text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-4-5': {
    pages: {
      PAGE001: { art: art445('coach', 373 / 121, 'A coach talking to his players') },
      PAGE002: { art: art445('treasure', 373 / 135, 'A treasure chest full of gold by an old wall') },
      PAGE003: { art: art445('lines', 373 / 137, 'Ravi on stage, staring at his script') },
      PAGE004: { art: art445('bridge', 373 / 138, 'A BRIDGE CLOSED barrier in front of a bridge') },
      PAGE005: { art: art445('shop', 449 / 114, 'A shop with an OPEN? sign') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.4.4 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene runs between the pink intro box and the first card and is cut
  // whole as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`): page 1's
  // DAIRY stall, page 2's hikers climbing to the top, page 3's tourist photographing the fort, and page 5's CITY BUS.
  // Pages 4 and 6 have only loose figures (a trophy, a parcel) beside their cards, so they and the recap are
  // text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-4-4': {
    pages: {
      PAGE001: { art: art444('dairy', 374 / 123, 'A dairy stall with milk cans') },
      PAGE002: { art: art444('hikers', 373 / 132, 'Hikers climbing a path towards the mountain top') },
      PAGE003: { art: art444('fort', 374 / 135, 'A tourist taking photos of the fort') },
      PAGE005: { art: art444('bus', 454 / 119, 'A crowded city bus') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.4.3 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene runs between the pink intro box (or the title, on page 5) and
  // the first card and is cut whole as a clean rounded rectangle with every edge kept (`--keep-edge
  // top,bottom,left,right --round 10`): page 1's parcel FROM GRANDPA, page 4's rain-cloud thought bubble, and page 5's
  // cinema screen. Pages 2, 3 and 6 have only loose figures and icons beside their cards, so they and the recap are
  // text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-4-3': {
    pages: {
      PAGE001: { art: art443('parcel', 373 / 130, 'A parcel from Grandpa') },
      PAGE004: { art: art443('rain', 372 / 131, 'A thought bubble of a rain cloud') },
      PAGE005: { art: art443('film', 456 / 148, 'A cinema screen showing a film') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.4.2 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Each scene runs between the pink intro box and the first card and is cut whole as a clean rounded rectangle
  // with every edge kept (`--keep-edge top,bottom,left,right --round 10`): page 1's ferry at the jetty, page 2's
  // repaired kite, page 3's giggling baby and her brother pulling a face, and page 4's question-mark bubble. The
  // mockup's pages 5 and 6 use different examples from the lesson's, with them written into the picture ("Close the
  // door." in a speech bubble; the packed-bag / taxi / airport list on a notepad), so those pages and the recap are
  // text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-4-2': {
    pages: {
      PAGE001: { art: art442('ferry', 373 / 136, 'A ferry at the jetty at dawn') },
      PAGE002: { art: art442('kite', 373 / 131, 'A mended kite flying over the trees') },
      PAGE003: { art: art442('giggle', 372 / 117, 'A baby giggling as her brother pulls a face') },
      PAGE004: { art: art442('question', 372 / 135, 'A speech bubble with a question mark') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.4.1 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene runs between the pink intro box (or the title, on pages 3 and
  // 5) and the first card and is cut whole as a clean rounded rectangle with every edge kept (`--keep-edge
  // top,bottom,left,right --round 10`): page 1's kettle whistling while Mum chops onions, page 2's monkeys on the roof
  // with a banana, page 3's frogs in the rain, page 4's dust storm seen through a window, and page 5's night train at
  // the platform. Page 6 has a loose figure beside its list and small icons inside it, so that page and the recap are
  // text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-4-1': {
    pages: {
      PAGE001: { art: art441('kettle', 373 / 130, 'A kettle whistling while Mum chops onions') },
      PAGE002: { art: art441('monkeys', 372 / 136, 'Monkeys on the roof with a stolen banana') },
      PAGE003: { art: art441('frogs', 372 / 195, 'Two frogs croaking in the rain') },
      PAGE004: { art: art441('duststorm', 371 / 117, 'A dust storm seen through a window') },
      PAGE005: { art: art441('train', 452 / 119, 'A night train pulling in at the platform') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.3.17 mockup (a 1536×1024 sheet of eight 384×512 screens in two rows; a plain white page). Its
  // sentences match the lesson's. Each scene runs between the pink intro box and the first card and is cut whole as a
  // clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`): page 1's Six Slips
  // board (kept inside its scene), page 2's tall man in the blue coat, page 3's Mrs Pillai with her veena, page 4's
  // HOLIDAY calendar and SHOP CLOSED sign, page 5's boy cheering at his laptop, page 6's note written in pencil, and
  // page 7's MARKET stall. The recap is text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-3-17': {
    pages: {
      PAGE001: { art: art4317('slips', 373 / 137, 'A board listing six phrase slips') },
      PAGE002: { art: art4317('uncle', 372 / 123, 'A tall man in a blue coat') },
      PAGE003: { art: art4317('veena', 372 / 131, 'Mrs Pillai playing the veena') },
      PAGE004: { art: art4317('holiday', 372 / 126, 'A HOLIDAY calendar beside a SHOP CLOSED sign') },
      PAGE005: { art: art4317('laptop', 373 / 123, 'A boy cheering at his laptop, the work finished') },
      PAGE006: { art: art4317('note', 368 / 121, 'A note written in pencil') },
      PAGE007: { art: art4317('market', 369 / 129, 'A vegetable stall at the market') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.3.16 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene is cut whole as a clean rounded rectangle with every edge kept
  // (`--keep-edge top,bottom,left,right --round 10`): page 1's old fisherman mending his net in the yellow boat, page
  // 3's grandfather strolling to the temple (drawn under the highlighted sentence in the mockup; shown above it here,
  // like every page picture), and page 5's ZOO gate. Page 2's five steps and page 4's comparison have loose figures
  // beside their cards, and page 6 has small thumbnails beside each of its three examples, so those pages and the
  // recap are text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-3-16': {
    pages: {
      PAGE001: { art: art4316('fisherman', 372 / 146, 'An old fisherman mending his net in a yellow boat') },
      PAGE003: { art: art4316('temple', 370 / 118, 'Grandfather strolling slowly to the temple') },
      PAGE005: { art: art4316('zoo', 455 / 126, 'Ravi at the zoo gate, an elephant inside') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.3.15 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene runs between the pink intro box and the first card and is cut
  // whole as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`): page 1's
  // train at the STATION, page 2's puppy asleep in its basket, page 5's children at the SHORTCUT sign (stopping just
  // above the "Infinitive phrase" pill that touches its bottom edge), and page 6's children running into the HALL in
  // the storm. Pages 3 and 4 are comparisons with loose figures below them, so they and the recap are text-only. The
  // Lesson Complete screen reuses 1.2.8's clipboard.
  '4-3-15': {
    pages: {
      PAGE001: { art: art4315('station', 372 / 130, 'A train pulling in at the station') },
      PAGE002: { art: art4315('puppy', 372 / 133, 'A puppy asleep in its basket') },
      PAGE005: { art: art4315('shortcut', 451 / 106, 'Two children walking past a SHORTCUT sign') },
      PAGE006: { art: art4315('storm', 457 / 115, 'Children running into the hall during a storm') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.3.14 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene runs between the pink intro box (or the title, on pages 3 and
  // 5) and the first card and is cut whole as a clean rounded rectangle with every edge kept (`--keep-edge
  // top,bottom,left,right --round 10`): page 1's dog with a red collar and the postman, page 2's blue wooden boat on
  // the lake, page 3's red kite above its five-step list, page 4's Nani singing by the hammock, and page 5's fishermen
  // hauling the net. Page 6 has only a loose old man beside its cards, so that page and the recap are text-only. The
  // Lesson Complete screen reuses 1.2.8's clipboard.
  '4-3-14': {
    pages: {
      PAGE001: { art: art4314('postman', 372 / 132, 'A big brown dog with a red collar barking at the postman') },
      PAGE002: { art: art4314('boat', 372 / 124, 'A small wooden boat painted blue on a lake') },
      PAGE003: { art: art4314('kite', 370 / 105, 'A huge red kite with a long tail') },
      PAGE004: { art: art4314('hammock', 372 / 130, 'Nani singing to a baby in a hammock') },
      PAGE005: { art: art4314('net', 442 / 141, 'Fishermen pulling a heavy net full of fish') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.3.13 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene runs between the pink intro box (or the title, on pages 3 and
  // 5) and the first card and is cut whole as a clean rounded rectangle with every edge kept (`--keep-edge
  // top,bottom,left,right --round 10`): page 1's ball splashing into the pond, page 2's BAKERY opposite the TEMPLE,
  // page 3's tea stop on the hill path, page 4's DEPTH 3 m pool, page 5's 2 YEARS OLDER / 1 km SHORTER signs, and page
  // 6's hikers below the summit. Page 6's summit flag rises into its pink intro box, so that crop starts just below
  // the box and trims the flag's tip; its loose fuel gauge is left out. The recap is text-only. The Lesson Complete
  // screen reuses 1.2.8's clipboard.
  '4-3-13': {
    pages: {
      PAGE001: { art: art4313('pond', 373 / 133, 'A football splashing down in the middle of a pond') },
      PAGE002: { art: art4313('bakery', 371 / 125, 'A bakery across the road from a temple') },
      PAGE003: { art: art4313('hill', 369 / 210, 'A boy having tea halfway up a hill path') },
      PAGE004: { art: art4313('pool', 371 / 133, 'A swimming pool with a DEPTH 3 m sign') },
      PAGE005: { art: art4313('road', 454 / 136, 'Kiran with a 2 YEARS OLDER sign beside a new road marked 1 km SHORTER') },
      PAGE006: { art: art4313('summit', 457 / 106, 'Hikers near the top of a hill as rain clouds gather') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.3.12 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene runs between the pink intro box and the first card and is cut
  // whole as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`): page 1's
  // bookshelf with the DINOSAURS book, page 2's trophy on a pile of books, page 3's TOYS box and scooter (its two
  // thought bubbles kept inside the scene), and page 4's Grandpa feeding the pigeons. Pages 5 and 6 have only loose
  // figures (a falling bookshelf, the girl in the green sari), so they and the recap are text-only. The Lesson
  // Complete screen reuses 1.2.8's clipboard.
  '4-3-12': {
    pages: {
      PAGE001: { art: art4312('shelf', 373 / 126, 'A bookshelf with a book about dinosaurs') },
      PAGE002: { art: art4312('trophy', 371 / 126, 'A gold trophy on a pile of books') },
      PAGE003: { art: art4312('scooter', 370 / 121, 'Thought bubbles of a box of toys and a scooter') },
      PAGE004: { art: art4312('pigeons', 371 / 123, 'Grandpa feeding the pigeons in the evening') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.3.11 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene runs between the pink intro box (or the title, on pages 3 and
  // 5) and the first card and is cut whole as a clean rounded rectangle with every edge kept (`--keep-edge
  // top,bottom,left,right --round 10`): page 1's Priya cycling downhill, page 2's sunset over the camp, page 3's
  // Grandpa dozing with his newspaper, page 4's WORK DONE children, and page 5's Leela by the radio. Page 6 has small
  // loose pictures beside each of its two example cards, so that page and the recap are text-only. The Lesson Complete
  // screen reuses 1.2.8's clipboard.
  '4-3-11': {
    pages: {
      PAGE001: { art: art4311('cycle', 371 / 128, 'Priya cycling down a hill, her hair blowing in the wind') },
      PAGE002: { art: art4311('sunset', 370 / 127, 'The sun setting behind the hills over a tent') },
      PAGE003: { art: art4311('grandpa', 370 / 199, 'Grandpa dozing in his chair as his newspaper slides off') },
      PAGE004: { art: art4311('work', 371 / 128, 'Children cheering beside a WORK DONE sign') },
      PAGE005: { art: art4311('radio', 444 / 168, 'Leela listening to music beside a radio, her book closed') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.3.10 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Each scene runs between the pink intro box and the first card and is cut whole as a clean rounded rectangle
  // with every edge kept (`--keep-edge top,bottom,left,right --round 10`): page 1's Mr Joshi at the CORNER SHOP, page
  // 2's Hampi stone chariot, page 3's pilot uncle by a plane, and page 6's Nani with her flowers. The mockup's page 4
  // shows a puppy for a "Tiger, our new puppy" example, but the lesson's example is a retired doctor, so that page has
  // no picture. Page 5 is a comparison with loose figures inside it; it and the recap are text-only. The Lesson Complete
  // screen reuses 1.2.8's clipboard.
  '4-3-10': {
    pages: {
      PAGE001: { art: art4310('shop', 372 / 119, 'Mr Joshi outside the corner shop with a jar of sweets') },
      PAGE002: { art: art4310('hampi', 370 / 127, 'The old stone chariot at Hampi') },
      PAGE003: { art: art4310('pilot', 370 / 124, 'A smiling pilot in front of a plane') },
      PAGE006: { art: art4310('gardener', 455 / 133, 'A grandmother potting pink flowers') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.3.9 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's (its key takeaways don't; the lesson's are used). Each scene runs between
  // the pink intro box (or title) and the first card and is cut whole as a clean rounded rectangle with every edge
  // kept (`--keep-edge top,bottom,left,right --round 10`): page 1's boy by the window, page 2's woman selling flowers
  // at the gate, page 3's train crossing the bridge (page 3 has no intro box, so it starts below the title), page 4's
  // 1947 letter, and page 6's workers at lunch by the field. Page 5 is a comparison with loose figures inside it, so
  // that page and the recap are text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-3-9': {
    pages: {
      PAGE001: { art: art439('classmate', 371 / 129, 'A boy sitting by the classroom window') },
      PAGE002: { art: art439('flowers', 371 / 130, 'A woman selling flowers at a gate') },
      PAGE003: { art: art439('bridge', 368 / 203, 'A train crossing a bridge over a river') },
      PAGE004: { art: art439('letter', 370 / 130, 'An old letter dated 1947') },
      PAGE006: { art: art439('lunch', 454 / 119, 'Two workers eating lunch beside a field') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.3.8 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene runs between the pink intro box (or title) and the first card
  // and is cut whole as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round
  // 10`): page 1's tomato plants on the balcony, page 2's LEARN ENGLISH book and globe (starting below its two intro
  // boxes), page 3's Leela feeding the stray cats, page 4's paper boats, and page 5's boy waiting for the RESULTS. Page
  // 6 has loose figures beside its cards, so that page and the recap are text-only. The Lesson Complete screen reuses
  // 1.2.8's clipboard.
  '4-3-8': {
    pages: {
      PAGE001: { art: art438('tomatoes', 371 / 122, 'Tomato plants growing in pots on a balcony') },
      PAGE002: { art: art438('language', 367 / 108, 'A LEARN ENGLISH book beside a globe') },
      PAGE003: { art: art438('cats', 368 / 194, 'Leela feeding two stray cats') },
      PAGE004: { art: art438('boats', 372 / 148, 'A girl making paper boats') },
      PAGE005: { art: art438('results', 455 / 148, 'A boy waiting anxiously for the results') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.3.7 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene is cut whole as a clean rounded rectangle with every edge kept
  // (`--keep-edge top,bottom,left,right --round 10`): page 1's sailing-boat bubble (starting just below the intro
  // box's last line, which overlaps the scene), page 2's BAKERY, page 4's tent under the stars, and page 6's books by a
  // train window (drawn under page 6's examples in the mockup; shown above them here, like every page picture). Page 3's
  // intro box is empty and the MON calendar rises into it, so that crop starts at the calendar's top and stays inside
  // the pink box's width. Page 5 is a comparison with loose figures below it, so that page and the recap are
  // text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-3-7': {
    pages: {
      PAGE001: { art: art437('sail', 371 / 116, 'A boy dreaming of a sailing boat on the sea') },
      PAGE002: { art: art437('bakery', 367 / 126, 'A small bakery with bread in the window') },
      PAGE003: { art: art437('poster', 354 / 180, 'A poster being made, with a calendar showing Monday') },
      PAGE004: { art: art437('camp', 372 / 125, 'A tent and campfire under the stars') },
      PAGE006: { art: art437('train', 434 / 108, 'A girl reading by a train window beside a pile of books') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.3.6 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene runs between the pink intro box and the first card and is cut
  // whole as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`), signs
  // included: page 1's key beside the flowerpot, page 2's SCHOOL TRIP bus and FRI calendar, page 3's cheerful player,
  // page 4's HOTEL by the lake, page 5's house with its END OF THE LANE sign, and page 6's dog barking at night. Only
  // the recap is text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-3-6': {
    pages: {
      PAGE001: { art: art436('flowerpot', 371 / 125, 'A spare key beside a flowerpot') },
      PAGE002: { art: art436('trip', 367 / 131, 'A school trip bus and a calendar showing Friday') },
      PAGE003: { art: art436('mood', 368 / 134, 'A cheerful player after the match') },
      PAGE004: { art: art436('hotel', 371 / 134, 'A hotel beside a lake') },
      PAGE005: { art: art436('lane', 449 / 118, 'A house with an END OF THE LANE sign') },
      PAGE006: { art: art436('night', 436 / 122, 'A dog barking under the moon and stars') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.3.5 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene runs between the pink intro box and the first card and is cut
  // whole as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`): page 1's
  // bus climbing the hill, page 2's Meera doing a puzzle, page 4's speaker at a lectern (his "!!!" pokes out of the
  // scene, so the crop stops at its top edge), page 5's Ravi cycling to the ferry, and page 6's Tara and her brother
  // writing. Page 3's intro box is empty and the farm's silo rises into it, so that crop starts at the silo's top and
  // stays inside the pink box's width. Only the recap is text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-3-5': {
    pages: {
      PAGE001: { art: art435('bus', 371 / 130, 'An old bus climbing a hill road') },
      PAGE002: { art: art435('puzzle', 367 / 130, 'Meera finishing a jigsaw puzzle') },
      PAGE003: { art: art435('farm', 354 / 148, 'A farm with a red barn, a silo, a cow and a FARM sign') },
      PAGE004: { art: art435('speaker', 372 / 132, 'A speaker talking fast at a lectern') },
      PAGE005: { art: art435('ferry', 458 / 132, 'Ravi cycling towards a ferry at the jetty') },
      PAGE006: { art: art435('writing', 447 / 132, 'Tara writing neatly beside her brother') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.3.4 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene runs between the pink intro box and the first card and is cut
  // whole as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`): page 1's
  // old bucket of water, page 2's playful puppy, page 3's marked TEST, page 4's cricket bat, ball and stumps, and page
  // 5's boy with a present. Page 6's guava basket sits on its cards beside the sentences, so that page and the recap
  // are text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-3-4': {
    pages: {
      PAGE001: { art: art434('bucket', 371 / 127, 'An old metal bucket full of water') },
      PAGE002: { art: art434('puppy', 368 / 126, 'A happy, playful puppy') },
      PAGE003: { art: art434('test', 368 / 126, 'A test paper with ticks and an A') },
      PAGE004: { art: art434('cricket', 371 / 126, 'A cricket bat, ball and stumps') },
      PAGE005: { art: art434('presents', 456 / 124, 'A smiling boy holding a wrapped present') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.3.1 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Each scene runs between the pink intro box and the first card and is cut whole as a clean rounded rectangle
  // with every edge kept (`--keep-edge top,bottom,left,right --round 10`): page 1's sparrow on the sill, page 2's old
  // banyan tree, and page 3's kitten asleep in the laundry basket. From page 4 on the mockup follows a different draft:
  // its "the old house / head word" picture, its five-row list of phrase kinds and its phrase mind map don't match the
  // lesson's "very loudly", "extremely friendly / has been waiting" and its own list, so pages 4 to 7 are text-only.
  // The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-3-1': {
    pages: {
      PAGE001: { art: art431('sparrow', 369 / 128, 'A little brown sparrow on a window sill') },
      PAGE002: { art: art431('banyan', 370 / 129, 'An old banyan tree') },
      PAGE003: { art: art431('kitten', 370 / 129, 'A grey kitten asleep in a laundry basket') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.3.2 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's (the mockup's bells hang "by" the door and its lid "was missing"; the
  // pictures fit either). Each scene runs between the pink intro box and the first card and is cut whole as a clean
  // rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`): page 1's sewing machine,
  // page 2's wooden bookshelf, page 4's three brass bells, page 5's BISCUITS tin, and page 6's teacher before a
  // languages board. Page 3's intro box is empty and the cyclist's helmet rises into it, so that crop starts at the
  // helmet's top and stays inside the pink box's width (the pink fades into the sky). Only the recap is text-only. The
  // Lesson Complete screen reuses 1.2.8's clipboard.
  '4-3-2': {
    pages: {
      PAGE001: { art: art432('sewing', 369 / 129, 'An old sewing machine on a table') },
      PAGE002: { art: art432('bookshelf', 366 / 119, 'A large wooden bookshelf with books and a plant') },
      PAGE003: { art: art432('cyclist', 354 / 173, 'A cyclist in an orange helmet riding a bike') },
      PAGE004: { art: art432('bells', 369 / 128, 'Three small brass bells hanging from a wooden beam') },
      PAGE005: { art: art432('biscuits', 448 / 130, 'A red biscuit tin with its lid on') },
      PAGE006: { art: art432('teacher', 450 / 124, 'A teacher before a board listing English, Hindi, Bengali and Khasi') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.2.41 mockup (a 1536×1024 sheet of eight 384×512 screens, four per row; a plain white page). Its
  // sentences match the lesson's. Each scene runs between the pink intro box and the first card and is cut whole as a
  // clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`), bubbles, boards and
  // signs included: page 1's "Already fixed" board, page 2's boy at a rainy window thinking of an umbrella, page 3's
  // rich man before his mansion, page 4's CINEMA queue, page 5's BUS BREAKDOWN bus, page 6's rain-cloud bubble, and
  // page 7's calendar with a question mark. Only the recap is text-only. The Lesson Complete screen reuses 1.2.8's
  // clipboard.
  '4-2-41': {
    pages: {
      PAGE001: { art: art4241('fixed', 371 / 122, 'A board of slips already fixed: although … but, because … so, neither … or') },
      PAGE002: { art: art4241('umbrella', 366 / 131, 'A boy at a rainy window, thinking of an umbrella') },
      PAGE003: { art: art4241('rich', 366 / 131, 'A rich man in a suit standing before a mansion') },
      PAGE004: { art: art4241('cinema', 372 / 129, 'People queuing outside a cinema') },
      PAGE005: { art: art4241('breakdown', 370 / 118, 'A bus with a BUS BREAKDOWN sign') },
      PAGE006: { art: art4241('raincloud', 359 / 118, 'A thought bubble of a rain cloud') },
      PAGE007: { art: art4241('calendar', 373 / 120, 'A thought bubble of a calendar with a question mark') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.2.40 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene runs between the pink intro box and the first card and is cut
  // whole as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`): page 1's
  // ring on the beach, page 2's dark cave, and page 4's bus on the icy road (on pages 1 and 2 the intro box's last line
  // overlaps the scene's top, so those crops start just below it). Page 3's intro box is empty and THE PLAN easel rises
  // into it, so that crop starts at the easel's top and stays inside the pink box's width (the pink fades into the
  // scene). Pages 5 and 6 are mistake cards with loose figures beside them, so those pages and the recap are
  // text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-2-40': {
    pages: {
      PAGE001: { art: art4240('ring', 371 / 116, 'A ring lying on the sand of a beach') },
      PAGE002: { art: art4240('cave', 368 / 125, 'The dark entrance of a cave') },
      PAGE003: { art: art4240('plan', 356 / 191, 'An easel showing THE PLAN, with plan, try and it worked all ticked') },
      PAGE004: { art: art4240('icy', 371 / 128, 'A bus driving along an icy road') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.2.39 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene runs between the pink intro box and the first card and is cut
  // whole as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`), bubbles
  // and signs included: page 1's CHEMIST, page 2's BUS FULL bus, page 4's kite in the sky, and page 5's kite in a
  // thought bubble. Pages 3 and 6 are comparisons whose small pictures (the ill singer and the singer with his guitar;
  // the phone and letter, and THE DAY calendar) sit on the cards' tinted backgrounds and are clipped by the card edges,
  // so those pages and the recap are text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-2-39': {
    pages: {
      PAGE001: { art: art4239('chemist', 367 / 134, 'A chemist shop') },
      PAGE002: { art: art4239('bus', 365 / 137, 'A bus with a BUS FULL sign') },
      PAGE004: { art: art4239('kite', 369 / 126, 'A kite flying in the sky') },
      PAGE005: { art: art4239('kitebubble', 450 / 126, 'A boy thinking of a kite flying') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.2.38 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene runs between the pink intro box and the first card and is cut
  // whole as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`): page 1's
  // sweater thought bubble, page 2's Riya swimming beside a leaping dolphin, and page 4's IN CASE OF FIRE / USE THE
  // STAIRS sign. Pages 3, 5 and 6 are comparisons whose small pictures (the dancing boy and his father, the ambulance
  // and the girl on the phone, the ticket queues) sit on the cards' tinted backgrounds and are clipped by the card
  // edges, so those pages and the recap are text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-2-38': {
    pages: {
      PAGE001: { art: art4238('sweater', 374 / 143, 'A boy thinking of a warm sweater') },
      PAGE002: { art: art4238('dolphin', 369 / 153, 'Riya swimming beside a leaping dolphin') },
      PAGE004: { art: art4238('fire', 368 / 176, 'A sign: in case of fire, use the stairs') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.2.37 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene runs between the pink intro box and the first card and is cut
  // whole as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`): page 1's
  // guests arriving as the meal starts, page 2's alarm going off by the bed, page 3's farmer sowing as rain clouds come,
  // and page 4's MATCH CANCELLED board. Page 5's snowy house is overlapped at the bottom by the comparison's first
  // card, so that crop stops just above the card and is a wide strip. Page 6 is a mistake card with loose figures
  // beside it, so that page and the recap are text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-2-37': {
    pages: {
      PAGE001: { art: art4237('guests', 372 / 129, 'Guests arriving at the door as a meal is served') },
      PAGE002: { art: art4237('alarm', 369 / 141, 'A boy in bed closing his eyes as the alarm clock rings') },
      PAGE003: { art: art4237('farmer', 364 / 138, 'A farmer sowing seeds as rain starts to fall') },
      PAGE004: { art: art4237('match', 372 / 137, 'A MATCH CANCELLED board at a football ground') },
      PAGE005: { art: art4237('snow', 465 / 85, 'A house in the snow') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.2.36 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene runs between the pink intro box (or title) and the first card
  // and is cut whole as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round
  // 10`): page 1's lights going out over the sofa, page 2's BUS STOP with the bus pulling away, page 4's guests
  // leaving into the rain, and page 5's sparrow flying in at the window. Page 3's intro box is empty and the thought
  // bubble of her hanging up rises into it, so that crop starts at the bubble's top and stays inside the pink box's
  // width (the pink fades into the scene's sky). Page 6 is a mistake card with loose figures beside it, so that page
  // and the recap are text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-2-36': {
    pages: {
      PAGE001: { art: art4236('lights', 372 / 132, 'Two children on a sofa as the light above them goes out') },
      PAGE002: { art: art4236('bus', 363 / 131, 'A bus pulling away from the bus stop') },
      PAGE003: { art: art4236('phone', 352 / 208, 'A girl hanging up the phone, and the phone ringing again') },
      PAGE004: { art: art4236('rain', 369 / 134, 'Guests leaving through a door as rain starts to pour') },
      PAGE005: { art: art4236('sparrow', 465 / 147, 'Ravi opening a window as a sparrow flies in') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.2.35 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene runs between the pink intro box (or title) and the first card
  // and is cut whole as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round
  // 10`), bubbles and labels included: page 1's walking-not-waiting BUS bubble, page 2's Grandma cooking beside a
  // RESTAURANT, page 3's Nikhil reading a COMIC with the TV crossed out, page 4's juice ticked and fizzy drink crossed
  // out, and page 5's girl cycling with a crossed-out car bubble. Page 6 is a mistake card with loose figures beside
  // it, so that page and the recap are text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-2-35': {
    pages: {
      PAGE001: { art: art4235('walk', 367 / 143, 'A boy walking, ticked, and a bus stop crossed out') },
      PAGE002: { art: art4235('cook', 369 / 149, 'Grandma cooking at home beside a restaurant') },
      PAGE003: { art: art4235('comic', 370 / 198, 'Nikhil reading a comic, with the TV crossed out') },
      PAGE004: { art: art4235('juice', 371 / 146, 'A glass of juice ticked and a fizzy drink crossed out') },
      PAGE005: { art: art4235('cycle', 428 / 154, 'A girl cycling, with a car crossed out in a thought bubble') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.2.34 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene runs between the pink intro box (or title) and the first card
  // and is cut whole as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round
  // 10`), bubbles and labels included: page 1's STAY / GO signpost, page 2's TEA or COFFEE cups, page 3's DRIVE or
  // TRAIN thought bubbles, page 4's WIN or LOSE banner under a trophy, and page 5's sun-or-cloud bubbles. Page 6's
  // clipboard and rain cloud sit on its tinted cards and overlap the girl, so that page and the recap are text-only.
  // The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-2-34': {
    pages: {
      PAGE001: { art: art4234('staygo', 366 / 144, 'A signpost pointing two ways: stay or go') },
      PAGE002: { art: art4234('teacoffee', 367 / 156, 'A cup of tea or a cup of coffee') },
      PAGE003: { art: art4234('drivetrain', 363 / 212, 'Thought bubbles of a car or a train: drive or take the train') },
      PAGE004: { art: art4234('winlose', 364 / 155, 'A trophy over a win-or-lose banner at a sports ground') },
      PAGE005: { art: art4234('weather', 452 / 142, 'Thought bubbles of a sun or a cloud: sunny or cloudy') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.2.33 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Each scene runs between the pink intro box (or title) and the first card and is cut whole as a clean rounded
  // rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`): page 1's Tara at her easel with
  // POEMS, page 2's LIBRARY, page 3's players and coach with medals (the rays above them poke out of the scene, so the
  // crop stops at its top edge), and page 4's bike. Page 5's MATHS / SCIENCE / ENGLISH books picture the mockup's own
  // sentence, not the lesson's bread one, and page 6 is a mistake card with loose figures, so those pages and the
  // recap are text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-2-33': {
    pages: {
      PAGE001: { art: art4233('painter', 364 / 139, 'Tara at her easel with a paintbrush and a book of poems') },
      PAGE002: { art: art4233('library', 364 / 141, 'A boy giving a thumbs-up outside the new library') },
      PAGE003: { art: art4233('team', 366 / 150, 'Two players and their coach, all wearing medals, beside a trophy') },
      PAGE004: { art: art4233('bike', 372 / 139, 'A boy fixing a red bike') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.2.32 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene runs between the pink intro box and the first card and is cut
  // whole as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`), bubbles
  // included: page 1's crossed-out fridge and oven, page 2's puzzled Arun and Kavya, page 3's missing keys and wallet,
  // and page 5's KIOSK with crossed-out STAMPS and ENVELOPES. Page 6's two framed panels picture its two examples (the
  // old farmer with a book; a room with a thermometer). Page 4's cups sit inside speech-bubble cards that carry the
  // sentences, so that comparison and the recap are text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-2-32': {
    pages: {
      PAGE001: { art: art4232('kitchen', 369 / 156, 'A fridge and an oven, both crossed out as not working') },
      PAGE002: { art: art4232('answer', 369 / 163, 'Arun and Kavya puzzled, neither knowing the answer') },
      PAGE003: { art: art4232('keys', 368 / 147, 'A thought bubble of keys and a wallet, both crossed out as missing') },
      PAGE005: { art: art4232('kiosk', 458 / 146, 'A kiosk with stamps and envelopes both crossed out') },
    },
    exampleArt: {
      BLOCK007: [
        art4232('farmer', 184 / 105, 'An old farmer in a turban looking at a book'),
        art4232('room', 185 / 94, 'A room with a thermometer, a bed and a window'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.2.31 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene runs between the pink intro box and the first card and is cut
  // whole as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`), bubbles
  // included: page 1's IDLI or DOSA bubble, page 2's GATE and CANTEEN signs at the SCHOOL, page 3's KIRAN or TARA
  // bubble over the poem book, page 4's CALL or TEXT bubbles, page 5's closed SHOP with a beach-holiday bubble, and
  // page 6's TIDY YOUR ROOM or STAY HOME TONIGHT bubbles. On pages 4 and 6 the top bubbles poke above the scene, so
  // the crop stops at the scene's top edge and they run off it. The recap's boy stands beside its list, so the recap
  // is text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-2-31': {
    pages: {
      PAGE001: { art: art4231('breakfast', 366 / 159, 'A boy offering a choice of idli or dosa to a girl') },
      PAGE002: { art: art4231('meet', 370 / 160, 'Signs at the school pointing to the gate and the canteen') },
      PAGE003: { art: art4231('poem', 368 / 159, 'A boy and a girl wondering whether Kiran or Tara will read the poem') },
      PAGE004: { art: art4231('calltext', 370 / 155, 'A boy pointing at a choice between a call and a text message') },
      PAGE005: { art: art4231('shop', 448 / 148, 'A closed shop, the girl imagining the owner on a beach holiday') },
      PAGE006: { art: art4231('warning', 442 / 143, 'A mother warning a boy: tidy your room or stay home tonight') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.2.30 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene runs between the pink intro box (or title) and the first card
  // and is cut whole as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round
  // 10`), labels included: page 1's Kavya playing the sitar, page 2's sacks of RICE and WHEAT, page 3's MOVIE theatre,
  // page 4's raincoat with its "Light / Waterproof" label, and page 5's Grandpa cooking and cleaning. Page 6 is a
  // mistake card with loose figures beside it, so that page and the recap are text-only. The Lesson Complete screen
  // reuses 1.2.8's clipboard.
  '4-2-30': {
    pages: {
      PAGE001: { art: art4230('sitar', 367 / 151, 'A girl playing the sitar between a boy and a girl') },
      PAGE002: { art: art4230('crops', 369 / 142, 'A boy and a girl beside sacks of rice and wheat in a valley') },
      PAGE003: { art: art4230('movie', 364 / 198, 'A boy and a girl outside a movie theatre') },
      PAGE004: { art: art4230('raincoat', 368 / 149, 'A yellow raincoat labelled light and waterproof') },
      PAGE005: { art: art4230('grandpa', 461 / 164, 'Grandpa cooking at the stove and wiping the counter') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.2.29 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene is cut whole as a clean rounded rectangle with every edge kept
  // (`--keep-edge top,bottom,left,right --round 10`): page 1's boy and girl by the lake, page 3's family enjoying the
  // show (the mockup's strip under the not-only card; the map-and-guidebook drawing beside the first card is a loose
  // figure, so it is left out), and page 4's board reading "neither … nor / either … or". Page 2 is a list, and pages
  // 5 and 6 are mistake cards with loose figures beside them, so those pages and the recap are text-only. The Lesson
  // Complete screen reuses 1.2.8's clipboard.
  '4-2-29': {
    pages: {
      PAGE001: { art: art4229('lake', 368 / 144, 'A boy and a girl beside a lake') },
      PAGE003: { art: art4229('show', 365 / 97, 'Children and their parents clapping happily at a show') },
      PAGE004: { art: art4229('board', 366 / 144, 'A boy pointing at a board that pairs neither with nor and either with or') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.2.28 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene runs between the pink intro box (or title) and the first card
  // and is cut whole as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round
  // 10`), bubbles included: page 1's PARADE TODAY in the rain, page 2's girl painting at the easel, page 3's bus pulling
  // away from the BUS STOP, and page 5's boy imagining Grandpa as a LOTTERY WINNER (a thought bubble). Both comparison
  // pages have a framed picture per card: page 4's closed SHOP (with the boy, then the girl; each cut where its card
  // begins) and page 6's children by a fire in the snow and swimming in cold water. The recap's boy stands beside its
  // list, so the recap is text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-2-28': {
    pages: {
      PAGE001: { art: art4228('parade', 363 / 162, 'A boy and a girl watching a parade in the rain under a Parade Today banner') },
      PAGE002: { art: art4228('painting', 367 / 147, 'A girl painting a landscape at an easel beside a boy') },
      PAGE003: { art: art4228('bus', 357 / 208, 'A boy and a girl at a bus stop as the bus drives away') },
      PAGE005: { art: art4228('lottery', 456 / 175, 'A boy imagining Grandpa holding a Lottery Winner sign') },
    },
    comparisonArt: {
      BLOCK005: [
        art4228('maybe', 171 / 108, 'A boy outside a shop with a Closed sign'),
        art4228('fact', 172 / 108, 'A girl outside a shop with a Closed sign'),
      ],
      BLOCK007: [
        art4228('fire', 202 / 105, 'Two children in woolly hats warming up by a fire in the snow'),
        art4228('swim', 207 / 105, 'Two children in goggles swimming in cold water'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.2.27 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene runs between the pink intro box (or title) and the first card
  // and is cut whole as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round
  // 10`), bubbles included: page 1's boy and girl in a bedroom at night, page 2's dog on a lead by the PARK sign,
  // page 3's car with a "LEAVE BY 7:00 AM" sign over the road, page 4's sunset, and page 5's puppy asleep (a "zzz"
  // bubble) in the moving car. Page 6's comparison cards each show the baby on the card's own tint (no frame), so each
  // panel is cut as a rounded rectangle of that tint between the heading and the sentence. The recap's boy stands
  // beside its list, so the recap is text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-2-27': {
    pages: {
      PAGE001: { art: art4227('late', 365 / 157, 'A boy and a girl in a bedroom at night, the moon outside') },
      PAGE002: { art: art4227('park', 367 / 155, 'A dog on a lead by a park sign saying dogs are allowed on a lead') },
      PAGE003: { art: art4227('traffic', 370 / 211, 'A boy driving with a girl beside him, a Leave by 7:00 AM sign over the road') },
      PAGE004: { art: art4227('sunset', 367 / 156, 'A boy and a girl watching a sunset over the hills') },
      PAGE005: { art: art4227('puppy', 453 / 170, 'A puppy asleep on the back seat of a moving car') },
    },
    comparisonArt: {
      BLOCK007: [
        art4227('long', 210 / 108, 'A baby smiling happily as music plays'),
        art4227('soon', 210 / 108, 'A baby starting to smile as the music begins'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.2.26 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene runs between the pink intro box (or title) and the first card
  // and is cut whole as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round
  // 10`): page 1's boy lending his bike, page 2's SCHOOL TRIP van, page 3's tent by the lake, page 4's boy watering a
  // flowering plant, page 5's stacked chairs in the SCHOOL HALL, and page 6's ONLINE SHOP delivery. The recap's boy
  // stands beside its list, so the recap is text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-2-26': {
    pages: {
      PAGE001: { art: art4226('bike', 358 / 137, 'A boy offering to lend his red bike to a girl') },
      PAGE002: { art: art4226('trip', 360 / 136, 'A boy and a girl beside a yellow School Trip van') },
      PAGE003: { art: art4226('camping', 359 / 201, 'A boy and a girl by a tent at the lake') },
      PAGE004: { art: art4226('plant', 360 / 143, 'A boy watering a flowering plant beside a girl') },
      PAGE005: { art: art4226('hall', 442 / 165, 'A boy and a girl in the school hall beside stacked chairs') },
      PAGE006: { art: art4226('shop', 441 / 119, 'A delivery man with a box outside an Online Shop, a boy pointing') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.2.25 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene runs between the pink intro box (or title) and the first card
  // and is cut whole as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round
  // 10`): page 1's ROAD CLOSED barrier, page 2's letter from the SCHOOL, page 3's EXIT sign, page 4's numbered seats,
  // and page 5's MEETING RESCHEDULED board. Page 6's comparison cards each show their figures on the card's own tint
  // (no frame), so each panel is cut as a rounded rectangle of that tint between the heading and the sentence. The
  // recap's boy stands beside its list, so the recap is text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-2-25': {
    pages: {
      PAGE001: { art: art4225('road', 365 / 148, 'A boy and a girl by a Road Closed barrier with a traffic cone') },
      PAGE002: { art: art4225('letters', 362 / 139, 'A boy handing a girl a letter from the school') },
      PAGE003: { art: art4225('exit', 365 / 205, 'A boy pointing at an Exit sign as visitors walk through the door') },
      PAGE004: { art: art4225('seats', 365 / 140, 'A boy and a girl by theatre seats numbered A1, A2 and A3') },
      PAGE005: { art: art4225('meeting', 443 / 160, 'A boy and a girl by a Meeting Rescheduled board with a calendar') },
    },
    comparisonArt: {
      BLOCK007: [
        art4225('clause', 232 / 100, 'A boy speaking slowly to a group of children'),
        art4225('verb', 212 / 100, 'A girl beside a pile of books'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.2.24 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Each scene runs between the pink intro box (or title) and the first card and is cut whole as a clean
  // rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`): page 1's boy and girl by
  // a screen with a megaphone, page 2's Dad fixing a lock on the gate with a goat behind it, page 3's girl with
  // "Exam Fri 10am" written on her hand, and page 5's boy and girl with popcorn in the CINEMA. The mockup's page 4 is
  // a modal table beside a loose figure (and a different sentence), and its page 6 panels show studying where the
  // lesson compares catching the bus, so those pages and the recap are text-only. The Lesson Complete screen reuses
  // 1.2.8's clipboard.
  '4-2-24': {
    pages: {
      PAGE001: { art: art4224('speak', 366 / 142, 'A boy and a girl in a hall, a megaphone on the screen behind them') },
      PAGE002: { art: art4224('gate', 364 / 158, 'A father fixing a lock on a gate, a goat behind it') },
      PAGE003: { art: art4224('hand', 363 / 210, 'A girl with the exam date written on her hand') },
      PAGE005: { art: art4224('cinema', 442 / 172, 'A boy and a girl with popcorn in a cinema') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.2.23 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene runs between the pink intro box (or title) and the first card
  // and is cut whole as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round
  // 10`), bubbles included: page 1's boy wondering about the MUSEUM, page 2's Nisha wondering about the parcel, page 3's
  // kitchen with a repainting thought bubble, page 4's SHOP DELIVERY van, page 5's BUS TIMETABLE (its picture joins the
  // Key Takeaway after the mistake card), and page 6's "MATCH TODAY?" stadium. The recap's boy stands beside its list,
  // so the recap is text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-2-23': {
    pages: {
      PAGE001: { art: art4223('museum', 365 / 127, 'A boy wondering whether the museum is open, a girl beside him') },
      PAGE002: { art: art4223('parcel', 365 / 127, 'A girl at her laptop wondering about a parcel') },
      PAGE003: { art: art4223('kitchen', 368 / 212, 'A boy and a girl in the kitchen, thinking about pink paint') },
      PAGE004: { art: art4223('delivery', 366 / 156, 'A boy talking to a delivery man by a Shop Delivery van') },
      PAGE005: { art: art4223('bus', 460 / 160, 'A boy pointing at a bus timetable as a bus arrives') },
      PAGE006: { art: art4223('match', 455 / 122, 'A boy and a girl by a stadium with a Match Today? sign in the rain') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.2.22 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene runs between the pink intro box and the first card and is cut
  // whole as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`): page 1's
  // boy and girl by the wet purple painting, page 2's guests leaving as the table waits, page 3's puppy asleep in its
  // basket, page 4's girl signing the FORM at the OFFICE, page 5's waiter bringing dessert, and page 6's ferry in the
  // rain. The recap's boy stands beside its list, so the recap is text-only. The Lesson Complete screen reuses 1.2.8's
  // clipboard.
  '4-2-22': {
    pages: {
      PAGE001: { art: art4222('paint', 365 / 157, 'A boy and a girl beside a freshly painted purple canvas on an easel') },
      PAGE002: { art: art4222('guests', 364 / 159, 'Guests leaving through the door while a boy and a girl wait at the table') },
      PAGE003: { art: art4222('puppy', 360 / 207, 'A puppy asleep in its basket between a boy and a girl') },
      PAGE004: { art: art4222('office', 361 / 139, 'A girl signing a form at an office counter beside a boy') },
      PAGE005: { art: art4222('dessert', 453 / 158, 'A waiter bringing a slice of cake to a boy and a girl at a table') },
      PAGE006: { art: art4222('ferry', 444 / 126, 'A boy and a girl watching a ferry in the rain') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.2.21 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene runs between the pink intro box and the first card and is cut
  // whole as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`), bubbles
  // included: page 1's children rushing out of SCHOOL at the bell, page 2's Dad phoning about the leak, page 3's boy
  // opening the tin as the cat appears, and page 5's baby asleep (a "zzz" bubble) in the car. Page 4's comparison
  // cards each show the girl on the card's own tint (no frame), so each panel is cut as a rounded rectangle of that
  // tint between the heading and the sentence. Page 6's example card sits inside its airport scene, and stopping short
  // of it would cut the Arrivals sign mid-word, so that page and the recap are text-only. The Lesson Complete screen
  // reuses 1.2.8's clipboard.
  '4-2-21': {
    pages: {
      PAGE001: { art: art4221('bell', 365 / 159, 'Children rushing out of school as the bell rings') },
      PAGE002: { art: art4221('plumber', 361 / 161, 'A father on the phone beside a leaking pipe under the sink') },
      PAGE003: { art: art4221('cat', 359 / 209, 'A boy opening a tin of fish as a cat appears') },
      PAGE005: { art: art4221('car', 436 / 181, 'A mother driving while a baby sleeps in a car seat') },
    },
    comparisonArt: {
      BLOCK005: [
        art4221('when', 170 / 112, 'A girl writing in her notebook'),
        art4221('soon', 170 / 112, 'A girl raising her fist, excited'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.2.20 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene runs between the pink intro box and the first card and is cut
  // whole as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`), bubbles
  // included: page 1's boy and girl by the STATION, page 2's crowd cheering as the captain walks out, page 3's Grandpa
  // napping (a "zzz" bubble) as the parcel arrives, page 4's leaking roof in the rain, and page 6's "Come Anytime!"
  // sign. Page 5's comparison cards each show the boy with Nani and her kheer on the card's own tint (no frame), so
  // each panel is cut as a rounded rectangle of that tint between the heading and the sentence. The recap's boy
  // stands beside its list, so the recap is text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-2-20': {
    pages: {
      PAGE001: { art: art4220('station', 360 / 141, 'A boy with a phone and a girl outside a railway station') },
      PAGE002: { art: art4220('captain', 359 / 156, 'A crowd cheering as a cricket captain walks out') },
      PAGE003: { art: art4220('parcel', 359 / 206, 'Grandpa napping on the sofa as a delivery man arrives with a parcel') },
      PAGE004: { art: art4220('roof', 360 / 165, 'A boy and a girl watching rain drip from a leaking roof into a bucket') },
      PAGE006: { art: art4220('anytime', 445 / 150, 'A boy and a girl beside a Come Anytime! sign') },
    },
    comparisonArt: {
      BLOCK006: [
        art4220('once', 210 / 94, 'A boy with Nani as she serves kheer'),
        art4220('every', 208 / 94, 'A boy with Nani as she stirs a bowl of kheer'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.2.19 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene runs between the pink intro box and the first card and is cut
  // whole as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`), bubbles
  // included: page 1's boy stirring the milk, page 2's children sheltering under the bridge in the rain, page 3's
  // waiting room under a "Now Serving A-102" sign, page 4's girl singing the baby to sleep, page 5's boy getting the
  // joke (a light-bulb thought bubble) as Ravi explains, and page 6's badminton at sunset. The recap's boy stands
  // beside its list, so the recap is text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-2-19': {
    pages: {
      PAGE001: { art: art4219('milk', 365 / 146, 'A boy stirring a pot of milk on the stove beside a girl') },
      PAGE002: { art: art4219('bridge', 358 / 152, 'A boy and a girl sheltering under a bridge in the rain') },
      PAGE003: { art: art4219('waiting', 361 / 206, 'A boy and a girl in a waiting room under a Now Serving A-102 sign') },
      PAGE004: { art: art4219('baby', 359 / 156, 'A girl singing to a baby who has fallen asleep') },
      PAGE005: { art: art4219('joke', 443 / 167, 'A boy with a light-bulb idea as his friend Ravi explains a joke') },
      PAGE006: { art: art4219('badminton', 442 / 118, 'A boy and a girl playing badminton at sunset') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.2.18 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene runs between the pink intro box and the first card and is cut
  // whole as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`): page 1's
  // boy and girl rinsing spinach, page 2's boy by the geyser as the girl leaves, page 3's girl lighting diyas as the
  // guests arrive, page 4's rain giving way to a sunny walk, and page 5's Leela finishing her homework, then watching
  // TV. Page 6's mockup rows each show Ravi eating and Ravi leaving; each comparison item takes the panel for the action
  // that came first (eating for "Ate first", leaving for "Left first"). The recap's boy stands beside its list, so the
  // recap is text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-2-18': {
    pages: {
      PAGE001: { art: art4218('spinach', 358 / 141, 'A boy and a girl rinsing spinach in a colander at the kitchen sink') },
      PAGE002: { art: art4218('geyser', 354 / 151, 'A boy pointing at a geyser as a girl with a backpack leaves the house') },
      PAGE003: { art: art4218('diyas', 360 / 203, 'A girl lighting diyas as guests arrive at the door') },
      PAGE004: { art: art4218('walk', 349 / 154, 'Rain clouds, then a boy and a girl walking in the sunshine') },
      PAGE005: { art: art4218('homework', 439 / 138, 'A girl finishing her homework, then watching TV') },
    },
    comparisonArt: {
      BLOCK007: [
        art4218('ate', 108 / 92, 'A boy eating a burger'),
        art4218('left', 103 / 92, 'A boy with a backpack walking out of the door'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.2.17 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene runs between the pink intro box and the first card and is cut
  // whole as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`): page 1's
  // boy and girl outside the AUDITORIUM, page 2's children heading home at sunset, page 3's girl holding the keys,
  // page 4's phone ringing as the boy leaves, page 5's audience as the curtain rises, and page 6's framed panels for its
  // two manner examples (the girl folding paper; the coach pointing). The recap's boy stands beside its list, so the
  // recap is text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-2-17': {
    pages: {
      PAGE001: { art: art4217('hall', 366 / 159, 'A boy and a girl outside a full auditorium, people standing outside') },
      PAGE002: { art: art4217('dark', 366 / 158, 'A boy and a girl walking home at sunset') },
      PAGE003: { art: art4217('keys', 355 / 203, 'A girl holding up a set of keys beside a smiling boy') },
      PAGE004: { art: art4217('phone', 362 / 140, 'A phone ringing on a table as a boy with a backpack walks out') },
      PAGE005: { art: art4217('curtain', 449 / 183, 'A boy and a girl in a theatre as the curtain rises') },
    },
    exampleArt: {
      BLOCK007: [
        art4217('fold', 189 / 98, 'A girl folding a sheet of paper'),
        art4217('coach', 195 / 103, 'A coach pointing as he gives a boy instructions'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.2.16 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each picture is cut whole as a clean rounded rectangle with every edge
  // kept (`--keep-edge top,bottom,left,right --round 10`), bubbles included: page 1's boy and girl by the goldfish bowl,
  // page 2's children outside the STATION, page 3's birthday party with a thought bubble of a film, page 4's boy by the
  // house with a bubble of himself at "Age: 5", page 5's Arjun and his friend with a "Last Meeting" calendar bubble
  // (which pokes above the scene, so the crop stops at the scene's top edge and the bubble runs off it), and page 6's
  // framed panels for its comparison (three children ready to walk; a boy whose bus never came). The recap is
  // text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-2-16': {
    pages: {
      PAGE001: { art: art4216('goldfish', 355 / 141, 'A boy and a girl beside a goldfish bowl') },
      PAGE002: { art: art4216('station', 349 / 141, 'A boy and a girl with snacks outside a station') },
      PAGE003: { art: art4216('birthday', 360 / 204, 'A girl at her birthday party thinking of a film, with a cake and presents') },
      PAGE004: { art: art4216('house', 352 / 136, 'A boy by his house, remembering himself at age five') },
      PAGE005: { art: art4216('met', 430 / 145, 'Two boys meeting again, thinking of the last time they met') },
    },
    comparisonArt: {
      BLOCK007: [
        art4216('walk', 201 / 94, 'Three children happy to walk together'),
        art4216('bus', 199 / 94, 'A boy in the rain beside a crossed-out bus'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.2.15 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Each scene is cut whole as a clean rounded rectangle with every edge kept
  // (`--keep-edge top,bottom,left,right --round 10`): page 1's boy and girl outside the CHEMIST, page 2's boy flying a
  // kite (below the rule box), and page 3's girl mixing blue and yellow paint to make green. The mockup's page 4 shows
  // watering a plant where the lesson has the pool and the cap, and pages 5 and 6 have only figures beside their
  // cards, so those pages and the recap are text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-2-15': {
    pages: {
      PAGE001: { art: art4215('chemist', 358 / 155, 'A boy and a girl outside a chemist shop') },
      PAGE002: { art: art4215('kite', 354 / 101, 'A boy flying a colourful kite in the park') },
      PAGE003: { art: art4215('paint', 357 / 156, 'A girl mixing blue and yellow paint to make green') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.2.14 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Each picture is cut whole as a clean rounded rectangle with every edge kept
  // (`--keep-edge top,bottom,left,right --round 10`): page 2's Ravi painting the gate green, page 3's boy changing the
  // bulb on a ladder, page 4's girl with her Maths book and boy with his History book, page 5's framed panels for its
  // comparison (Dad cooking while the girls lay the table; Dad with rice beside rotis), and page 6's cups of coffee and
  // tea. The mockup's page 1 shows the boy on the phone where the lesson has Mum, so that page and the recap are
  // text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-2-14': {
    pages: {
      PAGE002: { art: art4214('gate', 350 / 149, 'A boy in a yellow cap painting a gate green') },
      PAGE003: { art: art4214('ladder', 348 / 199, 'A boy on a ladder changing a light bulb, a friend giving a thumbs up') },
      PAGE004: { art: art4214('books', 355 / 160, 'A girl holding a Maths book and a boy holding a History book') },
      PAGE006: { art: art4214('drinks', 412 / 104, 'A cup of coffee and a cup of tea side by side') },
    },
    comparisonArt: {
      BLOCK006: [
        art4214('cooking', 217 / 101, 'Dad cooking while two girls lay the table'),
        art4214('rice', 217 / 88, 'Dad with a bowl of rice beside a plate of rotis'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.2.13 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene sits above the first card and is cut whole as a clean rounded
  // rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`): page 1's boy and girl at the busy
  // night market under a 12:00 AM clock, page 2's Kiran with a cold walking to school, page 3's boy and girl by the
  // FERRY DEPARTED sign, and page 5's Grandpa cycling past an "Age: 90" sign. Page 4's Tara drawings sit on its
  // comparison cards and page 6's rain panels inside its mistake cards, so those pages and the recap are text-only.
  // The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-2-13': {
    pages: {
      PAGE001: { art: art4213('midnight', 353 / 151, 'A boy and a girl at a busy night market, a clock showing midnight') },
      PAGE002: { art: art4213('cold', 357 / 151, 'A boy with a cold and a scarf, walking to school with a tissue') },
      PAGE003: { art: art4213('ferry', 354 / 202, 'A boy and a girl at the jetty, looking at a Ferry Departed sign') },
      PAGE005: { art: art4213('cycling', 440 / 137, 'An old grandfather cycling to the farm past an Age: 90 sign') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.2.12 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene runs between the pink intro box and the first card and is cut
  // whole as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`): page 1's
  // boy and girl by the TINY SHOP, page 2's two children enjoying the trip in the rain, page 3's Nani walking to the
  // market, page 4's Dad with his cup of strong tea, and page 5's boy and girl laughing in the cinema. Page 6's boy
  // stands beside the mistake cards, so that page and the recap are text-only. The Lesson Complete screen reuses
  // 1.2.8's clipboard.
  '4-2-12': {
    pages: {
      PAGE001: { art: art4212('shop', 358 / 138, 'A boy and a girl outside a tiny shop full of goods') },
      PAGE002: { art: art4212('rain', 357 / 148, 'Two children in raincoats, smiling on a trip in the rain') },
      PAGE003: { art: art4212('nani', 359 / 145, 'An elderly grandmother walking through the market with a stick') },
      PAGE004: { art: art4212('tea', 357 / 149, 'A smiling father drinking a cup of tea between two children') },
      PAGE005: { art: art4212('film', 437 / 128, 'A boy and a girl laughing in a cinema, with popcorn') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.2.11 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene runs between the pink intro box and the first card and is cut
  // whole as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`): page 1's
  // boy and the baby crying by the cot, page 2's Kabir in gloves by the hot handles, page 3's girl by the flooded
  // river and the FERRY SERVICE STOPPED sign, and page 4's boy and girl with their speech bubbles ("Why are you
  // late?" / "Because the bus broke down."), kept whole. Page 5's umbrella boy and page 6's boy thinking of the bike
  // stand beside their cards, so those pages and the recap are text-only. The Lesson Complete screen reuses 1.2.8's
  // clipboard.
  '4-2-11': {
    pages: {
      PAGE001: { art: art4211('baby', 357 / 137, 'A boy pointing at a baby crying by a cot, her teddy on the floor') },
      PAGE002: { art: art4211('gloves', 355 / 139, 'A boy in blue gloves beside a steaming hot handle') },
      PAGE003: { art: art4211('ferry', 360 / 147, 'A girl by a flooded river with a Ferry Service Stopped sign') },
      PAGE004: { art: art4211('late', 362 / 176, 'A boy asks a girl why she is late, and she says the bus broke down') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.2.10 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each picture is cut whole as a clean rounded rectangle with every edge
  // kept (`--keep-edge top,bottom,left,right --round 10`): page 1's boy and girl with a thought bubble of the game
  // (bubble kept), page 3's framed panels for its two examples (a boy running in the rain for "Unless you hurry", a
  // girl shivering in the cold hall for "Although the hall was cold"), and page 4's boy pointing at the ESCALATOR OUT
  // OF SERVICE sign. Page 2 is a list with icons, and page 5's and page 6's figures stand beside their cards, so those
  // pages and the recap are text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-2-10': {
    pages: {
      PAGE001: { art: art4210('game', 356 / 120, 'A boy and a girl thinking about a football game') },
      PAGE004: { art: art4210('escalator', 356 / 128, 'A boy pointing at a stopped escalator with an Out of Service sign') },
    },
    exampleArt: {
      BLOCK004: [
        art4210('hurry', 190 / 105, 'A boy in a yellow raincoat running through the rain'),
        art4210('cold', 190 / 116, 'A girl shivering in a cold hall with rows of seats'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.2.9 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene runs between the pink intro box and the first card and is cut
  // whole as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`): page 1's
  // children puzzled by the jigsaw, page 2's young Arjun at the chessboard by an "Age: 7" sign, page 4's crowded
  // shop with its "Crowded but Quick Service!" sign, page 5's girl with her first, perfect biryani, and page 6's car
  // racing on past the icy-road sign. Page 3's flat and family drawings sit on its comparison cards, so that page and
  // the recap are text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-2-9': {
    pages: {
      PAGE001: { art: art429('puzzle', 360 / 143, 'A boy and a girl puzzled by a colourful jigsaw') },
      PAGE002: { art: art429('chess', 357 / 143, 'A young boy playing chess beside a sign reading Age: 7') },
      PAGE004: { art: art429('shop', 363 / 143, 'A busy shop counter, with a sign saying it was crowded but the service was quick') },
      PAGE005: { art: art429('biryani', 442 / 170, 'A girl proudly holding a plate of biryani while a boy gives a thumbs up') },
      PAGE006: { art: art429('icy', 426 / 117, 'A red car driving on a snowy road past a slippery-road sign') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.2.8 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Page 1's girl with ripe mangoes and a glass of lassi, page 2's ROAD
  // BLOCKED sign and the bus on its detour, page 3's boy soaked in the rain, and page 5's feverish Leela in bed with
  // her thought bubble of the school play (bubble kept) are scenes, cut whole as clean rounded rectangles with every
  // edge kept (`--keep-edge top,bottom,left,right --round 10`). Page 4's girl and boy stand on the page either side of
  // the dark-room → lit-lamp panels and are cut as one figure (`--page white`); the screen's edge trims the girl's
  // hair and the boy's backpack in a straight line. Page 6's children and speech bubble sit on a soft pink wash with
  // no frame, so that page and the recap are text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-2-8': {
    pages: {
      PAGE001: { art: art428('lassi', 358 / 146, 'A girl pointing at ripe mangoes and a glass of mango lassi') },
      PAGE002: { art: art428('detour', 356 / 139, 'A Road Blocked sign, and a bus taking a winding detour') },
      PAGE003: { art: art428('umbrella', 355 / 189, 'A boy without an umbrella, soaked in heavy rain') },
      PAGE004: { art: art428('lamps', 370 / 118, 'A girl and a boy beside a dark room, then the same room with its lamp lit') },
      PAGE005: { art: art428('fever', 446 / 159, 'A girl in bed with a fever, thinking of the school play she is missing') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.2.7 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene sits above the first card and is cut whole as a clean rounded
  // rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`): page 1's boy and the farmer under
  // the rain cloud, page 2's two travellers resting with their bags, page 3's Grandpa reading an old letter in his
  // study, and page 4's girl by the silent lake as birds fly south. Page 5's boy stands beside the mistake cards, and
  // page 6's two children and their speech bubble sit on the bare page between cards, with no frame to crop to, so
  // those pages and the recap are text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-2-7': {
    pages: {
      PAGE001: { art: art427('farmer', 358 / 132, 'A boy talking to a happy farmer in a green field under a rain cloud') },
      PAGE002: { art: art427('travellers', 357 / 135, 'A boy and a girl resting on a rock with their backpacks') },
      PAGE003: { art: art427('letters', 359 / 194, 'Grandpa reading an old letter to his grandson in a study') },
      PAGE004: { art: art427('lake', 357 / 151, 'A girl by a still lake at sunset, with birds flying away') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.2.6 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Each scene is cut whole as a clean rounded rectangle with every edge kept
  // (`--keep-edge top,bottom,left,right --round 10`), thought bubbles included: page 1's boy thinking of a crossed-out
  // film, page 2's kiosk with its Stamps ✗ Envelopes ✗ board, and page 3's Meena thinking of a crossed-out call and a
  // message. Page 3's phone bubble pokes above the scene, so the crop stops at the scene's top edge and the bubble
  // runs off it (cutting from the page instead leaks into the bubble through a gap in its outline). Page 4's boy
  // stands beside the rule card, the mockup's page 5 pictures another sentence (a library and archives where the
  // lesson has the tap and the pipe), and page 6 is two comparison cards, so those pages and the recap are text-only.
  // The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-2-6': {
    pages: {
      PAGE001: { art: art426('film', 358 / 138, 'A boy thinking of a film clapperboard crossed out in red') },
      PAGE002: { art: art426('kiosk', 360 / 128, 'A man at a kiosk beside a board with stamps and envelopes crossed out') },
      PAGE003: { art: art426('meena', 366 / 169, 'A worried girl thinking of a crossed-out phone call and a message') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.2.5 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Each scene runs between the pink intro box and the first card and is cut whole as a clean rounded rectangle
  // with every edge kept (`--keep-edge top,bottom,left,right --round 10`), speech bubbles included: page 1's boy and
  // girl with mango and litchi juice ("Would you like mango or litchi juice?"), page 2's ferry OR bus, and page 3's
  // girl choosing a paint colour ("Shall we paint the wall yellow, green or pale blue?"). The mockup's pages 4 to 6
  // picture other sentences than the lesson's (a "Submit by 5 PM!" sign where it has the railing; a homework bubble
  // where it has vegetables and dessert; a boy where it has Grandma), so those pages and the recap are text-only.
  // The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-2-5': {
    pages: {
      PAGE001: { art: art425('juice', 360 / 157, 'A boy asking a girl if she would like mango or litchi juice') },
      PAGE002: { art: art425('ferry', 360 / 155, 'A ferry on the water, or a yellow bus on the road') },
      PAGE003: { art: art425('paint', 361 / 157, 'A girl wondering whether to paint the wall yellow, green or pale blue') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.2.4 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene runs between the pink intro box and the first card and is cut
  // whole as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`): page 1's
  // boy and girl with the A+ test, page 2's boy eating spicy food beside his brother's mild curry, page 4's Tara
  // studying with her thought bubble of the failed spelling test (bubble kept), page 5's boy checking his watch by
  // the TRAIN DEPARTED sign, and page 6's delivery man with the parcel and the boy saying "Not for me, but for my
  // neighbour" (speech bubble kept, its top outline touching the scene's edge). Page 3's hotels sit on its comparison
  // cards, so that page and the recap are text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-2-4': {
    pages: {
      PAGE001: { art: art424('test', 362 / 144, 'A boy and a girl smiling at a test marked A+') },
      PAGE002: { art: art424('spicy', 359 / 138, 'A boy eating a bowl of spicy food beside a boy eating a mild curry') },
      PAGE004: { art: art424('spelling', 360 / 144, 'A girl studying, thinking of a spelling test marked with a red cross') },
      PAGE005: { art: art424('station', 440 / 130, 'A surprised boy looking at his watch on an empty platform by a Train Departed sign') },
      PAGE006: { art: art424('parcel', 426 / 134, 'A delivery man holding a parcel, and a boy saying it is not for him but for his neighbour') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.2.3 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene runs between the pink intro box and the first card and is cut
  // whole as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`): page 1's
  // Priya with her veena and singing in the choir, page 2's boy by the block of flats, page 3's boy in the monsoon
  // rain by the green fields, page 4's Raju at the light switch by the door and lamp, and page 6's girl packing a
  // towel, torch, water bottle and cap. Page 5's bath and dinner drawings sit on their cards, so that page and the
  // recap are text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-2-3': {
    pages: {
      PAGE001: { art: art423('veena', 362 / 144, 'A girl playing the veena, and the same girl singing into a microphone') },
      PAGE002: { art: art423('flat', 362 / 144, 'A boy pointing at a block of flats with balconies') },
      PAGE003: { art: art423('monsoon', 359 / 144, 'A boy in a hood in the monsoon rain beside green fields') },
      PAGE004: { art: art423('door', 360 / 144, 'A boy pressing a light switch by a locked door, with a lamp glowing') },
      PAGE006: { art: art423('packing', 443 / 118, 'A girl packing a bag beside a towel, a torch, a water bottle and a cap') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.2.2 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Page 1's boy with the old fan and page 2's Grandpa with his baskets of
  // tomatoes are scenes between the pink intro box and the first card, cut whole as clean rounded rectangles with
  // every edge kept (`--keep-edge top,bottom,left,right --round 10`). Page 3's phone and puppy, page 4's runner and
  // page 6's Nikhil and his sister are drawn on their cards. Page 5's puzzled Leela stands on a pale-blue tint
  // that the cutout can't remove cleanly, and she has no frame to crop to. So those pages and the recap are text-only.
  // The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-2-2': {
    pages: {
      PAGE001: { art: art422('fan', 360 / 127, 'A boy pointing at an old table fan') },
      PAGE002: { art: art422('grandpa', 354 / 138, 'Grandpa in his garden between two baskets of tomatoes') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.2.1 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Page 1's Kiran and the girl with sandwiches and lemonade, and page 2's
  // children with the dosa, are scenes between the pink intro box and the first card, cut whole as clean rounded
  // rectangles with every edge kept (`--keep-edge top,bottom,left,right --round 10`). Page 6's Ravi holding his A+
  // results stands on the page beside the example card and is cut as a figure (`--page white`), stopping above the
  // info line, so his hoodie ends in a straight line. Page 3's library and Grandma at the oven are drawn on their
  // cards, page 5's Asha sits partly under the cards, and pages 4 and 7 show the thumbs-up boy beside a card, so those
  // pages are text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-2-1': {
    pages: {
      PAGE001: { art: art421('trek', 351 / 126, 'A boy and a girl with sandwiches and a jar of lemonade, mountains behind them') },
      PAGE002: { art: art421('dosa', 353 / 134, 'A boy and a girl sharing a crisp dosa') },
      PAGE006: { art: art421('results', 250 / 130, 'A happy boy holding his results sheet with an A+') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.1.35 mockup (a 1536×1024 sheet of eight 384×512 screens in two rows; a plain white page). Its
  // sentences match the lesson's. Each scene runs between the cards above it and the info line below and is cut
  // whole as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`): page 1's
  // boy and the tool kit, page 2's girl and the house, page 3's Nikhil in the heat, page 4's senior and junior
  // schoolboys, page 5's girl walking and the boy cycling, page 6's aunt and the doctor (stopping below the card above,
  // so the top of the doctor's hair is trimmed), and page 7's boy thinking of a film. Pages 2 to 7 are each one Common
  // mistake card, so their picture joins the Key Takeaway on a closing screen. The recap is text-only. The Lesson
  // Complete screen reuses 1.2.8's clipboard.
  '4-1-35': {
    pages: {
      PAGE001: { art: art4135('toolkit', 366 / 122, 'A boy pointing at a red tool kit with a hammer, pliers and a saw') },
      PAGE002: { art: art4135('house', 360 / 118, 'A girl pointing at a house') },
      PAGE003: { art: art4135('heat', 365 / 116, 'A boy wiping sweat from his face under a hot sun') },
      PAGE004: { art: art4135('senior', 364 / 144, 'An older schoolboy with his hand on a younger boy\'s shoulder') },
      PAGE005: { art: art4135('walking', 365 / 117, 'A girl walking in a park while a boy rides a bicycle') },
      PAGE006: { art: art4135('married', 362 / 120, 'A woman in a sari beside her husband, a doctor') },
      PAGE007: { art: art4135('opinion', 364 / 116, 'A boy thinking about a film') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.1.34 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each picture is cut whole as a clean rounded rectangle with every edge
  // kept (`--keep-edge top,bottom,left,right --round 10`): page 1's children and their guests at the dinner table,
  // and the framed panels for the comparisons' items: the twins and the group sharing sweets (page 2), the girl in
  // the car and the children on the school bus (page 3), the express train by the clock and the children at the
  // snack stall (page 4), the cinema's THE END screen (page 5, at the end of the film) and the boy with the library
  // book and the girl reading (page 6). Page 5's thinking boy is drawn on his card, so that item and the recap are
  // text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-1-34': {
    pages: {
      PAGE001: { art: art4134('dinner', 366 / 139, 'A boy and a girl, with their guests at a dinner table') },
    },
    comparisonArt: {
      BLOCK003: [
        art4134('twins', 163 / 93, 'Twin boys sharing a bowl of sweets'),
        art4134('group', 164 / 94, 'Three children sharing a big bowl of sweets'),
      ],
      BLOCK004: [
        art4134('car', 213 / 100, 'A woman waiting in a red car'),
        art4134('bus', 208 / 110, 'Two children waving from a school bus'),
      ],
      BLOCK005: [
        art4134('train', 213 / 90, 'An express train beside a station clock'),
        art4134('snacks', 213 / 104, 'A boy and a girl with popcorn at a snack stall'),
      ],
      BLOCK006: [art4134('theend', 240 / 96, 'A cinema audience in front of a screen reading The End'), null],
      BLOCK007: [
        art4134('bookboy', 164 / 88, 'A boy holding a library book'),
        art4134('bookgirl', 164 / 84, 'A girl reading beside a pile of books'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.1.33 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each picture is cut whole as a clean rounded rectangle with every edge
  // kept (`--keep-edge top,bottom,left,right --round 10`): page 1's children before the temple fireworks, page 2's
  // boy playing cricket, and the framed panels for the comparisons' items: the library (page 3, until + noun), the
  // ticket queue (page 4, because of + noun), Dad asleep in the cinema and the children watching the film (page 5),
  // and the snowflakes and thermometer (page 6, despite the cold). Page 3's girl, page 4's thinking boy and page 6's
  // swimmer are drawn on their cards, so those items and the recap are text-only. The Lesson Complete screen reuses
  // 1.2.8's clipboard.
  '4-1-33': {
    pages: {
      PAGE001: { art: art4133('fireworks', 363 / 116, 'A boy and a girl watching fireworks over a golden temple at night') },
    },
    exampleArt: {
      BLOCK003: [art4133('cricket', 360 / 116, 'A boy with a cricket bat, a red ball and stumps in a park')],
    },
    comparisonArt: {
      BLOCK004: [art4133('library', 129 / 75, 'A library building'), null],
      BLOCK005: [art4133('queue', 163 / 84, 'A long queue of people at a ticket booth'), null],
      BLOCK006: [
        art4133('asleep', 188 / 77, 'A man asleep in a cinema seat'),
        art4133('film', 188 / 89, 'A boy and a girl watching a film in a cinema'),
      ],
      BLOCK007: [art4133('cold', 154 / 73, 'Snowflakes and a thermometer showing the cold'), null],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.1.32 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Each picture is cut whole as a clean rounded rectangle with every edge kept
  // (`--keep-edge top,bottom,left,right --round 10`, 14 for the kitten): page 1's children by the stone bridge, page
  // 2's kitten underneath the sofa, and page 5's children by the water, pictured with the first sentence (along the
  // canal). The mockup's pages 3 and 4 and page 5's second panel picture other sentences than the lesson's (behind
  // the tree where the lesson has the door; a boat under a bridge and a boy on stairs where it has the divers and the
  // notes; the river running along where it has the little brother), and page 6's toy box and light switch sit on its
  // cards, so those pages and the recap are text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-1-32': {
    pages: {
      PAGE001: { art: art4132('bridge', 362 / 128, 'A boy and a girl by a stone bridge over a river') },
    },
    exampleArt: {
      BLOCK003: [art4132('kitten', 352 / 134, 'A kitten peeking out from underneath a sofa')],
      BLOCK006: [art4132('canal', 150 / 72, 'A boy and a girl walking beside the water'), null],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.1.31 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each picture is cut whole as a clean rounded rectangle with every edge
  // kept (`--keep-edge top,bottom,left,right --round 10`): page 1's boy, girl and Power Cut sign, page 2's boy at the
  // mango stall, and the framed scenes beside one sentence on pages 4 (Riya at the telescope, stopping short of the
  // sentence card her hair overlaps), 5 (the garden shed and its key) and 6 (the girl and her neighbour). The toast,
  // cyclist, vegetables, invitation and printer are drawn straight on the sentence cards, so those sentences, page 3
  // and the recap are text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-1-31': {
    pages: {
      PAGE001: { art: art4131('powercut', 364 / 133, 'A boy pointing at a Power Cut sign, beside a girl') },
    },
    exampleArt: {
      BLOCK003: [art4131('mangoes', 366 / 141, 'A boy pointing at a fruit stall with a Mangoes in Summer sign')],
      BLOCK005: [art4131('riya', 165 / 96, 'A girl looking through a telescope at a starry sky'), null],
      BLOCK006: [null, art4131('shed', 176 / 88, 'A wooden garden shed and a key')],
      BLOCK007: [null, art4131('neighbours', 200 / 86, 'A girl laughing with an older neighbour')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.1.30 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each picture is cut whole as a clean rounded rectangle with every edge
  // kept (`--keep-edge top,bottom,left,right --round 10`): page 1's boy, girl and red umbrella, the two panels beside
  // the sentences on pages 2 (the boy with the job application, Meena) and 4 (the girl and Kavya, the children
  // naming the puppy), Grandma beside page 3's first sentence, and page 5's two thought-bubble panels, one per
  // comparison item (the light bulb, the school bus). Page 3's paint kit and laughing boy and all three of page 6's
  // panels are drawn straight on the white page, which the cutout can't separate from them, so those sentences, page
  // 6 and the recap are text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-1-30': {
    pages: {
      PAGE001: { art: art4130('umbrella', 364 / 138, 'A boy pointing at a red umbrella, beside a girl') },
    },
    exampleArt: {
      BLOCK003: [
        art4130('job', 190 / 106, 'A boy holding a job application beside a laptop'),
        art4130('meena', 156 / 80, 'A smiling girl'),
      ],
      BLOCK004: [art4130('grandma', 122 / 76, 'A smiling grandmother'), null, null],
      BLOCK005: [
        art4130('kavya', 196 / 98, 'Two girls chatting and agreeing'),
        art4130('puppy', 200 / 100, 'A boy and a girl with a happy puppy'),
      ],
    },
    comparisonArt: {
      BLOCK006: [
        art4130('thinkof', 235 / 94, 'A boy thinking, with a light bulb in a thought bubble'),
        art4130('thinkabout', 248 / 92, 'A girl thinking about a school bus'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.1.29 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each picture is cut whole as a clean rounded rectangle with every edge
  // kept (`--keep-edge top,bottom,left,right --round 10`): page 1's cat with its milk, and the scenes pictured with
  // the first sentence on pages 2 (the boy by the library shelves), 3 (the teacher and the volcano science project)
  // and 5 (the boy comparing two puzzles); page 4's scene is split at its seam into the two schoolbags and the Taj
  // Mahal, one per sentence. The small coin jar, headphones, school, puppy, books and swimmer are drawn over the
  // sentence cards, so those sentences, page 6 and the recap are text-only. The Lesson Complete screen reuses 1.2.8's
  // clipboard.
  '4-1-29': {
    pages: {
      PAGE001: { art: art4129('milk', 360 / 130, 'A boy and a girl watching a happy cat drink from a bowl of milk') },
    },
    exampleArt: {
      BLOCK003: [art4129('library', 358 / 128, 'A boy pointing beside library shelves'), null],
      BLOCK004: [art4129('volcano', 358 / 124, 'A teacher giving a thumbs-up to a boy\'s volcano science project'), null],
      BLOCK005: [
        art4129('bags', 184 / 120, 'Two similar schoolbags side by side'),
        art4129('taj', 176 / 120, 'The Taj Mahal'),
      ],
      BLOCK006: [art4129('puzzles', 424 / 92, 'A boy comparing two different jigsaw puzzles'), null],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.1.28 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each picture is cut whole as a clean rounded rectangle with every edge
  // kept (`--keep-edge top,bottom,left,right --round 10`): page 1's boy handing the girl the boxes, page 2's Nisha
  // thinking of the drama masks, page 3's zoo gate with the giraffe and elephant (the part of the scene right of its
  // two cards; page 3 is one Common mistake card, so it joins the Key Takeaway on a closing screen), page 4's boy and
  // girl thinking of their cousins, and the two panels beside the sentences on pages 5 (Grandpa and the 5:00 AM clock,
  // the cross sister by her bed) and 6 (Kabir leaving the party, the boy walking past the bus). The recap is
  // text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-1-28': {
    pages: {
      PAGE001: { art: art4128('boxes', 360 / 132, 'A boy handing a girl two heavy boxes') },
      PAGE003: { art: art4128('zoo', 118 / 150, 'A zoo gate with a giraffe and an elephant') },
    },
    exampleArt: {
      BLOCK003: [art4128('drama', 360 / 136, 'A girl on a stage thinking of drama masks')],
      BLOCK005: [art4128('cousins', 360 / 130, 'A boy and a girl thinking of their new cousins')],
      BLOCK006: [
        art4128('alarm', 214 / 94, 'A grandfather awake in bed beside a clock showing 5:00 AM'),
        art4128('sharing', 214 / 92, 'A cross girl with folded arms beside a bed'),
      ],
      BLOCK007: [
        art4128('party', 216 / 90, 'A boy waving as he leaves a party'),
        art4128('bus', 216 / 90, 'A boy walking past a yellow bus'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.1.27 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each picture is cut whole as a clean rounded rectangle with every edge
  // kept (`--keep-edge top,bottom,left,right --round 10`): page 1's boy and girl by the rocking chair with the cat,
  // page 2's hikers on the plain, page 3's boy with the gift by the blue curtain, page 4's puppy running towards the
  // boy, and the scenes pictured with the first sentence on pages 5 (Anu painting her model plane; her hair rising
  // above the panel is trimmed at its top edge) and 6 (the boy and girl thinking about the sofa). The recap is
  // text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-1-27': {
    pages: {
      PAGE001: { art: art4127('rocking', 360 / 136, 'A boy and a girl beside an old rocking chair, with a cat sitting next to it') },
    },
    exampleArt: {
      BLOCK003: [art4127('plain', 358 / 156, 'A boy and a girl hiking across a wide plain below mountains')],
      BLOCK004: [art4127('curtain', 358 / 140, 'A boy holding a gift beside a big blue curtain')],
      BLOCK005: [art4127('puppy', 360 / 132, 'A puppy running towards a boy')],
      BLOCK007: [art4127('model', 424 / 94, 'A girl painting a model plane she built'), null],
      BLOCK008: [art4127('sofa', 428 / 112, 'A boy and a girl thinking about where to put a yellow sofa'), null],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.1.26 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each picture is cut whole as a clean rounded rectangle with every edge
  // kept (`--keep-edge top,bottom,left,right --round 10`): page 1's boy and girl by the market stall, page 2's boy
  // pointing at the jam shelf, page 3's two rows, one per sentence (the girl thinking of her new teacher; the boy
  // wondering about the hook, two panels cut as one strip), page 4's office scene with its To whom should I send the
  // report? speech bubble kept, and page 6's school, pictured with the second sentence. Page 5's boys and page 6's
  // first speakers are pressed against their speech bubbles, so the comparison and page 6's first sentence are
  // text-only, as is the recap. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-1-26': {
    pages: {
      PAGE001: { art: art4126('market', 362 / 134, 'A boy and a girl talking beside a market stall') },
    },
    exampleArt: {
      BLOCK003: [art4126('jam', 358 / 162, 'A boy pointing at a jar of jam on a shelf')],
      BLOCK004: [
        art4126('teacher', 356 / 98, 'A girl thinking of her new teacher beside a globe'),
        art4126('hook', 356 / 84, 'A puzzled boy beside a small metal hook'),
      ],
      BLOCK005: [art4126('report', 360 / 174, 'A man holding a report, asking To whom should I send the report?')],
      BLOCK007: [null, art4126('school', 141 / 96, 'A school building with a red roof')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.1.25 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. The scenes are cut whole as clean rounded rectangles with every edge kept
  // (`--keep-edge top,bottom,left,right --round 10`): page 1's boy by his grandparents' old flat, page 2's girl by the
  // bench, page 4's stray dog, and page 6's house (page 6 is one Common mistake card, so it joins the Key Takeaway on a
  // closing screen). Page 4's boy at his laptop under a light bulb, and page 5's pen pot and chair, are outlined
  // figures on the white page, cut out on transparency (`--page white`; the boy's crop keeps its bottom edge, which
  // runs through his hoodie). Page 3's two bedroom pictures are the same room, so the comparison is text-only, as is
  // the recap. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-1-25': {
    pages: {
      PAGE001: { art: art4125('flat', 360 / 136, 'A boy pointing at an old block of flats') },
      PAGE006: { art: art4125('house', 150 / 140, 'A two-storey house with a red roof') },
    },
    exampleArt: {
      BLOCK004: [art4125('bench', 358 / 124, 'A girl pointing at a wooden park bench')],
      BLOCK006: [
        art4125('dog', 130 / 74, 'A happy brown and white dog'),
        art4125('idea', 158 / 100, 'A boy at a laptop with a light bulb above him'),
      ],
      BLOCK007: [
        art4125('pens', 72 / 84, 'A pot of pens'),
        art4125('chair', 86 / 104, 'A wooden chair'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.1.24 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Each picture is cut whole as a clean rounded rectangle with every edge kept
  // (`--keep-edge top,bottom,left,right --round 10`): page 1's boy pointing at the parrot in its cage, page 2's girl
  // swimming (stopping above the sentence card and the Preposition + Describers + Object pills), page 3's Grandpa on
  // the wooden bench (the mockup's second panel, a cat under a table, has no sentence in the lesson), and page 4's
  // boy and girl looking at the house on the hill (the mockup's sentence ends looks beautiful, the lesson's belongs
  // to my uncle; the picture fits both). The mockup's pages 5 and 6 picture other sentences than the lesson's (a girl
  // in a red dress and a bag on a table; the park, Monday and careful work), so they are text-only, as is the recap.
  // The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-1-24': {
    pages: {
      PAGE001: { art: art4124('parrot', 360 / 130, 'A boy pointing at a parrot in a cage') },
    },
    exampleArt: {
      BLOCK003: [art4124('swim', 358 / 104, 'A girl swimming happily in blue water')],
      BLOCK004: [art4124('bench', 208 / 124, 'A grandfather sitting on an old wooden bench in a park')],
      BLOCK006: [art4124('hill', 358 / 124, 'A boy and a girl looking at a house on a hill')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.1.23 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each picture is cut whole as a clean rounded rectangle with every edge
  // kept (`--keep-edge top,bottom,left,right --round 10`): page 1's boy and girl in front of the cinema, page 2's rice
  // and chapatis at the table, page 3's two panels, one per sentence (the bus stop by the clock tower, the goats
  // leaving the shed), page 4's girl pointing at the parcel on the fridge, page 5's two panels beside the sentences
  // (the girl with the medal by the trophy, the crane lifting a crate), and page 6's boy stuck in traffic on the
  // highway. The recap is text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-1-23': {
    pages: {
      PAGE001: { art: art4123('cinema', 360 / 140, 'A boy and a girl waiting in front of a cinema') },
    },
    exampleArt: {
      BLOCK003: [art4123('rice', 358 / 160, 'A boy with a bowl of rice and a girl with chapatis at the table')],
      BLOCK004: [
        art4123('busstop', 358 / 108, 'A bus stop next to a clock tower'),
        art4123('goats', 358 / 92, 'Two goats wandering out of a wooden shed'),
      ],
      BLOCK005: [art4123('fridge', 358 / 160, 'A girl pointing at a parcel on top of the fridge')],
      BLOCK006: [
        art4123('medal', 200 / 114, 'A girl holding a medal beside a trophy'),
        art4123('crane', 200 / 128, 'A crane lifting a wooden crate, with a worker watching'),
      ],
      BLOCK007: [art4123('traffic', 418 / 116, 'A boy in a car stuck in a traffic jam on the highway')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.1.22 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene is cut whole as a clean rounded rectangle with every edge kept
  // (`--keep-edge top,bottom,left,right --round 10`): page 1's boy and the ducklings by the pond, page 2's lizard
  // climbing onto the rock, page 4's girl at her laptop by the REPLY WITHIN TWO DAYS calendar, and page 5's two
  // panels, one per sentence (the cat under the car, the book on the altar). Page 6's two cats and baskets are an
  // outlined figure on the white page, cut out on transparency (`--page white`) a little clear of the cards beside
  // them; page 6 is one Common mistake card, so the picture joins the Key Takeaway on a closing screen. Page 3 is a
  // list, so it is text-only, as is the recap. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-1-22': {
    pages: {
      PAGE001: { art: art4122('ducklings', 360 / 152, 'A boy pointing at a duck and three ducklings in a pond') },
      PAGE006: { art: art4122('basket', 144 / 147, 'A cat jumping into a basket, and the cat curled up inside it') },
    },
    exampleArt: {
      BLOCK003: [art4122('lizard', 354 / 152, 'A green lizard climbing onto a rock')],
      BLOCK005: [art4122('reply', 354 / 156, 'A girl at a laptop beside a calendar reading REPLY WITHIN TWO DAYS')],
      BLOCK006: [
        art4122('car', 240 / 92, 'A cat hiding under a parked car'),
        art4122('altar', 240 / 102, 'An old book on a draped altar'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.1.21 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each picture is cut whole as a clean rounded rectangle with every edge
  // kept (`--keep-edge top,bottom,left,right --round 10`): page 1's boy with the letter, the drawer and the door (its in
  // and by labels are part of the scene), page 2's cat asleep on the windowsill, and page 6's Leena waving from the
  // balcony. Pages 3 and 4 are lists with small icons, and page 5's girl is pressed against the speech bubble that holds
  // its sentence, so those pages are text-only, as is the recap. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-1-21': {
    pages: {
      PAGE001: { art: art4121('letter', 360 / 150, 'A boy putting a letter in a drawer by a door, with in and by labels') },
    },
    exampleArt: {
      BLOCK003: [art4121('cat', 356 / 146, 'A cat asleep on a sunny windowsill beside a pot plant')],
      BLOCK007: [art4121('balcony', 424 / 134, 'A girl waving to a boy from a balcony')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.1.20 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each picture is cut whole as a clean rounded rectangle with every edge
  // kept (`--keep-edge top,bottom,left,right --round 10`): page 1's boy and girl watching the honeybee film, page 2's
  // Grandpa thinking of his bicycle, the two panels beside the sentences on page 4 (the school; the girl reading the
  // Fees notice, her hair trimmed at the panel's top edge, and the school stopping above it), page 5's boy with the
  // cake and samosas, and page 6's boy by the weather forecast. Page 3's two panels, one per comparison item (Asha
  // writing her poem, the professor's lecture), each start below the label pills at their top edge. The recap is
  // text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-1-20': {
    pages: {
      PAGE001: { art: art4120('film', 360 / 158, 'A boy and a girl watching a film about a honeybee') },
    },
    exampleArt: {
      BLOCK003: [art4120('bicycle', 358 / 164, 'A grandfather telling children a story, thinking of a red bicycle')],
      BLOCK005: [
        art4120('school', 160 / 90, 'A school building'),
        art4120('fees', 158 / 104, 'A girl reading a notice about fees'),
      ],
      BLOCK006: [art4120('samosas', 412 / 122, 'A boy beside a cake and a plate of samosas')],
      BLOCK007: [art4120('forecast', 396 / 126, 'A boy watching the weather forecast on TV')],
    },
    comparisonArt: {
      BLOCK004: [
        art4120('poem', 178 / 116, 'A girl writing a poem, by a window with rain outside'),
        art4120('lecture', 176 / 116, 'A professor lecturing on The Monsoon'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.1.19 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's (its page 2 card reads protested against on, a typo; the picture fits).
  // Each picture is cut whole as a clean rounded rectangle with every edge kept
  // (`--keep-edge top,bottom,left,right --round 10`): page 1's class vote, page 2's villagers protesting the factory,
  // page 4's judges with the RESULT sign, page 5's family round the boy, and page 6's two panels (the football in the
  // drizzle, Nisha racing). Page 3's two panels, one per comparison item, each keep the speech bubble asking the
  // item's question and stop above the Supporting it / Opposing it pill on their bottom edge. The recap is text-only.
  // The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-1-19': {
    pages: {
      PAGE001: { art: art4119('vote', 360 / 196, 'Children cheering by a CLASS VOTE board with For ticked for a trip to the zoo') },
    },
    exampleArt: {
      BLOCK003: [art4119('protest', 360 / 196, 'Villagers protesting with an AGAINST THE NEW FACTORY sign')],
      BLOCK005: [art4119('judges', 360 / 194, 'Three judges behind a sign reading In Favour Of the Younger Team, beside a trophy')],
      BLOCK006: [art4119('family', 438 / 134, 'A family gathered round a boy, hands on his shoulders')],
      BLOCK007: [
        art4119('drizzle', 224 / 74, 'Boys playing football in the drizzle'),
        art4119('race', 224 / 82, 'A girl running a race with the number 214'),
      ],
    },
    comparisonArt: {
      BLOCK004: [
        art4119('for', 180 / 168, 'A boy giving a thumbs-up, asking if you are for the new school timetable'),
        art4119('against', 176 / 168, 'A doubtful girl asking if you are against the new school timetable'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.1.18 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each picture is cut whole as a clean rounded rectangle with every edge
  // kept (`--keep-edge top,bottom,left,right --round 10`): page 1's party with Neel in a bubble, page 2's shop and its
  // OPEN EVERY DAY sign, page 3's Grandpa keeping the password, the two panels beside the sentences on pages 4 (the
  // boy in the rain, Riya with her sitar thinking of tennis) and 6 (the rafting boat, the ticket excluding lunch), and
  // page 5's boy by the English, Telugu and Hindi books (the separate Beside (next to) box of chairs beside it is left
  // out). The recap is text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-1-18': {
    pages: {
      PAGE001: { art: art4118('party', 360 / 168, 'Friends at a birthday party, with a boy left out shown in a bubble') },
    },
    exampleArt: {
      BLOCK003: [art4118('shop', 356 / 180, 'A boy outside a shop beside an OPEN EVERY DAY sign with Monday crossed out')],
      BLOCK004: [art4118('password', 358 / 172, 'A grandfather keeping a password secret, with a padlock in his thought bubble')],
      BLOCK005: [
        art4118('rain', 180 / 106, 'A boy in a raincoat smiling in the rain'),
        art4118('sitar', 180 / 114, 'A girl playing the sitar, thinking of tennis'),
      ],
      BLOCK006: [art4118('languages', 290 / 134, 'A boy beside books labelled English, Telugu and Hindi')],
      BLOCK007: [
        art4118('rafting', 270 / 106, 'Four friends in helmets rafting on a river'),
        art4118('ticket', 270 / 100, 'A rafting ticket for 500 rupees, excluding lunch'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.1.17 mockup (a 1448×1086 sheet: four screens on top, three wider ones below; a plain white page).
  // Its sentences match the lesson's. Each picture is cut whole as a clean rounded rectangle with every edge kept
  // (`--keep-edge top,bottom,left,right --round 10`): page 1's boy and girl with the apple = apple bubble, page 2's
  // apple, like and pear, page 3's two brothers with the not-equal sign, page 4's pilot by the plane, and page 6's two
  // mountains with the Compared with box between them. Page 5's two panels, one per comparison item (the waiter, the
  // boy carrying plates), each stop below the A Real Role / Just Similar pill on their top edge. The recap is
  // text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-1-17': {
    pages: {
      PAGE001: { art: art4117('laugh', 336 / 158, 'A boy and a girl talking, with a speech bubble showing two apples as equal') },
    },
    exampleArt: {
      BLOCK003: [art4117('pear', 336 / 170, 'An apple and a pear with the word like between them')],
      BLOCK004: [art4117('brothers', 336 / 158, 'A cheerful boy and his frowning brother with a not-equal sign between them')],
      BLOCK005: [art4117('pilot', 338 / 158, 'A woman pilot in uniform in front of a plane')],
      BLOCK007: [art4117('mountains', 424 / 144, 'A green mountain and a snowy mountain side by side, with Compared with between them')],
    },
    comparisonArt: {
      BLOCK006: [
        art4117('waiter', 222 / 150, 'A waiter in a waistcoat carrying a tray of glasses'),
        art4117('plates', 194 / 150, 'A boy carrying a stack of plates'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.1.16 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each picture is cut whole as a clean rounded rectangle with every edge
  // kept (`--keep-edge top,bottom,left,right --round 10`): page 1's boy and girl with the suitcase, page 2's boy
  // by the jetty, page 4's Kavya and the hockey team, and the panels beside the sentences on pages 3 (the bus shelter,
  // the girl writing My Name at the top of a page), 5 (Mr Bose by the school, the choir) and 6 (the room with a
  // balcony). Page 6's Grandpa with his coffee has his head rising above the panel's top edge, so that edge is left
  // free (`--keep-edge left,right,bottom --page white`) and the cut follows him. The recap is text-only. The Lesson
  // Complete screen reuses 1.2.8's clipboard.
  '4-1-16': {
    pages: {
      PAGE001: { art: art4116('suitcase', 358 / 130, 'A boy and a girl looking at a purple suitcase') },
    },
    exampleArt: {
      BLOCK003: [art4116('jetty', 356 / 136, 'A boy pointing at a wooden jetty on a lake')],
      BLOCK004: [
        art4116('shelter', 214 / 132, 'A bus shelter with a red roof and a bench'),
        art4116('page', 212 / 112, 'A girl writing My Name at the top of a page'),
      ],
      BLOCK005: [art4116('captain', 356 / 136, 'A hockey captain with her stick, beside her team and a HOCKEY TEAM sign')],
      BLOCK006: [
        art4116('principal', 246 / 116, 'A principal standing in front of a school'),
        art4116('choir', 252 / 122, 'Three children in white singing from songbooks'),
      ],
      BLOCK007: [
        art4116('balcony', 232 / 96, 'A bedroom with glass doors opening onto a balcony'),
        art4116('coffee', 232 / 114, 'A grandfather enjoying a cup of coffee'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.1.15 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Some of its sentences differ from the lesson's (The Guide is a novel by R. K. Narayan; a song written by
  // A. R. Rahman; a painting by Jamini Roy), but its pictures fit the lesson's sentences. Each picture is cut whole as a
  // clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`): page 1's boy and
  // girl at the mural, page 2's two schoolgirls with the bird, and page 4's boy and the novel The Guide. On page 3 the
  // sentence cards sit inside the scenes, so each picture stops short of its card: the mayor cutting the ribbon and
  // the house in the cyclone. Page 5's girl with headphones and the framed painting stop short of the cards beside and
  // below them (the painting loses the bottom of its frame). Page 6's Priya writing is cut whole with her Doer (by) and
  // Tool (with) bubbles, and pictures the comparison page. The recap is text-only. The Lesson Complete screen reuses
  // 1.2.8's clipboard.
  '4-1-15': {
    pages: {
      PAGE001: { art: art4115('mural', 358 / 152, 'A boy and a girl admiring a colourful mural of birds and trees') },
      PAGE006: { art: art4115('priya', 242 / 190, 'A girl writing with a pen, labelled Doer (by) Priya and Tool (with) a fountain pen') },
    },
    exampleArt: {
      BLOCK003: [art4115('bird', 358 / 150, 'Two schoolgirls holding an injured bird')],
      BLOCK004: [
        art4115('mayor', 150 / 132, 'A mayor cutting a ribbon outside a new library'),
        art4115('cyclone', 150 / 118, 'A house with a broken roof in a cyclone'),
      ],
      BLOCK005: [art4115('guide', 356 / 154, 'A boy pointing at the novel The Guide by R. K. Narayan')],
      BLOCK006: [
        art4115('song', 172 / 90, 'A girl listening to music on headphones'),
        art4115('painting', 164 / 70, 'A framed landscape painting'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.1.14 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each picture is cut whole as a clean rounded rectangle with every edge
  // kept (`--keep-edge top,bottom,left,right --round 10`): page 1's boy and the school bus, page 2's boy and the train
  // at the MADURAI platform, page 3's scene split at its seam into the girl emailing at her laptop and the red post
  // box, one per sentence, page 4's boy and girl walking through the village, and the two panels beside the sentences
  // on pages 5 (Grandma with the scissors, the boy with the knife and coconut; Grandma's hair rising above her panel is
  // trimmed at its top edge) and 6 (Ravi signing in ink, the teacher at the Tamil board). The recap is text-only. The
  // Lesson Complete screen reuses 1.2.8's clipboard.
  '4-1-14': {
    pages: {
      PAGE001: { art: art4114('bus', 358 / 132, 'A boy pointing at a yellow school bus full of children') },
    },
    exampleArt: {
      BLOCK003: [art4114('train', 358 / 118, 'A boy on a platform with a MADURAI sign as a train pulls in')],
      BLOCK005: [
        art4114('email', 230 / 154, 'A girl sending an email from her laptop'),
        art4114('post', 124 / 154, 'A red post box'),
      ],
      BLOCK006: [art4114('village', 358 / 132, 'A boy and a girl walking along a village path')],
      BLOCK008: [
        art4114('scissors', 220 / 98, 'A grandmother cutting cloth with scissors'),
        art4114('coconut', 220 / 102, 'A boy opening a coconut with a big knife'),
      ],
      BLOCK009: [
        art4114('ink', 238 / 90, 'A hand signing the name Ravi with a pen, beside a bottle of ink'),
        art4114('tamil', 238 / 110, 'A teacher talking to her class beside a board that says Tamil'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.1.13 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each picture is cut whole as a clean rounded rectangle with every edge
  // kept (`--keep-edge top,bottom,left,right --round 10`): page 1's boy and the nurse with the baby, page 2's Ravi at
  // his desk, and page 3's two panels, one per sentence (the shopkeeper, Leela at the ladder), each stopping above the
  // sentence card that overlaps its foot. On pages 4 and 5 the sentence cards sit inside the scenes, so each picture
  // stops short of its card: Dad running (left of his card), the class by the Silence Please board (above its card),
  // Grandma whispering and the two students reading (left of their cards). Page 6's umbrella, Meena and puppy sit on
  // the card borders, so that page is text-only, as is the recap. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-1-13': {
    pages: {
      PAGE001: { art: art4113('nurse', 358 / 170, 'A boy watching a nurse lift a baby carefully in a hospital room') },
    },
    exampleArt: {
      BLOCK003: [art4113('ravi', 358 / 172, 'A confident boy at his desk with a raised fist, in front of a blackboard')],
      BLOCK004: [
        art4113('shopkeeper', 358 / 96, 'A smiling shopkeeper greeting two children in his shop'),
        art4113('ladder', 356 / 66, 'A nervous girl holding a ladder'),
      ],
      BLOCK005: [
        art4113('hurry', 132 / 116, 'A man with a briefcase running out of his house'),
        art4113('silence', 356 / 92, 'Three children with fingers on their lips, by a Silence Please board'),
      ],
      BLOCK006: [
        art4113('whisper', 216 / 114, 'A grandmother whispering into a girl\'s ear'),
        art4113('pairs', 230 / 124, 'A boy and a girl reading a book together'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.1.12 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each picture is cut whole as a clean rounded rectangle with every edge
  // kept (`--keep-edge top,bottom,left,right --round 10`): page 1's boy and girl by the lake, page 2's Grandpa on his
  // walk, page 3's two panels, one per sentence (the dhaba, Aunt Mala by the INTERVIEW building), page 4's two panels
  // (the boy with the paintbrush, the girl with the knife and cake), page 5's shop (it stops short of the thinking boy
  // on its left and the Key Takeaway pill below; the boy is pressed against the cards, so he is left out), and page 6's
  // bakery for the second comparison item. Page 6's first panel (Mum and the boy thinking of bread) has its bread
  // bubble rising above the panel's top edge, so that edge is left free (`--keep-edge left,right,bottom --page white`)
  // and the cut follows the bubble. Page 5 is one Common mistake card, so its picture joins the Key Takeaway on a
  // closing screen. The recap is text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-1-12': {
    pages: {
      PAGE001: { art: art4112('swim', 356 / 150, 'A boy inviting a girl for a swim in a lake, with swimmers behind them') },
      PAGE005: { art: art4112('shop', 289 / 72, 'A shop with a striped awning and bread in the window') },
    },
    exampleArt: {
      BLOCK003: [art4112('walk', 354 / 150, 'A grandfather with a walking stick and a backpack on a park path')],
      BLOCK004: [
        art4112('dhaba', 354 / 104, 'People eating at a roadside dhaba'),
        art4112('interview', 354 / 90, 'A woman smiling outside a building with an INTERVIEW sign'),
      ],
      BLOCK005: [
        art4112('brush', 352 / 84, 'A boy painting a wall blue with a brush'),
        art4112('cake', 340 / 62, 'A girl holding a knife beside a cherry cake'),
      ],
    },
    comparisonArt: {
      BLOCK007: [
        art4112('bread', 232 / 110, 'A mother sending her son for bread, shown in a thought bubble'),
        art4112('bakery', 230 / 96, 'A mother and her son pointing at a bakery'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.1.11 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each picture is cut whole as a clean rounded rectangle with every edge
  // kept (`--keep-edge top,bottom,left,right --round 10`): page 1's boy and the MATCH STOPPED sign under floodlights,
  // page 2's girl with a fan by the HEATWAVE window, page 3's two panels, one per sentence (the flooded house, the
  // train at a red signal), page 4's boy and girl celebrating at the laptop, and page 5's Meera opening the box, her
  // question-mark thought bubble kept in the crop. Page 6's two panels (Grandpa holding his back, the winners with the
  // trophy) have Grandpa's head and the trophy rising above the panel's top edge, so that edge is left free
  // (`--keep-edge left,right,bottom --page white`) and the cut follows them. The recap is text-only. The Lesson
  // Complete screen reuses 1.2.8's clipboard.
  '4-1-11': {
    pages: {
      PAGE001: { art: art4111('badlight', 372 / 157, 'A boy pointing at a MATCH STOPPED sign under floodlights in dark clouds') },
    },
    exampleArt: {
      BLOCK003: [art4111('heatwave', 365 / 157, 'A girl fanning herself indoors, by a window with a HEATWAVE sign and a hot sun')],
      BLOCK004: [
        art4111('floods', 186 / 113, 'A house standing in floodwater'),
        art4111('train', 183 / 116, 'A train waiting at a red signal'),
      ],
      BLOCK005: [art4111('thanks', 366 / 158, 'A boy giving a thumbs-up and a girl cheering at a laptop, beside a big tick')],
      BLOCK006: [art4111('curiosity', 436 / 130, 'A girl opening a gift box, with a question mark in a thought bubble')],
      BLOCK007: [
        art4111('backpain', 222 / 102, 'A grandfather holding his aching back'),
        art4111('joy', 237 / 123, 'Three children in blazers cheering with a gold trophy'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.1.10 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each picture is cut whole as a clean rounded rectangle with every edge
  // kept (`--keep-edge top,bottom,left,right --round 10`): page 1's boy and girl on the long drive, page 2's boy at
  // the cricket match, page 3's couple under an umbrella in the rain at the wedding, page 4's Arjun with the violin and
  // the 40 MINUTES sign, page 5's two Goa pictures, one per comparison item (the beach sign; the girl pointing at it,
  // stopping above the Key Takeaway pill), and page 6's two panels beside its sentences (the museum with its 10:00 AM →
  // 5:00 PM pill kept, the boy painting the fence by the WEEKEND calendar). The recap is text-only. The Lesson
  // Complete screen reuses 1.2.8's clipboard.
  '4-1-10': {
    pages: {
      PAGE001: { art: art4110('drive', 364 / 152, 'A boy and a girl sitting quietly in a car on a long road') },
    },
    exampleArt: {
      BLOCK003: [art4110('cricket', 363 / 150, 'A boy cheering at a cricket match under floodlights')],
      BLOCK004: [art4110('wedding', 362 / 145, 'A bride and groom under an umbrella in the rain at their wedding')],
      BLOCK006: [art4110('violin', 362 / 143, 'A boy playing the violin beside a 40 MINUTES sign')],
      BLOCK008: [
        art4110('museum', 243 / 104, 'A museum with opening hours from 10:00 AM to 5:00 PM'),
        art4110('weekend', 242 / 106, 'A boy painting a fence beside a calendar reading WEEKEND (Sat – Sun)'),
      ],
    },
    comparisonArt: {
      BLOCK007: [
        art4110('goaweek', 235 / 106, 'A beach with a palm tree and a Goa sign'),
        art4110('goaholiday', 235 / 101, 'A girl pointing at a Goa sign on the beach'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.1.9 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each picture is cut whole as a clean rounded rectangle with every edge
  // kept (`--keep-edge top,bottom,left,right --round 10`): page 1's boy by the road from the airport to the City Centre
  // sign, page 2's boy and the hostel with his family in a thought bubble (kept in the crop), page 3's two panels, one
  // per sentence (the metro station, the bakery beside the clinic), page 4's teacher with the matches and two children,
  // page 5's girl and the map of three schools around Our Home, and page 6's two panels beside its sentences (the drive
  // from Bengaluru to Chennai, the hotel and the Beach 2 km sign). The recap is text-only. The Lesson Complete screen
  // reuses 1.2.8's clipboard.
  '4-1-9': {
    pages: {
      PAGE001: { art: art419('airport', 371 / 158, 'A boy pointing at a road from the airport, with a City Centre 20 km sign') },
    },
    exampleArt: {
      BLOCK003: [art419('hostel', 370 / 160, 'A boy outside a hostel, thinking of his family far away')],
      BLOCK004: [
        art419('metro', 176 / 130, 'A train at a metro station'),
        art419('bakery', 188 / 130, 'A bakery next to a clinic'),
      ],
      BLOCK005: [art419('matches', 373 / 154, 'A teacher pointing at a box of matches, beside two children')],
      BLOCK006: [art419('within', 454 / 154, 'A girl pointing at a map of three schools inside a Walking Distance circle around her home')],
      BLOCK007: [
        art419('drive', 290 / 105, 'A car on the road from Bengaluru to Chennai, 350 km'),
        art419('beach', 290 / 113, 'A hotel by the sea with a Beach 2 km sign'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.1.8 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each picture is cut whole as a clean rounded rectangle with every edge
  // kept (`--keep-edge top,bottom,left,right --round 10`): page 1's boy and the plane to Guwahati, page 2's Grandma
  // and the ferry to the island, and the two pictures on each of pages 3 (the frog and the bucket, the cat and the
  // counter), 4 (the train at the station, Jaipur), 5 (one per comparison item: the hotel, Shimla) and 6 (the climber
  // at the summit, Dad by Delhi airport). The recap is text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-1-8': {
    pages: {
      PAGE001: { art: art418('guwahati', 378 / 166, 'A boy waving at a plane flying to Guwahati airport') },
    },
    exampleArt: {
      BLOCK003: [art418('ferry', 364 / 166, 'A grandmother and a ferry sailing to an island')],
      BLOCK004: [
        art418('frog', 181 / 135, 'A frog jumping into a bucket of water'),
        art418('cat', 178 / 135, 'A cat springing onto a kitchen counter'),
      ],
      BLOCK005: [
        art418('station', 221 / 106, 'A train at a station platform, beside a clock'),
        art418('jaipur', 221 / 122, 'A pink palace beside a Jaipur sign'),
      ],
      BLOCK008: [
        art418('summit', 242 / 79, 'A climber cheering beside a flag on a mountain top'),
        art418('delhi', 240 / 81, 'A man with a backpack outside Delhi airport, as a plane takes off'),
      ],
    },
    comparisonArt: {
      BLOCK006: [
        art418('hotel', 237 / 108, 'A hotel building'),
        art418('shimla', 217 / 108, 'Houses on a hillside beside a Shimla sign'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.1.7 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each picture is cut whole as a clean rounded rectangle with every edge
  // kept (`--keep-edge top,bottom,left,right --round 10`): page 1's teacher and the crate of Nagpur oranges, page 2's
  // boy and the new classmate by the Shillong sign, page 3's two panels beside its sentences (the girl with the
  // letter, the boy and the neighbour), page 4's boy and the teak table (its Teak label kept), page 5's two pictures,
  // one per comparison item (the bamboo basket, the paper beside the logs), and page 6's Riya with the pencil stand,
  // its "Old tin (reused)" bubble kept in the crop. The recap is text-only. The Lesson Complete screen reuses 1.2.8's
  // clipboard.
  '4-1-7': {
    pages: {
      PAGE001: { art: art417('oranges', 365 / 157, 'A teacher pointing at a crate of oranges by a Nagpur sign') },
    },
    exampleArt: {
      BLOCK003: [art417('shillong', 360 / 159, 'A boy greeting a new classmate by a Shillong sign')],
      BLOCK004: [
        art417('letter', 176 / 106, 'A girl holding a letter in an airmail envelope'),
        art417('neighbour', 177 / 134, 'A boy talking with an elderly neighbour'),
      ],
      BLOCK005: [art417('teak', 358 / 158, 'A boy pointing at an old wooden table, with a Teak label on the wood')],
      BLOCK007: [art417('tin', 429 / 135, 'A girl holding a pencil stand made from an old tin, beside the old tin')],
    },
    comparisonArt: {
      BLOCK006: [
        art417('basket', 224 / 109, 'A woven bamboo basket beside bamboo stalks'),
        art417('paper', 213 / 109, 'A stack of paper beside a pile of logs'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.1.6 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Each picture is cut whole as a clean rounded rectangle with every edge kept
  // (`--keep-edge top,bottom,left,right --round 10`): page 1's boy and the squirrel dashing across the lawn, page 2's
  // two children rowing across the lake, and page 3's two pictures, one per comparison item (the cows in the field, a
  // path through the forest), each stopping below the Across / Through pill on its top edge. The mockup's pages 4 to 6
  // picture other sentences than the lesson's (the river where the lesson has the beach at sunset; the bookshop where
  // it has the school bus and the house; a log, stairs and a fountain where it has the pony, the hill race and the
  // earth round the sun), so they are text-only, as is the recap. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-1-6': {
    pages: {
      PAGE001: { art: art416('squirrel', 368 / 149, 'A boy pointing at a squirrel dashing across a lawn') },
    },
    exampleArt: {
      BLOCK003: [art416('rowing', 365 / 139, 'Two children rowing a boat across a lake')],
    },
    comparisonArt: {
      BLOCK004: [
        art416('cows', 179 / 96, 'Cows in an open field'),
        art416('forest', 178 / 96, 'A walker on a path through a thick forest'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.1.5 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each picture is cut whole as a clean rounded rectangle with every edge
  // kept (`--keep-edge top,bottom,left,right --round 10`): page 1's teacher and the goat by the river, page 2's wave
  // and boat, page 3's two toll-booth pictures (one per comparison item; each stops short of the To / Towards pill on
  // its top-left edge, so the second loses its small TOLL BOOTH sign), and the two panels beside the sentences on
  // pages 4 (Kabir and his sister, the monkey and the tourist), 5 (the guide and the fort, the girl and the puppy; the
  // second stops above the Key Takeaway pill) and 6 (the Second Road sign, the birds over the sea). The recap is
  // text-only. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-1-5': {
    pages: {
      PAGE001: { art: art415('goat', 368 / 132, 'A teacher pointing at a goat walking towards a river') },
    },
    exampleArt: {
      BLOCK003: [art415('wave', 367 / 126, 'A big wave rolling towards a red boat')],
      BLOCK005: [
        art415('kabir', 229 / 96, 'A boy throwing a ball to his sister, who is ready to catch it'),
        art415('monkey', 229 / 110, 'An angry monkey throwing a mango at a tourist'),
      ],
      BLOCK006: [
        art415('guide', 314 / 116, 'A guide pointing at an old fort on a hill, with two children'),
        art415('puppy', 307 / 103, 'A girl pointing and shouting at a puppy'),
      ],
      BLOCK007: [
        art415('road', 292 / 103, 'A car on a road by a Second Road sign pointing to the right'),
        art415('birds', 289 / 103, 'Seabirds flying over the sea'),
      ],
    },
    comparisonArt: {
      BLOCK004: [
        art415('tollto', 187 / 103, 'A red car arriving at a toll booth'),
        art415('tolltowards', 212 / 75, 'A red car on a road heading towards a toll booth far away'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.1.4 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each picture is cut whole as a clean rounded rectangle with every edge
  // kept (`--keep-edge top,bottom,left,right --round 10`): page 1's teacher and the magic show stage; page 2's scene
  // split at its seam into the boy at dinner by the clock (half past eight) and the street light at dusk, one per
  // sentence; page 3's girl and the May calendar (the cake below it sits on the example card, so it is left out);
  // page 4's boy and the 1998 calendar beside the rain, pictured with the first sentence; and page 5's Grandpa doing
  // yoga, pictured with the first comparison item (in the morning). Page 6's boy is pressed against its cards, so it is
  // text-only, as is the recap. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-1-4': {
    pages: {
      PAGE001: { art: art414('magic', 382 / 145, 'A teacher pointing at a stage with a Magic Show sign and a top hat') },
    },
    exampleArt: {
      BLOCK003: [
        art414('dinner', 234 / 139, 'A boy eating dinner beside a clock showing half past eight'),
        art414('dusk', 129 / 139, 'A street light lit at dusk in a park'),
      ],
      BLOCK004: [art414('birthday', 371 / 144, 'A girl pointing at the tenth of May circled on a calendar')],
      BLOCK005: [art414('built', 350 / 143, 'A boy showing a calendar reading 1998, beside a rain cloud'), null],
    },
    comparisonArt: {
      BLOCK006: [art414('yoga', 200 / 205, 'A grandfather doing yoga on a mat in a park'), null],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.1.3 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Each picture is cut whole as a clean rounded rectangle with every edge kept
  // (`--keep-edge top,bottom,left,right --round 10`): page 1's teacher and the lamp above the dining table, and page
  // 2's two small panels beside its sentences, the dog under the bed and the thermometer at 0°C. The mockup's pages 3
  // to 6 picture other sentences than the lesson's (a bird over trees and a trophy above books where the lesson has
  // the mirror and the kites; Rohan beside his sister where it has Asha and the palm; a car and a school where it has
  // the van; a bank and a bench where it has the pharmacy and the lake), so they are text-only, as is the recap.
  // The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-1-3': {
    pages: {
      PAGE001: { art: art413('lamp', 363 / 128, 'A teacher pointing at a lamp hanging above a dining table') },
    },
    exampleArt: {
      BLOCK003: [
        art413('dog', 179 / 99, 'A puppy hiding under a bed'),
        art413('freeze', 179 / 76, 'A thermometer beside a sign reading 0°C, among snowy mountains'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.1.2 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene runs between the pink intro box and the example card and is
  // cut whole as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`):
  // page 1's Nani at the bus stop, page 2's boy knocking at the door, page 3's girl and the basket of eggs, and page
  // 4's Ravi sticking up the rocket poster. Page 5's two pale-blue panels (the kitten in the shoebox, the kitten on
  // it) picture the comparison's two items; the sitting kitten's ears overlap the pink intro box, so the strip above
  // both panels was filled with the panel's own pale blue before the cut (no part of the drawing was painted out).
  // Page 6's at / in / on rows are drawn into the mockup, and its boy is pressed against them, so it is text-only, as
  // is the recap. The Lesson Complete screen reuses 1.2.8's clipboard.
  '4-1-2': {
    pages: {
      PAGE001: { art: art412('atstop', 360 / 156, 'A boy and his grandmother waiting at a bus stop') },
    },
    exampleArt: {
      BLOCK003: [art412('door', 356 / 158, 'A boy knocking at a wooden door')],
      BLOCK004: [art412('eggs', 360 / 142, 'A girl pointing at a basket of eggs')],
      BLOCK005: [art412('poster', 360 / 155, 'A boy sticking a rocket poster on his bedroom wall')],
    },
    comparisonArt: {
      BLOCK006: [
        art412('inbox', 226 / 142, 'A kitten curled up asleep inside an open shoebox'),
        art412('onbox', 214 / 142, 'A kitten sitting on top of a closed shoebox'),
      ],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // Cut from the 4.1.1 mockup (a 1536×1024 sheet: four 384×512 screens on top, three wider ones below; a plain white
  // page). Its sentences match the lesson's. Each scene runs between the pink intro box and the example card and is
  // cut whole as a clean rounded rectangle with every edge kept (`--keep-edge top,bottom,left,right --round 10`):
  // page 1's teacher and the kitten behind the curtain, page 2's Meera and the bus, page 3's Grandpa and the boy by
  // the temple, page 5's children cycling across the bridge to the market, and page 6's teacher with her Where? /
  // When? / How? bubbles (kept in the crop) beside the storm and the parcel. Page 4's tiles take icons from
  // LIST_ICONS (a pin, a clock, an arrow and a cog), as in the mockup. The recap is text-only. The Lesson Complete
  // screen reuses 1.2.8's clipboard.
  '4-1-1': {
    pages: {
      PAGE001: { art: art411('kitten', 368 / 136, 'A teacher pointing at a kitten hiding behind a pink curtain') },
    },
    exampleArt: {
      BLOCK004: [art411('bus', 368 / 122, 'A girl pointing at a yellow bus')],
      BLOCK005: [art411('temple', 370 / 134, 'A grandfather and a boy walking to a temple')],
      BLOCK007: [art411('market', 468 / 120, 'Two children cycling across a bridge to a market, and a boy pointing')],
      BLOCK008: [art411('storm', 441 / 134, 'A teacher asking Where? When? How?, beside a parcel by a window in a storm')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  '3-5-21': {
    pages: {
      PAGE001: { art: art3521('neha', 373 / 148, 'A woman pointing at a checklist: question order, told me don\'t, no question mark, six more errors') },
      PAGE002: { art: art3521('vikram', 369 / 129, 'A boy pointing at a lift with a Lift Out of Order sign') },
      PAGE003: { art: art3521('stranger', 372 / 129, 'A stranger with a question mark asking a man the way, outside a bank') },
      PAGE004: { art: art3521('sunil', 372 / 130, 'A boy thinking of a sandwich') },
      PAGE005: { art: art3521('mira', 363 / 122, 'A girl outside a dentist\'s room with a dentist\'s chair') },
      PAGE006: { art: art3521('farah', 359 / 122, 'A woman with a speech bubble in quotation marks, crossed out with a red cross') },
      PAGE007: { art: art3521('driver', 364 / 122, 'A driver in a cap by signs pointing to the Station and the Market') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  '3-5-20': {
    pages: {
      PAGE001: { art: art3520('anil', 374 / 151, 'A boy telling his friend about his camera, shown in a speech bubble') },
    },
    exampleArt: {
      BLOCK004: [art3520('riya', 369 / 121, 'A girl thinking of herself waiting on a bench outside a building')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  '3-5-19': {
    pages: {
      PAGE001: { art: art3519('bus', 371 / 129, 'A boy pointing at a yellow bus and a Bus Late sign, beside a girl') },
      PAGE003: { art: art3519('phone', 371 / 128, 'A boy holding a phone, with a message bubble, beside a girl') },
    },
    exampleArt: {
      BLOCK003: [art3519('weather', 372 / 132, 'A phone weather app showing Rain This Evening, between a boy and a girl')],
      BLOCK005: [art3519('station', 372 / 139, 'A boy pointing at a railway station, beside a girl')],
      BLOCK007: [art3519('meena', 441 / 105, 'A girl looking at a yellow bus pulling away from a bus stop')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  '3-5-18': {
    pages: {
      PAGE001: { art: art3518('teacher', 368 / 162, 'A teacher telling two children Sound travels faster in water than in air.') },
    },
    exampleArt: {
      BLOCK003: [art3518('grandpa', 368 / 159, 'A grandfather telling a boy The moon has no light of its own.')],
      BLOCK005: [art3518('heart', 361 / 159, 'A teacher showing a boy a picture of a heart on a screen')],
      BLOCK007: [art3518('proverb', 435 / 142, 'A grandmother telling a boy A stitch in time saves nine., beside a needle and thread')],
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
  // 1.4.12's own pictures are still to be cut from its mockup; for now the recap uses 1.3.1's pencil and the Lesson
  // Complete screen 1.2.8's clipboard.
  '1-4-12': {
    pages: {
      PAGE006: { art: art131('pencil', 123 / 240, 'A smiling pencil giving a thumbs up, standing on two books') },
    },
    resultArt: art128('clipboard', 67 / 64, 'A checklist on a clipboard, with a pencil'),
  },
};

/** Lesson 4.5.20 artwork, cut from its mockup (`assets/lessons/4-5-20`). */
function art4520(name: Art4520, aspect: number, label: string): LessonArt {
  return { source: ART_4520[name], aspect, label };
}

/** Lesson 4.5.19 artwork, cut from its mockup (`assets/lessons/4-5-19`). */
function art4519(name: Art4519, aspect: number, label: string): LessonArt {
  return { source: ART_4519[name], aspect, label };
}

/** Lesson 4.5.18 artwork, cut from its mockup (`assets/lessons/4-5-18`). */
function art4518(name: Art4518, aspect: number, label: string): LessonArt {
  return { source: ART_4518[name], aspect, label };
}

/** Lesson 4.5.17 artwork, cut from its mockup (`assets/lessons/4-5-17`). */
function art4517(name: Art4517, aspect: number, label: string): LessonArt {
  return { source: ART_4517[name], aspect, label };
}

/** Lesson 4.5.16 artwork, cut from its mockup (`assets/lessons/4-5-16`). */
function art4516(name: Art4516, aspect: number, label: string): LessonArt {
  return { source: ART_4516[name], aspect, label };
}

/** Lesson 4.5.15 artwork, cut from its mockup (`assets/lessons/4-5-15`). */
function art4515(name: Art4515, aspect: number, label: string): LessonArt {
  return { source: ART_4515[name], aspect, label };
}

/** Lesson 4.5.14 artwork, cut from its mockup (`assets/lessons/4-5-14`). */
function art4514(name: Art4514, aspect: number, label: string): LessonArt {
  return { source: ART_4514[name], aspect, label };
}

/** Lesson 4.5.13 artwork, cut from its mockup (`assets/lessons/4-5-13`). */
function art4513(name: Art4513, aspect: number, label: string): LessonArt {
  return { source: ART_4513[name], aspect, label };
}

/** Lesson 4.5.12 artwork, cut from its mockup (`assets/lessons/4-5-12`). */
function art4512(name: Art4512, aspect: number, label: string): LessonArt {
  return { source: ART_4512[name], aspect, label };
}

/** Lesson 4.5.11 artwork, cut from its mockup (`assets/lessons/4-5-11`). */
function art4511(name: Art4511, aspect: number, label: string): LessonArt {
  return { source: ART_4511[name], aspect, label };
}

/** Lesson 4.5.10 artwork, cut from its mockup (`assets/lessons/4-5-10`). */
function art4510(name: Art4510, aspect: number, label: string): LessonArt {
  return { source: ART_4510[name], aspect, label };
}

/** Lesson 4.5.9 artwork, cut from its mockup (`assets/lessons/4-5-9`). */
function art459(name: Art459, aspect: number, label: string): LessonArt {
  return { source: ART_459[name], aspect, label };
}

/** Lesson 4.5.8 artwork, cut from its mockup (`assets/lessons/4-5-8`). */
function art458(name: Art458, aspect: number, label: string): LessonArt {
  return { source: ART_458[name], aspect, label };
}

/** Lesson 4.5.7 artwork, cut from its mockup (`assets/lessons/4-5-7`). */
function art457(name: Art457, aspect: number, label: string): LessonArt {
  return { source: ART_457[name], aspect, label };
}

/** Lesson 4.5.6 artwork, cut from its mockup (`assets/lessons/4-5-6`). */
function art456(name: Art456, aspect: number, label: string): LessonArt {
  return { source: ART_456[name], aspect, label };
}

/** Lesson 4.5.5 artwork, cut from its mockup (`assets/lessons/4-5-5`). */
function art455(name: Art455, aspect: number, label: string): LessonArt {
  return { source: ART_455[name], aspect, label };
}

/** Lesson 4.5.4 artwork, cut from its mockup (`assets/lessons/4-5-4`). */
function art454(name: Art454, aspect: number, label: string): LessonArt {
  return { source: ART_454[name], aspect, label };
}

/** Lesson 4.5.3 artwork, cut from its mockup (`assets/lessons/4-5-3`). */
function art453(name: Art453, aspect: number, label: string): LessonArt {
  return { source: ART_453[name], aspect, label };
}

/** Lesson 4.5.2 artwork, cut from its mockup (`assets/lessons/4-5-2`). */
function art452(name: Art452, aspect: number, label: string): LessonArt {
  return { source: ART_452[name], aspect, label };
}

/** Lesson 4.5.1 artwork, cut from its mockup (`assets/lessons/4-5-1`). */
function art451(name: Art451, aspect: number, label: string): LessonArt {
  return { source: ART_451[name], aspect, label };
}

/** Lesson 4.4.25 artwork, cut from its mockup (`assets/lessons/4-4-25`). */
function art4425(name: Art4425, aspect: number, label: string): LessonArt {
  return { source: ART_4425[name], aspect, label };
}

/** Lesson 4.4.24 artwork, cut from its mockup (`assets/lessons/4-4-24`). */
function art4424(name: Art4424, aspect: number, label: string): LessonArt {
  return { source: ART_4424[name], aspect, label };
}

/** Lesson 4.4.23 artwork, cut from its mockup (`assets/lessons/4-4-23`). */
function art4423(name: Art4423, aspect: number, label: string): LessonArt {
  return { source: ART_4423[name], aspect, label };
}

/** Lesson 4.4.22 artwork, cut from its mockup (`assets/lessons/4-4-22`). */
function art4422(name: Art4422, aspect: number, label: string): LessonArt {
  return { source: ART_4422[name], aspect, label };
}

/** Lesson 4.4.21 artwork, cut from its mockup (`assets/lessons/4-4-21`). */
function art4421(name: Art4421, aspect: number, label: string): LessonArt {
  return { source: ART_4421[name], aspect, label };
}

/** Lesson 4.4.20 artwork, cut from its mockup (`assets/lessons/4-4-20`). */
function art4420(name: Art4420, aspect: number, label: string): LessonArt {
  return { source: ART_4420[name], aspect, label };
}

/** Lesson 4.4.19 artwork, cut from its mockup (`assets/lessons/4-4-19`). */
function art4419(name: Art4419, aspect: number, label: string): LessonArt {
  return { source: ART_4419[name], aspect, label };
}

/** Lesson 4.4.18 artwork, cut from its mockup (`assets/lessons/4-4-18`). */
function art4418(name: Art4418, aspect: number, label: string): LessonArt {
  return { source: ART_4418[name], aspect, label };
}

/** Lesson 4.4.17 artwork, cut from its mockup (`assets/lessons/4-4-17`). */
function art4417(name: Art4417, aspect: number, label: string): LessonArt {
  return { source: ART_4417[name], aspect, label };
}

/** Lesson 4.4.16 artwork, cut from its mockup (`assets/lessons/4-4-16`). */
function art4416(name: Art4416, aspect: number, label: string): LessonArt {
  return { source: ART_4416[name], aspect, label };
}

/** Lesson 4.4.15 artwork, cut from its mockup (`assets/lessons/4-4-15`). */
function art4415(name: Art4415, aspect: number, label: string): LessonArt {
  return { source: ART_4415[name], aspect, label };
}

/** Lesson 4.4.14 artwork, cut from its mockup (`assets/lessons/4-4-14`). */
function art4414(name: Art4414, aspect: number, label: string): LessonArt {
  return { source: ART_4414[name], aspect, label };
}

/** Lesson 4.4.13 artwork, cut from its mockup (`assets/lessons/4-4-13`). */
function art4413(name: Art4413, aspect: number, label: string): LessonArt {
  return { source: ART_4413[name], aspect, label };
}

/** Lesson 4.4.12 artwork, cut from its mockup (`assets/lessons/4-4-12`). */
function art4412(name: Art4412, aspect: number, label: string): LessonArt {
  return { source: ART_4412[name], aspect, label };
}

/** Lesson 4.4.11 artwork, cut from its mockup (`assets/lessons/4-4-11`). */
function art4411(name: Art4411, aspect: number, label: string): LessonArt {
  return { source: ART_4411[name], aspect, label };
}

/** Lesson 4.4.10 artwork, cut from its mockup (`assets/lessons/4-4-10`). */
function art4410(name: Art4410, aspect: number, label: string): LessonArt {
  return { source: ART_4410[name], aspect, label };
}

/** Lesson 4.4.9 artwork, cut from its mockup (`assets/lessons/4-4-9`). */
function art449(name: Art449, aspect: number, label: string): LessonArt {
  return { source: ART_449[name], aspect, label };
}

/** Lesson 4.4.8 artwork, cut from its mockup (`assets/lessons/4-4-8`). */
function art448(name: Art448, aspect: number, label: string): LessonArt {
  return { source: ART_448[name], aspect, label };
}

/** Lesson 4.4.7 artwork, cut from its mockup (`assets/lessons/4-4-7`). */
function art447(name: Art447, aspect: number, label: string): LessonArt {
  return { source: ART_447[name], aspect, label };
}

/** Lesson 4.4.6 artwork, cut from its mockup (`assets/lessons/4-4-6`). */
function art446(name: Art446, aspect: number, label: string): LessonArt {
  return { source: ART_446[name], aspect, label };
}

/** Lesson 4.4.5 artwork, cut from its mockup (`assets/lessons/4-4-5`). */
function art445(name: Art445, aspect: number, label: string): LessonArt {
  return { source: ART_445[name], aspect, label };
}

/** Lesson 4.4.4 artwork, cut from its mockup (`assets/lessons/4-4-4`). */
function art444(name: Art444, aspect: number, label: string): LessonArt {
  return { source: ART_444[name], aspect, label };
}

/** Lesson 4.4.3 artwork, cut from its mockup (`assets/lessons/4-4-3`). */
function art443(name: Art443, aspect: number, label: string): LessonArt {
  return { source: ART_443[name], aspect, label };
}

/** Lesson 4.4.2 artwork, cut from its mockup (`assets/lessons/4-4-2`). */
function art442(name: Art442, aspect: number, label: string): LessonArt {
  return { source: ART_442[name], aspect, label };
}

/** Lesson 4.4.1 artwork, cut from its mockup (`assets/lessons/4-4-1`). */
function art441(name: Art441, aspect: number, label: string): LessonArt {
  return { source: ART_441[name], aspect, label };
}

/** Lesson 4.3.17 artwork, cut from its mockup (`assets/lessons/4-3-17`). */
function art4317(name: Art4317, aspect: number, label: string): LessonArt {
  return { source: ART_4317[name], aspect, label };
}

/** Lesson 4.3.16 artwork, cut from its mockup (`assets/lessons/4-3-16`). */
function art4316(name: Art4316, aspect: number, label: string): LessonArt {
  return { source: ART_4316[name], aspect, label };
}

/** Lesson 4.3.15 artwork, cut from its mockup (`assets/lessons/4-3-15`). */
function art4315(name: Art4315, aspect: number, label: string): LessonArt {
  return { source: ART_4315[name], aspect, label };
}

/** Lesson 4.3.14 artwork, cut from its mockup (`assets/lessons/4-3-14`). */
function art4314(name: Art4314, aspect: number, label: string): LessonArt {
  return { source: ART_4314[name], aspect, label };
}

/** Lesson 4.3.13 artwork, cut from its mockup (`assets/lessons/4-3-13`). */
function art4313(name: Art4313, aspect: number, label: string): LessonArt {
  return { source: ART_4313[name], aspect, label };
}

/** Lesson 4.3.12 artwork, cut from its mockup (`assets/lessons/4-3-12`). */
function art4312(name: Art4312, aspect: number, label: string): LessonArt {
  return { source: ART_4312[name], aspect, label };
}

/** Lesson 4.3.11 artwork, cut from its mockup (`assets/lessons/4-3-11`). */
function art4311(name: Art4311, aspect: number, label: string): LessonArt {
  return { source: ART_4311[name], aspect, label };
}

/** Lesson 4.3.10 artwork, cut from its mockup (`assets/lessons/4-3-10`). */
function art4310(name: Art4310, aspect: number, label: string): LessonArt {
  return { source: ART_4310[name], aspect, label };
}

/** Lesson 4.3.9 artwork, cut from its mockup (`assets/lessons/4-3-9`). */
function art439(name: Art439, aspect: number, label: string): LessonArt {
  return { source: ART_439[name], aspect, label };
}

/** Lesson 4.3.8 artwork, cut from its mockup (`assets/lessons/4-3-8`). */
function art438(name: Art438, aspect: number, label: string): LessonArt {
  return { source: ART_438[name], aspect, label };
}

/** Lesson 4.3.7 artwork, cut from its mockup (`assets/lessons/4-3-7`). */
function art437(name: Art437, aspect: number, label: string): LessonArt {
  return { source: ART_437[name], aspect, label };
}

/** Lesson 4.3.6 artwork, cut from its mockup (`assets/lessons/4-3-6`). */
function art436(name: Art436, aspect: number, label: string): LessonArt {
  return { source: ART_436[name], aspect, label };
}

/** Lesson 4.3.5 artwork, cut from its mockup (`assets/lessons/4-3-5`). */
function art435(name: Art435, aspect: number, label: string): LessonArt {
  return { source: ART_435[name], aspect, label };
}

/** Lesson 4.3.4 artwork, cut from its mockup (`assets/lessons/4-3-4`). */
function art434(name: Art434, aspect: number, label: string): LessonArt {
  return { source: ART_434[name], aspect, label };
}

/** Lesson 4.3.1 artwork, cut from its mockup (`assets/lessons/4-3-1`). */
function art431(name: Art431, aspect: number, label: string): LessonArt {
  return { source: ART_431[name], aspect, label };
}

/** Lesson 4.3.2 artwork, cut from its mockup (`assets/lessons/4-3-2`). */
function art432(name: Art432, aspect: number, label: string): LessonArt {
  return { source: ART_432[name], aspect, label };
}

/** Lesson 4.2.41 artwork, cut from its mockup (`assets/lessons/4-2-41`). */
function art4241(name: Art4241, aspect: number, label: string): LessonArt {
  return { source: ART_4241[name], aspect, label };
}

/** Lesson 4.2.40 artwork, cut from its mockup (`assets/lessons/4-2-40`). */
function art4240(name: Art4240, aspect: number, label: string): LessonArt {
  return { source: ART_4240[name], aspect, label };
}

/** Lesson 4.2.39 artwork, cut from its mockup (`assets/lessons/4-2-39`). */
function art4239(name: Art4239, aspect: number, label: string): LessonArt {
  return { source: ART_4239[name], aspect, label };
}

/** Lesson 4.2.38 artwork, cut from its mockup (`assets/lessons/4-2-38`). */
function art4238(name: Art4238, aspect: number, label: string): LessonArt {
  return { source: ART_4238[name], aspect, label };
}

/** Lesson 4.2.37 artwork, cut from its mockup (`assets/lessons/4-2-37`). */
function art4237(name: Art4237, aspect: number, label: string): LessonArt {
  return { source: ART_4237[name], aspect, label };
}

/** Lesson 4.2.36 artwork, cut from its mockup (`assets/lessons/4-2-36`). */
function art4236(name: Art4236, aspect: number, label: string): LessonArt {
  return { source: ART_4236[name], aspect, label };
}

/** Lesson 4.2.35 artwork, cut from its mockup (`assets/lessons/4-2-35`). */
function art4235(name: Art4235, aspect: number, label: string): LessonArt {
  return { source: ART_4235[name], aspect, label };
}

/** Lesson 4.2.34 artwork, cut from its mockup (`assets/lessons/4-2-34`). */
function art4234(name: Art4234, aspect: number, label: string): LessonArt {
  return { source: ART_4234[name], aspect, label };
}

/** Lesson 4.2.33 artwork, cut from its mockup (`assets/lessons/4-2-33`). */
function art4233(name: Art4233, aspect: number, label: string): LessonArt {
  return { source: ART_4233[name], aspect, label };
}

/** Lesson 4.2.32 artwork, cut from its mockup (`assets/lessons/4-2-32`). */
function art4232(name: Art4232, aspect: number, label: string): LessonArt {
  return { source: ART_4232[name], aspect, label };
}

/** Lesson 4.2.31 artwork, cut from its mockup (`assets/lessons/4-2-31`). */
function art4231(name: Art4231, aspect: number, label: string): LessonArt {
  return { source: ART_4231[name], aspect, label };
}

/** Lesson 4.2.30 artwork, cut from its mockup (`assets/lessons/4-2-30`). */
function art4230(name: Art4230, aspect: number, label: string): LessonArt {
  return { source: ART_4230[name], aspect, label };
}

/** Lesson 4.2.29 artwork, cut from its mockup (`assets/lessons/4-2-29`). */
function art4229(name: Art4229, aspect: number, label: string): LessonArt {
  return { source: ART_4229[name], aspect, label };
}

/** Lesson 4.2.28 artwork, cut from its mockup (`assets/lessons/4-2-28`). */
function art4228(name: Art4228, aspect: number, label: string): LessonArt {
  return { source: ART_4228[name], aspect, label };
}

/** Lesson 4.2.27 artwork, cut from its mockup (`assets/lessons/4-2-27`). */
function art4227(name: Art4227, aspect: number, label: string): LessonArt {
  return { source: ART_4227[name], aspect, label };
}

/** Lesson 4.2.26 artwork, cut from its mockup (`assets/lessons/4-2-26`). */
function art4226(name: Art4226, aspect: number, label: string): LessonArt {
  return { source: ART_4226[name], aspect, label };
}

/** Lesson 4.2.25 artwork, cut from its mockup (`assets/lessons/4-2-25`). */
function art4225(name: Art4225, aspect: number, label: string): LessonArt {
  return { source: ART_4225[name], aspect, label };
}

/** Lesson 4.2.24 artwork, cut from its mockup (`assets/lessons/4-2-24`). */
function art4224(name: Art4224, aspect: number, label: string): LessonArt {
  return { source: ART_4224[name], aspect, label };
}

/** Lesson 4.2.23 artwork, cut from its mockup (`assets/lessons/4-2-23`). */
function art4223(name: Art4223, aspect: number, label: string): LessonArt {
  return { source: ART_4223[name], aspect, label };
}

/** Lesson 4.2.22 artwork, cut from its mockup (`assets/lessons/4-2-22`). */
function art4222(name: Art4222, aspect: number, label: string): LessonArt {
  return { source: ART_4222[name], aspect, label };
}

/** Lesson 4.2.21 artwork, cut from its mockup (`assets/lessons/4-2-21`). */
function art4221(name: Art4221, aspect: number, label: string): LessonArt {
  return { source: ART_4221[name], aspect, label };
}

/** Lesson 4.2.20 artwork, cut from its mockup (`assets/lessons/4-2-20`). */
function art4220(name: Art4220, aspect: number, label: string): LessonArt {
  return { source: ART_4220[name], aspect, label };
}

/** Lesson 4.2.19 artwork, cut from its mockup (`assets/lessons/4-2-19`). */
function art4219(name: Art4219, aspect: number, label: string): LessonArt {
  return { source: ART_4219[name], aspect, label };
}

/** Lesson 4.2.18 artwork, cut from its mockup (`assets/lessons/4-2-18`). */
function art4218(name: Art4218, aspect: number, label: string): LessonArt {
  return { source: ART_4218[name], aspect, label };
}

/** Lesson 4.2.17 artwork, cut from its mockup (`assets/lessons/4-2-17`). */
function art4217(name: Art4217, aspect: number, label: string): LessonArt {
  return { source: ART_4217[name], aspect, label };
}

/** Lesson 4.2.16 artwork, cut from its mockup (`assets/lessons/4-2-16`). */
function art4216(name: Art4216, aspect: number, label: string): LessonArt {
  return { source: ART_4216[name], aspect, label };
}

/** Lesson 4.2.15 artwork, cut from its mockup (`assets/lessons/4-2-15`). */
function art4215(name: Art4215, aspect: number, label: string): LessonArt {
  return { source: ART_4215[name], aspect, label };
}

/** Lesson 4.2.14 artwork, cut from its mockup (`assets/lessons/4-2-14`). */
function art4214(name: Art4214, aspect: number, label: string): LessonArt {
  return { source: ART_4214[name], aspect, label };
}

/** Lesson 4.2.13 artwork, cut from its mockup (`assets/lessons/4-2-13`). */
function art4213(name: Art4213, aspect: number, label: string): LessonArt {
  return { source: ART_4213[name], aspect, label };
}

/** Lesson 4.2.12 artwork, cut from its mockup (`assets/lessons/4-2-12`). */
function art4212(name: Art4212, aspect: number, label: string): LessonArt {
  return { source: ART_4212[name], aspect, label };
}

/** Lesson 4.2.11 artwork, cut from its mockup (`assets/lessons/4-2-11`). */
function art4211(name: Art4211, aspect: number, label: string): LessonArt {
  return { source: ART_4211[name], aspect, label };
}

/** Lesson 4.2.10 artwork, cut from its mockup (`assets/lessons/4-2-10`). */
function art4210(name: Art4210, aspect: number, label: string): LessonArt {
  return { source: ART_4210[name], aspect, label };
}

/** Lesson 4.2.9 artwork, cut from its mockup (`assets/lessons/4-2-9`). */
function art429(name: Art429, aspect: number, label: string): LessonArt {
  return { source: ART_429[name], aspect, label };
}

/** Lesson 4.2.8 artwork, cut from its mockup (`assets/lessons/4-2-8`). */
function art428(name: Art428, aspect: number, label: string): LessonArt {
  return { source: ART_428[name], aspect, label };
}

/** Lesson 4.2.7 artwork, cut from its mockup (`assets/lessons/4-2-7`). */
function art427(name: Art427, aspect: number, label: string): LessonArt {
  return { source: ART_427[name], aspect, label };
}

/** Lesson 4.2.6 artwork, cut from its mockup (`assets/lessons/4-2-6`). */
function art426(name: Art426, aspect: number, label: string): LessonArt {
  return { source: ART_426[name], aspect, label };
}

/** Lesson 4.2.5 artwork, cut from its mockup (`assets/lessons/4-2-5`). */
function art425(name: Art425, aspect: number, label: string): LessonArt {
  return { source: ART_425[name], aspect, label };
}

/** Lesson 4.2.4 artwork, cut from its mockup (`assets/lessons/4-2-4`). */
function art424(name: Art424, aspect: number, label: string): LessonArt {
  return { source: ART_424[name], aspect, label };
}

/** Lesson 4.2.3 artwork, cut from its mockup (`assets/lessons/4-2-3`). */
function art423(name: Art423, aspect: number, label: string): LessonArt {
  return { source: ART_423[name], aspect, label };
}

/** Lesson 4.2.2 artwork, cut from its mockup (`assets/lessons/4-2-2`). */
function art422(name: Art422, aspect: number, label: string): LessonArt {
  return { source: ART_422[name], aspect, label };
}

/** Lesson 4.2.1 artwork, cut from its mockup (`assets/lessons/4-2-1`). */
function art421(name: Art421, aspect: number, label: string): LessonArt {
  return { source: ART_421[name], aspect, label };
}

/** Lesson 4.1.35 artwork, cut from its mockup (`assets/lessons/4-1-35`). */
function art4135(name: Art4135, aspect: number, label: string): LessonArt {
  return { source: ART_4135[name], aspect, label };
}

/** Lesson 4.1.34 artwork, cut from its mockup (`assets/lessons/4-1-34`). */
function art4134(name: Art4134, aspect: number, label: string): LessonArt {
  return { source: ART_4134[name], aspect, label };
}

/** Lesson 4.1.33 artwork, cut from its mockup (`assets/lessons/4-1-33`). */
function art4133(name: Art4133, aspect: number, label: string): LessonArt {
  return { source: ART_4133[name], aspect, label };
}

/** Lesson 4.1.32 artwork, cut from its mockup (`assets/lessons/4-1-32`). */
function art4132(name: Art4132, aspect: number, label: string): LessonArt {
  return { source: ART_4132[name], aspect, label };
}

/** Lesson 4.1.31 artwork, cut from its mockup (`assets/lessons/4-1-31`). */
function art4131(name: Art4131, aspect: number, label: string): LessonArt {
  return { source: ART_4131[name], aspect, label };
}

/** Lesson 4.1.30 artwork, cut from its mockup (`assets/lessons/4-1-30`). */
function art4130(name: Art4130, aspect: number, label: string): LessonArt {
  return { source: ART_4130[name], aspect, label };
}

/** Lesson 4.1.29 artwork, cut from its mockup (`assets/lessons/4-1-29`). */
function art4129(name: Art4129, aspect: number, label: string): LessonArt {
  return { source: ART_4129[name], aspect, label };
}

/** Lesson 4.1.28 artwork, cut from its mockup (`assets/lessons/4-1-28`). */
function art4128(name: Art4128, aspect: number, label: string): LessonArt {
  return { source: ART_4128[name], aspect, label };
}

/** Lesson 4.1.27 artwork, cut from its mockup (`assets/lessons/4-1-27`). */
function art4127(name: Art4127, aspect: number, label: string): LessonArt {
  return { source: ART_4127[name], aspect, label };
}

/** Lesson 4.1.26 artwork, cut from its mockup (`assets/lessons/4-1-26`). */
function art4126(name: Art4126, aspect: number, label: string): LessonArt {
  return { source: ART_4126[name], aspect, label };
}

/** Lesson 4.1.25 artwork, cut from its mockup (`assets/lessons/4-1-25`). */
function art4125(name: Art4125, aspect: number, label: string): LessonArt {
  return { source: ART_4125[name], aspect, label };
}

/** Lesson 4.1.24 artwork, cut from its mockup (`assets/lessons/4-1-24`). */
function art4124(name: Art4124, aspect: number, label: string): LessonArt {
  return { source: ART_4124[name], aspect, label };
}

/** Lesson 4.1.23 artwork, cut from its mockup (`assets/lessons/4-1-23`). */
function art4123(name: Art4123, aspect: number, label: string): LessonArt {
  return { source: ART_4123[name], aspect, label };
}

/** Lesson 4.1.22 artwork, cut from its mockup (`assets/lessons/4-1-22`). */
function art4122(name: Art4122, aspect: number, label: string): LessonArt {
  return { source: ART_4122[name], aspect, label };
}

/** Lesson 4.1.21 artwork, cut from its mockup (`assets/lessons/4-1-21`). */
function art4121(name: Art4121, aspect: number, label: string): LessonArt {
  return { source: ART_4121[name], aspect, label };
}

/** Lesson 4.1.20 artwork, cut from its mockup (`assets/lessons/4-1-20`). */
function art4120(name: Art4120, aspect: number, label: string): LessonArt {
  return { source: ART_4120[name], aspect, label };
}

/** Lesson 4.1.19 artwork, cut from its mockup (`assets/lessons/4-1-19`). */
function art4119(name: Art4119, aspect: number, label: string): LessonArt {
  return { source: ART_4119[name], aspect, label };
}

/** Lesson 4.1.18 artwork, cut from its mockup (`assets/lessons/4-1-18`). */
function art4118(name: Art4118, aspect: number, label: string): LessonArt {
  return { source: ART_4118[name], aspect, label };
}

/** Lesson 4.1.17 artwork, cut from its mockup (`assets/lessons/4-1-17`). */
function art4117(name: Art4117, aspect: number, label: string): LessonArt {
  return { source: ART_4117[name], aspect, label };
}

/** Lesson 4.1.16 artwork, cut from its mockup (`assets/lessons/4-1-16`). */
function art4116(name: Art4116, aspect: number, label: string): LessonArt {
  return { source: ART_4116[name], aspect, label };
}

/** Lesson 4.1.15 artwork, cut from its mockup (`assets/lessons/4-1-15`). */
function art4115(name: Art4115, aspect: number, label: string): LessonArt {
  return { source: ART_4115[name], aspect, label };
}

/** Lesson 4.1.14 artwork, cut from its mockup (`assets/lessons/4-1-14`). */
function art4114(name: Art4114, aspect: number, label: string): LessonArt {
  return { source: ART_4114[name], aspect, label };
}

/** Lesson 4.1.13 artwork, cut from its mockup (`assets/lessons/4-1-13`). */
function art4113(name: Art4113, aspect: number, label: string): LessonArt {
  return { source: ART_4113[name], aspect, label };
}

/** Lesson 4.1.12 artwork, cut from its mockup (`assets/lessons/4-1-12`). */
function art4112(name: Art4112, aspect: number, label: string): LessonArt {
  return { source: ART_4112[name], aspect, label };
}

/** Lesson 4.1.11 artwork, cut from its mockup (`assets/lessons/4-1-11`). */
function art4111(name: Art4111, aspect: number, label: string): LessonArt {
  return { source: ART_4111[name], aspect, label };
}

/** Lesson 4.1.10 artwork, cut from its mockup (`assets/lessons/4-1-10`). */
function art4110(name: Art4110, aspect: number, label: string): LessonArt {
  return { source: ART_4110[name], aspect, label };
}

/** Lesson 4.1.9 artwork, cut from its mockup (`assets/lessons/4-1-9`). */
function art419(name: Art419, aspect: number, label: string): LessonArt {
  return { source: ART_419[name], aspect, label };
}

/** Lesson 4.1.8 artwork, cut from its mockup (`assets/lessons/4-1-8`). */
function art418(name: Art418, aspect: number, label: string): LessonArt {
  return { source: ART_418[name], aspect, label };
}

/** Lesson 4.1.7 artwork, cut from its mockup (`assets/lessons/4-1-7`). */
function art417(name: Art417, aspect: number, label: string): LessonArt {
  return { source: ART_417[name], aspect, label };
}

/** Lesson 4.1.6 artwork, cut from its mockup (`assets/lessons/4-1-6`). */
function art416(name: Art416, aspect: number, label: string): LessonArt {
  return { source: ART_416[name], aspect, label };
}

/** Lesson 4.1.5 artwork, cut from its mockup (`assets/lessons/4-1-5`). */
function art415(name: Art415, aspect: number, label: string): LessonArt {
  return { source: ART_415[name], aspect, label };
}

/** Lesson 4.1.4 artwork, cut from its mockup (`assets/lessons/4-1-4`). */
function art414(name: Art414, aspect: number, label: string): LessonArt {
  return { source: ART_414[name], aspect, label };
}

/** Lesson 4.1.3 artwork, cut from its mockup (`assets/lessons/4-1-3`). */
function art413(name: Art413, aspect: number, label: string): LessonArt {
  return { source: ART_413[name], aspect, label };
}

/** Lesson 4.1.2 artwork, cut from its mockup (`assets/lessons/4-1-2`). */
function art412(name: Art412, aspect: number, label: string): LessonArt {
  return { source: ART_412[name], aspect, label };
}

/** Lesson 4.1.1 artwork, cut from its mockup (`assets/lessons/4-1-1`). */
function art411(name: Art411, aspect: number, label: string): LessonArt {
  return { source: ART_411[name], aspect, label };
}

/** Lesson 3.5.21 artwork, cut from its mockup (`assets/lessons/3-5-21`). */
function art3521(name: Art3521, aspect: number, label: string): LessonArt {
  return { source: ART_3521[name], aspect, label };
}

/** Lesson 3.5.20 artwork, cut from its mockup (`assets/lessons/3-5-20`). */
function art3520(name: Art3520, aspect: number, label: string): LessonArt {
  return { source: ART_3520[name], aspect, label };
}

/** Lesson 3.5.19 artwork, cut from its mockup (`assets/lessons/3-5-19`). */
function art3519(name: Art3519, aspect: number, label: string): LessonArt {
  return { source: ART_3519[name], aspect, label };
}

/** Lesson 3.5.18 artwork, cut from its mockup (`assets/lessons/3-5-18`). */
function art3518(name: Art3518, aspect: number, label: string): LessonArt {
  return { source: ART_3518[name], aspect, label };
}

/** Lesson 3.5.17 artwork, cut from its mockup (`assets/lessons/3-5-17`). */
function art3517(name: Art3517, aspect: number, label: string): LessonArt {
  return { source: ART_3517[name], aspect, label };
}

/** Lesson 3.5.16 artwork, cut from its mockup (`assets/lessons/3-5-16`). */
function art3516(name: Art3516, aspect: number, label: string): LessonArt {
  return { source: ART_3516[name], aspect, label };
}

/** Lesson 3.5.15 artwork, cut from its mockup (`assets/lessons/3-5-15`). */
function art3515(name: Art3515, aspect: number, label: string): LessonArt {
  return { source: ART_3515[name], aspect, label };
}

/** Lesson 3.5.14 artwork, cut from its mockup (`assets/lessons/3-5-14`). */
function art3514(name: Art3514, aspect: number, label: string): LessonArt {
  return { source: ART_3514[name], aspect, label };
}

/** Lesson 3.5.13 artwork, cut from its mockup (`assets/lessons/3-5-13`). */
function art3513(name: Art3513, aspect: number, label: string): LessonArt {
  return { source: ART_3513[name], aspect, label };
}

/** Lesson 3.5.12 artwork, cut from its mockup (`assets/lessons/3-5-12`). */
function art3512(name: Art3512, aspect: number, label: string): LessonArt {
  return { source: ART_3512[name], aspect, label };
}

/** Lesson 3.5.11 artwork, cut from its mockup (`assets/lessons/3-5-11`). */
function art3511(name: Art3511, aspect: number, label: string): LessonArt {
  return { source: ART_3511[name], aspect, label };
}

/** Lesson 3.5.10 artwork, cut from its mockup (`assets/lessons/3-5-10`). */
function art3510(name: Art3510, aspect: number, label: string): LessonArt {
  return { source: ART_3510[name], aspect, label };
}

/** Lesson 3.5.9 artwork, cut from its mockup (`assets/lessons/3-5-9`). */
function art359(name: Art359, aspect: number, label: string): LessonArt {
  return { source: ART_359[name], aspect, label };
}

/** Lesson 3.5.8 artwork, cut from its mockup (`assets/lessons/3-5-8`). */
function art358(name: Art358, aspect: number, label: string): LessonArt {
  return { source: ART_358[name], aspect, label };
}

/** Lesson 3.5.7 artwork, cut from its mockup (`assets/lessons/3-5-7`). */
function art357(name: Art357, aspect: number, label: string): LessonArt {
  return { source: ART_357[name], aspect, label };
}

/** Lesson 3.5.6 artwork, cut from its mockup (`assets/lessons/3-5-6`). */
function art356(name: Art356, aspect: number, label: string): LessonArt {
  return { source: ART_356[name], aspect, label };
}

/** Lesson 3.5.5 artwork, cut from its mockup (`assets/lessons/3-5-5`). */
function art355(name: Art355, aspect: number, label: string): LessonArt {
  return { source: ART_355[name], aspect, label };
}

/** Lesson 3.5.4 artwork, cut from its mockup (`assets/lessons/3-5-4`). */
function art354(name: Art354, aspect: number, label: string): LessonArt {
  return { source: ART_354[name], aspect, label };
}

/** Lesson 3.5.3 artwork, cut from its mockup (`assets/lessons/3-5-3`). */
function art353(name: Art353, aspect: number, label: string): LessonArt {
  return { source: ART_353[name], aspect, label };
}

/** Lesson 3.5.2 artwork, cut from its mockup (`assets/lessons/3-5-2`). */
function art352(name: Art352, aspect: number, label: string): LessonArt {
  return { source: ART_352[name], aspect, label };
}

/** Lesson 3.5.1 artwork, cut from its mockup (`assets/lessons/3-5-1`). */
function art351(name: Art351, aspect: number, label: string): LessonArt {
  return { source: ART_351[name], aspect, label };
}

/** Lesson 3.4.18 artwork, cut from its mockup (`assets/lessons/3-4-18`). */
function art3418(name: Art3418, aspect: number, label: string): LessonArt {
  return { source: ART_3418[name], aspect, label };
}

/** Lesson 3.4.17 artwork, cut from its mockup (`assets/lessons/3-4-17`). */
function art3417(name: Art3417, aspect: number, label: string): LessonArt {
  return { source: ART_3417[name], aspect, label };
}

/** Lesson 3.4.16 artwork, cut from its mockup (`assets/lessons/3-4-16`). */
function art3416(name: Art3416, aspect: number, label: string): LessonArt {
  return { source: ART_3416[name], aspect, label };
}

/** Lesson 3.4.15 artwork, cut from its mockup (`assets/lessons/3-4-15`). */
function art3415(name: Art3415, aspect: number, label: string): LessonArt {
  return { source: ART_3415[name], aspect, label };
}

/** Lesson 3.4.14 artwork, cut from its mockup (`assets/lessons/3-4-14`). */
function art3414(name: Art3414, aspect: number, label: string): LessonArt {
  return { source: ART_3414[name], aspect, label };
}

/** Lesson 3.4.13 artwork, cut from its mockup (`assets/lessons/3-4-13`). */
function art3413(name: Art3413, aspect: number, label: string): LessonArt {
  return { source: ART_3413[name], aspect, label };
}

/** Lesson 3.4.12 artwork, cut from its mockup (`assets/lessons/3-4-12`). */
function art3412(name: Art3412, aspect: number, label: string): LessonArt {
  return { source: ART_3412[name], aspect, label };
}

/** Lesson 3.4.11 artwork, cut from its mockup (`assets/lessons/3-4-11`). */
function art3411(name: Art3411, aspect: number, label: string): LessonArt {
  return { source: ART_3411[name], aspect, label };
}

/** Lesson 3.4.10 artwork, cut from its mockup (`assets/lessons/3-4-10`). */
function art3410(name: Art3410, aspect: number, label: string): LessonArt {
  return { source: ART_3410[name], aspect, label };
}

/** Lesson 3.4.9 artwork, cut from its mockup (`assets/lessons/3-4-9`). */
function art349(name: Art349, aspect: number, label: string): LessonArt {
  return { source: ART_349[name], aspect, label };
}

/** Lesson 3.4.8 artwork, cut from its mockup (`assets/lessons/3-4-8`). */
function art348(name: Art348, aspect: number, label: string): LessonArt {
  return { source: ART_348[name], aspect, label };
}

/** Lesson 3.4.7 artwork, cut from its mockup (`assets/lessons/3-4-7`). */
function art347(name: Art347, aspect: number, label: string): LessonArt {
  return { source: ART_347[name], aspect, label };
}

/** Lesson 3.4.6 artwork, cut from its mockup (`assets/lessons/3-4-6`). */
function art346(name: Art346, aspect: number, label: string): LessonArt {
  return { source: ART_346[name], aspect, label };
}

/** Lesson 3.4.5 artwork, cut from its mockup (`assets/lessons/3-4-5`). */
function art345(name: Art345, aspect: number, label: string): LessonArt {
  return { source: ART_345[name], aspect, label };
}

/** Lesson 3.4.4 artwork, cut from its mockup (`assets/lessons/3-4-4`). */
function art344(name: Art344, aspect: number, label: string): LessonArt {
  return { source: ART_344[name], aspect, label };
}

/** Lesson 3.4.3 artwork, cut from its mockup (`assets/lessons/3-4-3`). */
function art343(name: Art343, aspect: number, label: string): LessonArt {
  return { source: ART_343[name], aspect, label };
}

/** Lesson 3.4.2 artwork, cut from its mockup (`assets/lessons/3-4-2`). */
function art342(name: Art342, aspect: number, label: string): LessonArt {
  return { source: ART_342[name], aspect, label };
}

/** Lesson 3.4.1 artwork, cut from its mockup (`assets/lessons/3-4-1`). */
function art341(name: Art341, aspect: number, label: string): LessonArt {
  return { source: ART_341[name], aspect, label };
}

/** Lesson 3.3.25 artwork, cut from its mockup (`assets/lessons/3-3-25`). */
function art3325(name: Art3325, aspect: number, label: string): LessonArt {
  return { source: ART_3325[name], aspect, label };
}

/** Lesson 3.3.24 artwork, cut from its mockup (`assets/lessons/3-3-24`). */
function art3324(name: Art3324, aspect: number, label: string): LessonArt {
  return { source: ART_3324[name], aspect, label };
}

/** Lesson 3.3.23 artwork, cut from its mockup (`assets/lessons/3-3-23`). */
function art3323(name: Art3323, aspect: number, label: string): LessonArt {
  return { source: ART_3323[name], aspect, label };
}

/** Lesson 3.3.22 artwork, cut from its mockup (`assets/lessons/3-3-22`). */
function art3322(name: Art3322, aspect: number, label: string): LessonArt {
  return { source: ART_3322[name], aspect, label };
}

/** Lesson 3.3.21 artwork, cut from its mockup (`assets/lessons/3-3-21`). */
function art3321(name: Art3321, aspect: number, label: string): LessonArt {
  return { source: ART_3321[name], aspect, label };
}

/** Lesson 3.3.20 artwork, cut from its mockup (`assets/lessons/3-3-20`). */
function art3320(name: Art3320, aspect: number, label: string): LessonArt {
  return { source: ART_3320[name], aspect, label };
}

/** Lesson 3.3.19 artwork, cut from its mockup (`assets/lessons/3-3-19`). */
function art3319(name: Art3319, aspect: number, label: string): LessonArt {
  return { source: ART_3319[name], aspect, label };
}

/** Lesson 3.3.18 artwork, cut from its mockup (`assets/lessons/3-3-18`). */
function art3318(name: Art3318, aspect: number, label: string): LessonArt {
  return { source: ART_3318[name], aspect, label };
}

/** Lesson 3.3.17 artwork, cut from its mockup (`assets/lessons/3-3-17`). */
function art3317(name: Art3317, aspect: number, label: string): LessonArt {
  return { source: ART_3317[name], aspect, label };
}

/** Lesson 3.3.16 artwork, cut from its mockup (`assets/lessons/3-3-16`). */
function art3316(name: Art3316, aspect: number, label: string): LessonArt {
  return { source: ART_3316[name], aspect, label };
}

/** Lesson 3.3.15 artwork, cut from its mockup (`assets/lessons/3-3-15`). */
function art3315(name: Art3315, aspect: number, label: string): LessonArt {
  return { source: ART_3315[name], aspect, label };
}

/** Lesson 3.3.14 artwork, cut from its mockup (`assets/lessons/3-3-14`). */
function art3314(name: Art3314, aspect: number, label: string): LessonArt {
  return { source: ART_3314[name], aspect, label };
}

/** Lesson 3.3.13 artwork, cut from its mockup (`assets/lessons/3-3-13`). */
function art3313(name: Art3313, aspect: number, label: string): LessonArt {
  return { source: ART_3313[name], aspect, label };
}

/** Lesson 3.3.12 artwork, cut from its mockup (`assets/lessons/3-3-12`). */
function art3312(name: Art3312, aspect: number, label: string): LessonArt {
  return { source: ART_3312[name], aspect, label };
}

/** Lesson 3.3.11 artwork, cut from its mockup (`assets/lessons/3-3-11`). */
function art3311(name: Art3311, aspect: number, label: string): LessonArt {
  return { source: ART_3311[name], aspect, label };
}

/** Lesson 3.3.10 artwork, cut from its mockup (`assets/lessons/3-3-10`). */
function art3310(name: Art3310, aspect: number, label: string): LessonArt {
  return { source: ART_3310[name], aspect, label };
}

/** Lesson 3.3.9 artwork, cut from its mockup (`assets/lessons/3-3-9`). */
function art339(name: Art339, aspect: number, label: string): LessonArt {
  return { source: ART_339[name], aspect, label };
}

/** Lesson 3.3.8 artwork, cut from its mockup (`assets/lessons/3-3-8`). */
function art338(name: Art338, aspect: number, label: string): LessonArt {
  return { source: ART_338[name], aspect, label };
}

/** Lesson 3.3.7 artwork, cut from its mockup (`assets/lessons/3-3-7`). */
function art337(name: Art337, aspect: number, label: string): LessonArt {
  return { source: ART_337[name], aspect, label };
}

/** Lesson 3.3.6 artwork, cut from its mockup (`assets/lessons/3-3-6`). */
function art336(name: Art336, aspect: number, label: string): LessonArt {
  return { source: ART_336[name], aspect, label };
}

/** Lesson 3.3.5 artwork, cut from its mockup (`assets/lessons/3-3-5`). */
function art335(name: Art335, aspect: number, label: string): LessonArt {
  return { source: ART_335[name], aspect, label };
}

/** Lesson 3.3.4 artwork, cut from its mockup (`assets/lessons/3-3-4`). */
function art334(name: Art334, aspect: number, label: string): LessonArt {
  return { source: ART_334[name], aspect, label };
}

/** Lesson 3.3.3 artwork, cut from its mockup (`assets/lessons/3-3-3`). */
function art333(name: Art333, aspect: number, label: string): LessonArt {
  return { source: ART_333[name], aspect, label };
}

/** Lesson 3.3.2 artwork, cut from its mockup (`assets/lessons/3-3-2`). */
function art332(name: Art332, aspect: number, label: string): LessonArt {
  return { source: ART_332[name], aspect, label };
}

/** Lesson 3.3.1 artwork, cut from its mockup (`assets/lessons/3-3-1`). */
function art331(name: Art331, aspect: number, label: string): LessonArt {
  return { source: ART_331[name], aspect, label };
}

/** Lesson 3.2.13 artwork, cut from its mockup (`assets/lessons/3-2-13`). */
function art3213(name: Art3213, aspect: number, label: string): LessonArt {
  return { source: ART_3213[name], aspect, label };
}

/** Lesson 3.2.12 artwork, cut from its mockup (`assets/lessons/3-2-12`). */
function art3212(name: Art3212, aspect: number, label: string): LessonArt {
  return { source: ART_3212[name], aspect, label };
}

/** Lesson 3.2.11 artwork, cut from its mockup (`assets/lessons/3-2-11`). */
function art3211(name: Art3211, aspect: number, label: string): LessonArt {
  return { source: ART_3211[name], aspect, label };
}

/** Lesson 3.2.10 artwork, cut from its mockup (`assets/lessons/3-2-10`). */
function art3210(name: Art3210, aspect: number, label: string): LessonArt {
  return { source: ART_3210[name], aspect, label };
}

/** Lesson 3.2.9 artwork, cut from its mockup (`assets/lessons/3-2-9`). */
function art329(name: Art329, aspect: number, label: string): LessonArt {
  return { source: ART_329[name], aspect, label };
}

/** Lesson 3.2.8 artwork, cut from its mockup (`assets/lessons/3-2-8`). */
function art328(name: Art328, aspect: number, label: string): LessonArt {
  return { source: ART_328[name], aspect, label };
}

/** Lesson 3.2.7 artwork, cut from its mockup (`assets/lessons/3-2-7`). */
function art327(name: Art327, aspect: number, label: string): LessonArt {
  return { source: ART_327[name], aspect, label };
}

/** Lesson 3.2.6 artwork, cut from its mockup (`assets/lessons/3-2-6`). */
function art326(name: Art326, aspect: number, label: string): LessonArt {
  return { source: ART_326[name], aspect, label };
}

/** Lesson 3.2.5 artwork, cut from its mockup (`assets/lessons/3-2-5`). */
function art325(name: Art325, aspect: number, label: string): LessonArt {
  return { source: ART_325[name], aspect, label };
}

/** Lesson 3.2.4 artwork, cut from its mockup (`assets/lessons/3-2-4`). */
function art324(name: Art324, aspect: number, label: string): LessonArt {
  return { source: ART_324[name], aspect, label };
}

/** Lesson 3.2.3 artwork, cut from its mockup (`assets/lessons/3-2-3`). */
function art323(name: Art323, aspect: number, label: string): LessonArt {
  return { source: ART_323[name], aspect, label };
}

/** Lesson 3.2.2 artwork, cut from its mockup (`assets/lessons/3-2-2`). */
function art322(name: Art322, aspect: number, label: string): LessonArt {
  return { source: ART_322[name], aspect, label };
}

/** Lesson 3.2.1 artwork, cut from its mockup (`assets/lessons/3-2-1`). */
function art321(name: Art321, aspect: number, label: string): LessonArt {
  return { source: ART_321[name], aspect, label };
}

/** Lesson 3.1.20 artwork, cut from its mockup (`assets/lessons/3-1-20`). */
function art3120(name: Art3120, aspect: number, label: string): LessonArt {
  return { source: ART_3120[name], aspect, label };
}

/** Lesson 3.1.19 artwork, cut from its mockup (`assets/lessons/3-1-19`). */
function art3119(name: Art3119, aspect: number, label: string): LessonArt {
  return { source: ART_3119[name], aspect, label };
}

/** Lesson 3.1.18 artwork, cut from its mockup (`assets/lessons/3-1-18`). */
function art3118(name: Art3118, aspect: number, label: string): LessonArt {
  return { source: ART_3118[name], aspect, label };
}

/** Lesson 3.1.17 artwork, cut from its mockup (`assets/lessons/3-1-17`). */
function art3117(name: Art3117, aspect: number, label: string): LessonArt {
  return { source: ART_3117[name], aspect, label };
}

/** Lesson 3.1.16 artwork, cut from its mockup (`assets/lessons/3-1-16`). */
function art3116(name: Art3116, aspect: number, label: string): LessonArt {
  return { source: ART_3116[name], aspect, label };
}

/** Lesson 3.1.15 artwork, cut from its mockup (`assets/lessons/3-1-15`). */
function art3115(name: Art3115, aspect: number, label: string): LessonArt {
  return { source: ART_3115[name], aspect, label };
}

/** Lesson 3.1.14 artwork, cut from its mockup (`assets/lessons/3-1-14`). */
function art3114(name: Art3114, aspect: number, label: string): LessonArt {
  return { source: ART_3114[name], aspect, label };
}

/** Lesson 3.1.13 artwork, cut from its mockup (`assets/lessons/3-1-13`). */
function art3113(name: Art3113, aspect: number, label: string): LessonArt {
  return { source: ART_3113[name], aspect, label };
}

/** Lesson 3.1.12 artwork, cut from its mockup (`assets/lessons/3-1-12`). */
function art3112(name: Art3112, aspect: number, label: string): LessonArt {
  return { source: ART_3112[name], aspect, label };
}

/** Lesson 3.1.11 artwork, cut from its mockup (`assets/lessons/3-1-11`). */
function art3111(name: Art3111, aspect: number, label: string): LessonArt {
  return { source: ART_3111[name], aspect, label };
}

/** Lesson 3.1.10 artwork, cut from its mockup (`assets/lessons/3-1-10`). */
function art3110(name: Art3110, aspect: number, label: string): LessonArt {
  return { source: ART_3110[name], aspect, label };
}

/** Lesson 3.1.9 artwork, cut from its mockup (`assets/lessons/3-1-9`). */
function art319(name: Art319, aspect: number, label: string): LessonArt {
  return { source: ART_319[name], aspect, label };
}

/** Lesson 3.1.8 artwork, cut from its mockup (`assets/lessons/3-1-8`). */
function art318(name: Art318, aspect: number, label: string): LessonArt {
  return { source: ART_318[name], aspect, label };
}

/** Lesson 3.1.7 artwork, cut from its mockup (`assets/lessons/3-1-7`). */
function art317(name: Art317, aspect: number, label: string): LessonArt {
  return { source: ART_317[name], aspect, label };
}

/** Lesson 3.1.6 artwork, cut from its mockup (`assets/lessons/3-1-6`). */
function art316(name: Art316, aspect: number, label: string): LessonArt {
  return { source: ART_316[name], aspect, label };
}

/** Lesson 3.1.5 artwork, cut from its mockup (`assets/lessons/3-1-5`). */
function art315(name: Art315, aspect: number, label: string): LessonArt {
  return { source: ART_315[name], aspect, label };
}

/** Lesson 3.1.4 artwork, cut from its mockup (`assets/lessons/3-1-4`). */
function art314(name: Art314, aspect: number, label: string): LessonArt {
  return { source: ART_314[name], aspect, label };
}

/** Lesson 3.1.3 artwork, cut from its mockup (`assets/lessons/3-1-3`). */
function art313(name: Art313, aspect: number, label: string): LessonArt {
  return { source: ART_313[name], aspect, label };
}

/** Lesson 3.1.2 artwork, cut from its mockup (`assets/lessons/3-1-2`). */
function art312(name: Art312, aspect: number, label: string): LessonArt {
  return { source: ART_312[name], aspect, label };
}

/** Lesson 3.1.1 artwork, cut from its mockup (`assets/lessons/3-1-1`). */
function art311(name: Art311, aspect: number, label: string): LessonArt {
  return { source: ART_311[name], aspect, label };
}

/** Lesson 2.5.14 artwork, cut from its mockup (`assets/lessons/2-5-14`). */
function art2514(name: Art2514, aspect: number, label: string): LessonArt {
  return { source: ART_2514[name], aspect, label };
}

/** Lesson 2.5.13 artwork, cut from its mockup (`assets/lessons/2-5-13`). */
function art2513(name: Art2513, aspect: number, label: string): LessonArt {
  return { source: ART_2513[name], aspect, label };
}

/** Lesson 2.5.12 artwork, cut from its mockup (`assets/lessons/2-5-12`). */
function art2512(name: Art2512, aspect: number, label: string): LessonArt {
  return { source: ART_2512[name], aspect, label };
}

/** Lesson 2.5.11 artwork, cut from its mockup (`assets/lessons/2-5-11`). */
function art2511(name: Art2511, aspect: number, label: string): LessonArt {
  return { source: ART_2511[name], aspect, label };
}

/** Lesson 2.5.10 artwork, cut from its mockup (`assets/lessons/2-5-10`). */
function art2510(name: Art2510, aspect: number, label: string): LessonArt {
  return { source: ART_2510[name], aspect, label };
}

/** Lesson 2.5.9 artwork, cut from its mockup (`assets/lessons/2-5-9`). */
function art259(name: Art259, aspect: number, label: string): LessonArt {
  return { source: ART_259[name], aspect, label };
}

/** Lesson 2.5.8 artwork, cut from its mockup (`assets/lessons/2-5-8`). */
function art258(name: Art258, aspect: number, label: string): LessonArt {
  return { source: ART_258[name], aspect, label };
}

/** Lesson 2.5.7 artwork, cut from its mockup (`assets/lessons/2-5-7`). */
function art257(name: Art257, aspect: number, label: string): LessonArt {
  return { source: ART_257[name], aspect, label };
}

/** Lesson 2.5.6 artwork, cut from its mockup (`assets/lessons/2-5-6`). */
function art256(name: Art256, aspect: number, label: string): LessonArt {
  return { source: ART_256[name], aspect, label };
}

/** Lesson 2.5.5 artwork, cut from its mockup (`assets/lessons/2-5-5`). */
function art255(name: Art255, aspect: number, label: string): LessonArt {
  return { source: ART_255[name], aspect, label };
}

/** Lesson 2.5.4 artwork, cut from its mockup (`assets/lessons/2-5-4`). */
function art254(name: Art254, aspect: number, label: string): LessonArt {
  return { source: ART_254[name], aspect, label };
}

/** Lesson 2.5.3 artwork, cut from its mockup (`assets/lessons/2-5-3`). */
function art253(name: Art253, aspect: number, label: string): LessonArt {
  return { source: ART_253[name], aspect, label };
}

/** Lesson 2.5.2 artwork, cut from its mockup (`assets/lessons/2-5-2`). */
function art252(name: Art252, aspect: number, label: string): LessonArt {
  return { source: ART_252[name], aspect, label };
}

/** Lesson 2.5.1 artwork, cut from its mockup (`assets/lessons/2-5-1`). */
function art251(name: Art251, aspect: number, label: string): LessonArt {
  return { source: ART_251[name], aspect, label };
}

/** Lesson 2.4.17 artwork, cut from its mockups (`assets/lessons/2-4-17`). */
function art2417(name: Art2417, aspect: number, label: string): LessonArt {
  return { source: ART_2417[name], aspect, label };
}

/** Lesson 2.4.16 artwork, cut from its mockups (`assets/lessons/2-4-16`). */
function art2416(name: Art2416, aspect: number, label: string): LessonArt {
  return { source: ART_2416[name], aspect, label };
}

/** Lesson 2.4.15 artwork, cut from its mockups (`assets/lessons/2-4-15`). */
function art2415(name: Art2415, aspect: number, label: string): LessonArt {
  return { source: ART_2415[name], aspect, label };
}

/** Lesson 2.4.14 artwork, cut from its mockups (`assets/lessons/2-4-14`). */
function art2414(name: Art2414, aspect: number, label: string): LessonArt {
  return { source: ART_2414[name], aspect, label };
}

/** Lesson 2.4.13 artwork, cut from its mockups (`assets/lessons/2-4-13`). */
function art2413(name: Art2413, aspect: number, label: string): LessonArt {
  return { source: ART_2413[name], aspect, label };
}

/** Lesson 2.4.12 artwork, cut from its mockups (`assets/lessons/2-4-12`). */
function art2412(name: Art2412, aspect: number, label: string): LessonArt {
  return { source: ART_2412[name], aspect, label };
}

/** Lesson 2.4.11 artwork, cut from its mockups (`assets/lessons/2-4-11`). */
function art2411(name: Art2411, aspect: number, label: string): LessonArt {
  return { source: ART_2411[name], aspect, label };
}

/** Lesson 2.4.10 artwork, cut from its mockups (`assets/lessons/2-4-10`). */
function art2410(name: Art2410, aspect: number, label: string): LessonArt {
  return { source: ART_2410[name], aspect, label };
}

/** Lesson 2.4.9 artwork, cut from its mockups (`assets/lessons/2-4-9`). */
function art249(name: Art249, aspect: number, label: string): LessonArt {
  return { source: ART_249[name], aspect, label };
}

/** Lesson 2.4.8 artwork, cut from its mockups (`assets/lessons/2-4-8`). */
function art248(name: Art248, aspect: number, label: string): LessonArt {
  return { source: ART_248[name], aspect, label };
}

/** Lesson 2.4.7 artwork, cut from its mockups (`assets/lessons/2-4-7`). */
function art247(name: Art247, aspect: number, label: string): LessonArt {
  return { source: ART_247[name], aspect, label };
}

/** Lesson 2.4.6 artwork, cut from its mockups (`assets/lessons/2-4-6`). */
function art246(name: Art246, aspect: number, label: string): LessonArt {
  return { source: ART_246[name], aspect, label };
}

/** Lesson 2.4.5 artwork, cut from its mockups (`assets/lessons/2-4-5`). */
function art245(name: Art245, aspect: number, label: string): LessonArt {
  return { source: ART_245[name], aspect, label };
}

/** Lesson 2.4.4 artwork, cut from its mockups (`assets/lessons/2-4-4`). */
function art244(name: Art244, aspect: number, label: string): LessonArt {
  return { source: ART_244[name], aspect, label };
}

/** Lesson 2.4.3 artwork, cut from its mockups (`assets/lessons/2-4-3`). */
function art243(name: Art243, aspect: number, label: string): LessonArt {
  return { source: ART_243[name], aspect, label };
}

/** Lesson 2.4.2 artwork, cut from its mockups (`assets/lessons/2-4-2`). */
function art242(name: Art242, aspect: number, label: string): LessonArt {
  return { source: ART_242[name], aspect, label };
}

/** Lesson 2.4.1 artwork, cut from its mockups (`assets/lessons/2-4-1`). */
function art241(name: Art241, aspect: number, label: string): LessonArt {
  return { source: ART_241[name], aspect, label };
}

/** Lesson 2.3.14 artwork, cut from its mockups (`assets/lessons/2-3-14`). */
function art2314(name: Art2314, aspect: number, label: string): LessonArt {
  return { source: ART_2314[name], aspect, label };
}

/** Lesson 2.3.13 artwork, cut from its mockups (`assets/lessons/2-3-13`). */
function art2313(name: Art2313, aspect: number, label: string): LessonArt {
  return { source: ART_2313[name], aspect, label };
}

/** Lesson 2.3.12 artwork, cut from its mockups (`assets/lessons/2-3-12`). */
function art2312(name: Art2312, aspect: number, label: string): LessonArt {
  return { source: ART_2312[name], aspect, label };
}

/** Lesson 2.3.11 artwork, cut from its mockups (`assets/lessons/2-3-11`). */
function art2311(name: Art2311, aspect: number, label: string): LessonArt {
  return { source: ART_2311[name], aspect, label };
}

/** Lesson 2.3.10 artwork, cut from its mockups (`assets/lessons/2-3-10`). */
function art2310(name: Art2310, aspect: number, label: string): LessonArt {
  return { source: ART_2310[name], aspect, label };
}

/** Lesson 2.3.9 artwork, cut from its mockups (`assets/lessons/2-3-9`). */
function art239(name: Art239, aspect: number, label: string): LessonArt {
  return { source: ART_239[name], aspect, label };
}

/** Lesson 2.3.8 artwork, cut from its mockups (`assets/lessons/2-3-8`). */
function art238(name: Art238, aspect: number, label: string): LessonArt {
  return { source: ART_238[name], aspect, label };
}

/** Lesson 2.3.7 artwork, cut from its mockups (`assets/lessons/2-3-7`). */
function art237(name: Art237, aspect: number, label: string): LessonArt {
  return { source: ART_237[name], aspect, label };
}

/** Lesson 2.3.6 artwork, cut from its mockups (`assets/lessons/2-3-6`). */
function art236(name: Art236, aspect: number, label: string): LessonArt {
  return { source: ART_236[name], aspect, label };
}

/** Lesson 2.3.5 artwork, cut from its mockups (`assets/lessons/2-3-5`). */
function art235(name: Art235, aspect: number, label: string): LessonArt {
  return { source: ART_235[name], aspect, label };
}

/** Lesson 2.3.4 artwork, cut from its mockups (`assets/lessons/2-3-4`). */
function art234(name: Art234, aspect: number, label: string): LessonArt {
  return { source: ART_234[name], aspect, label };
}

/** Lesson 2.3.3 artwork, cut from its mockups (`assets/lessons/2-3-3`). */
function art233(name: Art233, aspect: number, label: string): LessonArt {
  return { source: ART_233[name], aspect, label };
}

/** Lesson 2.3.2 artwork, cut from its mockups (`assets/lessons/2-3-2`). */
function art232(name: Art232, aspect: number, label: string): LessonArt {
  return { source: ART_232[name], aspect, label };
}

/** Lesson 2.3.1 artwork, cut from its mockups (`assets/lessons/2-3-1`). */
function art231(name: Art231, aspect: number, label: string): LessonArt {
  return { source: ART_231[name], aspect, label };
}

/** Lesson 2.2.17 artwork, cut from its mockups (`assets/lessons/2-2-17`). */
function art2217(name: Art2217, aspect: number, label: string): LessonArt {
  return { source: ART_2217[name], aspect, label };
}

/** Lesson 2.2.16 artwork, cut from its mockups (`assets/lessons/2-2-16`). */
function art2216(name: Art2216, aspect: number, label: string): LessonArt {
  return { source: ART_2216[name], aspect, label };
}

/** Lesson 2.2.15 artwork, cut from its mockups (`assets/lessons/2-2-15`). */
function art2215(name: Art2215, aspect: number, label: string): LessonArt {
  return { source: ART_2215[name], aspect, label };
}

/** Lesson 2.2.14 artwork, cut from its mockups (`assets/lessons/2-2-14`). */
function art2214(name: Art2214, aspect: number, label: string): LessonArt {
  return { source: ART_2214[name], aspect, label };
}

/** Lesson 2.2.13 artwork, cut from its mockups (`assets/lessons/2-2-13`). */
function art2213(name: Art2213, aspect: number, label: string): LessonArt {
  return { source: ART_2213[name], aspect, label };
}

/** Lesson 2.2.12 artwork, cut from its mockups (`assets/lessons/2-2-12`). */
function art2212(name: Art2212, aspect: number, label: string): LessonArt {
  return { source: ART_2212[name], aspect, label };
}

/** Lesson 2.2.11 artwork, cut from its mockups (`assets/lessons/2-2-11`). */
function art2211(name: Art2211, aspect: number, label: string): LessonArt {
  return { source: ART_2211[name], aspect, label };
}

/** Lesson 2.2.10 artwork, cut from its mockups (`assets/lessons/2-2-10`). */
function art2210(name: Art2210, aspect: number, label: string): LessonArt {
  return { source: ART_2210[name], aspect, label };
}

/** Lesson 2.2.9 artwork, cut from its mockups (`assets/lessons/2-2-9`). */
function art229(name: Art229, aspect: number, label: string): LessonArt {
  return { source: ART_229[name], aspect, label };
}

/** Lesson 2.2.8 artwork, cut from its mockups (`assets/lessons/2-2-8`). */
function art228(name: Art228, aspect: number, label: string): LessonArt {
  return { source: ART_228[name], aspect, label };
}

/** Lesson 2.2.7 artwork, cut from its mockups (`assets/lessons/2-2-7`). */
function art227(name: Art227, aspect: number, label: string): LessonArt {
  return { source: ART_227[name], aspect, label };
}

/** Lesson 2.2.6 artwork, cut from its mockups (`assets/lessons/2-2-6`). */
function art226(name: Art226, aspect: number, label: string): LessonArt {
  return { source: ART_226[name], aspect, label };
}

/** Lesson 2.2.5 artwork, cut from its mockups (`assets/lessons/2-2-5`). */
function art225(name: Art225, aspect: number, label: string): LessonArt {
  return { source: ART_225[name], aspect, label };
}

/** Lesson 2.2.4 artwork, cut from its mockups (`assets/lessons/2-2-4`). */
function art224(name: Art224, aspect: number, label: string): LessonArt {
  return { source: ART_224[name], aspect, label };
}

/** Lesson 2.2.3 artwork, cut from its mockups (`assets/lessons/2-2-3`). */
function art223(name: Art223, aspect: number, label: string): LessonArt {
  return { source: ART_223[name], aspect, label };
}

/** Lesson 2.2.2 artwork, cut from its mockups (`assets/lessons/2-2-2`). */
function art222(name: Art222, aspect: number, label: string): LessonArt {
  return { source: ART_222[name], aspect, label };
}

/** Lesson 2.2.1 artwork, cut from its mockups (`assets/lessons/2-2-1`). */
function art221(name: Art221, aspect: number, label: string): LessonArt {
  return { source: ART_221[name], aspect, label };
}

/** Lesson 2.1.14 artwork, cut from its mockups (`assets/lessons/2-1-14`). */
function art2114(name: Art2114, aspect: number, label: string): LessonArt {
  return { source: ART_2114[name], aspect, label };
}

/** Lesson 2.1.13 artwork, cut from its mockups (`assets/lessons/2-1-13`). */
function art2113(name: Art2113, aspect: number, label: string): LessonArt {
  return { source: ART_2113[name], aspect, label };
}

/** Lesson 2.1.12 artwork, cut from its mockups (`assets/lessons/2-1-12`). */
function art2112(name: Art2112, aspect: number, label: string): LessonArt {
  return { source: ART_2112[name], aspect, label };
}

/** Lesson 2.1.11 artwork, cut from its mockups (`assets/lessons/2-1-11`). */
function art2111(name: Art2111, aspect: number, label: string): LessonArt {
  return { source: ART_2111[name], aspect, label };
}

/** Lesson 2.1.10 artwork, cut from its mockups (`assets/lessons/2-1-10`). */
function art2110(name: Art2110, aspect: number, label: string): LessonArt {
  return { source: ART_2110[name], aspect, label };
}

/** Lesson 2.1.9 artwork, cut from its mockups (`assets/lessons/2-1-9`). */
function art219(name: Art219, aspect: number, label: string): LessonArt {
  return { source: ART_219[name], aspect, label };
}

/** Lesson 2.1.8 artwork, cut from its mockups (`assets/lessons/2-1-8`). */
function art218(name: Art218, aspect: number, label: string): LessonArt {
  return { source: ART_218[name], aspect, label };
}

/** Lesson 2.1.7 artwork, cut from its mockups (`assets/lessons/2-1-7`). */
function art217(name: Art217, aspect: number, label: string): LessonArt {
  return { source: ART_217[name], aspect, label };
}

/** Lesson 2.1.6 artwork, cut from its mockups (`assets/lessons/2-1-6`). */
function art216(name: Art216, aspect: number, label: string): LessonArt {
  return { source: ART_216[name], aspect, label };
}

/** Lesson 2.1.5 artwork, cut from its mockups (`assets/lessons/2-1-5`). */
function art215(name: Art215, aspect: number, label: string): LessonArt {
  return { source: ART_215[name], aspect, label };
}

/** Lesson 2.1.4 artwork, cut from its mockups (`assets/lessons/2-1-4`). */
function art214(name: Art214, aspect: number, label: string): LessonArt {
  return { source: ART_214[name], aspect, label };
}

/** Lesson 2.1.3 artwork, cut from its mockups (`assets/lessons/2-1-3`). */
function art213(name: Art213, aspect: number, label: string): LessonArt {
  return { source: ART_213[name], aspect, label };
}

/** Lesson 2.1.2 artwork, cut from its mockups (`assets/lessons/2-1-2`). */
function art212(name: Art212, aspect: number, label: string): LessonArt {
  return { source: ART_212[name], aspect, label };
}

/** Lesson 2.1.1 artwork, cut from its mockups (`assets/lessons/2-1-1`). */
function art211(name: Art211, aspect: number, label: string): LessonArt {
  return { source: ART_211[name], aspect, label };
}

/** Lesson 1.5.16 artwork, cut from its mockups (`assets/lessons/1-5-16`). */
function art1516(name: Art1516, aspect: number, label: string): LessonArt {
  return { source: ART_1516[name], aspect, label };
}

/** Lesson 1.5.15 artwork, cut from its mockups (`assets/lessons/1-5-15`). */
function art1515(name: Art1515, aspect: number, label: string): LessonArt {
  return { source: ART_1515[name], aspect, label };
}

/** Lesson 1.5.14 artwork, cut from its mockups (`assets/lessons/1-5-14`). */
function art1514(name: Art1514, aspect: number, label: string): LessonArt {
  return { source: ART_1514[name], aspect, label };
}

/** Lesson 1.5.13 artwork, cut from its mockups (`assets/lessons/1-5-13`). */
function art1513(name: Art1513, aspect: number, label: string): LessonArt {
  return { source: ART_1513[name], aspect, label };
}

/** Lesson 1.5.12 artwork, cut from its mockups (`assets/lessons/1-5-12`). */
function art1512(name: Art1512, aspect: number, label: string): LessonArt {
  return { source: ART_1512[name], aspect, label };
}

/** Lesson 1.5.11 artwork, cut from its mockups (`assets/lessons/1-5-11`). */
function art1511(name: Art1511, aspect: number, label: string): LessonArt {
  return { source: ART_1511[name], aspect, label };
}

/** Lesson 1.5.10 artwork, cut from its mockups (`assets/lessons/1-5-10`). */
function art1510(name: Art1510, aspect: number, label: string): LessonArt {
  return { source: ART_1510[name], aspect, label };
}

/** Lesson 1.5.9 artwork, cut from its mockups (`assets/lessons/1-5-9`). */
function art159(name: Art159, aspect: number, label: string): LessonArt {
  return { source: ART_159[name], aspect, label };
}

/** Lesson 1.5.3 artwork, cut from its mockups (`assets/lessons/1-5-3`). */
function art153(name: Art153, aspect: number, label: string): LessonArt {
  return { source: ART_153[name], aspect, label };
}

/** Lesson 1.5.2 artwork, cut from its mockups (`assets/lessons/1-5-2`). */
function art152(name: Art152, aspect: number, label: string): LessonArt {
  return { source: ART_152[name], aspect, label };
}

/** Lesson 1.5.1 artwork, cut from its mockups (`assets/lessons/1-5-1`). */
function art151(name: Art151, aspect: number, label: string): LessonArt {
  return { source: ART_151[name], aspect, label };
}

/** Lesson 1.4.16 artwork, cut from its mockups (`assets/lessons/1-4-16`). */
function art1416(name: Art1416, aspect: number, label: string): LessonArt {
  return { source: ART_1416[name], aspect, label };
}

/** Lesson 1.4.15 artwork, cut from its mockups (`assets/lessons/1-4-15`). */
function art1415(name: Art1415, aspect: number, label: string): LessonArt {
  return { source: ART_1415[name], aspect, label };
}

/** Lesson 1.4.14 artwork, cut from its mockups (`assets/lessons/1-4-14`). */
function art1414(name: Art1414, aspect: number, label: string): LessonArt {
  return { source: ART_1414[name], aspect, label };
}

/** Lesson 1.4.13 artwork, cut from its mockups (`assets/lessons/1-4-13`). */
function art1413(name: Art1413, aspect: number, label: string): LessonArt {
  return { source: ART_1413[name], aspect, label };
}

/** Lesson 1.4.11 artwork, cut from its mockups (`assets/lessons/1-4-11`). */
function art1411(name: Art1411, aspect: number, label: string): LessonArt {
  return { source: ART_1411[name], aspect, label };
}

/** Lesson 1.4.10 artwork, cut from its mockups (`assets/lessons/1-4-10`). */
function art1410(name: Art1410, aspect: number, label: string): LessonArt {
  return { source: ART_1410[name], aspect, label };
}

/** Lesson 1.4.9 artwork, cut from its mockups (`assets/lessons/1-4-9`). */
function art149(name: Art149, aspect: number, label: string): LessonArt {
  return { source: ART_149[name], aspect, label };
}

/** Lesson 1.4.8 artwork, cut from its mockups (`assets/lessons/1-4-8`). */
function art148(name: Art148, aspect: number, label: string): LessonArt {
  return { source: ART_148[name], aspect, label };
}

/** Lesson 1.4.7 artwork, cut from its mockups (`assets/lessons/1-4-7`). */
function art147(name: Art147, aspect: number, label: string): LessonArt {
  return { source: ART_147[name], aspect, label };
}

/** Lesson 1.4.6 artwork, cut from its mockups (`assets/lessons/1-4-6`). */
function art146(name: Art146, aspect: number, label: string): LessonArt {
  return { source: ART_146[name], aspect, label };
}

/** Lesson 1.4.5 artwork, cut from its mockups (`assets/lessons/1-4-5`). */
function art145(name: Art145, aspect: number, label: string): LessonArt {
  return { source: ART_145[name], aspect, label };
}

/** Lesson 1.4.4 artwork, cut from its mockups (`assets/lessons/1-4-4`). */
function art144(name: Art144, aspect: number, label: string): LessonArt {
  return { source: ART_144[name], aspect, label };
}

/** Lesson 1.4.3 artwork, cut from its mockups (`assets/lessons/1-4-3`). */
function art143(name: Art143, aspect: number, label: string): LessonArt {
  return { source: ART_143[name], aspect, label };
}

/** Lesson 1.4.2 artwork, cut from its mockups (`assets/lessons/1-4-2`). */
function art142(name: Art142, aspect: number, label: string): LessonArt {
  return { source: ART_142[name], aspect, label };
}

/** Lesson 1.4.1 artwork, cut from its mockups (`assets/lessons/1-4-1`). */
function art141(name: Art141, aspect: number, label: string): LessonArt {
  return { source: ART_141[name], aspect, label };
}

/** Lesson 1.3.15 artwork, cut from its mockups (`assets/lessons/1-3-15`). */
function art1315(name: Art1315, aspect: number, label: string): LessonArt {
  return { source: ART_1315[name], aspect, label };
}

/** Lesson 1.3.14 artwork, cut from its mockups (`assets/lessons/1-3-14`). */
function art1314(name: Art1314, aspect: number, label: string): LessonArt {
  return { source: ART_1314[name], aspect, label };
}

/** Lesson 1.3.13 artwork, cut from its mockups (`assets/lessons/1-3-13`). */
function art1313(name: Art1313, aspect: number, label: string): LessonArt {
  return { source: ART_1313[name], aspect, label };
}

/** Lesson 1.3.12 artwork, cut from its mockups (`assets/lessons/1-3-12`). */
function art1312(name: Art1312, aspect: number, label: string): LessonArt {
  return { source: ART_1312[name], aspect, label };
}

/** Lesson 1.3.11 artwork, cut from its mockups (`assets/lessons/1-3-11`). */
function art1311(name: Art1311, aspect: number, label: string): LessonArt {
  return { source: ART_1311[name], aspect, label };
}

/** Lesson 1.3.10 artwork, cut from its mockups (`assets/lessons/1-3-10`). */
function art1310(name: Art1310, aspect: number, label: string): LessonArt {
  return { source: ART_1310[name], aspect, label };
}

/** Lesson 1.3.9 artwork, cut from its mockups (`assets/lessons/1-3-9`). */
function art139(name: Art139, aspect: number, label: string): LessonArt {
  return { source: ART_139[name], aspect, label };
}

/** Lesson 1.3.8 artwork, cut from its mockups (`assets/lessons/1-3-8`). */
function art138(name: Art138, aspect: number, label: string): LessonArt {
  return { source: ART_138[name], aspect, label };
}

/** Lesson 1.3.7 artwork, cut from its mockups (`assets/lessons/1-3-7`). */
function art137(name: Art137, aspect: number, label: string): LessonArt {
  return { source: ART_137[name], aspect, label };
}

/** Lesson 1.3.6 artwork, cut from its mockups (`assets/lessons/1-3-6`). */
function art136(name: Art136, aspect: number, label: string): LessonArt {
  return { source: ART_136[name], aspect, label };
}

/** Lesson 1.3.5 artwork, cut from its mockups (`assets/lessons/1-3-5`). */
function art135(name: Art135, aspect: number, label: string): LessonArt {
  return { source: ART_135[name], aspect, label };
}

/** Lesson 1.3.4 artwork, cut from its mockups (`assets/lessons/1-3-4`). */
function art134(name: Art134, aspect: number, label: string): LessonArt {
  return { source: ART_134[name], aspect, label };
}

/** Lesson 1.3.3 artwork, cut from its mockups (`assets/lessons/1-3-3`). */
function art133(name: Art133, aspect: number, label: string): LessonArt {
  return { source: ART_133[name], aspect, label };
}

/** Lesson 1.3.2 artwork, cut from its mockups (`assets/lessons/1-3-2`). */
function art132(name: Art132, aspect: number, label: string): LessonArt {
  return { source: ART_132[name], aspect, label };
}

/** Lesson 1.3.1 artwork, cut from its mockups (`assets/lessons/1-3-1`). */
function art131(name: Art131, aspect: number, label: string): LessonArt {
  return { source: ART_131[name], aspect, label };
}

/** Lesson 1.2.14 artwork, cut from its mockups (`assets/lessons/1-2-14`). */
function art1214(name: Art1214, aspect: number, label: string): LessonArt {
  return { source: ART_1214[name], aspect, label };
}

/** Lesson 1.2.13 artwork, cut from its mockups (`assets/lessons/1-2-13`). */
function art1213(name: Art1213, aspect: number, label: string): LessonArt {
  return { source: ART_1213[name], aspect, label };
}

/** Lesson 1.2.12 artwork, cut from its mockups (`assets/lessons/1-2-12`). */
function art1212(name: Art1212, aspect: number, label: string): LessonArt {
  return { source: ART_1212[name], aspect, label };
}

/** Lesson 1.2.11 artwork, cut from its mockups (`assets/lessons/1-2-11`). */
function art1211(name: Art1211, aspect: number, label: string): LessonArt {
  return { source: ART_1211[name], aspect, label };
}

/** Lesson 1.2.10 artwork, cut from its mockups (`assets/lessons/1-2-10`). */
function art1210(name: Art1210, aspect: number, label: string): LessonArt {
  return { source: ART_1210[name], aspect, label };
}

/** Lesson 1.2.9 artwork, cut from its mockups (`assets/lessons/1-2-9`). */
function art129(name: Art129, aspect: number, label: string): LessonArt {
  return { source: ART_129[name], aspect, label };
}

/** Lesson 1.2.8 artwork, cut from its mockups (`assets/lessons/1-2-8`). */
function art128(name: Art128, aspect: number, label: string): LessonArt {
  return { source: ART_128[name], aspect, label };
}

/** Lesson 1.2.7 artwork, cut from its mockups (`assets/lessons/1-2-7`). */
function art127(name: Art127, aspect: number, label: string): LessonArt {
  return { source: ART_127[name], aspect, label };
}

/** Lesson 1.2.6 artwork, cut from its mockups (`assets/lessons/1-2-6`). */
function art126(name: Art126, aspect: number, label: string): LessonArt {
  return { source: ART_126[name], aspect, label };
}

/** Lesson 1.2.5 artwork, cut from its mockups (`assets/lessons/1-2-5`). */
function art125(name: Art125, aspect: number, label: string): LessonArt {
  return { source: ART_125[name], aspect, label };
}

/** Lesson 1.2.4 artwork, cut from its mockups (`assets/lessons/1-2-4`). */
function art124(name: Art124, aspect: number, label: string): LessonArt {
  return { source: ART_124[name], aspect, label };
}

/** Lesson 1.2.3 artwork, cut from its mockups (`assets/lessons/1-2-3`). */
function art123(name: Art123, aspect: number, label: string): LessonArt {
  return { source: ART_123[name], aspect, label };
}

/** Lesson 1.2.2 artwork, cut from its mockups (`assets/lessons/1-2-2`). */
function art122(name: Art122, aspect: number, label: string): LessonArt {
  return { source: ART_122[name], aspect, label };
}

/** Lesson 1.2.1 artwork, cut from its mockups (`assets/lessons/1-2-1`). */
function art121(name: Art121, aspect: number, label: string): LessonArt {
  return { source: ART_121[name], aspect, label };
}

/** Lesson 1.1.7 artwork, cut from its mockups (`assets/lessons/1-1-7`). */
function art117(name: Art117, aspect: number, label: string): LessonArt {
  return { source: ART_117[name], aspect, label };
}

/** Lesson 1.1.6 artwork, cut from its mockups (`assets/lessons/1-1-6`). */
function art116(name: Art116, aspect: number, label: string): LessonArt {
  return { source: ART_116[name], aspect, label };
}

/** Lesson 1.1.5 artwork, cut from its mockups (`assets/lessons/1-1-5`). */
function art115(name: Art115, aspect: number, label: string): LessonArt {
  return { source: ART_115[name], aspect, label };
}

/** Lesson 1.1.3 artwork, cut from its mockups (`assets/lessons/1-1-3`); later lessons reuse it too. */
function art113(name: Art113, aspect: number, label: string): LessonArt {
  return { source: ART_113[name], aspect, label };
}

/**
 * Icons for list tiles, by tile label (lower case). Generic across lessons; a label without an entry
 * gets a tile without an icon.
 */
export const LIST_ICONS: Record<string, string> = {
  noun: 'book-open-variant',
  pronoun: 'account',
  verb: 'run-fast',
  adjective: 'palette-outline',
  adverb: 'timer-outline',
  nouns: 'book-open-variant',
  'main verbs': 'run-fast',
  adjectives: 'palette-outline',
  adverbs: 'timer-outline',
  articles: 'format-letter-case',
  determiners: 'hand-pointing-right',
  pronouns: 'account',
  prepositions: 'map-marker-outline',
  'auxiliary verbs': 'cog-outline',
  'lexical verbs': 'run-fast',
  particles: 'star-four-points-outline',
  preposition: 'map-marker-outline',
  conjunction: 'link-variant',
  interjection: 'exclamation-thick',
  conjunctions: 'link-variant',
  interjections: 'exclamation-thick',
  people: 'account-group-outline',
  places: 'home-city-outline',
  animals: 'paw',
  things: 'cube-outline',
  ideas: 'lightbulb-on-outline',
  action: 'run-fast',
  state: 'heart-outline',
  helping: 'handshake-outline',
  quality: 'star-outline',
  size: 'arrow-expand-all',
  colour: 'palette-outline',
  color: 'palette-outline',
  number: 'numeric',
  condition: 'wrench-outline',
  how: 'cog-outline',
  when: 'calendar-month-outline',
  where: 'map-marker-outline',
  'how often': 'sync',
  'to what degree': 'gauge',
  place: 'map-marker-outline',
  time: 'clock-outline',
  direction: 'arrow-right-bold-outline',
  movement: 'arrow-right-bold-outline',
  'other relationships': 'cog-outline',
  position: 'cube-outline',
  meals: 'rice',
  languages: 'translate',
  subjects: 'book-open-page-variant',
  sports: 'hockey-sticks',
  'days and months': 'calendar-month-outline',
  'one countable thing': 'pen',
  plural: 'pencil-box-multiple-outline',
  uncountable: 'bottle-tonic-outline',
  shape: 'basketball',
  age: 'bank-outline',
  feel: 'hand-back-left-outline',
  'taste and smell': 'fruit-citrus',
  sound: 'bullhorn-outline',
  feelings: 'emoticon-happy-outline',
  opinion: 'thumb-up-outline',
  origin: 'flag-outline',
  material: 'texture-box',
  purpose: 'pot-steam-outline',
  of: 'heart-outline',
  at: 'trophy-outline',
  in: 'binoculars',
  to: 'handshake-outline',
  from: 'earth',
  for: 'star-outline',
  '-y': 'weather-pouring',
  '-ous': 'alert-outline',
  '-ive': 'run-fast',
  '-able': 'tshirt-crew-outline',
  '-al': 'leaf',
  '-ish': 'baby-face-outline',
  '-ic': 'medal-outline',
  '-en': 'gold',
  'forms of be': 'equal-box',
  'forms of have': 'book-multiple-outline',
  'forms of do': 'clipboard-check-outline',
  thinking: 'brain',
  having: 'home-outline',
  senses: 'eye-outline',
  being: 'link-variant',
  change: 'sprout-outline',
  'all three the same': 'content-cut',
  'two the same': 'shopping-outline',
  'all different': 'microphone-variant',
  // Verb forms (2.1.7, 2.1.9): one set, so the same form looks the same in every lesson.
  base: 'format-text',
  'to + base': 'arrow-right-box',
  '-s form': 'alpha-s-box-outline',
  past: 'history',
  'past participle': 'check-all',
  '-ing form': 'progress-clock',
  'give up': 'emoticon-sad-outline',
  'look after': 'hand-heart-outline',
  'turn down': 'volume-minus',
  'find out': 'magnify',
  'run out of': 'cup-outline',
  'get on with': 'account-multiple-outline',
};

export const visualsFor = (contentTopicId: string): LessonVisuals | undefined => LESSON_VISUALS[contentTopicId];
