export const heritageTours = [
  {
    id: 'golden-triangle',
    title: 'Golden Triangle – Delhi, Agra, Jaipur',
    duration: '5 Nights / 6 Days',
    nights: 5,
    days: 6,
    region: 'North India Royal Circuit',
    route: 'New Delhi – Agra – Fatehpur Sikri – Jaipur – New Delhi',
    startingPrice: 22050,
    originalPrice: 25500,
    highlights: [
      'Guided sunrise viewing at the Taj Mahal & Agra Fort marble pavilions',
      'UNESCO heritage trail covering Qutub Minar, Humayun’s Tomb & Fatehpur Sikri',
      'Amber Fort ascent, Hawa Mahal facade & City Palace tour in Jaipur',
      'Curated stops at Akshardham Cultural Complex & Birla Mandir Jaipur',
      'Comfortable AC private transfers across the entire 6-day triangle'
    ],
    inclusions: [
      '5 nights in 3-star / heritage-style hotels with breakfast & dinner',
      'AC private vehicle (Delhi – Agra – Fatehpur Sikri – Jaipur – Delhi)',
      'Authorized English/Hindi heritage guide at Taj Mahal & Amber Fort',
      'All highway tolls, Yamuna Expressway charges, and parking fees'
    ],
    exclusions: [
      'Domestic/international flights or rail tickets to Delhi',
      'Monument & museum entry tickets (paid directly at ASI / palace counters)',
      'Lunches, mineral water, camera charges, and personal shopping'
    ],
    hotelDetails: [
      {
        city: 'New Delhi (2 Nights)',
        stay: 'Hotel Regent Continental / Bloomrooms New Delhi (3-Star) or Equivalent',
        roomType: 'Deluxe AC Room • Twin / Double Sharing',
        meals: 'Breakfast & Vegetarian Dinner',
        proximity: 'Central connectivity to Old & New Delhi monuments'
      },
      {
        city: 'Agra (1 Night)',
        stay: 'Hotel Taj Resorts / Howard Plaza The Fern (3-Star) or Equivalent',
        roomType: 'Executive AC Room with Lift Access',
        meals: 'Breakfast & Dinner',
        proximity: '~1.5–2 km from Taj Mahal East Gate'
      },
      {
        city: 'Jaipur (2 Nights)',
        stay: 'Umaid Mahal Heritage / Khandela Haveli (3-Star Heritage) or Equivalent',
        roomType: 'Heritage Deluxe AC Room',
        meals: 'Breakfast & Rajasthani Vegetarian Dinner',
        proximity: '~3 km from Hawa Mahal & City Palace'
      }
    ],
    transportDetails:
      'Dedicated AC Sedan / Innova Crysta / Tempo Traveller for the full Delhi–Agra–Jaipur–Delhi loop via Yamuna Expressway and NH-21, with experienced intercity chauffeur.',
    importantNotes: [
      'Taj Mahal remains closed every Friday for general tourists; plan Agra arrival accordingly.',
      'Carry original Aadhaar or Passport for ASI ticket verification and hotel check-ins.',
      'ASI monument tickets can be booked online in advance via asi.payumoney.com to skip queues.'
    ],
    priceBreakdown: [
      { label: 'Hotels & Meals (5 Nights)', amount: 14000 },
      { label: 'AC Intercity Transfers & Heritage Guide', amount: 7000 },
      { label: 'GST (5% Included)', amount: 1050 }
    ],
    image:
      'https://images.pexels.com/photos/38088362/pexels-photo-38088362/free-photo-of-iconic-view-of-the-taj-mahal-through-an-archway.jpeg?auto=compress&cs=tinysrgb&w=1200',
    historicalBackground:
      'Linking India’s imperial capital Delhi with Mughal Agra and Rajput Jaipur, the Golden Triangle traces over eight centuries of Indo-Islamic and Rajput architecture. From Red Fort’s sandstone bastions and the marble symmetry of the Taj Mahal to Jaipur’s rose-tinted observatory and hilltop forts, this circuit offers an unforgettable introduction to North India’s living heritage.',
    monuments: [
      'Qutub Minar & Humayun’s Tomb (Delhi)',
      'Red Fort & Akshardham Cultural Complex',
      'Taj Mahal & Agra Fort (Agra)',
      'Fatehpur Sikri Imperial Ruins',
      'Hawa Mahal, City Palace & Amber Fort (Jaipur)'
    ],
    bestTimeToVisit: 'October to March (pleasant daytime sightseeing weather)',
    indicativeEntryFees:
      'Approx. ₹50 – ₹250 per monument for Indian nationals; Taj Mahal main mausoleum requires an additional ₹200 ticket (indicative only — please verify current ASI rates on asi.payumoney.com before travel).',
    gallery: [
      {
        src: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1200&q=80',
        caption: 'Taj Mahal at Dawn, Agra'
      },
      {
        src: 'https://images.pexels.com/photos/33290417/pexels-photo-33290417/free-photo-of-hawa-mahal-facade-in-jaipur-india.jpeg?auto=compress&cs=tinysrgb&w=1200',
        caption: 'Hawa Mahal Facade, Jaipur'
      },
      {
        src: 'https://images.pexels.com/photos/14094276/pexels-photo-14094276.jpeg?auto=compress&cs=tinysrgb&w=1200',
        caption: 'Red Fort (Lal Qila), New Delhi'
      }
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival in New Delhi – India Gate & Akshardham Evening',
        description:
          'Arrive at Delhi Airport or Railway Station and transfer to your hotel. In the afternoon, drive past Rajpath, India Gate, and Parliament House before visiting the serene Swaminarayan Akshardham Cultural Complex in the evening. Meals: Dinner.'
      },
      {
        day: 2,
        title: 'Old & New Delhi Heritage – Red Fort, Qutub Minar & Humayun’s Tomb',
        description:
          'Full-day guided exploration of Delhi’s architectural icons: Red Fort (Lal Qila) exterior & Lahori Gate, Raj Ghat, Humayun’s Tomb garden mausoleum, Lotus Temple, and the 12th-century Qutub Minar complex. Meals: Breakfast & Dinner.'
      },
      {
        day: 3,
        title: 'Delhi to Agra – Mehtab Bagh & Agra Fort (~215 km / 3.5 hrs)',
        description:
          'Drive smoothly along the Yamuna Expressway to Agra. Check in and tour the massive red sandstone Agra Fort (Diwan-i-Aam, Musamman Burj), followed by sunset views of the Taj Mahal across the Yamuna from Mehtab Bagh. Meals: Breakfast & Dinner.'
      },
      {
        day: 4,
        title: 'Sunrise Taj Mahal – Fatehpur Sikri – Jaipur (~245 km / 5 hrs)',
        description:
          'At 6:00 AM, visit the Taj Mahal in soft morning light with our certified heritage guide. Return for breakfast, check out, and drive toward Jaipur—stopping en route at Emperor Akbar’s abandoned sandstone capital, Fatehpur Sikri (Buland Darwaza & Panch Mahal). Arrive in Jaipur by evening. Meals: Breakfast & Dinner.'
      },
      {
        day: 5,
        title: 'Jaipur Royal Circuit – Amber Fort, Hawa Mahal & City Palace',
        description:
          'Morning ascent to hilltop Amber Fort (Sheesh Mahal mirror palace), followed by a photo stop at Jal Mahal and guided visits to City Palace, Jantar Mantar Astronomical Observatory, and Hawa Mahal facade. Evening visit to Birla Mandir and Pink City bazaars. Meals: Breakfast & Dinner.'
      },
      {
        day: 6,
        title: 'Jaipur to New Delhi Departure (~275 km / 5 hrs)',
        description:
          'After breakfast, drive back to New Delhi Airport or Railway Station via NH-48 (or opt for departure from Jaipur Airport). Meals: Breakfast.'
      }
    ]
  },
  {
    id: 'rajasthan-royal-tour',
    title: 'Rajasthan Royal Tour',
    duration: '6 Nights / 7 Days',
    nights: 6,
    days: 7,
    region: 'Jaipur – Jodhpur – Udaipur',
    route: 'Jaipur – Pushkar – Jodhpur – Ranakpur – Udaipur',
    startingPrice: 28350,
    originalPrice: 32500,
    highlights: [
      'Amer Fort, City Palace & Hawa Mahal in the Pink City of Jaipur',
      'Sacred Pushkar Brahma Temple & Lake ghats en route to Marwar',
      'Towering Mehrangarh Fort & marble Jaswant Thada in Blue City Jodhpur',
      'Exquisite 1,444-pillar Ranakpur Jain Marble Temple excursion',
      'Lake Pichola boat cruise & City Palace panorama in Udaipur'
    ],
    inclusions: [
      '6 nights in heritage-theme 3-star hotels across Jaipur, Jodhpur & Udaipur',
      'Daily breakfast & traditional Rajasthani vegetarian dinner',
      'AC SUV/Coach transfers, Lake Pichola shared boat ride & fort sightseeing',
      'All state taxes, highway tolls, and parking charges'
    ],
    exclusions: [
      'Airfare or rail tickets to Jaipur and from Udaipur',
      'Fort/palace entry fees, audio guides, and camera tickets',
      'Lunches and personal handicrafts shopping'
    ],
    hotelDetails: [
      {
        city: 'Jaipur (2 Nights)',
        stay: 'Umaid Bhawan Heritage / Shahpura House (3-Star Heritage) or Equivalent',
        roomType: 'Heritage AC Room with Traditional Courtyard',
        meals: 'Breakfast & Vegetarian Dinner',
        proximity: '~3 km from Walled Pink City'
      },
      {
        city: 'Jodhpur (2 Nights)',
        stay: 'Ratan Vilas / Lords Inn Jodhpur (3-Star) or Equivalent',
        roomType: 'Deluxe AC Room • Lift & Veg Dining',
        meals: 'Breakfast & Marwari Dinner',
        proximity: '~4 km from Mehrangarh Fort'
      },
      {
        city: 'Udaipur (2 Nights)',
        stay: 'Jagat Niwas Palace / Hotel Lakend (3-Star Heritage) or Equivalent',
        roomType: 'Deluxe AC Room near Lake Pichola / Fateh Sagar',
        meals: 'Breakfast & Dinner',
        proximity: '~1.5 km from Udaipur City Palace'
      }
    ],
    transportDetails:
      'Dedicated AC Innova / Sedan / Tempo Traveller starting at Jaipur and ending at Udaipur for comfortable desert and Aravalli highway travel.',
    importantNotes: [
      'Wear comfortable walking shoes with good grip for fort ramps in Amer and Mehrangarh.',
      'Ranakpur Jain Temple enforces modest attire covering shoulders and knees; leather items are not allowed inside.'
    ],
    priceBreakdown: [
      { label: 'Heritage Hotels & Meals (6 Nights)', amount: 18500 },
      { label: 'AC Intercity Transfers & Sightseeing', amount: 8500 },
      { label: 'GST (5% Included)', amount: 1350 }
    ],
    image:
      'https://images.pexels.com/photos/39605923/pexels-photo-39605923/free-photo-of-historic-amer-fort-in-jaipur-india.jpeg?auto=compress&cs=tinysrgb&w=1200',
    historicalBackground:
      'Step into the fabled kingdoms of Mewar, Marwar, and Amer across Rajasthan’s royal cities. Featuring lakeside marble palaces in Udaipur, towering hilltop citadels in Jodhpur, and intricately latticed havelis in Jaipur, this journey celebrates Rajput valor, royal patronage of temple art, and vibrant desert hospitality.',
    monuments: [
      'Amber Fort & Jantar Mantar (Jaipur)',
      'Pushkar Brahma Temple & Lake',
      'Mehrangarh Fort & Jaswant Thada (Jodhpur)',
      'Ranakpur Jain Marble Temples',
      'City Palace & Lake Pichola (Udaipur)'
    ],
    bestTimeToVisit: 'October to March (ideal for desert forts and lake cruises)',
    indicativeEntryFees:
      'Approx. ₹100 – ₹600 per palace/fort for Indian visitors depending on audio guides and museum wings (indicative only — confirm official Rajasthan Tourism & trust rates prior to entry).',
    gallery: [
      {
        src: 'https://images.pexels.com/photos/39605923/pexels-photo-39605923/free-photo-of-historic-amer-fort-in-jaipur-india.jpeg?auto=compress&cs=tinysrgb&w=1200',
        caption: 'Amer Fort Hilltop Ramparts, Jaipur'
      },
      {
        src: 'https://images.pexels.com/photos/13045461/pexels-photo-13045461.jpeg?auto=compress&cs=tinysrgb&w=1200',
        caption: 'Mehrangarh Fort Citadel, Jodhpur'
      },
      {
        src: 'https://images.pexels.com/photos/17397822/pexels-photo-17397822/free-photo-of-towers-of-the-city-palace-udaipur-india.jpeg?auto=compress&cs=tinysrgb&w=1200',
        caption: 'City Palace Architecture, Udaipur'
      }
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Jaipur – Birla Mandir & Pink City Walk',
        description:
          'Arrive at Jaipur Airport or Railway Station and check in to your heritage hotel. In the evening, visit white-marble Birla Mandir and stroll around Albert Hall Museum & vibrant Johari Bazaar. Meals: Dinner.'
      },
      {
        day: 2,
        title: 'Jaipur Forts & Palaces – Amer Fort, City Palace & Jantar Mantar',
        description:
          'Morning excursion to majestic Amer Fort and Jal Mahal. Continue to City Palace Museum, UNESCO-listed Jantar Mantar Observatory, and Hawa Mahal facade in the old city. Meals: Breakfast & Dinner.'
      },
      {
        day: 3,
        title: 'Jaipur to Jodhpur via Sacred Pushkar (~340 km / 6 hrs)',
        description:
          'After breakfast, drive toward Marwar with a sacred stop in Pushkar to visit the rare Jagatpita Brahma Temple and Pushkar Sarovar ghats. Continue onward to Jodhpur and check in by evening. Meals: Breakfast & Dinner.'
      },
      {
        day: 4,
        title: 'Jodhpur Sightseeing – Mehrangarh Fort & Jaswant Thada',
        description:
          'Explore the colossal Mehrangarh Fort perched 400 feet above the Blue City, followed by the serene marble cenotaph of Jaswant Thada and Umaid Bhawan Palace Museum. Evening free at Clock Tower spice market. Meals: Breakfast & Dinner.'
      },
      {
        day: 5,
        title: 'Jodhpur to Udaipur via Ranakpur Jain Temples (~260 km / 5.5 hrs)',
        description:
          'Drive across the scenic Aravalli hills with an unforgettable stop at the 15th-century Ranakpur Chaumukha Jain Temple famed for its 1,444 uniquely carved marble pillars. Arrive in lake-rimmed Udaipur by evening. Meals: Breakfast & Dinner.'
      },
      {
        day: 6,
        title: 'Udaipur Heritage – City Palace, Jagdish Temple & Lake Pichola Boat Ride',
        description:
          'Visit the grand City Palace overlooking Lake Pichola, nearby Jagdish Temple, Saheliyon-ki-Bari gardens, and Fateh Sagar Lake. Conclude the afternoon with a peaceful shared sunset boat cruise past Jag Mandir Island. Meals: Breakfast & Dinner.'
      },
      {
        day: 7,
        title: 'Bagore Ki Haveli / Eklingji (optional) & Udaipur Departure',
        description:
          'After breakfast, enjoy relaxed heritage shopping or visit nearby Eklingji Temple (flight timing permitting) before drop-off at Udaipur Airport or Railway Station. Meals: Breakfast.'
      }
    ]
  },
  {
    id: 'khajuraho-varanasi-heritage',
    title: 'Khajuraho-Varanasi Heritage',
    duration: '5 Nights / 6 Days',
    nights: 5,
    days: 6,
    region: 'Madhya Pradesh & Uttar Pradesh',
    route: 'Khajuraho – Chitrakoot / Prayagraj – Varanasi – Sarnath – Varanasi',
    startingPrice: 21000,
    originalPrice: 24200,
    highlights: [
      'Guided tour of UNESCO Western & Eastern Group of Temples in Khajuraho',
      'Evening light-and-sound heritage ambience & Raneh Falls canyon visit',
      'Sacred Triveni Sangam stop in Prayagraj en route to Kashi',
      'Sunrise Ganga boat ride, Kashi Vishwanath Corridor & Dashashwamedh Aarti',
      'Buddhist stupas & Ashoka Pillar museum visit at Sarnath'
    ],
    inclusions: [
      '5 nights accommodation (2N Khajuraho, 3N Varanasi) with breakfast & dinner',
      'AC highway transfers, morning Ganga boat ride & Sarnath excursion',
      'Local ASI-certified heritage guide at Western Group of Temples'
    ],
    exclusions: [
      'Flights or trains to Khajuraho and from Varanasi',
      'ASI monument tickets and Khajuraho sound-and-light show tickets',
      'Lunches and personal expenses'
    ],
    hotelDetails: [
      {
        city: 'Khajuraho (2 Nights)',
        stay: 'Clarks Khajuraho / Ramada Khajuraho (3-Star) or Equivalent',
        roomType: 'Deluxe AC Room with Garden View',
        meals: 'Breakfast & Vegetarian Dinner',
        proximity: '~2–3 km from Western Group of Temples'
      },
      {
        city: 'Varanasi (3 Nights)',
        stay: 'Hotel Pinnacle Inn / Temple Town Residency (3-Star) or Equivalent',
        roomType: 'Deluxe AC Room • Lift & Veg Kitchen',
        meals: 'Breakfast & Sattvic Dinner',
        proximity: '~2.5 km from Kashi Vishwanath Corridor'
      }
    ],
    transportDetails:
      'AC Sedan / Innova / Tempo Traveller for Khajuraho–Prayagraj–Varanasi circuit plus e-rickshaws in Varanasi temple lanes.',
    importantNotes: [
      'Khajuraho Western Group opens sunrise to sunset; morning light offers the crispest views of stone carvings.',
      'Phones and leather accessories must be deposited in corridor lockers before entering Kashi Vishwanath Temple.'
    ],
    priceBreakdown: [
      { label: 'Hotels & Sattvic Meals (5 Nights)', amount: 13500 },
      { label: 'AC Transfers, Boat Ride & Heritage Guide', amount: 6500 },
      { label: 'GST (5% Included)', amount: 1000 }
    ],
    image:
      'https://images.pexels.com/photos/29517659/pexels-photo-29517659/free-photo-of-khajuraho-temple-with-lush-greenery-at-daytime.jpeg?auto=compress&cs=tinysrgb&w=1200',
    historicalBackground:
      'Explore two of India’s greatest spiritual and sculptural treasures in one cohesive itinerary. Marvel at the 10th-century Chandela sandstone temples of Khajuraho—famed for their soaring Nagara shikharas and exquisite stone carvings—before traveling onward to the timeless ghats of Varanasi and nearby Buddhist stupas of Sarnath.',
    monuments: [
      'Western Group of Temples & Kandariya Mahadeva (Khajuraho)',
      'Lakshmana & Duladeo Temples',
      'Raneh Falls Canyon & Panna Surroundings',
      'Sarnath Dhamek Stupa & Archaeological Museum',
      'Dashashwamedh Ghat & Ramnagar Fort (Varanasi)'
    ],
    bestTimeToVisit: 'October to March (plus Khajuraho Dance Festival in February)',
    indicativeEntryFees:
      'Approx. ₹40 per ASI group for Indian citizens; sound-and-light show tickets are separate (indicative only — verify updated ASI tariffs before visiting).',
    gallery: [
      {
        src: 'https://images.pexels.com/photos/29517659/pexels-photo-29517659/free-photo-of-khajuraho-temple-with-lush-greenery-at-daytime.jpeg?auto=compress&cs=tinysrgb&w=1200',
        caption: 'Western Temple Complex, Khajuraho'
      },
      {
        src: 'https://images.pexels.com/photos/39636442/pexels-photo-39636442/free-photo-of-intricate-khajuraho-temple-architecture.jpeg?auto=compress&cs=tinysrgb&w=1200',
        caption: 'Chandela Era Sandstone Reliefs'
      },
      {
        src: 'https://images.pexels.com/photos/39121732/pexels-photo-39121732/free-photo-of-scenic-view-of-varanasi-ghats-in-india.jpeg?auto=compress&cs=tinysrgb&w=1200',
        caption: 'Ancient Ghats along the Ganga, Varanasi'
      }
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Khajuraho – Eastern Group & Raneh Falls',
        description:
          'Arrive at Khajuraho Airport or Railway Station and check in. Afternoon excursion to the dramatic crystalline granite canyon of Raneh Falls along the Ken River and the Eastern Group Jain temples. Evening optional Sound & Light Show. Meals: Dinner.'
      },
      {
        day: 2,
        title: 'UNESCO Western Group of Temples & Duladeo Temple',
        description:
          'Morning guided tour of the Western Group of Temples—including the soaring Kandariya Mahadeva, Lakshmana, Vishwanath, and Devi Jagdambi temples. Afternoon visit to Southern Group’s Duladeo and Chaturbhuj temples. Meals: Breakfast & Dinner.'
      },
      {
        day: 3,
        title: 'Khajuraho to Varanasi via Prayagraj Triveni Sangam (~395 km / 7.5 hrs)',
        description:
          'After an early breakfast, drive eastward toward Varanasi with a sacred stop at Prayagraj’s Triveni Sangam (confluence of Ganga, Yamuna & mythical Saraswati) and Anand Bhawan exterior. Reach Varanasi by evening. Meals: Breakfast & Dinner.'
      },
      {
        day: 4,
        title: 'Sunrise Boat Ride, Kashi Vishwanath & Dashashwamedh Ganga Aarti',
        description:
          'Begin at dawn with a wooden boat glide along Varanasi’s heritage ghats from Assi to Manikarnika, followed by darshan at Kashi Vishwanath Dham and Annapurna Temple. Afternoon visit to Sankat Mochan & BHU Vishwanath Temple, ending with evening Ganga Aarti. Meals: Breakfast & Dinner.'
      },
      {
        day: 5,
        title: 'Sarnath Buddhist Heritage & Ramnagar Fort',
        description:
          'Morning tour to Sarnath—visiting Dhamek Stupa, Chaukhandi Stupa, Mulagandha Kuti Vihara, and the Sarnath Museum (closed Fridays). Afternoon excursion across the Ganga to 18th-century Ramnagar Fort and museum. Meals: Breakfast & Dinner.'
      },
      {
        day: 6,
        title: 'Banaras Silk Craft Stop & Varanasi Departure',
        description:
          'Relaxed breakfast followed by optional handloom Banarasi silk weaving heritage visit before transfer to Varanasi Airport or Railway Station. Meals: Breakfast.'
      }
    ]
  },
  {
    id: 'hampi-badami-heritage',
    title: 'Hampi-Badami Heritage',
    duration: '4 Nights / 5 Days',
    nights: 4,
    days: 5,
    region: 'Karnataka Deccan Circuit',
    route: 'Hospet / Hampi – Aihole – Pattadakal – Badami – Hospet / Hubballi',
    startingPrice: 17850,
    originalPrice: 20500,
    highlights: [
      'Vittala Temple musical pillars & iconic Stone Chariot in UNESCO Hampi',
      'Virupaksha Temple, Lotus Mahal & Royal Enclosure tour',
      'Sunrise/sunset views from Hemakuta Hill or Matanga Hill',
      '6th-century rock-cut Chalukyan caves & Agastya Lake in Badami',
      'UNESCO temple clusters of Pattadakal and cradle of temple art at Aihole'
    ],
    inclusions: [
      '4 nights accommodation (2N Hampi/Hospet, 2N Badami) with breakfast & dinner',
      'AC private transfers across Hampi, Aihole, Pattadakal & Badami Caves',
      'Certified Vijayanagara & Chalukyan architecture guide'
    ],
    exclusions: [
      'Rail or air travel to Hospet / Hubballi',
      'ASI monument entry fees and Vittala Temple battery cart charges',
      'Lunches and personal expenses'
    ],
    hotelDetails: [
      {
        city: 'Hampi / Hospet (2 Nights)',
        stay: 'Hampi’s Boulders / Malligi Hotel Hospet (3-Star) or Equivalent',
        roomType: 'Deluxe AC Room • South Indian & North Indian Veg Kitchen',
        meals: 'Breakfast & Dinner',
        proximity: '~12 km from Hampi UNESCO Sacred Centre'
      },
      {
        city: 'Badami (2 Nights)',
        stay: 'Badami Court / Clarks Inn Badami (3-Star) or Equivalent',
        roomType: 'Comfort AC Room',
        meals: 'Breakfast & Vegetarian Dinner',
        proximity: '~2.5 km from Badami Rock-Cut Caves'
      }
    ],
    transportDetails:
      'Dedicated AC Sedan / Innova between Hubballi/Hospet, Hampi ruins, Aihole, Pattadakal, and Badami.',
    importantNotes: [
      'Carry sun hat, sunglasses, walking shoes, and refillable water bottles as Hampi’s stone ruins involve open-air walking.',
      'Footwear must be removed inside Virupaksha Temple and active shrine sanctums.'
    ],
    priceBreakdown: [
      { label: 'Hotels & South Indian Meals (4 Nights)', amount: 11200 },
      { label: 'AC Transfers & Heritage Guide', amount: 5800 },
      { label: 'GST (5% Included)', amount: 850 }
    ],
    image:
      'https://images.pexels.com/photos/35716646/pexels-photo-35716646/free-photo-of-stone-chariot-at-hampi-iconic-indian-landmark.jpeg?auto=compress&cs=tinysrgb&w=1200',
    historicalBackground:
      'Journey into the cradle of Deccan temple architecture across Vijayanagara and Chalukyan capitals. From the boulder-strewn river valley of Hampi—home to the famous Stone Chariot and Virupaksha Temple—to the 6th-century rock-cut cave temples of Badami, Aihole, and Pattadakal, every site whispers centuries of artistry.',
    monuments: [
      'Vittala Temple & Iconic Stone Chariot (Hampi)',
      'Virupaksha Temple & Hampi Bazaar',
      'Lotus Mahal & Elephant Stables',
      'Badami Cave Temples & Agastya Lake',
      'Pattadakal UNESCO Temple Group & Aihole'
    ],
    bestTimeToVisit: 'October to February (cool mornings for walking open ruins)',
    indicativeEntryFees:
      'Approx. ₹40 for Vittala Temple / Badami Caves for Indian nationals; Virupaksha Temple entry is free with nominal camera fees (indicative only — please verify current ASI rates).',
    gallery: [
      {
        src: 'https://images.pexels.com/photos/35716646/pexels-photo-35716646/free-photo-of-stone-chariot-at-hampi-iconic-indian-landmark.jpeg?auto=compress&cs=tinysrgb&w=1200',
        caption: 'Stone Chariot at Vittala Temple, Hampi'
      },
      {
        src: 'https://images.pexels.com/photos/18057788/pexels-photo-18057788/free-photo-of-vittala-temple-in-karnataka-india.jpeg?auto=compress&cs=tinysrgb&w=1200',
        caption: 'Pillared Mandapa at Hampi'
      },
      {
        src: 'https://images.pexels.com/photos/32089411/pexels-photo-32089411/free-photo-of-scenic-view-of-badami-temples-in-karnataka-india.jpeg?auto=compress&cs=tinysrgb&w=1200',
        caption: 'Badami Rock-Cut Temples, Karnataka'
      }
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival at Hospet / Hubballi – Virupaksha Temple & Hemakuta Sunset',
        description:
          'Meet our representative at Hospet Junction or Hubballi Airport (~145 km) and check in near Hampi. Late afternoon visit to the living 7th-century Virupaksha Temple, Hampi Bazaar ruins, Kadalekalu Ganesha, and sunset over boulder hills from Hemakuta Hill. Meals: Dinner.'
      },
      {
        day: 2,
        title: 'Full-Day Hampi UNESCO Ruins – Vittala Stone Chariot & Royal Enclosure',
        description:
          'Morning guided tour of Vittala Temple complex—marveling at the monolithic Stone Chariot and sculpted mandapa pillars along the Tungabhadra. Afternoon visit to Lotus Mahal, Elephant Stables, Queen’s Bath, Hazara Rama Temple, and Mahanavami Dibba. Meals: Breakfast & Dinner.'
      },
      {
        day: 3,
        title: 'Hampi to Badami via Anegundi / Tungabhadra (~140 km / 3.5 hrs)',
        description:
          'After breakfast, drive across Karnataka’s red-sandstone countryside to Badami, ancient capital of the Early Chalukyas. Check in and enjoy an evening walk around Agastya Lake and Bhutanatha Temple reflecting in golden cliffs. Meals: Breakfast & Dinner.'
      },
      {
        day: 4,
        title: 'Badami Caves, Pattadakal UNESCO Group & Aihole Circuit',
        description:
          'Morning climb through the four 6th-century rock-cut Badami Cave Temples overlooking Agastya Lake. Afternoon heritage excursion to UNESCO-listed Pattadakal (Virupaksha & Sangameshwara temples) and Aihole (Durga Temple & Lad Khan Temple). Meals: Breakfast & Dinner.'
      },
      {
        day: 5,
        title: 'Banashankari Temple & Hospet / Hubballi Departure',
        description:
          'Morning visit to nearby Banashankari Amma Temple after breakfast, followed by transfer to Hubballi Airport or Hospet/Badami Railway Station for your onward journey. Meals: Breakfast.'
      }
    ]
  }
];
