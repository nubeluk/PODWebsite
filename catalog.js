/**
 * ============================================================================
 * SKIDWEAR — PRINTIFY POP-UP STORE CONFIGURATION & PRODUCT CATALOG
 * ============================================================================
 *
 * HOW TO CONNECT YOUR PRINTIFY POP-UP STORE (2 MINUTES):
 * 1. Replace `printifyStoreUrl` below with your real Printify Pop-Up Store URL
 *    (e.g. "https://skidwear.printify.me").
 * 2. As you publish each T-shirt or Poster (A4 / A3 / A1) in Printify, paste
 *    its direct product link into `printifyUrl` (tee) or `printifyPosterUrl` (poster).
 *    - Tip: If you list A4, A3, and A1 as variants inside ONE Printify poster
 *      product, just paste that single link into `printifyPosterUrl`.
 *    - If you ever list A4, A3, and A1 as separate products, you can also add
 *      `posterUrls: { A4: "...", A3: "...", A1: "..." }` on any item.
 *    (Any blank field automatically falls back to your main `printifyStoreUrl`.)
 */

window.STORE_CONFIG = {
  brandName: "SKIDWEAR",
  printifyStoreUrl: "https://skid-wear.printify.me/",
  printifyPosterStoreUrl: "",
  onlyShowLiveProducts: true,
  trustpilotUrl: "https://www.trustpilot.com/",
  contactEmail: "support@nubel.co.uk",
  currencyNote: "Tees (S–3XL) & Matte Posters (A4, A3, A1) • Tracked worldwide delivery",
  featuredTeeSlugs: ["optimus_prime", "batmobile_1989", "vhs_tape", "chainsaw"],
  featuredPosterSlugs: ["voltron", "kitt_knight_rider", "ghettoblaster", "leonardo"]
};

window.BLUEPRINT_CATALOG = [
  // =========================================================================
  // MECHS & ROBOTS (8)
  // =========================================================================
  {
    slug: "optimus_prime",
    title: "Optimus Prime (G1)",
    category: "Mechs & Robots",
    dwg: "DWG OP-84-01",
    series: "Series 1984 // Heavy Autobot Commander",
    accentHex: "#D62828",
    accentName: "Autobot Crimson",
    description: "Full orthographic patent-style technical drawing of the 1984 semi-truck commander, featuring exploded chest matrix bay, ion blaster callouts, and dimension lines.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "megatron",
    title: "Megatron (G1)",
    category: "Mechs & Robots",
    dwg: "DWG MG-84-02",
    series: "Series 1984 // Decepticon Fusion Commander",
    accentHex: "#6D28D9",
    accentName: "Decepticon Violet",
    description: "High-precision CAD blueprint detailing the right-arm fusion cannon assembly, chest plating geometry, and mechanical joint callouts.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "soundwave",
    title: "Soundwave (G1)",
    category: "Mechs & Robots",
    dwg: "DWG SW-84-03",
    series: "Series 1984 // Communications & Cassette Deck",
    accentHex: "#1D4ED8",
    accentName: "Cobalt Deck Blue",
    description: "Technical elevation and chest-deck schematic highlighting the ejectable micro-cassette bay, shoulder cannon, and acoustic visor array.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "starscream",
    title: "Starscream (G1)",
    category: "Mechs & Robots",
    dwg: "DWG SS-84-04",
    series: "Series 1984 // Aerospace Seeker Jet",
    accentHex: "#DC2626",
    accentName: "Seeker Red",
    description: "Aerospace engineering diagram of the F-15 seeker airframe with twin null-ray wing cannons, intake turbines, and swept wing geometry.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "voltron",
    title: "Voltron: Lion Force",
    category: "Mechs & Robots",
    dwg: "DWG VL-84-05",
    series: "Series 1984 // Five-Lion Combiner Mech",
    accentHex: "#EAB308",
    accentName: "Blazing Gold",
    description: "Combiner specification sheet illustrating the five-lion interlocking frame, chest crest emblem, and articulated shoulder lion pods.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "ed209",
    title: "ED-209 Enforcement Droid",
    category: "Mechs & Robots",
    dwg: "DWG ED-87-01",
    series: "Series 1987 // OCP Urban Pacification Unit",
    accentHex: "#D97706",
    accentName: "OCP Hazard Amber",
    description: "Corporate robotics blueprint showcasing the bipedal hydraulic leg pistons, dome chassis, and dual autocannon weapon pods.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "ed209_orthographic_alt",
    title: "ED-209 (Orthographic Alt)",
    category: "Mechs & Robots",
    dwg: "DWG ED-87-02",
    series: "Series 1987 // Multi-View Elevation Sheet",
    accentHex: "#B45309",
    accentName: "Industrial Ochre",
    description: "Alternate multi-angle orthographic engineering layout of the ED-209 enforcement unit with front, side, and mechanical joint callouts.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },

  // =========================================================================
  // CLASSIC VEHICLES (8)
  // =========================================================================
  {
    slug: "thunderhawk",
    title: "M.A.S.K. Thunderhawk",
    category: "Vehicles",
    dwg: "DWG MK-85-01",
    series: "Series 1985 // Gull-Wing Fighter Camaro",
    accentHex: "#DC2626",
    accentName: "Thunderhawk Red",
    description: "Dual-mode vehicle schematic detailing the gull-wing jet conversion doors, rear thruster exhaust, and concealed front laser grille.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "switchblade",
    title: "M.A.S.K. Switchblade",
    category: "Vehicles",
    dwg: "DWG MK-85-02",
    series: "Series 1985 // V.E.N.O.M. Rotor-Jet",
    accentHex: "#2563EB",
    accentName: "Venom Cobalt",
    description: "Conversion blueprint showing the folding coaxial rotor blades, swept delta jet wings, and nose-mounted cannon assembly.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "batmobile_1989",
    title: "1989 Batmobile",
    category: "Vehicles",
    dwg: "DWG BM-89-01",
    series: "Series 1989 // Turbine Interceptor",
    accentHex: "#F59E0B",
    accentName: "Signal Yellow",
    description: "Sleek jet-turbine chassis blueprint featuring the nose intake cone, sliding cockpit canopy, rear bat-fins, and dual machine gun ports.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "batmobile_1966",
    title: "1966 Batmobile",
    category: "Vehicles",
    dwg: "DWG BM-66-01",
    series: "Series 1966 // Futura Custom Concept",
    accentHex: "#EF4444",
    accentName: "Pin-Stripe Red",
    description: "Classic 1960s custom coachwork CAD drawing with dual bubble canopies, atomic turbine exhaust, bat-ray projector, and scalloped fins.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "super_powers_batmobile",
    title: "Super Powers Batmobile",
    category: "Vehicles",
    dwg: "DWG BM-84-01",
    series: "Series 1984 // Collector Toy Patent Sheet",
    accentHex: "#1D4ED8",
    accentName: "Classic Bat Blue",
    description: "Retro toy patent-style diagram capturing the iconic 1984 sculpted bat-hood, spring-loaded capture claw, and dual-seat cockpit.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "kitt_knight_rider",
    title: "K.I.T.T. (1982 Trans Am)",
    category: "Vehicles",
    dwg: "DWG KR-82-01",
    series: "Series 1982 // Knight Industries Two Thousand",
    accentHex: "#DC2626",
    accentName: "Scanner Bar Red",
    description: "Precision automotive blueprint of the molecular-bonded 1982 coupe with iconic red Anamorphic Equalizer nose scanner and gull-wing dash.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "ateam_gmc_van",
    title: "1983 GMC Vandura",
    category: "Vehicles",
    dwg: "DWG AT-83-01",
    series: "Series 1983 // Custom Tactical Cargo Van",
    accentHex: "#DC2626",
    accentName: "Stripe Crimson",
    description: "Side and three-quarter technical elevation featuring the signature diagonal red stripe, roof spoiler, bull bar, and turbine alloy wheels.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "fall_guy_truck",
    title: "1982 GMC K-2500 Stunt Truck",
    category: "Vehicles",
    dwg: "DWG FG-82-01",
    series: "Series 1982 // Stuntman 4x4 Pickup",
    accentHex: "#B45309",
    accentName: "Stunt Bronze",
    description: "Lifted 4x4 pickup specification drawing complete with roll bar light rack, front winch bumper, mud-terrain tires, and suspension callouts.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },

  // =========================================================================
  // 80s AUDIO & VIDEO (6)
  // =========================================================================
  {
    slug: "vhs_tape",
    title: "VHS Video Cassette",
    category: "Retro Tech & Music",
    dwg: "DWG AV-76-01",
    series: "Series 1976 // E-180 Magnetic Tape Shell",
    accentHex: "#EA580C",
    accentName: "Retro Tape Orange",
    description: "Internal mechanical blueprint of a standard VHS cassette showing dual supply reels, spring-loaded dust flap, and tape guide rollers.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "betamax_tape",
    title: "Betamax L-750 Cassette",
    category: "Retro Tech & Music",
    dwg: "DWG AV-75-02",
    series: "Series 1975 // Compact Magnetic Video Format",
    accentHex: "#0284C7",
    accentName: "Beta Cyan",
    description: "Compact video cassette cutaway illustrating the precision hub locks, protective lid mechanism, and magnetic ribbon path.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "audio_cassette",
    title: "C-90 Audio Cassette",
    category: "Retro Tech & Music",
    dwg: "DWG AV-79-03",
    series: "Series 1979 // Type II Chrome Tape",
    accentHex: "#D97706",
    accentName: "Analog Amber",
    description: "Exploded patent diagram of the classic compact audio cassette with pressure pad, capstan holes, magnetic shield, and dual toothed hubs.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "walkman",
    title: "1979 Portable Stereo",
    category: "Retro Tech & Music",
    dwg: "DWG AV-79-04",
    series: "Series 1979 // Personal Cassette Player",
    accentHex: "#2563EB",
    accentName: "Metallic Blue",
    description: "Iconic personal stereo CAD drawing complete with dual headphone jacks, hot-line mic button, mechanical transport keys, and foam headphones.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "ghettoblaster",
    title: "1983 Boombox Stereo",
    category: "Retro Tech & Music",
    dwg: "DWG AV-83-05",
    series: "Series 1983 // Dual-Deck Portable Hi-Fi",
    accentHex: "#E11D48",
    accentName: "VU Meter Red",
    description: "Front-elevation audio engineering drawing featuring twin woofers, 5-band graphic equalizer, chrome telescopic antenna, and analog VU meters.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "turntable",
    title: "Direct-Drive Turntable",
    category: "Retro Tech & Music",
    dwg: "DWG AV-78-06",
    series: "Series 1978 // Quartz DJ Reference Deck",
    accentHex: "#DC2626",
    accentName: "Strobe Red",
    description: "Top-down precision blueprint of the legendary direct-drive vinyl deck with S-shaped tonearm, pitch fader, and illuminated strobe platter.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },

  // =========================================================================
  // TMNT (4)
  // =========================================================================
  {
    slug: "leonardo",
    title: "Leonardo (Tactical Spec)",
    category: "Film & Cult Classics",
    dwg: "DWG TM-87-01",
    series: "Series 1987 // Twin Katana Leader",
    accentHex: "#2563EB",
    accentName: "Cobalt Bandana",
    description: "Technical character & gear blueprint showcasing twin ninjato scabbards, shell armor proportions, and tactical harness callouts.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "donatello",
    title: "Donatello (Tactical Spec)",
    category: "Film & Cult Classics",
    dwg: "DWG TM-87-02",
    series: "Series 1987 // Bo Staff Engineer",
    accentHex: "#7C3AED",
    accentName: "Tech Purple",
    description: "Engineering schematic featuring the hardwood bo staff balance specs, utility belt electronics pouch, and shell geometry.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "michelangelo",
    title: "Michelangelo (Tactical Spec)",
    category: "Film & Cult Classics",
    dwg: "DWG TM-87-03",
    series: "Series 1987 // Dual Nunchaku Specialist",
    accentHex: "#EA580C",
    accentName: "Party Orange",
    description: "Drafting-table breakdown highlighting chained nunchaku grip dimensions, knee/elbow pads, and dynamic stance elevations.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "raphael",
    title: "Raphael (Tactical Spec)",
    category: "Film & Cult Classics",
    dwg: "DWG TM-87-04",
    series: "Series 1987 // Twin Sai Enforcer",
    accentHex: "#DC2626",
    accentName: "Crimson Red",
    description: "Detailed CAD character sheet showcasing forged twin sai prong geometry, leather belt holsters, and heavy shell plating.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },

  // =========================================================================
  // ACTION & HORROR (5 — Complete)
  // =========================================================================
  {
    slug: "chainsaw",
    title: "1974 Gas Chainsaw",
    category: "Film & Cult Classics",
    dwg: "DWG CS-74-01",
    series: "Series 1974 // Heavy Two-Stroke Saw",
    accentHex: "#EAB308",
    accentName: "Industrial Yellow",
    description: "Vintage power-tool patent drawing detailing the 20-inch guide bar, cutting chain pitch, pull-start housing, and heavy cast crankcase.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "fire_axe",
    title: "1980 Heavy Fire Axe",
    category: "Film & Cult Classics",
    dwg: "DWG AX-80-02",
    series: "Series 1980 // Pick-Head Rescue Axe",
    accentHex: "#B91C1C",
    accentName: "Firehouse Red",
    description: "Forged steel tool specification sheet illustrating the curved pick-head blade profile, hickory handle ergonomics, and weight balance lines.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "rambo_knife",
    title: "1982 Survival Knife",
    category: "Film & Cult Classics",
    dwg: "DWG RK-82-03",
    series: "Series 1982 // Hollow-Handle Field Blade",
    accentHex: "#4D7C0F",
    accentName: "Olive Drab",
    description: "Military-style patent blueprint detailing the saw-back Bowie blade, cord-wrapped hollow survival handle, compass pommel, and screwdriver guard.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "freddy_glove",
    title: "1984 Bladed Workshop Glove",
    category: "Film & Cult Classics",
    dwg: "DWG FRD-84-04",
    series: "Series 1984 // Articulated Blade Assembly",
    accentHex: "#A62626",
    accentName: "Elm Street Crimson",
    description: "Patent-style mechanical diagram featuring dorsal elevation, side profile, wrist buckle, and magnified knuckle-hinge & riveted blade mount detail.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "jason_hockey_mask",
    title: "1982 Vintage Goalie Mask",
    category: "Film & Cult Classics",
    dwg: "DWG JSN-82-05",
    series: "Series 1982 // Molded Fiberglass Shell",
    accentHex: "#C41E24",
    accentName: "Chevron Red",
    description: "Technical elevation of the classic 1982 fiberglass goalie mask with front/side profiles, iconic red chevrons, and strap rivet & vent-hole grid spacing detail.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },

  // =========================================================================
  // DOGS & CATS — TECHNICAL & EXPLODED DIAGRAMS (6)
  // =========================================================================
  {
    slug: "alsatian_exploded",
    title: "Alsatian (Exploded Spec)",
    category: "Dogs & Cats",
    dwg: "DWG EX-DG-01",
    series: "Canine Archive // Exploded Technical Specification",
    accentHex: "#C87D28",
    accentName: "Golden Tan",
    description: "Exploded patent-style assembly diagram of the Alsatian (German Shepherd) featuring Acoustic Radar Ears, Olfactory Sensor Unit, All-Weather Coat, Counterbalance Tail, and All-Terrain Paw Pads.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "standard_poodle_exploded",
    title: "Standard Poodle (Exploded Spec)",
    category: "Dogs & Cats",
    dwg: "DWG EX-DG-02",
    series: "Canine Archive // Exploded Technical Specification",
    accentHex: "#D46A7E",
    accentName: "Vintage Rose",
    description: "Exploded assembly blueprint of the Standard Poodle in classic show clip featuring Crown Pompon Module, Acoustic Ear Curtains, Thermal Chest Mane, Spherical Tail Pompon, and Precision Paw Cuffs.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "siamese_cat_exploded",
    title: "Siamese Cat (Exploded Spec)",
    category: "Dogs & Cats",
    dwg: "DWG EX-CT-01",
    series: "Feline Archive // Exploded Technical Specification",
    accentHex: "#1D5FD6",
    accentName: "Sapphire Blue",
    description: "Exploded patent blueprint of the Siamese Cat featuring High-Gain Ears, Sapphire Night-Vision Optics, Proximity Whiskers, Gyroscopic Tail, Stealth Paw & Claw Unit, and Acoustic Bell Collar.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "french_bulldog",
    title: "French Bulldog",
    category: "Dogs & Cats",
    dwg: "DWG DG-01",
    series: "Canine Archive // Compact Canine Specification",
    accentHex: "#C84B31",
    accentName: "Terracotta Red",
    description: "Multi-view retro CAD blueprint of the French Bulldog with full side elevation, symmetrical front bat-ear head profile, and collar/paw detail callout.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "golden_retriever",
    title: "Golden Retriever",
    category: "Dogs & Cats",
    dwg: "DWG DG-02",
    series: "Canine Archive // Retrieval Canine Specification",
    accentHex: "#D9921E",
    accentName: "Golden Amber",
    description: "Multi-view retro patent blueprint of a Golden Retriever showcasing full side elevation, front symmetry profile, feathered tail sweep, and tennis-ball retrieval jaw detail.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "dachshund",
    title: "Dachshund (Low-Profile Spec)",
    category: "Dogs & Cats",
    dwg: "DWG DG-03",
    series: "Canine Archive // Long-Wheelbase Canine Chassis",
    accentHex: "#B84A27",
    accentName: "Burnt Sienna",
    description: "Engineering-style Dachshund blueprint highlighting Extended Wheelbase, Low Ground Clearance, symmetrical front elevation, and streamlined top-down plan view.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "corgi",
    title: "Pembroke Welsh Corgi",
    category: "Dogs & Cats",
    dwg: "DWG DG-04",
    series: "Canine Archive // Low-Slung Herding Specification",
    accentHex: "#D9822B",
    accentName: "Corgi Ochre",
    description: "Multi-view retro patent blueprint of a Pembroke Welsh Corgi featuring Loaf Chassis side elevation, symmetrical front fox-ear profile, and rear stance detail.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "border_collie",
    title: "Border Collie",
    category: "Dogs & Cats",
    dwg: "DWG DG-05",
    series: "Canine Archive // High-Velocity Herding Spec",
    accentHex: "#1D4ED8",
    accentName: "Cobalt Blue",
    description: "Technical elevation of the agile Border Collie in herding crouch with alert front head profile and paw stride-angle geometry.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "maine_coon",
    title: "Maine Coon Cat",
    category: "Dogs & Cats",
    dwg: "DWG CT-01",
    series: "Feline Archive // Heavyweight Feline Specification",
    accentHex: "#0F766E",
    accentName: "Forest Teal",
    description: "Patent-style drafting sheet of the majestic Maine Coon showcasing lynx-tipped ears, lion ruff, plumed tail, and magnified tufted snowshoe paw detail.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "british_shorthair",
    title: "British Shorthair Cat",
    category: "Dogs & Cats",
    dwg: "DWG CT-02",
    series: "Feline Archive // Compact Feline Specification",
    accentHex: "#C26A1B",
    accentName: "Copper Amber",
    description: "Precision feline blueprint highlighting the British Shorthair's circular head geometry, copper eyes, plush blunt tail, and paw-pad section detail.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },

  // =========================================================================
  // SPORTS & STREET GEAR (5)
  // =========================================================================
  {
    slug: "skateboard",
    title: "7-Ply Street Skateboard",
    category: "Sports, Outdoor & Cafe",
    dwg: "DWG SP-01",
    series: "Street Archive // Deck & Truck Technical Spec",
    accentHex: "#DC2626",
    accentName: "Skate Crimson",
    description: "Multi-view CAD blueprint featuring side and bottom deck elevations, 7-ply maple concave cross-section, and exploded aluminum truck & ABEC bearing cutaway.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "cricket_bat_ball",
    title: "Cricket Bat & Leather Ball",
    category: "Sports, Outdoor & Cafe",
    dwg: "DWG SP-02",
    series: "Sports Archive // English Willow Specification",
    accentHex: "#B91C1C",
    accentName: "Cricket Cherry Red",
    description: "Detailed patent drawing of a classic English willow cricket bat (V-splice, spine cross-section, sweet spot) paired with a hand-stitched leather ball cutaway.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "basketball",
    title: "Regulation Basketball (Size 7)",
    category: "Sports, Outdoor & Cafe",
    dwg: "DWG SP-03",
    series: "Sports Archive // 8-Panel Pneumatic Spec",
    accentHex: "#EA580C",
    accentName: "Hardwood Orange",
    description: "Technical specification sheet of a Size 7 basketball (242 mm) with 8-panel channel geometry, butyl air-bladder cutaway, and magnified pebbled grip detail.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "football",
    title: "Classic 32-Panel Football",
    category: "Sports, Outdoor & Cafe",
    dwg: "DWG SP-04",
    series: "Sports Archive // Truncated Icosahedron Spec",
    accentHex: "#15803D",
    accentName: "Pitch Green",
    description: "Geometric patent blueprint of the iconic Size 5 32-panel football featuring internal latex bladder cutaway, inflation valve, and pentagon/hexagon tessellation.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "rugby_ball",
    title: "4-Panel Rugby Ball (Size 5)",
    category: "Sports, Outdoor & Cafe",
    dwg: "DWG SP-05",
    series: "Sports Archive // Prolate Spheroid Spec",
    accentHex: "#B45309",
    accentName: "Heritage Leather",
    description: "Classic 4-panel rugby ball engineering sheet detailing prolate spheroid dimensions (280–300 mm), stitched lacing, end-on radial symmetry, and dimple-grip cutaway.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },

  // =========================================================================
  // SLANG — FRONT CHEST TEES & MINIMALIST POSTERS (7)
  // =========================================================================
  {
    slug: "slang_all_the_rizz_1",
    title: "All The Rizz (Block)",
    category: "Art, Wit & Slang",
    placement: "front_chest",
    dwg: "SLG-01",
    series: "Street Slang Series // Left Front Chest Print",
    accentHex: "#121316",
    accentName: "Jet Black Ink",
    description: "Bold angled block-letter streetwear typography printed cleanly on the left front chest of a heavyweight white cotton tee, or as a minimalist A4, A3 & A1 matte gallery poster.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "slang_all_the_rizz_2",
    title: "All The Rizz (Brush)",
    category: "Art, Wit & Slang",
    placement: "front_chest",
    dwg: "SLG-02",
    series: "Street Slang Series // Left Front Chest Print",
    accentHex: "#121316",
    accentName: "Jet Black Ink",
    description: "Expressive stacked brush-script lettering placed on the left front chest of a heavyweight white unisex tee, or framed as a crisp minimalist A4, A3 & A1 poster.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "slang_bussin_1",
    title: "Bussin (Clean Sans)",
    category: "Art, Wit & Slang",
    placement: "front_chest",
    dwg: "SLG-03",
    series: "Street Slang Series // Left Front Chest Print",
    accentHex: "#121316",
    accentName: "Jet Black Ink",
    description: "Ultra-clean geometric sans-serif statement print positioned on the left front chest of a heavyweight cotton tee, or as a sharp minimalist A4, A3 & A1 poster.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "slang_bussin_2",
    title: "Bussin (Street Script)",
    category: "Art, Wit & Slang",
    placement: "front_chest",
    dwg: "SLG-04",
    series: "Street Slang Series // Left Front Chest Print",
    accentHex: "#121316",
    accentName: "Jet Black Ink",
    description: "Playful hand-lettered streetwear marker typography printed on the left front chest of a heavyweight white tee, or available as an A4, A3 & A1 archival matte poster.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "slang_bussin_3",
    title: "Bussin (Sport Bold)",
    category: "Art, Wit & Slang",
    placement: "front_chest",
    dwg: "SLG-05",
    series: "Street Slang Series // Left Front Chest Print",
    accentHex: "#121316",
    accentName: "Jet Black Ink",
    description: "Heavy italicized athletic wordmark printed on the left front chest of a heavyweight cotton tee, or as a bold minimalist A4, A3 & A1 wall print.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "slang_sigma_1",
    title: "Sigma (Futuristic)",
    category: "Art, Wit & Slang",
    placement: "front_chest",
    dwg: "SLG-06",
    series: "Street Slang Series // Left Front Chest Print",
    accentHex: "#121316",
    accentName: "Jet Black Ink",
    description: "Minimalist sci-fi geometric wordmark printed cleanly on the left front chest of a heavyweight unisex tee, or as an A4, A3 & A1 gallery poster.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "slang_slay_1",
    title: "Slay (Minimalist)",
    category: "Art, Wit & Slang",
    placement: "front_chest",
    dwg: "SLG-07",
    series: "Street Slang Series // Left Front Chest Print",
    accentHex: "#121316",
    accentName: "Jet Black Ink",
    description: "Understated modern sans-serif typography positioned on the left front chest of a heavyweight cotton tee, or as a crisp minimalist A4, A3 & A1 matte poster.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },

  // =========================================================================
  // ORIGINAL SCREENPRINT EDITIONS — GEOMETRIC (6)
  // =========================================================================
  {
    slug: "orig_form_04",
    title: "Form 04 — Balance & Tension",
    category: "Design & Space",
    dwg: "GEO-04",
    series: "Swiss Studio // Bauhaus Screenprint",
    accentHex: "#1B3F9E",
    accentName: "Klein Blue & Vermilion",
    description: "Mid-century Swiss International Style Risograph composition featuring bold matte black architectural geometry with International Klein Blue and Vermilion Red accents.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "orig_orbit_09",
    title: "Orbit 09 — Harmonic Arc",
    category: "Design & Space",
    dwg: "GEO-09",
    series: "Swiss Studio // Kinetic Op-Art",
    accentHex: "#0F766E",
    accentName: "Forest Emerald & Vermilion",
    description: "Concentric matte black op-art arcs and stepped architectural blocks intersecting a Forest Emerald semicircle and Vermilion Red disc.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "orig_arch_12",
    title: "Arch 12 — Light & Mass",
    category: "Design & Space",
    dwg: "GEO-12",
    series: "Swiss Studio // Brutalist Form",
    accentHex: "#D97706",
    accentName: "Ochre Gold",
    description: "Stark brutalist architectural colonnade rendered in matte black ink and negative space framing a warm Ochre Gold sun disc.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "orig_shift_07",
    title: "Shift 07 — Optical Geometry",
    category: "Design & Space",
    dwg: "GEO-07",
    series: "Swiss Studio // Risograph Series",
    accentHex: "#EA580C",
    accentName: "Cobalt & Burnt Orange",
    description: "Interlocking diagonal halftone triangles and drafting crosshairs colliding with a Cobalt Blue wedge and Burnt Orange block.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "orig_modular_82",
    title: "Modular 82 — Zurich Grid",
    category: "Design & Space",
    dwg: "GEO-82",
    series: "Swiss Studio // Systematic Archive",
    accentHex: "#DC2626",
    accentName: "Signal Red",
    description: "Strict 3x4 Swiss International Typographic grid of matte black quarter-circles and arches accented with two asymmetric Signal Red tiles.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "orig_wave_03",
    title: "Wave 03 — Acoustic Form",
    category: "Design & Space",
    dwg: "GEO-03",
    series: "Swiss Studio // 440 Hz Op-Art",
    accentHex: "#EAB308",
    accentName: "Mustard Yellow",
    description: "Oscillating parallel black sine-wave topography lines sliced cleanly by a single Risograph-textured Mustard Yellow vertical bar.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },

  // =========================================================================
  // ORIGINAL SCREENPRINT EDITIONS — RETRO ERA (6)
  // =========================================================================
  {
    slug: "orig_ch03_1994",
    title: "CH. 03 // 1994 — Analog Broadcast",
    category: "Retro Tech & Music",
    dwg: "ERA-94",
    series: "Analog Archive // 1990s Zine Print",
    accentHex: "#0099CC",
    accentName: "Broadcast Cyan & Gold",
    description: "Halftone zine screenprint of a 1990s CRT television perched on a milk crate with coiled RCA cables, VHS tapes, and flat broadcast test bars.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "orig_side_a_1988",
    title: "Side A // 1988 — Rewind By Hand",
    category: "Retro Tech & Music",
    dwg: "ERA-88",
    series: "Analog Archive // High Bias 90",
    accentHex: "#D9381E",
    accentName: "Vermilion & Pencil Yellow",
    description: "Classic 1988 mixtape cassette labeled Late Night Drive with a yellow hexagonal pencil inserted in the reel for manual rewinding.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "orig_arcade_1985",
    title: "Insert Coin // 1985 — Continue?",
    category: "Retro Tech & Music",
    dwg: "ERA-85",
    series: "Analog Archive // Arcade Coin-Op",
    accentHex: "#DC2626",
    accentName: "Signal Red",
    description: "Straight-on halftone screenprint of a vintage twin 25-cent arcade cabinet coin door with glowing Signal Red reject buttons.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "orig_pager_1996",
    title: "Signal // 1996 — 143 Call Me",
    category: "Retro Tech & Music",
    dwg: "ERA-96",
    series: "Analog Archive // Numeric Pager",
    accentHex: "#65A30D",
    accentName: "LCD Olive & Cobalt",
    description: "Crisp 1996 belt pager screenprint displaying 143 -- CALL ME on an olive-green LCD screen with Cobalt Blue clip accents.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "orig_instant_1979",
    title: "Instant // 1979 — Do Not Shake",
    category: "Retro Tech & Music",
    dwg: "ERA-79",
    series: "Analog Archive // Instant Film",
    accentHex: "#EA580C",
    accentName: "Retro Spectrum Stripe",
    description: "Halftone editorial screenprint of a classic 1979 instant camera with flash bar, spectrum stripe, and ejecting mountain snapshot.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "orig_floppy_1992",
    title: "1.44 MB // 1992 — Backup Final V3",
    category: "Retro Tech & Music",
    dwg: "ERA-92",
    series: "Analog Archive // High Density Disk",
    accentHex: "#1D4ED8",
    accentName: "Klein Blue",
    description: "Flat 2-color screenprint of a 3.5-inch floppy disk in International Klein Blue with halftone metal shutter and handwritten Backup_Final_V3 label.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },

  // =========================================================================
  // ORIGINAL SCREENPRINT EDITIONS — EDITORIAL VEHICLES, WITTY & ANIME
  // =========================================================================
  {
    slug: "orig_touge_1986",
    title: "Mount Pass // 02:14 AM (Drift)",
    category: "Vehicles",
    dwg: "VEH-86",
    series: "Manga Screenprint // 1986 Touge",
    accentHex: "#D9381E",
    accentName: "Vermilion Red",
    description: "1980s Japanese dip-pen manga screenprint of a boxy twin-cam hatchback drifting a mountain hairpin with Vermilion tail-light streaks and red moon.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "orig_stuttgart_1973",
    title: "Stuttgart // 1973 — Air-Cooled",
    category: "Vehicles",
    dwg: "VEH-73",
    series: "Motorsport Poster // Flat Six",
    accentHex: "#EA580C",
    accentName: "Signal Orange",
    description: "1973 European motorsport editorial screenprint of an iconic ducktail air-cooled sports coupe with Signal Orange racing stripe and horizon disc.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "orig_roma_1968",
    title: "Roma // 1968 — La Dolce Vita",
    category: "Vehicles",
    dwg: "VEH-68",
    series: "Italian Poster // Via Veneto",
    accentHex: "#0D9488",
    accentName: "Mediterranean Teal",
    description: "Mid-century Italian travel-poster screenprint of a classic scooter in Mediterranean Teal parked beneath Roman stone archways.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "orig_ton_up_1975",
    title: "Ton-Up // 1975 — Café Racer",
    category: "Vehicles",
    dwg: "VEH-75",
    series: "Editorial Print // 59 Club",
    accentHex: "#D9381E",
    accentName: "Vermilion Red",
    description: "Hand-inked side profile of a stripped-back 1975 vintage café racer motorcycle with exposed twin engine fins and a Vermilion Red teardrop tank.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "orig_overland_1978",
    title: "Overland // 1978 — Expedition 4x4",
    category: "Vehicles",
    dwg: "VEH-78",
    series: "Outdoor Catalog // All-Terrain",
    accentHex: "#4D7C0F",
    accentName: "Expedition Olive",
    description: "1970s outdoor expedition screenprint of a boxy FJ40-style 4x4 with roof rack, spare tire, jerry can, and topographic contour lines.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "orig_mach_2",
    title: "Mach 2.0 — Supersonic Transatlantic",
    category: "Vehicles",
    dwg: "VEH-76",
    series: "Swiss Aviation // 60,000 FT",
    accentHex: "#1D4ED8",
    accentName: "Cobalt Blue",
    description: "Modernist Swiss aviation screenprint of a delta-wing supersonic airliner climbing through Cobalt Blue sonic shockwave chevrons.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "orig_ctrl_z",
    title: "CTRL + Z — Undo Last Decision",
    category: "Art, Wit & Slang",
    dwg: "WIT-01",
    series: "Emergency Protocol // 01",
    accentHex: "#1D4ED8",
    accentName: "Cobalt Blue",
    description: "Deadpan Swiss museum-style graphic of vintage mechanical CTRL + Z keycaps with Cobalt Blue Z-cap — Undo Last Decision (Repeat As Necessary).",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "orig_404_motivation",
    title: "404 // Motivation Not Found",
    category: "Art, Wit & Slang",
    dwg: "WIT-02",
    series: "System Alert // Low Productivity Mode",
    accentHex: "#D97706",
    accentName: "Warning Amber",
    description: "Retro 1992 monochrome desktop alert window with Warning Amber exclamation icon and deadpan [ RETRY ] / [ TAKE A NAP ] buttons.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "orig_social_battery",
    title: "Do Not Disturb — Social Battery 4%",
    category: "Art, Wit & Slang",
    dwg: "WIT-03",
    series: "Quiet Hours // Indefinite",
    accentHex: "#DC2626",
    accentName: "Signal Red",
    description: "Minimalist European hotel door-hanger graphic in matte black and Signal Red reading Social Battery: 4% — Please Do Not Knock.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "orig_overthinking_club",
    title: "Overthinking Club (Est. 03:00 AM)",
    category: "Art, Wit & Slang",
    dwg: "WIT-04",
    series: "Swiss Editorial // Nightly Meetings",
    accentHex: "#1D4ED8",
    accentName: "Cobalt Blue",
    description: "Crisp architectural labyrinth brain maze stamped with a Cobalt Blue Est. 03:00 AM seal — Meetings Held Nightly, Attendance Mandatory.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "orig_caffeine_loading",
    title: "Human OS // Caffeine Required",
    category: "Art, Wit & Slang",
    dwg: "WIT-05",
    series: "Boot Sequence // 90% Loaded",
    accentHex: "#B45309",
    accentName: "Espresso Rust",
    description: "Deadpan computing manual screenprint featuring a halftone ceramic espresso cup above a 90% Espresso Rust loading progress bar.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "orig_running_on_vibes",
    title: "1% Remaining // Running On Vibes",
    category: "Art, Wit & Slang",
    dwg: "WIT-06",
    series: "Swiss Minimalist // Do Not Recharge",
    accentHex: "#DC2626",
    accentName: "Vermilion Red",
    description: "Oversized vertical AA battery outline with technical tick marks and a single Vermilion Red power bar — Running On Pure Vibes.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "orig_ramen_3am",
    title: "03:00 AM // Noodle Stand",
    category: "Japanese & Anime",
    dwg: "ANM-01",
    series: "1988 Cel-Manga // 深夜ラーメン",
    accentHex: "#E03C24",
    accentName: "Lantern Vermilion",
    description: "Hand-inked late-1980s Tokyo alley ramen stand with a cool alley cat perched beside a steaming bowl under a glowing Vermilion paper lantern.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "orig_vending_tokyo",
    title: "Tokyo // 01:45 AM (Vending)",
    category: "Japanese & Anime",
    dwg: "ANM-02",
    series: "1989 Manga Ink // 自販機",
    accentHex: "#0284C7",
    accentName: "Vending Cyan",
    description: "Atmospheric late-night Tokyo street corner with a cyan-illuminated drink vending machine, parked commuter bicycle, and overhead power lines.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "orig_rooftop_cat",
    title: "Rooftop // 00:30 AM (Shibuya)",
    category: "Japanese & Anime",
    dwg: "ANM-03",
    series: "1988 Cel-Manga // 渋谷の夜",
    accentHex: "#DC2626",
    accentName: "Vermilion Moon",
    description: "Hand-inked manga screenprint of a lone cat perched on a concrete rooftop railing overlooking Tokyo skylines beneath a giant Vermilion Red moon.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "orig_koi_wave",
    title: "Still Water // Flow (Koi)",
    category: "Japanese & Anime",
    dwg: "ANM-04",
    series: "Sumi-e Screenprint // 錦鯉",
    accentHex: "#D9381E",
    accentName: "Vermilion Koi",
    description: "Japanese brush-ink and halftone screenprint of twin koi swimming in a yin-yang arc through concentric ripples with Vermilion markings and hanko seal.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "orig_mecha_hangar",
    title: "Hangar Bay 04 (Mecha)",
    category: "Mechs & Robots",
    dwg: "ANM-05",
    series: "1988 OVA Cel-Ink // 整備中",
    accentHex: "#D97706",
    accentName: "Hazard Amber",
    description: "Late-1980s OVA anime manga-ink screenprint of a colossal mecha suspended inside an industrial gantry hangar with Hazard Amber warning stripes.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "orig_last_train",
    title: "Last Train // 23:58",
    category: "Japanese & Anime",
    dwg: "ANM-06",
    series: "1990s Manga Ink // 終電",
    accentHex: "#DC2626",
    accentName: "Signal Red",
    description: "Moody 1990s cel-anime rainy commuter platform scene with a departing train, lone umbrella silhouette, and glowing Signal Red tail lamps.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },

  // =========================================================================
  // MUSIC & VINYL CULTURE (5)
  // =========================================================================
  {
    slug: "new_vinyl_33rpm",
    title: "Heavy Rotation — 33 RPM",
    category: "Retro Tech & Music",
    dwg: "MUS-01",
    series: "Analog Audio // Stereo Pressing",
    accentHex: "#DC2626",
    accentName: "Signal Red",
    description: "Overhead Swiss Risograph screenprint of a grooved 12-inch vinyl LP sliding out of a geometric sleeve with a Signal Red Side A center label.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "new_modular_synth",
    title: "Synthesis // Patch 08",
    category: "Retro Tech & Music",
    dwg: "MUS-02",
    series: "Analog Signal // Modular Rack",
    accentHex: "#1D4ED8",
    accentName: "Cobalt & Mustard",
    description: "Bauhaus editorial screenprint of a vintage analog modular synthesizer rack connected with Cobalt Blue and Mustard Yellow patch cables.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "new_reel_to_reel",
    title: "Master Tape // 15 IPS (1977)",
    category: "Retro Tech & Music",
    dwg: "MUS-03",
    series: "Studio Archive // Magnetic Recording",
    accentHex: "#D97706",
    accentName: "Warm Ochre",
    description: "Architectural front elevation of a classic 1977 studio reel-to-reel tape deck with twin 10.5-inch reels and Warm Ochre VU meters.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "new_drum_808",
    title: "Rhythm Composer // 128 BPM",
    category: "Retro Tech & Music",
    dwg: "MUS-04",
    series: "16-Step Matrix // Analog Percussion",
    accentHex: "#EA580C",
    accentName: "Retro 808 Spectrum",
    description: "Clean 1980s Tokyo/Swiss industrial graphic featuring rotary percussion dials and the iconic 16-step Red, Orange, Yellow & Cream sequencer keys.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "new_jazz_1962",
    title: "Midnight Session // 1962",
    category: "Retro Tech & Music",
    dwg: "MUS-05",
    series: "Quartet In Blue // Live Recording",
    accentHex: "#1E3A8A",
    accentName: "Deep Cobalt Blue",
    description: "Mid-century Blue Note-inspired modernist jazz poster featuring a high-contrast halftone trumpet angled across a Deep Cobalt vertical block.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },

  // =========================================================================
  // COSMIC & SCI-FI POSTERS (5)
  // =========================================================================
  {
    slug: "new_voyager_1977",
    title: "Voyager // 1977 Golden Record",
    category: "Design & Space",
    dwg: "SCI-01",
    series: "Interstellar Message // 1977",
    accentHex: "#CA8A04",
    accentName: "Burnished Gold",
    description: "Swiss museum screenprint of the iconic 1977 Voyager Golden Record disc diagram, radiating pulsar map, and hydrogen transition graphic.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "new_apollo_1969",
    title: "Tranquility Base // 1969",
    category: "Design & Space",
    dwg: "SCI-02",
    series: "Lunar Descent Module // 1969",
    accentHex: "#D9381E",
    accentName: "Vermilion Red",
    description: "Mid-century NASA poster screenprint of the Apollo Lunar Module descending over halftone moon craters with Vermilion telemetry arcs and crosshairs.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "new_heliocentric",
    title: "Heliocentric // Plate 09",
    category: "Design & Space",
    dwg: "SCI-03",
    series: "Orbital Archive // 1965 Planetarium",
    accentHex: "#EA580C",
    accentName: "Burnt Orange",
    description: "1965 Swiss planetarium exhibition screenprint showcasing concentric orbital rings, degree ticks, geometric planets, and a Burnt Orange sun.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "new_seti_1420",
    title: "1420 MHz // Listening",
    category: "Design & Space",
    dwg: "SCI-04",
    series: "Deep Space Radio Array // SETI",
    accentHex: "#0284C7",
    accentName: "Signal Cyan",
    description: "1970s science-zine halftone screenprint of a parabolic deep-space radio telescope dish radiating crisp Cyan frequency waveform pulses.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "new_totality_eclipse",
    title: "Totality // Solar Eclipse",
    category: "Design & Space",
    dwg: "SCI-05",
    series: "Bauhaus Astronomy // Phase 01–05",
    accentHex: "#DC2626",
    accentName: "Corona Red",
    description: "Vertical Swiss modernist sequence of 5 eclipse phases with alignment ticks culminating in a matte black totality disc ringed in Vermilion Red.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },

  // =========================================================================
  // FOOD, COFFEE & IZAKAYA (3 of 5)
  // =========================================================================
  {
    slug: "new_kyoto_matcha",
    title: "Kyoto // Slow Morning (Matcha)",
    category: "Japanese & Anime",
    dwg: "FOO-01",
    series: "Japanese Zine // 抹茶",
    accentHex: "#4D7C0F",
    accentName: "Matcha Green",
    description: "Hand-inked Japanese café zine screenprint featuring a ceramic chawan bowl of frothy Matcha Green tea, bamboo chasen whisk, and corner hanko seal.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "new_milano_moka",
    title: "Milano // 1933 — Moka Espresso",
    category: "Sports, Outdoor & Cafe",
    dwg: "FOO-02",
    series: "Italian Poster // Stovetop Brew",
    accentHex: "#C84B31",
    accentName: "Terracotta Red",
    description: "Mid-century Italian coffee-bar screenprint of an iconic octagonal aluminum Moka pot with rising steam curls framed by a Terracotta Red disc.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "new_lisboa_sardines",
    title: "Conservas // Lisboa 1964",
    category: "Sports, Outdoor & Cafe",
    dwg: "FOO-04",
    series: "Artisanal Tin Label // Atlantic Catch",
    accentHex: "#1D4ED8",
    accentName: "Cobalt & Vermilion",
    description: "Vintage 1960s Portuguese artisanal tin-can label screenprint of a key-rolled sardine tin with Cobalt Blue and Vermilion maritime crest trim.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "new_izakaya_gyoza",
    title: "Izakaya // Late Service (Gyoza)",
    category: "Japanese & Anime",
    dwg: "FOO-03",
    series: "Tokyo Menu Print // 餃子とビール",
    accentHex: "#D97706",
    accentName: "Amber Gold",
    description: "Hand-inked Tokyo izakaya screenprint of a sizzling cast-iron skillet of crispy gyoza beside a frosted Amber Gold draft beer mug.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "new_paris_croissant",
    title: "Boulangerie // 07:00 AM (Paris)",
    category: "Sports, Outdoor & Cafe",
    dwg: "FOO-05",
    series: "French Bistro // Café et Croissant",
    accentHex: "#D97706",
    accentName: "Butter Ochre",
    description: "Minimalist Parisian café linocut screenprint featuring a flaky Butter Ochre croissant on a bistro plate beside a steaming café au lait cup.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },

  // =========================================================================
  // OUTDOOR & NATURE (5)
  // =========================================================================
  {
    slug: "new_alpine_contour",
    title: "Alpine Survey // 3842M",
    category: "Sports, Outdoor & Cafe",
    dwg: "OUT-01",
    series: "Swiss Cartography // 45°52'N",
    accentHex: "#DC2626",
    accentName: "Signal Red",
    description: "Swiss topographic map screenprint of fine black elevation contour rings spiraling to a 3842M alpine peak marked with a Signal Red summit flag.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "new_base_camp",
    title: "Base Camp // 2100M",
    category: "Sports, Outdoor & Cafe",
    dwg: "OUT-02",
    series: "Wilderness Archive // Midnight Pine",
    accentHex: "#D97706",
    accentName: "Campfire Amber",
    description: "1970s Japanese outdoor catalog screenprint of a vintage A-frame canvas tent glowing in Warm Amber beneath halftone pine silhouettes and crescent moon.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "new_pacific_swell",
    title: "Pacific Swell // 1974",
    category: "Sports, Outdoor & Cafe",
    dwg: "OUT-03",
    series: "Surf Zine // Single Fin Dawn Patrol",
    accentHex: "#0D9488",
    accentName: "Ocean Teal & Coral",
    description: "1974 California surf-zine linocut screenprint featuring an Ocean Teal curling wave, single-fin surfboard silhouette, and Sunset Coral sun.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "new_monstera_study",
    title: "Flora Study // No. 14 (Monstera)",
    category: "Sports, Outdoor & Cafe",
    dwg: "OUT-04",
    series: "Botanical Archive // Monstera Deliciosa",
    accentHex: "#15803D",
    accentName: "Forest Green",
    description: "Mid-century Scandinavian botanical exhibition screenprint of a Forest Green Monstera leaf overlaid with crisp black architectural grid lines.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "new_true_north",
    title: "True North // 00° N",
    category: "Sports, Outdoor & Cafe",
    dwg: "OUT-05",
    series: "Navigational Chart // Compass Rose",
    accentHex: "#DC2626",
    accentName: "Vermilion Red",
    description: "1960s Swiss cartographic screenprint of a precision compass rose inside 0°–360° graduation rings with a bold Vermilion Red north needle.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },

  // =========================================================================
  // MYTHOLOGY, WOODBLOCK & POP-ART WIT
  // =========================================================================
  {
    slug: "new_kanagawa_wave",
    title: "Kanagawa // Modern Print",
    category: "Japanese & Anime",
    dwg: "ART-01",
    series: "Woodblock Screenprint // 波",
    accentHex: "#1E3A8A",
    accentName: "Indigo & Vermilion",
    description: "Contemporary Tokyo Risograph tribute to Japanese woodblock waves in deep Indigo Blue and matte black beneath a flat Vermilion Red sun.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "new_lucky_cat",
    title: "Good Fortune // Maneki-Neko",
    category: "Japanese & Anime",
    dwg: "ART-02",
    series: "Tokyo Woodblock // 招き猫",
    accentHex: "#DC2626",
    accentName: "Vermilion & Gold",
    description: "Retro Tokyo woodblock screenprint of a seated Maneki-Neko lucky cat holding a gold koban coin with Vermilion collar and Warm Gold bell accents.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "new_atlas_wifi",
    title: "Modern Burden // Full Signal",
    category: "Art, Wit & Slang",
    dwg: "ART-03",
    series: "Classical Pop Wit // 2.4 & 5 GHz",
    accentHex: "#1D4ED8",
    accentName: "Cobalt Blue",
    description: "Copperplate engraving of the mythological Titan Atlas kneeling to hold aloft a giant geometric Cobalt Blue Wi-Fi icon instead of the Earth.",
    printifyUrl: "https://skid-wear.printify.me/product/37075640",
    printifyPosterUrl: ""
  },
  {
    slug: "new_stoic_statue",
    title: "Stoic Mode // 300 BC",
    category: "Art, Wit & Slang",
    dwg: "ART-04",
    series: "Classical Pop Wit // Philosophy",
    accentHex: "#DC2626",
    accentName: "Vermilion Red",
    description: "Engraved Greco-Roman philosopher bust wearing stark flat Vermilion Red wayfarer sunglasses — Control What You Can, Ignore The Rest.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "new_daruma_doll",
    title: "Fall Seven, Rise Eight (Daruma)",
    category: "Japanese & Anime",
    dwg: "ART-05",
    series: "Japanese Woodblock // 七転び八起き",
    accentHex: "#D9381E",
    accentName: "Vermilion Red",
    description: "Bold 2-color Japanese woodblock screenprint of a fierce traditional Daruma doll in Vermilion Red and matte black with classic resilience motto.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "new_thinker_buffering",
    title: "Thinking... // Buffering (Est. 1904)",
    category: "Art, Wit & Slang",
    dwg: "ART-06",
    series: "Classical Pop Wit // Rodin 1904",
    accentHex: "#1D4ED8",
    accentName: "Cobalt Blue",
    description: "Copperplate engraving of Rodin's Thinker seated beneath a flat Cobalt Blue loading spinner — Thinking... Buffering // Est. 1904.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "new_creation_usb",
    title: "Low Power // 1512 (Divine Connection)",
    category: "Art, Wit & Slang",
    dwg: "ART-07",
    series: "Classical Pop Wit // 5% Battery",
    accentHex: "#DC2626",
    accentName: "Vermilion Red",
    description: "Renaissance engraving of the iconic Creation of Adam hands reaching across the void to hand over a Vermilion Red USB-C charger cable.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "new_venus_headphones",
    title: "Do Not Interrupt // 130 BC",
    category: "Art, Wit & Slang",
    dwg: "ART-08",
    series: "Classical Pop Wit // Analog Sound",
    accentHex: "#D97706",
    accentName: "Ochre Gold",
    description: "Classical Greco-Roman goddess marble bust wearing retro 1980s Ochre Gold studio headphones with coiled cable — Do Not Interrupt // Analog Sound.",
    printifyUrl: "",
    printifyPosterUrl: ""
  },
  {
    slug: "all_tings_retro",
    title: "All Tings Retro — Chest Badge",
    category: "Retro Tech & Music",
    dwg: "ATR-01",
    series: "Left Chest Badge // Tee Exclusive",
    placement: "front_chest",
    noPoster: true,
    accentHex: "#F59E0B",
    accentName: "Retro Gold & Cyan",
    description: "Small left-chest retro circular badge featuring classic toy robot, sunset frame, and VHS cassette on a heavyweight white cotton tee. T-shirt exclusive.",
    printifyUrl: "",
    printifyPosterUrl: ""
  }
];
