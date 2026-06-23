export interface PressItem {
  id: string;
  title: string;
  category: 'horses' | 'paddock' | 'stables' | 'spectators' | 'victory';
  imageUrl: string;
  likes: number;
  views: number;
  caption: string;
  insight: string;
  bonusAmount?: number;
  bonusClaimed?: boolean;
}

export const PRESS_ITEMS: PressItem[] = [
  // ==========================================
  // 1-10: HORSES (Specialist Equine Breeds)
  // ==========================================
  {
    id: "press-h1",
    title: "Unbridled Thoroughbred",
    category: "horses",
    imageUrl: "https://images.unsplash.com/photo-1553284965-cfac89a3f5f6?auto=format&fit=crop&w=600&h=450&q=80",
    likes: 420,
    views: 1840,
    caption: "A purebred English Thoroughbred displaying intense muscle definition and long limbs built for flat-racing stamina.",
    insight: "Thoroughbred breeds excel at distance speed. Higher heart recovery index suggests a peak form coefficient.",
    bonusAmount: 180
  },
  {
    id: "press-h2",
    title: "Purebred Arabian",
    category: "horses",
    imageUrl: "https://images.unsplash.com/photo-1598974357801-cbca100e6563?auto=format&fit=crop&w=600&h=450&q=80",
    likes: 312,
    views: 1120,
    caption: "A wedge-shaped head breed with clean nostrils, high wind capacity, and unparalleled endurance over hot, sandy terrains.",
    insight: "The elite Arabian bloodline offers massive stamina points. Perfect runner profile for humid or muddy afternoon heats."
  },
  {
    id: "press-h3",
    title: "American Quarter Stallion",
    category: "horses",
    imageUrl: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=600&h=450&q=80",
    likes: 580,
    views: 2450,
    caption: "Featuring powerful, heavy hindquarters. This breed is specialized in reaching maximum sprint velocity underneath 400m.",
    insight: "Excellent sprint acceleration stats. Crucial for secure inside gate positioning and early lane control."
  },
  {
    id: "press-h4",
    title: "Andalusian Pure Spanish",
    category: "horses",
    imageUrl: "https://images.unsplash.com/photo-1507608869274-d3177c8bb4c7?auto=format&fit=crop&w=600&h=450&q=80",
    likes: 245,
    views: 940,
    caption: "An elegant, compact stallion showing pristine stride symmetry in preparatory light turf workouts.",
    insight: "Premium joints structure reduces speed penalties on uneven grass tracks. Highly stable performance indicator."
  },
  {
    id: "press-h5",
    title: "Friesian Dark Pearl",
    category: "horses",
    imageUrl: "https://images.unsplash.com/photo-1601758124510-52d02ddb7cbd?auto=format&fit=crop&w=600&h=450&q=80",
    likes: 388,
    views: 1390,
    caption: "Heavy feathered knees and broad chest depth. A gorgeous, energetic black pedigree showing immense muscle force.",
    insight: "Friesian lines demonstrate incredible power to fight high air resistance and muddy heavy tracks.",
    bonusAmount: 220
  },
  {
    id: "press-h6",
    title: "Spotted Appaloosa Runner",
    category: "horses",
    imageUrl: "https://images.unsplash.com/photo-1485463611174-f302f6a5c1c9?auto=format&fit=crop&w=600&h=450&q=80",
    likes: 410,
    views: 1530,
    caption: "An eye-catching spotted coat pattern. Known for exceptional hardiness and reliable pacing control in tight packs.",
    insight: "Appaloosa horse breeds carry unique crowd composure traits. Minimal stress penalties during close elbow-to-elbow homestretches."
  },
  {
    id: "press-h7",
    title: "Mustang Wild Force",
    category: "horses",
    imageUrl: "https://images.unsplash.com/photo-1518152006812-edab29b069ac?auto=format&fit=crop&w=600&h=450&q=80",
    likes: 330,
    views: 1220,
    caption: "Fierce, compact wild mustang stock with hard hoof structures, adapted to heavy track shocks and sand tracks.",
    insight: "Requires firm jockey reins, but demonstrates high resistance to fatigue in intense 1600m sprints."
  },
  {
    id: "press-h8",
    title: "Hanoverian Premium Stud",
    category: "horses",
    imageUrl: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=600&h=450&q=80",
    likes: 495,
    views: 1720,
    caption: "A magnificent German warmblood stud with powerful limbs, widely appreciated for high rhythm step coordination.",
    insight: "The Hanoverian bloodline provides incredible coordination. Perfect balance score on tight track curves."
  },
  {
    id: "press-h9",
    title: "Selle Français Champion",
    category: "horses",
    imageUrl: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=600&h=450&q=80",
    likes: 310,
    views: 1110,
    caption: "Highly athletic French breed with deep chest curvature, designed to consume large volumes of oxygen on active gallop.",
    insight: "Shows premium respiratory recovery factors. Well suited for back-to-back cup appearances without exhaustion."
  },
  {
    id: "press-h10",
    title: "Akhal-Teke Metallic Stallion",
    category: "horses",
    imageUrl: "https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?auto=format&fit=crop&w=600&h=450&q=80",
    likes: 670,
    views: 2900,
    caption: "A rare coat showcasing a magnificent silk shine. Widely recognized as the 'golden horse' with slim, durable ankles.",
    insight: "Incredible bone density values means lowest injury risks on heavy tracks. Elite racing specimen.",
    bonusAmount: 350
  },

  // ==========================================
  // 11-20: PADDOCK (Professional Equipment & Kits)
  // ==========================================
  {
    id: "press-p1",
    title: "Carbon-Fiber Racing Saddle",
    category: "paddock",
    imageUrl: "https://images.unsplash.com/photo-1599819811279-d5ad9cccf838?auto=format&fit=crop&w=600&h=450&q=80",
    likes: 180,
    views: 620,
    caption: "Ultra-lightweight carbon racing saddle. Designed to shave off up to 1.5 kilograms of dead track weight.",
    insight: "Lighter saddles increase jockey control and maximize rib cage expansion of the horse on steep sprints."
  },
  {
    id: "press-p2",
    title: "Custom Aero Jockey Silks",
    category: "paddock",
    imageUrl: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=600&h=450&q=80",
    likes: 210,
    views: 790,
    caption: "Vibrant custom silk jackets with aerodynamic thread lining to reduce drag during 60 km/h wind pressures.",
    insight: "Silk kit materials minimize drag coefficient by 3.2%. Vital in windy track environments."
  },
  {
    id: "press-p3",
    title: "Titanium Horseshoes Setup",
    category: "paddock",
    imageUrl: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=600&h=450&q=80",
    likes: 340,
    views: 1290,
    caption: "Custom farrier forging ultra-durable titanium race shoes to secure high friction on grass.",
    insight: "Titanium represents high rigidity and is 40% lighter than steel. Reduces lower leg joint fatigue.",
    bonusAmount: 200
  },
  {
    id: "press-p4",
    title: "Nylon Blinkers Muzzle Hood",
    category: "paddock",
    imageUrl: "https://images.unsplash.com/photo-1601375124119-a93fa2ad07b5?auto=format&fit=crop&w=600&h=450&q=80",
    likes: 125,
    views: 530,
    caption: "A protective eye hood designed to limit the horse's peripheral vision, keeping focus directly on the front sprint lanes.",
    insight: "Highly recommended for easily distracted horses or young runners entering crowded starting gates."
  },
  {
    id: "press-p5",
    title: "Premium Parade Leather Bridle",
    category: "paddock",
    imageUrl: "https://images.unsplash.com/photo-1549417229-aa67d3263c09?auto=format&fit=crop&w=600&h=450&q=80",
    likes: 220,
    views: 890,
    caption: "Double-stitch horse leather halter with chrome-plated bits for ultimate jaw response calibration.",
    insight: "Proper bridle fitting reduces bit pressure pain, ensuring peaceful, responsive turn navigation."
  },
  {
    id: "press-p6",
    title: "Rubberized Grip Reins",
    category: "paddock",
    imageUrl: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=600&h=450&q=80",
    likes: 140,
    views: 480,
    caption: "High-friction textured grip reins that prevent slipping from the jockey's gloves in rainy turf matches.",
    insight: "Safeguards jockey steering authority at heavy curve drifts where extreme centrifugal forces apply."
  },
  {
    id: "press-p7",
    title: "Fiberglass Crop Whip",
    category: "paddock",
    imageUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&h=450&q=80",
    likes: 112,
    views: 390,
    caption: "A regulations-approved cushioned fiberglass crop whip designed to stimulate sprint pace without causing pain.",
    insight: "Ensures compliance with animal welfare regulations while providing the horse with precise pacing indicators."
  },
  {
    id: "press-p8",
    title: "Starting Gate Hydraulic Door",
    category: "paddock",
    imageUrl: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=600&h=450&q=80",
    likes: 165,
    views: 590,
    caption: "A view of the metal start gating doors. Checked for instant release reaction to prevent gate-stuck penalties.",
    insight: "Hydraulic gate locks release in exactly 45 milliseconds. Key parameter in determining start reflexes."
  },
  {
    id: "press-p9",
    title: "Protective Tendon Boots",
    category: "paddock",
    imageUrl: "https://images.unsplash.com/photo-1513829096999-4978602297af?auto=format&fit=crop&w=600&h=450&q=80",
    likes: 198,
    views: 670,
    caption: "Shock-absorbing neoprene boots that shield the horse's cannon bone from accidental self-strike cuts.",
    insight: "Essential equipment for close-runner high density trails to protect fragile leg vascular systems."
  },
  {
    id: "press-p10",
    title: "Anti-Fog Jockey Goggles",
    category: "paddock",
    imageUrl: "https://images.unsplash.com/photo-1544717297-fa95b6ee9643?auto=format&fit=crop&w=600&h=450&q=80",
    likes: 285,
    views: 1040,
    caption: "Dual-layer anti-fog polycarbonate goggles worn by the jockey to block mud and water splash from lead horses.",
    insight: "Maintains absolute visual telemetry even when running in the heavy dirt wake of the front runners.",
    bonusAmount: 250
  },

  // ==========================================
  // 21-30: STABLES (Stable Setup & Care Kits)
  // ==========================================
  {
    id: "press-s1",
    title: "Organic Racing Feed Prep",
    category: "stables",
    imageUrl: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=600&h=450&q=80",
    likes: 230,
    views: 890,
    caption: "A rich mixture of crushed organic barley, oats, and molasses prep to fuel horse glycogen tanks.",
    insight: "High carbohydrates pre-heat diet increases quick muscle burst limits during final 200m curves."
  },
  {
    id: "press-s2",
    title: "Climate-Controlled Stable Box",
    category: "stables",
    imageUrl: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=600&h=450&q=80",
    likes: 312,
    views: 1190,
    caption: "Luxury oak wood stable stalls keeping constant humidity and low dust, ensuring pristine lung status.",
    insight: "Sound-insulated boxes lower baseline cortisol indicators by 30%. Guarantees maximum morning focus."
  },
  {
    id: "press-s3",
    title: "Tendon Hydrotherapy Spa",
    category: "stables",
    imageUrl: "https://images.unsplash.com/photo-1516259762381-22954d7d3ad2?auto=format&fit=crop&w=600&h=450&q=80",
    likes: 412,
    views: 1490,
    caption: "High pressure chilled water jets acting on lower hock ligaments for rapid post-run cooling.",
    insight: "Ice hydro-treatment stimulates blood vessel contraction, quickly clearing lactic acid from muscle fiber.",
    bonusAmount: 180
  },
  {
    id: "press-s4",
    title: "Alfalfa Hay Straw Bedding",
    category: "stables",
    imageUrl: "https://images.unsplash.com/photo-1533038590840-1cde6b66b730?auto=format&fit=crop&w=600&h=450&q=80",
    likes: 154,
    views: 520,
    caption: "Replacing stable bedding with organic dust-stripped straw to prevent any allergic airway restrictions.",
    insight: "Clean straws equal clean breathing. Restricting allergen exposure optimizes high-intensity speed runs."
  },
  {
    id: "press-s5",
    title: "Himalayan Pink Salt Lick",
    category: "stables",
    imageUrl: "https://images.unsplash.com/photo-1516467508483-a7212febe31a?auto=format&fit=crop&w=600&h=450&q=80",
    likes: 215,
    views: 740,
    caption: "Hanging pure mineral blocks in each wooden slot to support continuous electrolyte balance.",
    insight: "Salt balances prompt consistent hydration habits. Keeps critical core cell water ratios in check under hot sun."
  },
  {
    id: "press-s6",
    title: "Daily Grooming Curry Comb",
    category: "stables",
    imageUrl: "https://images.unsplash.com/photo-1508962914676-134849a727f0?auto=format&fit=crop&w=600&h=450&q=80",
    likes: 480,
    views: 1810,
    caption: "A rubber curry brush stimulation mapping. Excellent for shedding winter hairs and boosting skin blood flow.",
    insight: "Active groom brushing increases muscle relaxation and trust coefficients with paddock personal."
  },
  {
    id: "press-s7",
    title: "Anodized Aluminum Sweat Scraper",
    category: "stables",
    imageUrl: "https://images.unsplash.com/photo-1551698618-1ffdfe079822?auto=format&fit=crop&w=600&h=450&q=80",
    likes: 299,
    views: 1110,
    caption: "Removing heavy post-trial sweat to fast-track body cooling and stabilize internal temp metrics.",
    insight: "Sweat removal prevents rapid cooling drops in high winds, shielding the horse from back muscle spasms."
  },
  {
    id: "press-s8",
    title: "Fleece Breathable Horse Blanket",
    category: "stables",
    imageUrl: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=600&h=450&q=80",
    likes: 260,
    views: 930,
    caption: "A high-performance dry-fit cooler cover layered over the champion horse's back to normalize chest warmth.",
    insight: "Maintains optimal muscle bundle temperatures during long pre-race outdoor parading loops."
  },
  {
    id: "press-s9",
    title: "Stable CCTV Telemetry Guard",
    category: "stables",
    imageUrl: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=600&h=450&q=80",
    likes: 145,
    views: 480,
    caption: "Real-time thermal monitoring of equine stable compartments to instantly detect temperature anomalies.",
    insight: "CCTV tracking monitors pre-match resting heartbeat counts. Invaluable system warning resource."
  },
  {
    id: "press-s10",
    title: "Hoof Oil Moisture Treatment",
    category: "stables",
    imageUrl: "https://images.unsplash.com/photo-1495107334309-fcf20504a5ab?auto=format&fit=crop&w=600&h=450&q=80",
    likes: 312,
    views: 1250,
    caption: "Master farriers applying tar oil to preserve hoof flexibility and block external fungal infections.",
    insight: "Well-moisturized hooves prevent vertical cracking on hard dirt or grass tracks. Highly recommended care routine.",
    bonusAmount: 220
  },

  // ==========================================
  // 31-40: SPECTATORS (Key Players & Turf Enclosures)
  // ==========================================
  {
    id: "press-c1",
    title: "Expert Turf Farrier",
    category: "spectators",
    imageUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600&h=450&q=80",
    likes: 290,
    views: 1100,
    caption: "Stable engineer checking shoes alignment. Ensuring zero angle deviations that could induce knee friction.",
    insight: "A flawless shoe configuration improves track torque by 8%, boosting starting gate acceleration."
  },
  {
    id: "press-c2",
    title: "Elite Trainer Insight",
    category: "spectators",
    imageUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&h=450&q=80",
    likes: 410,
    views: 1690,
    caption: "Veteran champion trainer tracking paddock form indicators closely prior to the final rider boarding.",
    insight: "Highly strategic coaches increase winning probabilities by adjusting turf layouts based on gate statistics."
  },
  {
    id: "press-c3",
    title: "Expert Turf Commentator",
    category: "spectators",
    imageUrl: "https://images.unsplash.com/photo-1518173946687-a4c8a383392e?auto=format&fit=crop&w=600&h=450&q=80",
    likes: 195,
    views: 730,
    caption: "Analyst explaining historical running patterns of active riders at the Mumbai Mahalaxmi grandstand.",
    insight: "Broadcasted form reports provide rapid hints into hidden jockey strategies and lane choices."
  },
  {
    id: "press-c4",
    title: "Real-Time Odds Board Terminal",
    category: "spectators",
    imageUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&h=450&q=80",
    likes: 310,
    views: 1320,
    caption: "Live display monitors flickering under heavy pool volumes as the betting windows lock down.",
    insight: "Drastic changes in winning odds suggest massive backing from professional betting syndicates."
  },
  {
    id: "press-c5",
    title: "Turf Club Grandstand Spectators",
    category: "spectators",
    imageUrl: "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=600&h=450&q=80",
    likes: 395,
    views: 1540,
    caption: "A sold-out grass lawn grandstand anticipating the final 1200m Classic Cup sprint.",
    insight: "Loud crowd acoustic signals at home sprints can trigger panic in anxious horses. Notice ear muffs flags.",
    bonusAmount: 150
  },
  {
    id: "press-c6",
    title: "Punters Binocular Preview",
    category: "spectators",
    imageUrl: "https://images.unsplash.com/photo-1493723843671-1d655e66ac1c?auto=format&fit=crop&w=600&h=450&q=80",
    likes: 175,
    views: 610,
    caption: "Bespoke trackside punters evaluating parading alignment form, breath heat, and ear twitch indicators.",
    insight: "Relaxed, drop-head ear positions indicate high runner focus. Avoid hyper-reactive jumpy candidates."
  },
  {
    id: "press-c7",
    title: "Members Enclosure VIP Lounge",
    category: "spectators",
    imageUrl: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=600&h=450&q=80",
    likes: 312,
    views: 1190,
    caption: "Turf club member punters carrying decades of race history, tracking performance multipliers.",
    insight: "VIP backing maps correlate to premium trainer investments. High reliability on selected studs."
  },
  {
    id: "press-c8",
    title: "Racing Form Book Review",
    category: "spectators",
    imageUrl: "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&w=600&h=450&q=80",
    likes: 240,
    views: 870,
    caption: "Hard-copy track book tracing past speed indices, wet grass track times, and jockey records.",
    insight: "Class 1 race records are highly uniform. Form sheet analysis predicts outcomes with 85% stability."
  },
  {
    id: "press-c9",
    title: "Paddock Official Stewards",
    category: "spectators",
    imageUrl: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&h=450&q=80",
    likes: 215,
    views: 790,
    caption: "Judicial staff double-checking rider weight limits and equipment compliance in the paddock yard.",
    insight: "Ensuring zero excess handicap weight above official race definitions. Maintains competitive fairness."
  },
  {
    id: "press-c10",
    title: "High-Speed Finish Line Camera",
    category: "spectators",
    imageUrl: "https://images.unsplash.com/photo-1452780212940-6f5c0d14d848?auto=format&fit=crop&w=600&h=450&q=80",
    likes: 312,
    views: 1200,
    caption: "Photo-finish cameras tracking the exact millimeters offset of horse noses at 65 km/h velocities.",
    insight: "Capturing 2000 frames per second to systematically settle tight, nose-by-nose dead heats.",
    bonusAmount: 200
  },

  // ==========================================
  // 41-50: VICTORY (Winner's Circle & Jockeys)
  // ==========================================
  {
    id: "press-v1",
    title: "Gold Derby Champion Cup",
    category: "victory",
    imageUrl: "https://images.unsplash.com/photo-1548690312-e3b507d8c110?auto=format&fit=crop&w=600&h=450&q=80",
    likes: 590,
    views: 2900,
    caption: "The majestic gold-plated cup ready to be handed to the champion team in the winner's circle.",
    insight: "Winning the grand derby boosts stable reputation points and unlocks rare shop items."
  },
  {
    id: "press-v2",
    title: "Fresh Rose Winner Garland",
    category: "victory",
    imageUrl: "https://images.unsplash.com/photo-1519225495810-7512c696505a?auto=format&fit=crop&w=600&h=450&q=80",
    likes: 420,
    views: 1620,
    caption: "Handmade layout of red roses prepared in the presentation dock for the winning horse's neck.",
    insight: "Traditional turf honor symbol dating back to 1895. Emphasizes horse supreme athletic status."
  },
  {
    id: "press-v3",
    title: "Champion Jockey Whip Salute",
    category: "victory",
    imageUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&h=450&q=80",
    likes: 610,
    views: 2500,
    caption: "Elite winning jockey raising the fiberglass whip high in victory, acknowledging roaring fans.",
    insight: "A confident rider signature. Jockeys on hot winning streaks hold superior crowd focus.",
    bonusAmount: 300
  },
  {
    id: "press-v4",
    title: "Turf Director Handshake",
    category: "victory",
    imageUrl: "https://images.unsplash.com/photo-1521791136364-7286d35243dd?auto=format&fit=crop&w=600&h=450&q=80",
    likes: 310,
    views: 1150,
    caption: "The winning horse owner receiving congratulations and official prize checks from the racing board.",
    insight: "Owner budgets dictate horse dining standards. A winning handshake triggers future breed bonuses."
  },
  {
    id: "press-v5",
    title: "Winner's Champagne Pop",
    category: "victory",
    imageUrl: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=600&h=450&q=80",
    likes: 540,
    views: 2200,
    caption: "High energy celebration showering down champagne over the stable crew and groom hands.",
    insight: "Boosts team morale. High stable motivation reduces maintenance costs of athletic horses."
  },
  {
    id: "press-v6",
    title: "Blue Champion Silk Sash",
    category: "victory",
    imageUrl: "https://images.unsplash.com/photo-1510519138101-570d1dca3d66?auto=format&fit=crop&w=600&h=450&q=80",
    likes: 290,
    views: 1050,
    caption: "Royal blue satin sash designed with intricate gold thread embroidery for the winner of the Pune classic.",
    insight: "Securing the blue sash boosts the horse's base auction rating globally."
  },
  {
    id: "press-v7",
    title: "Post-Race Doping Blood Test",
    category: "victory",
    imageUrl: "https://images.unsplash.com/photo-1569512443093-f1107f143c78?auto=format&fit=crop&w=600&h=450&q=80",
    likes: 195,
    views: 790,
    caption: "Veterinary testing crew executing mandatory drug screenings in the paddock isolation lab.",
    insight: "Ensuring zero synthetic booster usage. Guarantees authentic, fair, and reliable racing metrics."
  },
  {
    id: "press-v8",
    title: "Champion Victory Parade Lap",
    category: "victory",
    imageUrl: "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=600&h=450&q=80",
    likes: 470,
    views: 1830,
    caption: "Groom walking the cooling thoroughbred around the green turf ring to receive well-deserved fan applause.",
    insight: "Controlled cool-down strolls help dissipate high racing adrenaline scores, preventing cramps."
  },
  {
    id: "press-v9",
    title: "Proud Stable Owner Photo",
    category: "victory",
    imageUrl: "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?auto=format&fit=crop&w=600&h=450&q=80",
    likes: 380,
    views: 1450,
    caption: "The owner group posing with the gold laurel wreaths, celebrating a flawless racing season track record.",
    insight: "Champion owner status grants access to private restricted turf club lounges and higher coin pools."
  },
  {
    id: "press-v10",
    title: "Sterling Silver Cup Portrait",
    category: "victory",
    imageUrl: "https://images.unsplash.com/photo-1578269174936-2709b6aeb913?auto=format&fit=crop&w=600&h=450&q=80",
    likes: 512,
    views: 2010,
    caption: "Close detail of the historic silver horse-racing bowl trophy awarded to the fastest stallion class.",
    insight: "Awarded solely to Class 1 championship victors. High historical significance in Indian racing pools.",
    bonusAmount: 400
  }
];

// Map category-appropriate local images to PRESS_ITEMS dynamically to make them absolute realistic
PRESS_ITEMS.forEach((item, index) => {
  if (item.category === 'horses') {
    const images = [
      "/images/white_horse_sunset.png",
      "/images/paint_horse_gallop.png",
      "/images/white_horse_autumn.png",
      "/images/black_horse_surf.png"
    ];
    item.imageUrl = images[index % images.length];
  } else if (item.category === 'paddock' || item.category === 'stables') {
    const images = [
      "/images/cool_jockey_owner.png",
      "/images/jockey_closeup.png"
    ];
    item.imageUrl = images[index % images.length];
  } else {
    // category spectators or victory
    const images = [
      "/images/turf_action.png",
      "/images/cool_jockey_owner.png",
      "/images/jockey_closeup.png"
    ];
    item.imageUrl = images[index % images.length];
  }
});
