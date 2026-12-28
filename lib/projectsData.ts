export interface ProjectGalleryImage {
  src: string;
  caption: string;
  stage?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Residential' | 'Commercial';
  status: 'Completed' | 'Ongoing';
  image: string;
  galleryImages?: ProjectGalleryImage[];
  description: string;
  details: {
    location: string;
    scope: string;
    focus: string;
    typology?: string;
  };
}

export const allProjects: ProjectItem[] = [
  {
    id: 'proj-egin-22',
    title: 'Construction of 2 Units of 3-Bedroom Semi-Detached Duplexes and 1 Unit of 5-Bedroom Fully Detached Duplex',
    category: 'Residential',
    status: 'Completed',
    image: '/images/projects/proj-egin-22/05-facade-perimeter-gating.webp',
    galleryImages: [
      {
        src: '/images/projects/proj-egin-22/01-foundation-blockwork-setting.webp',
        caption: 'Foundation Blockwork Setting',
        stage: 'Phase 01',
      },
      {
        src: '/images/projects/proj-egin-22/02-ground-floor-blockwork.webp',
        caption: 'Ground Floor Blockwork',
        stage: 'Phase 02',
      },
      {
        src: '/images/projects/proj-egin-22/03-first-floor-deck-formwork.webp',
        caption: 'First-Floor Deck Formwork',
        stage: 'Phase 03',
      },
      {
        src: '/images/projects/proj-egin-22/04-superstructure-cantilever-framing.webp',
        caption: 'Superstructure Shell & Cantilever Box Framing',
        stage: 'Phase 04',
      },
      {
        src: '/images/projects/proj-egin-22/05-facade-perimeter-gating.webp',
        caption: 'Façade Detailing & Perimeter Gating',
        stage: 'Phase 05',
      },
      {
        src: '/images/projects/proj-egin-22/06-practical-completion.webp',
        caption: 'Practical Completion & Commissioning',
        stage: 'Phase 06',
      },
    ],
    description:
      'A luxury contemporary residential development featuring prominent cantilevered architectural portal frames, warm natural stacked-stone cladding, vertical aluminium louvre privacy screens, glass balustrades, and a fully gated, paved perimeter compound.',
    details: {
      location: 'Egin, Ojodu Berger',
      scope:
        'Full turnkey civil and structural construction spanning foundation trenches and ground beam gridlines, suspended reinforced concrete floor decking, superstructure masonry shells, timber roof trusses, modern flat-parapet framing, exterior texture rendering, natural stone masonry, security fencing, and sliding access gates.',
      focus:
        'Cantilevered box-frame load distribution, high-strength ground beam foundation stabilization, acoustic and structural separation along party walls, exterior moisture-resistant stone veneer detailing, and integrated solar-control architectural screening.',
    },
  },
  {
    id: 'proj-agege',
    title: 'Construction of 5-Bedroom duplex',
    category: 'Residential',
    status: 'Completed',
    image: '/images/projects/proj-agege/05-practical-completion.webp',
    galleryImages: [
      {
        src: '/images/projects/proj-agege/01-foundation-blockwork.webp',
        caption: 'Foundation Blockwork',
        stage: 'Phase 01',
      },
      {
        src: '/images/projects/proj-agege/02-slab-conduit-preparation.webp',
        caption: 'Slab & Conduit Prep',
        stage: 'Phase 02',
      },
      {
        src: '/images/projects/proj-agege/03-superstructure-roof-framing.webp',
        caption: 'Superstructure & Roof Framing',
        stage: 'Phase 03',
      },
      {
        src: '/images/projects/proj-agege/04-roofing-facade-glazing.webp',
        caption: 'Roofing, Façade Render & Glazing',
        stage: 'Phase 04',
      },
      {
        src: '/images/projects/proj-agege/05-practical-completion.webp',
        caption: 'Practical Completion & Turnkey Handover',
        stage: 'Phase 05',
      },
    ],
    description:
      'A bespoke residential duplex featuring a multi-pitched hip-roof profile, recessed cantilevered front balconies, premium stone-faced masonry cladding, stainless steel and glass railings, and a secure gated perimeter wall.',
    details: {
      location: 'Agege',
      scope:
        'Turnkey ground-up construction covering foundation trenching and ground beam casting, suspended reinforced floor decking with MEP conduits, superstructure masonry blockwork, high-pitch timber roof truss fabrication, stone-coated metal tile roofing, exterior wall stone cladding, fenestration, and boundary wall hardscaping.',
      focus:
        'Subgrade compaction and foundation beam grid integration, suspended floor deflection mitigation, multi-gable roof structural bracing and rainwater runoff management, and durable exterior stone-veneer moisture protection.',
    },
  },
  {
    id: 'proj-2-iju-ishaga',
    title: 'Construction of a 5-Bedroom Contemporary Duplex with Pent Floor',
    category: 'Residential',
    status: 'Completed',
    image: '/images/projects/proj-2-iju-ishaga/05-practical-completion.webp',
    galleryImages: [
      {
        src: '/images/projects/proj-2-iju-ishaga/01-foundation-plinth-beams.webp',
        caption: 'Foundation Plinth Beams',
        stage: 'Phase 01',
      },
      {
        src: '/images/projects/proj-2-iju-ishaga/02-masonry-blockwork.webp',
        caption: 'Masonry Blockwork',
        stage: 'Phase 02',
      },
      {
        src: '/images/projects/proj-2-iju-ishaga/03-facade-plastering-mouldings.webp',
        caption: 'Façade Plastering & Mouldings',
        stage: 'Phase 03',
      },
      {
        src: '/images/projects/proj-2-iju-ishaga/04-exterior-painting-penthouse.webp',
        caption: 'Exterior Painting & Penthouse Terrace',
        stage: 'Phase 04',
      },
      {
        src: '/images/projects/proj-2-iju-ishaga/05-practical-completion.webp',
        caption: 'Practical Completion & Turnkey Commissioning',
        stage: 'Phase 05',
      },
    ],
    description:
      'A high-end multi-level residential duplex featuring a steep pitched gable roof, expansive cantilevered private balconies, an integrated penthouse terrace with a covered pergola lounge, architectural quoins, and premium stamped concrete hardscaping.',
    details: {
      location: 'IJU ISHAGA',
      scope:
        'Ground-up residential development including reinforced concrete substructure and plinth beams, superstructure masonry shell, roof trusses and gable framing, external plastering with decorative cornices, tinted glass balustrades, rooftop pergola installation, exterior dual-tone painting, and full driveway paving.',
      focus:
        'Reinforced plinth beam grid stabilization, cantilevered floor load distribution, high-pitched gable structural stability, tinted toughened-glass safety railings, and stamped concrete surface water drainage.',
    },
  },
  {
    id: 'proj-alpha-beach',
    title: 'Construction of 9 Units of 2-Bedroom Flats',
    category: 'Residential',
    status: 'Completed',
    image: '/images/projects/proj-alpha-beach/08-final-painting-finishes.webp',
    galleryImages: [
      {
        src: '/images/projects/proj-alpha-beach/01-slab-casting-column-rebar.webp',
        caption: 'Slab Casting & Starter Column Rebar Placement',
        stage: 'Phase 01',
      },
      {
        src: '/images/projects/proj-alpha-beach/02-beam-formwork-propping.webp',
        caption: 'Beam Formwork & Propping Setup',
        stage: 'Phase 02',
      },
      {
        src: '/images/projects/proj-alpha-beach/03-slab-beam-reinforcement.webp',
        caption: 'Slab & Beam Reinforcement',
        stage: 'Phase 03',
      },
      {
        src: '/images/projects/proj-alpha-beach/04-first-floor-deck-casting.webp',
        caption: 'First-Floor Deck Casting',
        stage: 'Phase 04',
      },
      {
        src: '/images/projects/proj-alpha-beach/05-blockwork-upper-floor-formwork.webp',
        caption: 'Blockwork & Upper Floor Formwork',
        stage: 'Phase 05',
      },
      {
        src: '/images/projects/proj-alpha-beach/06-structural-carcass-completion.webp',
        caption: 'Structural Carcass Completion',
        stage: 'Phase 06',
      },
      {
        src: '/images/projects/proj-alpha-beach/07-exterior-masonry-plastering.webp',
        caption: 'Exterior Masonry Plastering',
        stage: 'Phase 07',
      },
      {
        src: '/images/projects/proj-alpha-beach/08-final-painting-finishes.webp',
        caption: 'Final Painting & Exterior Finishes',
        stage: 'Phase 08',
      },
    ],
    description:
      'A multi-storey contemporary residential development featuring suspended reinforced concrete floors, cantilevered private balconies, modern dual-tone exterior finishes, and integrated perimeter boundary security.',
    details: {
      location: 'Alpha beach road, Eti Osa',
      scope:
        'Ground-up multi-level construction covering substructure and slab casting, suspended floor shuttering and steelfixing, superstructure blockwork masonry, external rendering, fenestration, dual-tone painting, and boundary wall finishes.',
      focus:
        'Multi-level suspended slab deflection control, cantilever structural reinforcement, high-grade concrete beam gridlines, weather-resistant textured masonry coatings, and optimized space planning for multi-unit residential living.',
    },
  },
  {
    id: 'proj-olodi-apapa',
    title: 'Development of a Contemporary Boutique Hotel',
    category: 'Commercial',
    status: 'Completed',
    image: '/images/projects/proj-olodi-apapa/05-envelope-finishing-glazing.webp',
    galleryImages: [
      {
        src: '/images/projects/proj-olodi-apapa/01-cast-in-situ-piling.webp',
        caption: 'Cast-in-Situ Piling Works',
        stage: 'Phase 01',
      },
      {
        src: '/images/projects/proj-olodi-apapa/02-pile-cap-casting.webp',
        caption: 'Pile Cap Casting',
        stage: 'Phase 02',
      },
      {
        src: '/images/projects/proj-olodi-apapa/03-raft-reinforcement-ground-beams.webp',
        caption: 'Raft Reinforcement & Ground Beams',
        stage: 'Phase 03',
      },
      {
        src: '/images/projects/proj-olodi-apapa/04-first-floor-decking-blockwork.webp',
        caption: 'First-Floor Decking & Blockwork',
        stage: 'Phase 04',
      },
      {
        src: '/images/projects/proj-olodi-apapa/05-envelope-finishing-glazing.webp',
        caption: 'Envelope Finishing & Glazing',
        stage: 'Phase 05',
      },
    ],
    description:
      'A multi-tier hospitality facility engineered on deep foundations, featuring modern geometric concrete façades, tinted fenestration, integrated perimeter security fencing, and an open rooftop terrace lounge.',
    details: {
      location: 'Olodi Apapa',
      scope:
        'Full end-to-end civil and structural execution, including rotary bored piling, reinforced pile caps, monolithic raft slab casting, multi-level structural framing and blockwork, exterior wall rendering, commercial glazing, and perimeter gate and fencing installation.',
      focus:
        'Deep subgrade stabilization via bored cast-in-situ piles, heavy-load pile cap to column load transfer, moisture-barrier damp-proofing beneath raft slabs, cantilevered floor propping, and solar-reflective commercial glazing.',
    },
  },
  {
    id: 'proj-3-iju-ishaga',
    title: 'Remodelling & Completion of 4 Units of 2-Bedroom Flats',
    category: 'Residential',
    status: 'Completed',
    image: '/images/projects/proj-3-iju-ishaga/05-practical-completion.webp',
    galleryImages: [
      {
        src: '/images/projects/proj-3-iju-ishaga/01-blockwork-wall-assembly.webp',
        caption: 'Blockwork Wall Assembly & Plastering Preparation',
        stage: 'Phase 01',
      },
      {
        src: '/images/projects/proj-3-iju-ishaga/02-masonry-plastering.webp',
        caption: 'Masonry Plastering',
        stage: 'Phase 02',
      },
      {
        src: '/images/projects/proj-3-iju-ishaga/03-window-casements-facade-preparation.webp',
        caption: 'Window Casements & Façade Prep',
        stage: 'Phase 03',
      },
      {
        src: '/images/projects/proj-3-iju-ishaga/04-exterior-paint-application.webp',
        caption: 'Exterior Paint Application',
        stage: 'Phase 04',
      },
      {
        src: '/images/projects/proj-3-iju-ishaga/05-practical-completion.webp',
        caption: 'Practical Completion & Final Turnkey Handover',
        stage: 'Phase 05',
      },
    ],
    description:
      'A modern multi-family residential upgrade transforming an incomplete blockwork structure into contemporary two-bedroom flats featuring private recessed balconies, updated parapet lines, clean exterior render, and integrated perimeter security fencing.',
    details: {
      location: 'Iju Ishaga',
      scope:
        'Renovation, structural blockwork completion, exterior plastering/rendering, fenestration installation, balcony metalwork, full painting, and external perimeter wall and gate finishes.',
      focus:
        'Weatherproof exterior screeding, architectural mouldings and corner reveals, safety glazing with stainless steel balustrades, and durable perimeter security integration.',
    },
  },
  {
    id: 'proj-surulere',
    title: 'Construction of a 4-Bedroom Duplex',
    category: 'Residential',
    status: 'Completed',
    image: '/images/projects/proj-surulere/05-facade-plastering-glazing.webp',
    galleryImages: [
      {
        src: '/images/projects/proj-surulere/01-pile-cap-ground-beam-formwork.webp',
        caption: 'Pile Cap and Ground Beam Formwork',
        stage: 'Phase 01',
      },
      {
        src: '/images/projects/proj-surulere/02-ground-floor-blockwork.webp',
        caption: 'Ground Floor Blockwork',
        stage: 'Phase 02',
      },
      {
        src: '/images/projects/proj-surulere/03-first-floor-deck-preparation.webp',
        caption: 'First-Floor Deck Preparation',
        stage: 'Phase 03',
      },
      {
        src: '/images/projects/proj-surulere/04-superstructure-framing.webp',
        caption: 'Superstructure Framing',
        stage: 'Phase 04',
      },
      {
        src: '/images/projects/proj-surulere/05-facade-plastering-glazing.webp',
        caption: 'Façade Plastering & Glazing',
        stage: 'Phase 05',
      },
    ],
    description:
      'A modern multi-level residential development featuring cantilevered upper-floor projections, a private penthouse level, clean contemporary parapet lines, and large-format glazed fenestration.',
    details: {
      location: 'SURULERE',
      scope:
        'Ground-up civil and structural execution covering foundation beam shuttering and rebar reinforcement, ground floor blockwork and column casting, suspended floor slab and beam construction, superstructure shell enclosure, full exterior cement rendering, and window installation.',
      focus:
        'Interconnected ground beam load redistribution, cantilevered upper-level structural propping, damp-proofing membrane integration beneath suspended slabs, and weather-sealed envelope plastering for protective glazing installation.',
    },
  },
  {
    id: 'proj-byd',
    title: 'BYD Commercial Automotive Showroom',
    category: 'Commercial',
    status: 'Completed',
    image: '/images/projects/proj-byd/06-showroom-handover.webp',
    galleryImages: [
      {
        src: '/images/projects/proj-byd/01-piling-foundation-drilling.webp',
        caption: 'Piling Works & Foundation Drilling',
        stage: 'Phase 01',
      },
      {
        src: '/images/projects/proj-byd/02-ground-beam-formwork-reinforcement.webp',
        caption: 'Ground Beam Formwork & Reinforcement',
        stage: 'Phase 02',
      },
      {
        src: '/images/projects/proj-byd/03-ground-floor-concrete-pouring.webp',
        caption: 'Ground Floor Oversite Concrete Pouring',
        stage: 'Phase 03',
      },
      {
        src: '/images/projects/proj-byd/04-first-floor-decking-formwork.webp',
        caption: 'First Floor Decking & Beam Formwork Setup',
        stage: 'Phase 04',
      },
      {
        src: '/images/projects/proj-byd/05-structural-frame-completion.webp',
        caption: 'Structural Frame Completion',
        stage: 'Phase 05',
      },
      {
        src: '/images/projects/proj-byd/06-showroom-handover.webp',
        caption: 'Finished Showroom Handover',
        stage: 'Phase 06',
      },
    ],
    description:
      'A modern multi-tier commercial showroom featuring expansive curtain wall glazing, heavy-duty industrial interlocking driveways, corporate composite façade cladding, and reinforced structural frameworks designed for high-load vehicle displays.',
    details: {
      location: 'Victoria Island / Lekki Corridor, Lagos',
      scope:
        'Ground-up commercial showroom engineering, structural framing, exterior envelope fabrication, and turn-key handover.',
      focus:
        'Deep piled subgrade stabilization, load-bearing ground beam gridlines, suspended structural floor systems, integrated curtain-wall glazing, and corporate brand architectural finishes.',
    },
  },
  {
    id: 'proj-egin-8',
    title: 'Construction of 2 Units of 3-Bedroom Semi-Detached Duplexes and 1 Unit of 5-Bedroom Fully Detached Duplex',
    category: 'Residential',
    status: 'Ongoing',
    image: '/images/projects/proj-egin-8/02-ground-floor-blockwork-lintel-casting.webp',
    galleryImages: [
      {
        src: '/images/projects/proj-egin-8/01-foundation-blockwork-column-starters.webp',
        caption: 'Foundation Blockwork & Column Starters',
        stage: 'Phase 01',
      },
      {
        src: '/images/projects/proj-egin-8/02-ground-floor-blockwork-lintel-casting.webp',
        caption: 'Ground Floor Blockwork & Lintel Casting',
        stage: 'Phase 02',
      },
      {
        src: '/images/projects/proj-egin-8/03-first-floor-slab-beam-formwork.webp',
        caption: 'First-Floor Slab & Beam Formwork',
        stage: 'Phase 03',
      },
      {
        src: '/images/projects/proj-egin-8/04-first-floor-blockwork.webp',
        caption: 'First-Floor Blockwork',
        stage: 'Phase 04',
      },
    ],
    description:
      'A luxury contemporary residential development featuring prominent cantilevered architectural portal frames, warm natural stacked-stone cladding, vertical aluminium louvre privacy screens, glass balustrades, and a fully gated, paved perimeter compound.',
    details: {
      location: 'No 8 Egin Street, Ojodu Berger',
      scope:
        'Full turnkey civil and structural construction spanning foundation trenches and ground beam gridlines, suspended reinforced concrete floor decking, superstructure masonry shells, timber roof trusses, modern flat-parapet framing, exterior texture rendering, natural stone masonry, security fencing, and sliding access gates.',
      focus:
        'Cantilevered box-frame load distribution, high-strength ground beam foundation stabilization, acoustic and structural separation along party walls, exterior moisture-resistant stone veneer detailing, and integrated solar-control architectural screening.',
    },
  },
  {
    id: 'proj-morgan-estate',
    title: 'Construction of 2 Units of 5-Bedroom Semi-Detached Triplexes & 1 Unit of 5-Bedroom Fully-Detached Triplex',
    category: 'Residential',
    status: 'Ongoing',
    image: '/images/projects/proj-morgan-estate/01-setting-out-trench-excavation.webp',
    galleryImages: [
      {
        src: '/images/projects/proj-morgan-estate/01-setting-out-trench-excavation.webp',
        caption: 'Setting Out & Trench Excavation',
        stage: 'Phase 01',
      },
      {
        src: '/images/projects/proj-morgan-estate/02-pad-footing-concrete-pouring.webp',
        caption: 'Pad Footing Concrete Pouring',
        stage: 'Phase 02',
      },
      {
        src: '/images/projects/proj-morgan-estate/03-substructure-slab-preparation.webp',
        caption: 'Substructure Slab Preparation',
        stage: 'Phase 03',
      },
      {
        src: '/images/projects/proj-morgan-estate/04-ground-floor-blockwork.webp',
        caption: 'Ground Floor Blockwork',
        stage: 'Phase 04',
      },
    ],
    description:
      'A luxury contemporary multi-unit residential development featuring bold cantilevered upper-level box frames, natural stacked-stone and vertical louvre cladding, glass balustrades, rooftop solar panel arrays, dedicated driveway access, and integrated perimeter landscaping.',
    details: {
      location: 'Morgan Estate, Ojodu Berger',
      scope:
        'Full architectural design, structural engineering, and turnkey multi-level construction encompassing substructure foundations, reinforced concrete framing, flat-parapet roof decking with solar and water storage integration, modern stone-and-fluted façade finishes, stamped concrete driveways, and automated perimeter security gating.',
      focus:
        'Long-span cantilevered upper-floor structural support, flat-roof live-load optimization for rooftop solar arrays and overhead water tanks, high-density site circulation for rear detached access, acoustic party-wall separation, and contemporary architectural lighting.',
    },
  },
];
