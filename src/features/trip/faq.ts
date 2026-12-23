interface AnswerLink { label: string; path: string }
interface Answer { screenshots?: boolean; question: string; paragraphs: string[]; links?: AnswerLink[] }
interface Topic { id: string; title: string; answers: Answer[] }

export const faqIntro = 'Keep the flight and accommodation tracker in the group chat. Use the links below for the boat, sightseeing and travel documents.';
export const importantLinks: AnswerLink[] = [
  { label: 'Boat photos', path: 'https://drive.google.com/drive/folders/1af98nbhu5eFcCINpEBiRgCe-JEmR5jUz?usp=drive_link' },
  { label: 'Onboard amenities', path: 'https://drive.google.com/file/d/1Iu1_jPeXSnqOLvOFLPYJfO4qXZfhLuwd/view' },
  { label: 'Operator’s draft itinerary', path: 'https://drive.google.com/file/d/16wby2l3SM614ZDsUmA3EEs2u9ta0Pi5b/view' },
  { label: 'Cruise reviews', path: 'https://share.google/oaeoK2xnQrwyypcKz' },
  { label: 'Sydney’s Google Maps pins', path: 'https://maps.app.goo.gl/h8BdHSYqTLx1HX1h7?g_st=i' },
  { label: 'Air Cairo', path: 'https://aircairo.com/' },
];
export const flightImages = [
  { path: '/trip/air-cairo-0.webp', caption: 'Cairo to Luxor · January 10 at 8:00 p.m.' },
  { path: '/trip/air-cairo-1.webp', caption: 'Aswan to Cairo · Updated departure is 12:20 p.m. on January 15.' },
];

export const faqTopics: Topic[] = [
  {
    id: 'flights', title: 'Flights and transfers', answers: [
      {
        question: 'When should I arrive and fly home?',
        paragraphs: [
          'Aim to arrive in Cairo by Saturday evening, January 9. Sunday morning is possible but makes for a long travel day. Plan your flight home for very late on Friday, January 15 or later. Most of the group is staying through at least Saturday, January 16.',
          'Add your flights and hotels to the shared tracker from the group chat once you book.',
        ],
      },
      {
        screenshots: true,
        question: 'Which domestic flights is the group booking?',
        paragraphs: [
          'Both flights are nonstop on Air Cairo. All times are local.',
          'Cairo → Luxor: Sunday, January 10, 8:00–9:00 p.m. (CAI → LXR).',
          'Aswan → Cairo: Friday, January 15 at 12:20 p.m. (ASW → CAI). The original screenshot shows an earlier departure.',
          'Plan for one carry-on and one checked bag per person. The screenshots show two checked bags. Check your ticket for the final allowance and departure time.',
          'Some guests are taking the sleeper train to Luxor or arriving there earlier. Coordinate alternate plans in the group chat.',
        ],
      },
      {
        question: 'How will we get around?',
        paragraphs: [
          'The group plans to use Uber or a guide in Cairo. Coordinate large airport transfers with Sydney in the group chat.',
          'Monday, January 11 at 8:00 a.m. Meet the guides with your luggage at Iberotel Luxor for the West Bank tour and transfer to Esna.',
          'Friday, January 15 around 8:30 a.m. The tour company will pick us up at the boat and drive us to Aswan airport.',
        ],
      },
    ],
  },
  {
    id: 'hotels', title: 'Hotels and roommates', answers: [
      {
        question: 'Where should I stay in Cairo?',
        paragraphs: [
          'We’re staying around Zamalek on January 9 and again from January 15. Check the group chat for your booking, address and checkout date.',
          'Hotel options include Cairo Marriott, Hilton Cairo Zamalek Residences and Sofitel Cairo Downtown Nile.',
        ],
      },
      {
        question: 'Where are we staying in Luxor?',
        paragraphs: [
          'The group hotel is Iberotel Luxor by JAZ for Sunday night, January 10. Sharing with your cabin mate is an option. If you book another property, let Sydney know so pickup can be coordinated.',
        ],
      },
      {
        question: 'How do cabin assignments work?',
        paragraphs: [
          'Couples have one double bed. Other shared cabins have two twin beds. Sydney’s color-coded roommate assignments are in the private group document.',
        ],
      },
    ],
  },
  {
    id: 'cruise', title: 'Cruise and payments', answers: [
      {
        question: 'What’s included on the boat?',
        paragraphs: [
          'The cruise quote includes four nights aboard, meals and included drinks, guided cruise stops, and entry fees for included visits. The operator describes cabins with private bathrooms and shared deck areas. Swimming and kayaking are optional.',
          'Alcohol is bring-your-own. Sydney’s plan is to shop before boarding and use the boat’s refrigeration and mixers. Alcohol is also available at many Cairo hotels and restaurants.',
        ],
        links: [
          { label: 'Safiya boat tour from Real Egypt', path: 'https://www.youtube.com/watch?v=Y7LRVNd48_I' },
          { label: 'Operator FAQ and onboard amenities', path: 'https://realegypt.com/faqs/' },
          { label: 'Cruise photos and traveler reviews', path: 'https://www.tripadvisor.com/Attraction_Review-g294205-d15582194-Reviews-Dahabiya_Nile_Sailing-Luxor_Nile_River_Valley.html' },
        ],
      },
      {
        question: 'Where can I see the cruise schedule?',
        paragraphs: ['The trip itinerary combines Sydney’s plans with the operator’s draft. Stops and timing may change.'],
        links: [
          { label: 'Group itinerary', path: '/itinerary/' },
          { label: 'Operator’s five-day cruise itinerary', path: 'https://dahabiyanilesailing.com/dahabiya-sailing-on-the-nile-5-days-4-nights-luxor-to-aswan/' },
        ],
      },
      {
        question: 'How much is the cruise deposit?',
        paragraphs: [
          'Sydney’s estimate is US$900 per person including payment and transfer fees. The first installment was US$400. The estimated remaining installment is US$500, which Sydney hoped to collect by the end of November.',
          'Sydney will track actual costs and apply any overpayment to another group expense or refund it. Confirm your balance and payment instructions with Sydney in the group chat.',
        ],
      },
    ],
  },
  {
    id: 'packing', title: 'Visas, packing, and cash', answers: [
      {
        question: 'Do I need a visa?',
        paragraphs: [
          'U.S. and British tourist passport holders need a visa. Check eligibility and passport requirements using the official links below.',
          'For the digital visa on arrival at Cairo airport, budget US$39 per person from January 1, 2027, plus any handling fees. Buy the QR code no earlier than seven days before arrival. To avoid expiry, buy it on your travel day or at an airport kiosk. Check the expiry shown and save the code for passport control.',
          'The separate e-Visa process requires applying at least seven days before departure. Choose one process.',
        ],
        links: [
          { label: 'Cairo visa on arrival (QR code)', path: 'https://apps.visaonarrival.gov.eg/' },
          { label: 'January fee update from the American University in Cairo', path: 'https://www.aucegypt.edu/services/travel/new-qr-code-entry-visa-system' },
          { label: 'Official Egyptian e-visa portal', path: 'https://www.visa2egypt.gov.eg/eVisa/Home' },
          { label: 'U.S. passport guidance', path: 'https://travel.state.gov/en/international-travel/travel-advisories/egypt.html' },
          { label: 'British passport guidance', path: 'https://www.gov.uk/foreign-travel-advice/egypt/entry-requirements' },
        ],
      },
      {
        question: 'What is January weather like, and what should I pack?',
        paragraphs: [
          'Plan for mild days and cool evenings. As a packing guide, Cairo is around 66°F (19°C) by day and 48–50°F (9–10°C) at night. Luxor and Aswan tend to be warmer by day, around 73–77°F (23–25°C), with nights around 50–59°F (10–15°C).',
          'Pack layers, loose comfortable clothes, sneakers for tomb and temple visits, and a pair of sandals. Bring modest clothing for village stops and one nicer outfit if you’d like to dress up for dinner in Cairo.',
        ],
      },
      {
        question: 'Should I bring cash?',
        paragraphs: [
          'Bring a credit card, a debit card and small US dollar bills for tips and market purchases. Pack a mix of $1, $5, $10 and $20 bills.',
          'Sydney suggests $70–80 per person for the crew for all four nights and about $10 per person for each guide. Bring an envelope for the crew tip.',
        ],
      },
    ],
  },
];
