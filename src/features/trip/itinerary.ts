export const tripTitle = 'Sydney’s 30th Birthday on the Nile';
export const tripDates = 'January 11–15, 2027';
export const tripDescription = 'Five days and four nights on a private dahabiya, from Luxor to Aswan.';
export const sailingCompanion = '/journeys/esna-to-aswan-dahabiya/';

interface TripDay {
  date: string;
  label: string;
  title: string;
  image: string;
  imageCaption: string;
  highlight: string;
  birthday?: boolean;
  stops: string[];
  note?: string;
  reading?: { path: string; label: string };
}

export const tripDays: TripDay[] = [
  {
    date: '2027-01-11',
    label: 'Monday, Jan 11',
    title: 'Luxor to Esna',
    image: 'dahabiya',
    imageCaption: 'Our dahabiya · cruise operator photo',
    highlight: 'Valley of the Kings & boarding',
    stops: [
      '8:00 a.m. Meet the guides at Iberotel Luxor. Our bags stay in the van during the West Bank tour.',
      'Visit Hatshepsut’s temple and the Colossi of Memnon.',
      'Explore the Valley of the Kings, including the tombs of Tutankhamun (KV62), Ramesses VI (KV9) and Seti I (KV17).',
      'Drive about an hour to Esna, stopping at a liquor store on the way.',
      'Check in, board the dahabiya and have dinner on the Nile.',
    ],
  },
  {
    date: '2027-01-12',
    label: 'Tuesday, Jan 12',
    title: 'El Kab and Edfu',
    image: 'edfu',
    imageCaption: 'Temple of Horus at Edfu',
    highlight: 'Ancient walls & the Temple of Horus',
    stops: [
      'Have breakfast aboard, then explore the walls of ancient Nekheb and the New Kingdom tombs at El Kab.',
      'Sail to Edfu to visit the Temple of Horus.',
      'Have dinner aboard.',
    ],
    reading: { path: '/wiki/edfu-temple-town-and-sacred-history/', label: 'Read about the Temple of Horus' },
  },
  {
    date: '2027-01-13',
    label: 'Wednesday, Jan 13',
    title: 'Bisaw and Gebel el-Silsila',
    image: 'silsila',
    imageCaption: 'The sandstone banks at Gebel el-Silsila',
    highlight: 'Nile fishing & a barbecue',
    stops: [
      'Visit Bisaw Island for Nile fishing and traditional sun-bread baking.',
      'Explore the sandstone quarry and shrines at Gebel el-Silsila.',
      'Moonlight barbecue on board, followed by 2027 Bingo. Bring your predictions for politics and pop culture.',
    ],
    reading: { path: '/wiki/gebel-el-silsila-quarrying-sacred-landscape/', label: 'Read about the quarry and shrines' },
  },
  {
    date: '2027-01-14',
    label: 'Thursday, Jan 14',
    title: 'Kom Ombo and Daraw',
    image: 'komombo',
    imageCaption: 'Kom Ombo’s riverside temple',
    highlight: 'Nubian visit & white party',
    birthday: true,
    stops: [
      'Visit the double temple of Sobek and Haroeris at Kom Ombo and see mummified crocodiles at the Crocodile Museum.',
      'Shop for dinner ingredients at the Daraw market and learn about the camel trade.',
      'Visit a Nubian community, then swim or kayak if you’d like as we sail toward Aswan.',
      'Celebrate Sydney’s birthday with a white party at our farewell dinner. Pack a white outfit.',
    ],
    note: '“Wear white, black out.” — Kerry',
    reading: { path: '/wiki/kom-ombo-sobek-harwer-and-crocodiles/', label: 'Read about Kom Ombo' },
  },
  {
    date: '2027-01-15',
    label: 'Friday, Jan 15',
    title: 'Aswan to Cairo',
    image: 'aswan',
    imageCaption: 'The Nile at Aswan',
    highlight: 'Breakfast aboard & the Cairo flight',
    stops: [
      'Have breakfast aboard and check out in Aswan.',
      'Around 8:30 a.m. The tour operator picks us up at the boat and drives us to Aswan airport.',
      'Take the 12:20 p.m. flight to Cairo with Air Cairo.',
    ],
  },
];

export const tripDetails = [
  {
    title: 'Transfers',
    items: [
      'Monday at 8:00 a.m. Meet at Iberotel Luxor with luggage for the West Bank tour and transfer to Esna.',
      'Friday around 8:30 a.m. Leave the boat for Aswan airport. Air Cairo departs at 12:20 p.m.',
    ],
  },
  {
    title: 'What’s included',
    items: [
      'Four nights in double cabins, meals and drinks aboard, guided cruise stops, and entry fees for included visits.',
      'Alcohol and optional tours are separate.',
    ],
  },
  {
    title: 'On board and ashore',
    items: [
      'The operator asks guests to dress conservatively for village visits.',
      'Swimming and kayaking are optional. Request a kayak at least two days before the cruise.',
      'The operator may adjust the itinerary if sailing conditions change.',
    ],
  },
];
