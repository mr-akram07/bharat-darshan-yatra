import {
  Briefcase,
  HeartPulse,
  Mountain,
  ShieldCheck,
  Utensils,
  CheckSquare,
  FileText,
  PhoneCall,
  Compass
} from 'lucide-react';
import { usePageMeta } from '../utils/usePageMeta';
import { faqs } from '../data/faqs';
import Hero from '../components/Hero';
import SectionHeading from '../components/SectionHeading';
import FAQAccordion from '../components/FAQAccordion';

const guideSections = [
  {
    icon: Briefcase,
    title: 'What to Pack',
    points: [
      'Modest, breathable cotton outfits for plains temples and traditional attire where mandated (e.g., Tirupati Special Entry).',
      'Thermal base layers, fleece jacket, waterproof windcheater, woollen cap, and gloves for Himalayan circuits.',
      'Sturdy broken-in walking shoes with anti-slip soles plus slip-on sandals for easy temple entry/exit.',
      'Torch/headlamp, power bank, refillable water bottle, umbrella/rain poncho, and small cloth tote bag.'
    ]
  },
  {
    icon: HeartPulse,
    title: 'Health Tips for Senior Citizens',
    points: [
      'Consult your physician 3–4 weeks prior to travel and carry an updated prescription summary and extra stock of daily medicines.',
      'Stay well hydrated, pace staircases slowly, and use Shrine Board wheelchairs, battery cars, or palki services wherever available.',
      'Avoid heavy fried meals before high-altitude drives and keep basic ORS, pain relief balm, and blister plasters handy.'
    ]
  },
  {
    icon: Mountain,
    title: 'High Altitude Travel Tips',
    points: [
      'Ascend gradually—allow overnight stops at Guptkashi or Joshimath before heading up to Kedarnath (3,583 m) or Badrinath (3,133 m).',
      'Walk at a steady, unhurried rhythm; pause immediately if you feel breathless, dizzy, or experience a persistent headache.',
      'Keep ears and chest covered against icy mountain winds and avoid alcohol or sedatives at high elevations.'
    ]
  },
  {
    icon: ShieldCheck,
    title: 'Char Dham Safety Guide',
    points: [
      'Complete mandatory Uttarakhand Char Dham Yatra registration before departing Haridwar or Rishikesh.',
      'Follow local police and BRO highway advisories; never pressure hill drivers during fog, night hours, or heavy rainfall.',
      'Keep 1–2 buffer days after your Char Dham return before booking onward flights or long-distance trains.'
    ]
  },
  {
    icon: Utensils,
    title: 'Food & Hygiene Rules',
    points: [
      'Drink sealed bottled or boiled water only; carry warm water in an insulated flask in cold Himalayan valleys.',
      'Opt for freshly cooked, warm vegetarian sattvic meals and avoid raw cut fruits or uncovered street food on mountain roads.',
      'Carry alcohol-based hand sanitizer and wet wipes for long highway transit days.'
    ]
  },
  {
    icon: CheckSquare,
    title: "Travel Do's & Don'ts",
    points: [
      'DO respect temple photography bans, queue discipline, and quiet sanctum decorum.',
      'DO keep small currency notes handy for cloakrooms, shoe stands, and local e-rickshaws.',
      "DON'T leave plastic bottles or wrappers along mountain trails, river ghats, or heritage monuments.",
      "DON'T trust unauthorized touts offering 'backdoor VIP darshan'—use official temple portals only."
    ]
  },
  {
    icon: FileText,
    title: 'Documents to Carry',
    points: [
      'Original Government Photo ID (Aadhaar Card / Passport / Voter ID) and 3 photocopies.',
      'Mandatory temple darshan passes, RFID Yatra Slip (Vaishno Devi), or Char Dham registration QR pass.',
      'Medical fitness certificate (especially for senior citizens on mountain treks) and travel insurance copy.'
    ]
  },
  {
    icon: PhoneCall,
    title: 'Emergency Preparedness',
    points: [
      'Save National Emergency (112), Ambulance (108), and Uttarakhand Tourist Helpline (1364) offline before mountain stretches.',
      'Carry an emergency contact card inside your wallet and daypack listing family phone numbers and blood group.',
      'Share your live batch itinerary with a family member back home.'
    ]
  },
  {
    icon: Compass,
    title: 'General Travel Safety',
    points: [
      'Use official temple lockers for phones, watches, and leather belts instead of leaving valuables in crowded footwear stands.',
      'Keep cash split across two secure pockets and carry minimal jewelry while traveling in busy temple corridors.',
      'Stick with your group coordinator during evening Ganga Aarti crowds and festival evenings.'
    ]
  }
];

export default function YatriGuide() {
  usePageMeta(
    'Yatri Guide & Travel FAQs',
    'Comprehensive safety, packing, senior citizen health, high-altitude travel tips, and 12 essential pilgrimage FAQs.'
  );

  return (
    <>
      <Hero
        compact
        image="https://images.pexels.com/photos/8343731/pexels-photo-8343731.jpeg?auto=compress&cs=tinysrgb&w=1200"
        imageAlt="Golden sunrise over Kedarnath Himalayan peaks"
        eyebrow="Preparedness & Devotion"
        title="Complete Yatri Guide"
        subtitle="Essential packing checklists, senior citizen health guidance, Char Dham safety practices, and frequently asked pilgrimage questions."
      />

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Before You Depart"
            title="Essential Guidelines for Every Yatri"
            subtitle="Practical, safety-first advice to make your sacred journey peaceful, comfortable, and well-prepared."
          />

          <div className="grid-3">
            {guideSections.map((sec) => {
              const IconComp = sec.icon;
              return (
                <article key={sec.title} className="feature-card">
                  <div className="feature-icon-box">
                    <IconComp size={24} />
                  </div>
                  <h3>{sec.title}</h3>
                  <ul
                    style={{
                      paddingLeft: '1.1rem',
                      marginTop: '0.65rem',
                      display: 'grid',
                      gap: '0.45rem',
                      fontSize: '0.86rem',
                      color: '#5C4B3B'
                    }}
                  >
                    {sec.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section-beige">
        <div className="container" style={{ maxWidth: '880px' }}>
          <SectionHeading
            eyebrow="Common Questions"
            title="Pilgrimage Frequently Asked Questions"
            subtitle="Click any question below to view detailed guidance on timings, fitness, registration, and customization."
          />

          <FAQAccordion items={faqs} />
        </div>
      </section>
    </>
  );
}
