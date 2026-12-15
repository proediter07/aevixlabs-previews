/* ==========================================================================
   Dun Laoghaire Dental — Interactive Clinical Atlas, Fee Explorer & Booking
   All clinical facts, fees, and entitlements sourced directly from
   dunlaoghairedental.ie.
   ========================================================================== */

(() => {
  "use strict";

  const TREATMENTS = [
    {
      id: "exam",
      title: "Routine Examination",
      short: "Routine Exam",
      category: "preventive",
      pathways: ["all", "checkup"],
      icon: "assets/scraped/icons/exam.png",
      feeBadge: "€45 / PRSI Free",
      metaFee: "€45 (Free w/ PRSI)",
      metaVisit: "Every 6–12 Months",
      metaCover: "PRSI & VHI Eligible",
      summary:
        "A gentle, thorough check-up of your teeth, gums, and tongue—checking for early signs of decay, gum disease, infection, or oral cancer before problems escalate.",
      whyTitle: "What happens during your exam?",
      whyList: [
        "Full examination of teeth, gums, soft tissues, and tongue.",
        "Updated clinical charting (your dentist calls out tooth readings to the nurse).",
        "Digital X-rays (€15) taken only when clinically needed.",
        "Clear, written diagnosis and treatment plan with transparent costs."
      ],
      stepsTitle: "How often should you attend?",
      stepsList: [
        "We generally recommend a routine check-up every 6 to 12 months.",
        "PRSI contributors are entitled to one full oral examination per calendar year covered by the Department of Social Protection."
      ],
      entitlement:
        "PRSI Benefit: Full cost of 1 annual oral exam covered. Basic Scale & Polish + Exam balance is €30 for eligible PRSI patients."
    },
    {
      id: "cleaning",
      title: "Oral Hygiene & Cleaning",
      short: "Dental Cleaning",
      category: "preventive",
      pathways: ["all", "checkup", "nervous"],
      icon: "assets/scraped/icons/cleaning.png",
      feeBadge: "€70 – €80",
      metaFee: "€70–€80 · Hygienist €80",
      metaVisit: "30 mins (routine)",
      metaCover: "€42 PRSI Contribution",
      summary:
        "Professional removal of plaque and tartar build-up with our in-house hygienists, preventing gum disease, bleeding gums, bad breath, and decay.",
      whyTitle: "Comfort & prevention focus",
      whyList: [
        "Removes plaque and calculus from hard-to-reach areas, followed by a full polish.",
        "Local anaesthetic available (€105) if your teeth or gums are particularly sensitive.",
        "Tailored brushing, flossing, diet, and smoking-cessation guidance.",
        "Children and students welcomed with gentle brushing technique coaching."
      ],
      stepsTitle: "Appointment structure",
      stepsList: [
        "Routine scale and polish sessions typically take 30 minutes.",
        "More extensive periodontal cleaning is spread comfortably over 2–3 visits."
      ],
      entitlement:
        "PRSI contributes €42 once a calendar year towards Scale & Polish (patient balance €30 for basic clean including free exam)."
    },
    {
      id: "pain-free",
      title: "Pain Free Treatment",
      short: "Pain Free Care",
      category: "comfort",
      pathways: ["all", "nervous", "urgent"],
      icon: "assets/scraped/icons/pain-free.png",
      feeBadge: "Included Comfort",
      metaFee: "Local Anaesthetic",
      metaVisit: "Unrushed Pace",
      metaCover: "All Treatments",
      summary:
        "Many patients delay visiting the dentist through fear of pain until issues worsen. Dr. Tom O'Connor, Dr. Suzanne O'Connor, and our team specialise in calm, unhurried care for nervous patients.",
      whyTitle: "How we help anxious patients",
      whyList: [
        "Decades of experience supporting patients with dental phobias at a comfortable pace.",
        "Local anaesthetic is offered for all treatments to thoroughly numb the area before we begin.",
        "Everything is explained clearly upfront using digital imaging so there are no surprises."
      ],
      stepsTitle: "What patients say",
      stepsList: [
        "Rated consistently by previously phobic patients who returned for follow-up care for the first time.",
        "Early morning (8am) and evening (until 8pm Mon–Thu) slots let you visit when the street is quiet."
      ],
      entitlement:
        "Let us know when booking if you feel nervous—we reserve extra reassurance time with zero judgement."
    },
    {
      id: "emergency",
      title: "Emergency Dentistry",
      short: "Emergency Care",
      category: "comfort",
      pathways: ["all", "urgent", "nervous"],
      icon: "assets/scraped/icons/emergency.png",
      feeBadge: "€60 Consult",
      metaFee: "€60 Same-Day Consult",
      metaVisit: "Same-Day Slots",
      metaCover: "Mon–Fri Open 8am",
      summary:
        "Same-day emergency appointments during clinic hours for acute toothache, broken teeth, facial swelling, knocked-out teeth, or loose crowns, veneers, and bridges.",
      whyTitle: "Immediate guidance before you arrive",
      whyList: [
        "Severe toothache or swelling: rinse gently with warm water; call 01 280 9576 immediately for diagnosis or antibiotics if an abscess is forming.",
        "Loose crown, veneer, or bridge: avoid chewing on it and call us promptly to re-cement before further damage.",
        "Knocked-out tooth: hold by the crown (not the root), keep it in milk or inside your cheek, and come straight in."
      ],
      stepsTitle: "How to book today",
      stepsList: [
        "Call 01 280 9576 as early as 8:00 AM Mon–Fri for same-day emergency triage.",
        "Evening emergency availability until 8:00 PM Monday to Thursday."
      ],
      entitlement:
        "A €50 booking deposit applies to emergency examinations (refunded if a cancelled slot is filled, or transferred)."
    },
    {
      id: "fillings",
      title: "Dental Fillings",
      short: "White & Silver",
      category: "restorative",
      pathways: ["all", "urgent", "damaged"],
      icon: "assets/scraped/icons/fillings.png",
      feeBadge: "€120 – €170",
      metaFee: "White €120–€170 · Silver €100–€120",
      metaVisit: "Single Visit",
      metaCover: "Medical Card (2/yr)",
      summary:
        "Restore teeth affected by decay or minor fractures using discreet tooth-coloured composite resin or durable silver amalgam depending on tooth location and strength needs.",
      whyTitle: "Materials we offer",
      whyList: [
        "White Composite Resin (€120–€170): Colour-matched to blend invisibly with surrounding teeth (10–12 year typical lifespan).",
        "Silver Amalgam (€100–€120): Hard-wearing back-tooth restoration preserving natural tooth structure (~15 year lifespan).",
        "Porcelain Inlays & Gold options also discussed where clinically advantageous."
      ],
      stepsTitle: "Why treat cavities early?",
      stepsList: [
        "Stops decay bacteria before they reach the nerve pulp and require root canal therapy.",
        "Carried out comfortably under local anaesthetic."
      ],
      entitlement:
        "Medical Card (DTSS) holders are entitled to 2 fillings per calendar year under the HSE scheme."
    },
    {
      id: "root-canal",
      title: "Root Canal Treatment",
      short: "Root Canal",
      category: "restorative",
      pathways: ["all", "urgent", "damaged", "nervous"],
      icon: "assets/scraped/icons/root-canal.png",
      feeBadge: "€480 – €780",
      metaFee: "From €480 – €780",
      metaVisit: "2+ Visits · Painless",
      metaCover: "VHI / DeCare Check",
      summary:
        "Saves an infected or traumatised tooth when decay reaches the inner pulp—relieving throbbing pain and preserving your natural tooth root.",
      whyTitle: "Does it hurt?",
      whyList: [
        "No—performed under thorough local anaesthetic so it feels no different to having an ordinary filling.",
        "Prevents tooth extraction when deep decay, cracks, or old trauma affects the nerve."
      ],
      stepsTitle: "Clinical steps involved",
      stepsList: [
        "Digital X-ray assessment and local anaesthesia, followed by placing a protective rubber dam.",
        "Infected pulp is gently cleared from the root canals (1–4 canals depending on tooth type) and sealed with biocompatible gutta-percha.",
        "A protective dental crown is often advised afterwards to prevent brittle fracture over time."
      ],
      entitlement:
        "Fee ranges €480–€780 depending on tooth anatomy (incisor, premolar, or molar). VHI Direct Pay pre-approval handled in-house."
    },
    {
      id: "extractions",
      title: "Dental Extractions",
      short: "Extractions",
      category: "restorative",
      pathways: ["all", "urgent", "damaged"],
      icon: "assets/scraped/icons/extractions.png",
      feeBadge: "€110 – €200",
      metaFee: "Routine €110–€150 · Surgical €150–€200",
      metaVisit: "1–2 Weeks Healing",
      metaCover: "Medical Card Covered",
      summary:
        "When a tooth cannot be saved due to severe decay, advanced gum disease, fracture, or impacted wisdom teeth, we perform gentle extractions under full local anaesthetic.",
      whyTitle: "Routine & wisdom teeth removal",
      whyList: [
        "You stay awake and feel pressure only—never sharp pain—thanks to effective local numbing.",
        "Wisdom teeth extractions addressed when lack of space causes impaction, swelling, or infection.",
        "Also planned cleanly ahead of dental implants, bridges, braces, or dentures."
      ],
      stepsTitle: "Recovery & aftercare",
      stepsList: [
        "A sterile gauze pad secures clot formation right after removal; most patients return to work the next day.",
        "Socket heals within 1–2 weeks with simple post-op care and paracetamol if needed."
      ],
      entitlement:
        "Baby tooth extractions €80–€120. Necessary extractions covered for valid Medical Card (DTSS) holders."
    },
    {
      id: "gum-treatment",
      title: "Periodontal (Gum) Treatment",
      short: "Gum Treatment",
      category: "preventive",
      pathways: ["all", "checkup", "urgent"],
      icon: "assets/scraped/icons/gum-treatment.png",
      feeBadge: "Individual Plan",
      metaFee: "Custom Assessment",
      metaVisit: "Dentist + Hygienist",
      metaCover: "€42 PRSI Contribution",
      summary:
        "Targeted care for periodontal disease—an infection affecting the supporting fibres and jawbone around teeth that can cause loosening or tooth loss if left untreated.",
      whyTitle: "Warning signs we treat",
      whyList: [
        "Bleeding gums when brushing, persistent bad breath, receding gums, or tender/loose teeth.",
        "Deep tartar removal below the gumline allows periodontal pockets to heal and re-attach."
      ],
      stepsTitle: "Coordinated care plan",
      stepsList: [
        "Assessed personally by Dr. Tom or Dr. Suzanne O'Connor with digital X-rays and pocket charting.",
        "Executed jointly with our dental hygienist Ms. Kathy Delaney across tailored visits."
      ],
      entitlement:
        "PRSI pays €42 once per calendar year towards clinically necessary periodontal treatment (balance applies)."
    },
    {
      id: "crowns",
      title: "Dental Crowns",
      short: "Dental Crowns",
      category: "restorative",
      pathways: ["all", "damaged"],
      icon: "assets/scraped/icons/crowns.png",
      feeBadge: "From €900",
      metaFee: "From €900 · Post €290",
      metaVisit: "2 Visits (~2 Weeks)",
      metaCover: "5–15 Year Lifespan",
      summary:
        "Custom-crafted artificial caps placed over damaged, cracked, root-treated, or implant-supported teeth to restore full chewing strength and natural appearance.",
      whyTitle: "Crown options available",
      whyList: [
        "All-Ceramic / All-Porcelain: Closest natural colour and translucency match.",
        "Porcelain-Fused-to-Metal: Colour-matched porcelain strength for front or back teeth.",
        "Metal / Gold Alloy: Exceptionally durable choice for rear molars."
      ],
      stepsTitle: "Two-visit fitting process",
      stepsList: [
        "Visit 1: Tooth reshaped (or built up with a core/post), shade-matched, impressions taken, and a protective temporary acrylic crown fitted.",
        "Visit 2 (~2 weeks later): Fit and bite precision checked before permanently cementing your lab-crafted crown under local anaesthetic."
      ],
      entitlement:
        "Crowns from €900. Where VHI Dental cover applies, we submit the treatment plan upfront for Direct Pay approval."
    },
    {
      id: "bridges",
      title: "Dental Bridges",
      short: "Dental Bridge",
      category: "restorative",
      pathways: ["all", "damaged"],
      icon: "assets/scraped/icons/bridges.png",
      feeBadge: "From €900 / unit",
      metaFee: "From €900 Per Tooth",
      metaVisit: "2 Visits · 5–10+ Yrs",
      metaCover: "VHI Plan Check",
      summary:
        "A permanent, fixed replacement for one or more missing teeth anchored cleanly to neighbouring natural teeth or dental implants—restoring chewing, speech, and facial support.",
      whyTitle: "Types of bridge we provide",
      whyList: [
        "Traditional Fixed Bridge: Crowns on both adjacent teeth hold the replacement tooth securely.",
        "Cantilever Bridge: Anchored on one side when only one supporting tooth is adjacent.",
        "Maryland Bridge: Conservative resin-bonded ceramic/metal wings ideal for front teeth.",
        "Implant-Supported Bridge: Anchored directly onto dental implants for wider gaps."
      ],
      stepsTitle: "Visit & scan workflow",
      stepsList: [
        "Visit 1: X-rays verify healthy roots, adjacent teeth are prepared, digital scans sent to the lab, and a temporary bridge protects your smile.",
        "Visit 2: Final porcelain or porcelain-metal bridge permanently fitted and bite-balanced."
      ],
      entitlement:
        "Lasts 5–7 years and over 10+ years with excellent daily cleaning and regular hygiene visits."
    },
    {
      id: "implants",
      title: "Dental Implants",
      short: "Dental Implants",
      category: "restorative",
      pathways: ["all", "damaged"],
      icon: "assets/scraped/icons/implants.png",
      feeBadge: "Consultation Quote",
      metaFee: "Tailored Plan",
      metaVisit: "20–30 Yr Lifespan",
      metaCover: "Single / Multi / Denture",
      summary:
        "The closest permanent alternative to natural teeth: an artificial titanium root placed in the jawbone to anchor a crown, bridge, or stabilise loose dentures.",
      whyTitle: "Why replace missing teeth with implants?",
      whyList: [
        "Preserves jawbone density by restoring natural chewing stimulation.",
        "Prevents neighbouring teeth from drifting and protects your natural bite.",
        "Eat, brush, floss, and laugh without worrying about slipping appliances."
      ],
      stepsTitle: "Assessment & longevity",
      stepsList: [
        "Comprehensive bone and oral health assessment with Dr. O'Connor before recommending single implants, implant bridges, or implant-retained dentures.",
        "Engineered to last 20–30 years with good oral hygiene and regular check-ups."
      ],
      entitlement:
        "Exact pricing depends on number of units and restoration type—provided in a clear written plan after consultation."
    },
    {
      id: "dentures",
      title: "Dentures",
      short: "Dentures",
      category: "restorative",
      pathways: ["all", "damaged"],
      icon: "assets/scraped/icons/dentures.png",
      feeBadge: "€450 – €1,500",
      metaFee: "Acrylic €450–€900 · Chrome €950–€1,500",
      metaVisit: "7–10 Yr Lifespan",
      metaCover: "Medical Card HSE",
      summary:
        "Lightweight, natural-looking full or partial dentures custom-matched to your existing teeth—supporting cheeks, lips, speech, and comfortable chewing.",
      whyTitle: "Custom options",
      whyList: [
        "Acrylic-Based Dentures (€450–€900): Cost-effective, easily adjusted full or partial restorations.",
        "Metal-Based Chrome Cobalt (€950–€1,500): Precision-cast thin framework for superior strength and retention.",
        "Can also be stabilised with dental implants where extra grip is desired."
      ],
      stepsTitle: "When to review existing dentures",
      stepsList: [
        "Average lifespan is 7–10 years; book an assessment if you notice looseness, wear, staining, or sore spots."
      ],
      entitlement:
        "Valid Medical Card holders can apply through us for HSE-approved denture provision."
    },
    {
      id: "invisalign",
      title: "Invisalign Clear Aligners",
      short: "Invisalign",
      category: "cosmetic",
      pathways: ["all", "cosmetic"],
      icon: "assets/scraped/icons/invisalign.png",
      feeBadge: "From €3,400",
      metaFee: "From €3,400 (Plans Avail.)",
      metaVisit: "3D Digital Scan",
      metaCover: "Payment Plans",
      summary:
        "Virtually invisible, removable aligners custom-3D-printed to straighten crowded, spaced, or bite-misaligned teeth without fixed metal brackets or wires.",
      whyTitle: "Alignment issues treated",
      whyList: [
        "Overly crowded or widely spaced teeth, deep overbite, underbite, crossbite, and open bite.",
        "Removable for eating, brushing, and flossing—so oral hygiene stays effortless.",
        "6 Month Smiles rapid cosmetic braces also offered by Dr. Tom O'Connor."
      ],
      stepsTitle: "Digital 3D workflow",
      stepsList: [
        "We capture a 3D digital scan and preview your virtual tooth movement plan upfront before starting.",
        "Swap to your next custom aligner every 1–2 weeks until your smile reaches its planned position."
      ],
      entitlement:
        "Starts from €3,400 with flexible payment plans allowing you to spread costs over treatment."
    },
    {
      id: "whitening",
      title: "Teeth Whitening",
      short: "Whitening",
      category: "cosmetic",
      pathways: ["all", "cosmetic"],
      icon: "assets/scraped/icons/whitening.png",
      feeBadge: "€290",
      metaFee: "€290 Custom Kit",
      metaVisit: "6–10 Shades Brighter",
      metaCover: "1–2 Wk Lab Trays",
      summary:
        "Clinically proven, safe at-home tray whitening using custom lab-made trays moulded precisely to your teeth—brightening your natural enamel by 6 to 10 shades.",
      whyTitle: "How our custom tray system works",
      whyList: [
        "Custom impressions taken at your check-up or dedicated visit and sent to our dental lab.",
        "Trays arrive in 1–2 weeks along with professional whitening gel syringes.",
        "Wear overnight or for a few hours daily with pea-sized gel drops inside each tooth mould."
      ],
      stepsTitle: "Results & top-ups",
      stepsList: [
        "Typical brightening of 6–10 shades while protecting gums via exact tray fit.",
        "Keep your custom trays—future top-up syringes can be collected whenever you wish."
      ],
      entitlement:
        "Full custom whitening system €290 (additional gel syringes available separately for future top-ups)."
    },
    {
      id: "veneers",
      title: "Dental Veneers",
      short: "Veneers",
      category: "cosmetic",
      pathways: ["all", "cosmetic", "damaged"],
      icon: "assets/scraped/icons/veneers.png",
      feeBadge: "€200 / €700+",
      metaFee: "From €200 · Porcelain €700+",
      metaVisit: "2 Visits · 7–10 Yrs",
      metaCover: "Custom Lab Craft",
      summary:
        "Ultra-thin, custom-crafted shells bonded precisely to the front surface of teeth to refine shape, size, gaps, chips, or permanent discolouration.",
      whyTitle: "Before & during treatment",
      whyList: [
        "Healthy teeth and gums are verified first with a check-up and clean.",
        "Composite options from €200; bespoke laboratory-crafted porcelain veneers from €700 per tooth."
      ],
      stepsTitle: "Two-appointment precision",
      stepsList: [
        "Visit 1: Minimal surface preparation, shade selection, impressions, and natural-looking temporary veneers.",
        "Visit 2 (1–2 weeks later): Final porcelain veneers permanently bonded for a 7–10 year+ smile transformation."
      ],
      entitlement:
        "Exact fee depends on porcelain vs. composite selection and number of teeth treated."
    },
    {
      id: "triage",
      title: "Not Sure? Ask Reception",
      short: "Direct Triage",
      category: "comfort",
      pathways: ["all", "checkup", "urgent", "cosmetic", "damaged", "nervous"],
      icon: "assets/scraped/icons/contact-us.png",
      feeBadge: "01 280 9576",
      metaFee: "New Patients Welcome",
      metaVisit: "Mon–Thu 8am–8pm",
      metaCover: "Private · PRSI · VHI",
      isTriage: true,
      summary:
        "Not certain which treatment you need? Call our friendly reception at 99 George's Street Upper or send a quick request—we guide private, PRSI, Medical Card, and nervous patients to the right slot.",
      whyTitle: "How we can help right now",
      whyList: [
        "Early morning (8am) and evening (until 8pm Mon–Thu) appointments around work & school.",
        "Instant PRSI eligibility check using your PPS number and date of birth.",
        "Same-day emergency slots reserved daily for toothache, swelling, or broken teeth."
      ],
      stepsTitle: "Direct contact details",
      stepsList: [
        "Phone: 01 280 9576 · Email: info@dunlaoghairedental.ie",
        "Location: 99 George's Street Upper, Dun Laoghaire, Co. Dublin, A96 R6W0 (beside the Post Office)."
      ],
      entitlement:
        "A €50 deposit applies when booking Private, PRSI, or Emergency examinations (refundable if cancelled slot is filled, or transferable)."
    }
  ];

  const FEES_DATA = {
    general: [
      { name: "Exam, Diagnosis & Treatment Plan", note: "Full oral exam, charting & written plan (Free once/yr w/ eligible PRSI)", price: "€45" },
      { name: "PRSI Exam + Basic Scale & Polish", note: "Balance payable after Department of Social Protection contribution", price: "€30" },
      { name: "Digital X-Ray", note: "Low-dose digital radiography", price: "€15" },
      { name: "Prescription", note: "Clinical dental prescription", price: "€30" },
      { name: "Emergency Consult (On-the-day booking)", note: "Same-day triage for acute pain, swelling, or trauma", price: "€60" },
      { name: "Dental Hygienist Appointment", note: "30-minute thorough plaque, tartar & stain removal", price: "€80" },
      { name: "Dental Hygienist (With Local Anaesthetic)", note: "Extra comfort for sensitive teeth and gums", price: "€105" },
      { name: "Scale & Polish", note: "Routine teeth cleaning & polish", price: "€70 – €80" }
    ],
    restorative: [
      { name: "White Filling (Composite Resin)", note: "Tooth-coloured aesthetic restoration", price: "€120 – €170" },
      { name: "Silver Filling (Amalgam)", note: "Hard-wearing posterior filling", price: "€100 – €120" },
      { name: "Root Canal Treatment", note: "Depending on tooth (1–4 canals) & complexity", price: "€480 – €780" },
      { name: "Routine Extraction", note: "Gentle removal under local anaesthetic", price: "€110 – €150" },
      { name: "Surgical Extraction", note: "Complex or impacted tooth removal", price: "€150 – €200" }
    ],
    prosthodontics: [
      { name: "Dental Crowns", note: "Porcelain, porcelain-fused-to-metal, or metal alloy", price: "From €900" },
      { name: "Crown Post", note: "Core reinforcement prior to crown placement", price: "€290" },
      { name: "Dental Bridge (Per Tooth)", note: "Fixed porcelain or metal-based missing tooth replacement", price: "From €900" },
      { name: "Acrylic Based Dentures", note: "Full or partial custom acrylic appliance", price: "€450 – €900" },
      { name: "Metal Based Dentures (Chrome Cobalt)", note: "Slim, high-precision cast metal framework", price: "€950 – €1,500" },
      { name: "Dental Implants", note: "Single tooth, bridge, or denture stabilisation", price: "Consultation Quote" }
    ],
    cosmetic: [
      { name: "Invisalign Clear Aligners", note: "Includes 3D digital scan & custom aligners · Payment plans available", price: "From €3,400" },
      { name: "Teeth Whitening (Custom Tray System)", note: "Lab-made custom trays + whitening gel (6–10 shades brighter)", price: "€290" },
      { name: "Veneers (Composite)", note: "Minimally invasive tooth reshaping & colour correction", price: "From €200" },
      { name: "Composite Porcelain Veneers", note: "Custom laboratory-crafted porcelain veneers", price: "From €700" }
    ],
    children: [
      { name: "Routine Exam (4 – 10 Years)", note: "Gentle child-friendly check-up", price: "€40" },
      { name: "Scale & Polish (4 – 10 Years)", note: "Gentle cleaning & brushing coaching", price: "€40 – €60" },
      { name: "Routine Exam (11 – 16 Years)", note: "Adolescent check-up & orthodontic screening", price: "€45" },
      { name: "Scale & Polish (11 – 16 Years)", note: "Full cleaning & hygiene advice", price: "€60 – €80" },
      { name: "Fissure Sealants (Each)", note: "Protective molar seal · 10% discount for 4 or more sealants", price: "€40" },
      { name: "Baby Tooth Extraction", note: "Gentle removal under local anaesthetic", price: "From €80 – €120" },
      { name: "Children's Fillings (White / Silver)", note: "Cavity restoration for primary or permanent teeth", price: "€120" },
      { name: "Space Maintainers", note: "Preserves arch space after early baby tooth loss", price: "€250" }
    ]
  };

  /* ------------------------------------------------------------------------
     1. Live Dublin Clinic Hours Status
     ------------------------------------------------------------------------ */
  function updateDublinStatus() {
    const statusEl = document.getElementById("clinic-status-pill");
    const statusText = document.getElementById("clinic-status-text");
    if (!statusEl || !statusText) return;

    try {
      const now = new Date();
      const parts = new Intl.DateTimeFormat("en-IE", {
        timeZone: "Europe/Dublin",
        weekday: "short",
        hour: "numeric",
        minute: "numeric",
        hourCycle: "h23"
      }).formatToParts(now);

      const map = {};
      for (const p of parts) map[p.type] = p.value;
      const day = map.weekday; // Mon, Tue, Wed, Thu, Fri, Sat, Sun
      const mins = parseInt(map.hour, 10) * 60 + parseInt(map.minute, 10);

      let open = false;
      let label = "Closed · Reopens Mon 8:00 AM";

      if (["Mon", "Tue", "Wed", "Thu"].includes(day)) {
        if (mins >= 480 && mins < 1200) {
          open = true;
          label = "Open Today · Until 8:00 PM";
        } else if (mins < 480) {
          label = "Opens Today at 8:00 AM";
        } else {
          label = day === "Thu" ? "Closed · Opens Fri 8:00 AM" : "Closed · Opens 8:00 AM Tomorrow";
        }
      } else if (day === "Fri") {
        if (mins >= 480 && mins < 1020) {
          open = true;
          label = "Open Today · Until 5:00 PM";
        } else if (mins < 480) {
          label = "Opens Today at 8:00 AM";
        } else {
          label = "Closed for Weekend · Opens Mon 8:00 AM";
        }
      }

      statusEl.classList.toggle("status-pill--closed", !open);
      statusText.textContent = label;
    } catch {
      statusText.textContent = "Mon–Thu 8am–8pm · Fri 8am–5pm";
    }
  }

  /* ------------------------------------------------------------------------
     2. Interactive Split-Horizon Treatment Atlas
     ------------------------------------------------------------------------ */
  const QUADRANT_NAMES = {
    "1": "Upper Right",
    "2": "Upper Left",
    "3": "Lower Left",
    "4": "Lower Right"
  };

  const ALL_FDI_TEETH = [
    "18", "17", "16", "15", "14", "13", "12", "11",
    "21", "22", "23", "24", "25", "26", "27", "28",
    "38", "37", "36", "35", "34", "33", "32", "31",
    "41", "42", "43", "44", "45", "46", "47", "48"
  ];

  // Single-tooth clinical mapping: tapping ANY 1 tooth highlights ALL fixes suitable for that tooth
  const TOOTH_POSITION_MAP = {
    "1": {
      name: "Central Incisor",
      zone: "front",
      txId: "veneers",
      desc: "Chipped, stained, crooked, or aching front tooth? Showing cosmetic & restorative treatments suited for a front incisor.",
      ids: ["fillings", "veneers", "crowns", "root-canal", "emergency", "whitening", "invisalign", "extractions"]
    },
    "2": {
      name: "Lateral Incisor",
      zone: "front",
      txId: "fillings",
      desc: "Chipped edge, gap, cavity, or sensitivity on a lateral incisor? Showing targeted repairs and cosmetic options below.",
      ids: ["fillings", "veneers", "crowns", "root-canal", "emergency", "whitening", "invisalign", "extractions"]
    },
    "3": {
      name: "Canine",
      zone: "front",
      txId: "invisalign",
      desc: "Need to align, brighten, repair, or relieve pain in a canine tooth? Showing single-tooth & smile options below.",
      ids: ["invisalign", "fillings", "veneers", "crowns", "root-canal", "emergency", "whitening", "extractions"]
    },
    "4": {
      name: "First Premolar",
      zone: "molars",
      txId: "fillings",
      desc: "Decay, fracture, deep ache, or missing premolar gap? Showing exact fillings, bridges, crowns, root canal & implant fixes.",
      ids: ["fillings", "bridges", "crowns", "root-canal", "implants", "extractions", "emergency"]
    },
    "5": {
      name: "Second Premolar",
      zone: "molars",
      txId: "bridges",
      desc: "Cracked filling, toothache, or missing second premolar? Showing single-tooth & replacement treatments below.",
      ids: ["fillings", "bridges", "crowns", "root-canal", "implants", "extractions", "emergency"]
    },
    "6": {
      name: "First Molar",
      zone: "molars",
      txId: "crowns",
      desc: "Molar pain, broken filling, cracked cusp, or missing back tooth? Showing restorative crowns, root canal, implants & urgent care.",
      ids: ["crowns", "root-canal", "fillings", "implants", "bridges", "extractions", "emergency"]
    },
    "7": {
      name: "Second Molar",
      zone: "molars",
      txId: "root-canal",
      desc: "Chewing pain, deep cavity, or cracked back molar? Showing targeted molar repair and extraction options below.",
      ids: ["crowns", "root-canal", "fillings", "implants", "extractions", "emergency"]
    },
    "8": {
      name: "Wisdom Tooth",
      zone: "urgent",
      txId: "extractions",
      desc: "Swollen gum, wisdom tooth pressure, or impaction? Showing gentle extraction & same-day emergency relief options.",
      ids: ["extractions", "emergency", "pain-free", "exam"]
    }
  };

  const SERVICE_TEETH = {
    exam: {
      teeth: ALL_FDI_TEETH,
      anim: "sweep",
      badge: "All 32 Teeth",
      title: "Routine Examination & Digital X-Ray — Full Mouth",
      desc: "Every upper & lower tooth, existing filling, bite contact, and gum collar checked—plus 1 free PRSI dental exam per year."
    },
    cleaning: {
      teeth: ALL_FDI_TEETH,
      anim: "hygiene",
      badge: "32-Tooth & Gum Hygiene",
      title: "Scale & Polish / Hygienist Cleaning (€30 PRSI)",
      desc: "Ultrasonic calculus removal and tea, coffee, or red wine stain polishing across all upper & lower teeth and gumlines."
    },
    "gum-treatment": {
      teeth: ALL_FDI_TEETH,
      anim: "hygiene",
      badge: "Periodontal Care",
      title: "Periodontal & Gum Disease Treatment",
      desc: "Targeted deep cleaning below the upper and lower gum margins to halt bleeding, pocketing, and bone support loss."
    },
    invisalign: {
      teeth: ["15", "14", "13", "12", "11", "21", "22", "23", "24", "25", "35", "34", "33", "32", "31", "41", "42", "43", "44", "45"],
      anim: "aligner",
      badge: "20 Smile-Zone Teeth",
      title: "Invisalign Clear Aligners & 6 Month Smiles",
      desc: "Custom-mapped clear aligners apply gentle sequential forces across upper and lower incisors, canines, and premolars."
    },
    whitening: {
      teeth: ["14", "13", "12", "11", "21", "22", "23", "24", "34", "33", "32", "31", "41", "42", "43", "44"],
      anim: "whiten",
      badge: "16 Smile Teeth",
      title: "Custom Lab-Made Home Teeth Whitening",
      desc: "Bespoke upper and lower whitening trays lift deep enamel staining across visible smile teeth without harsh sensitivity."
    },
    veneers: {
      teeth: ["13", "12", "11", "21", "22", "23"],
      anim: "veneer",
      badge: "Upper Front 6 (13–23)",
      title: "Porcelain & Composite Veneers — Front Smile",
      desc: "Ultra-thin custom facings bonded to upper front teeth to refine chipped edges, spacing, or shade harmony."
    },
    fillings: {
      teeth: ["16", "26", "36", "46", "15", "35"],
      anim: "restore",
      badge: "Premolars & Molars",
      title: "White Composite & Amalgam Dental Fillings",
      desc: "Removes decay and seals biting grooves or chipped cusps cleanly with shade-matched composite resin."
    },
    "root-canal": {
      teeth: ["26", "36"],
      anim: "endo",
      badge: "Nerve Canal Therapy",
      title: "Painless Root Canal Treatment (Molars 26 & 36)",
      desc: "Numbs and disinfects inflamed root canals so an aching natural tooth is saved instead of extracted."
    },
    crowns: {
      teeth: ["16", "26", "36", "46"],
      anim: "crown",
      badge: "First Molars (16–46)",
      title: "Custom Porcelain, Zirconia & Gold Crowns",
      desc: "Full-coverage laboratory restorations reinforcing cracked, heavily filled, or root-treated back molars."
    },
    bridges: {
      teeth: ["14", "15", "16"],
      anim: "bridge",
      badge: "3-Unit Span (14–16)",
      title: "Fixed Dental Bridges — 3-Tooth Span",
      desc: "Uses healthy neighbouring teeth (14 & 16) as strong abutments to permanently bridge a missing tooth space (15)."
    },
    implants: {
      teeth: ["36", "46"],
      anim: "implant",
      badge: "Lower Implants (36, 46)",
      title: "Titanium Dental Implants — Permanent Roots",
      desc: "Biocompatible titanium posts placed into the jawbone to replace missing molars or single teeth for 20–30+ years."
    },
    dentures: {
      teeth: ["17", "16", "15", "14", "13", "12", "11", "21", "22", "23", "24", "25", "26", "27", "37", "36", "35", "34", "33", "32", "31", "41", "42", "43", "44", "45", "46", "47"],
      anim: "sweep",
      badge: "Partial / Full Arch",
      title: "Precision Acrylic & Chrome-Cobalt Dentures",
      desc: "Balanced partial or full dentures restoring natural facial support, clear speech, and comfortable chewing."
    },
    extractions: {
      teeth: ["18", "28", "38", "48"],
      anim: "extract",
      badge: "Wisdom Teeth (18–48)",
      title: "Gentle & Surgical Wisdom Tooth Extractions",
      desc: "Comfortable numbing-first removal of impacted or painful wisdom teeth and non-restorable teeth."
    },
    emergency: {
      teeth: ["26", "11", "48"],
      anim: "urgent",
      badge: "Same-Day Urgent",
      title: "Same-Day Emergency Consult (€60) — Until 8 PM",
      desc: "Immediate pain relief for sudden toothache, broken front teeth, lost crowns, or wisdom flare-ups Mon–Thu."
    },
    "pain-free": {
      teeth: ["26", "36"],
      anim: "hygiene",
      badge: "Nervous Patient Care",
      title: "Unhurried Pain-Free Protocol — Since 1976",
      desc: "Topical gel before anaesthetic, clear stop signals, and quiet early morning or evening slots for anxious patients."
    },
    triage: {
      teeth: ALL_FDI_TEETH,
      anim: "sweep",
      badge: "All 15 Services",
      title: "Drag to rotate the 3D mouth—or tap any tooth",
      desc: "Have pain or a chip in one tooth? Tap that exact 3D tooth to see matching treatments below. Want full-mouth care? Choose any section."
    }
  };

  const ARCH_ZONES = {
    all: {
      title: "Drag to rotate the 3D mouth—or tap any tooth",
      desc: "Have pain or a chip in one tooth? Tap that exact 3D tooth to see matching treatments below. Want a check-up, cleaning, whitening, or aligners for all teeth? Choose any section.",
      badge: "15 Services Ready",
      svgZone: null,
      teeth: ALL_FDI_TEETH,
      anim: "sweep",
      ids: null
    },
    front: {
      title: "Front Smile Zone — Alignment, Shade & Shape",
      desc: "Discreet Invisalign clear aligners (plus 6 Month Smiles), custom lab-made teeth whitening trays, porcelain or composite veneers, and tooth-coloured fillings.",
      badge: "4 Cosmetic & Smile Options",
      svgZone: "front",
      teeth: ["13", "12", "11", "21", "22", "23", "33", "32", "31", "41", "42", "43"],
      anim: "aligner",
      ids: ["invisalign", "whitening", "veneers", "fillings"]
    },
    molars: {
      title: "Back Molars & Bite — Strength & Pain Relief",
      desc: "Protect cracked, heavily filled, or aching molars with white or amalgam fillings, painless root canal treatment, custom crowns, bridges, or emergency care.",
      badge: "6 Restorative & Urgent Options",
      svgZone: "molars",
      teeth: ["17", "16", "15", "14", "24", "25", "26", "27", "37", "36", "35", "34", "44", "45", "46", "47"],
      anim: "crown",
      ids: ["crowns", "root-canal", "fillings", "bridges", "emergency", "extractions"]
    },
    roots: {
      title: "Missing Teeth & Roots — Permanent Replacement",
      desc: "Replace missing teeth permanently with titanium dental implants (20–30 yr lifespan), fixed dental bridges, or custom acrylic & chrome-cobalt dentures.",
      badge: "4 Replacement Options",
      svgZone: "roots",
      teeth: ["14", "15", "16", "36", "46"],
      anim: "implant",
      ids: ["implants", "bridges", "dentures", "extractions"]
    },
    gums: {
      title: "Full Mouth, Hygiene & PRSI Check-up (€30)",
      desc: "Routine 6–12 month check-ups for all teeth (PRSI free exam once/yr), hygienist scale & polish (€30 PRSI), periodontal gum therapy, and pain-free care.",
      badge: "4 Full-Mouth Options",
      svgZone: "gums",
      teeth: ALL_FDI_TEETH,
      anim: "hygiene",
      ids: ["exam", "cleaning", "gum-treatment", "pain-free"]
    },
    urgent: {
      title: "Same-Day Emergency & Wisdom Care — Until 8:00 PM",
      desc: "Acute toothache, wisdom tooth flare-ups (18–48), broken teeth, or loose crowns. Call 01 280 9576 during opening hours for a €60 emergency consult.",
      badge: "6 Urgent Care Options",
      svgZone: "urgent",
      teeth: ["18", "28", "38", "48", "26", "11"],
      anim: "urgent",
      ids: ["emergency", "extractions", "root-canal", "fillings", "pain-free", "gum-treatment"]
    },
    nervous: {
      title: "Nervous & Phobic Patient Care — Unhurried Pace",
      desc: "Decades of gentle experience helping anxious patients return comfortably. Local anaesthetic offered for every procedure, with quiet 8am or 6–8pm slots.",
      badge: "4 Gentle Care Options",
      svgZone: "nervous",
      teeth: ["26", "36"],
      anim: "hygiene",
      ids: ["pain-free", "exam", "cleaning", "emergency"]
    }
  };

  let selectedTxId = "exam";
  let activeArchZone = "all";

  function renderAtlasGrid() {
    const grid = document.getElementById("atlas-grid");
    if (!grid) return;

    let archIds = ARCH_ZONES[activeArchZone]?.ids;
    if (selectedToothCode) {
      const pos = selectedToothCode.slice(1);
      archIds = TOOTH_POSITION_MAP[pos]?.ids || archIds;
    }

    grid.innerHTML = TREATMENTS.map((tx) => {
      const hasFilter = Boolean(selectedToothCode) || activeArchZone !== "all";
      const matches = !archIds || archIds.includes(tx.id);
      const isSelected = tx.id === selectedTxId;
      const classes = [
        "tx-tile",
        tx.isTriage ? "tx-tile--triage" : "",
        isSelected ? "is-selected" : "",
        hasFilter && !matches && !isSelected ? "is-dimmed" : "",
        hasFilter && matches && !tx.isTriage ? "is-highlighted" : ""
      ]
        .filter(Boolean)
        .join(" ");

      return `
        <button
          type="button"
          class="${classes}"
          data-tx-id="${tx.id}"
          aria-pressed="${isSelected ? "true" : "false"}"
        >
          <span class="tx-tile__icon-wrap">
            <img src="${tx.icon}" alt="" loading="lazy" width="60" height="56" />
          </span>
          <span class="tx-tile__title">${tx.short}</span>
          <span class="tx-tile__fee">${tx.feeBadge}</span>
        </button>
      `;
    }).join("");
  }

  function triggerSwapAnimation(el) {
    if (!el) return;
    el.classList.remove("is-swapping");
    void el.offsetWidth;
    el.classList.add("is-swapping");
  }

  function renderDossier(txId) {
    const tx = TREATMENTS.find((t) => t.id === txId) || TREATMENTS[0];
    const panel = document.getElementById("atlas-dossier");
    if (!panel) return;

    const categoryNames = {
      preventive: "Preventive & Hygiene",
      restorative: "Restorative & Endodontics",
      cosmetic: "Cosmetic & Orthodontics",
      comfort: "Urgent & Nervous Patient Care"
    };

    panel.innerHTML = `
      <div class="dossier__banner">
        <div class="dossier__icon">
          <img src="${tx.icon}" alt="${tx.title} icon" width="62" height="58" />
        </div>
        <div>
          <span class="dossier__cat">${categoryNames[tx.category] || "Clinical Care"}</span>
          <h3>${tx.title}</h3>
        </div>
      </div>

      <div class="dossier__meta-row">
        <div class="dossier__meta-cell">
          <span class="dossier__meta-label">Guide Fee</span>
          <span class="dossier__meta-val">${tx.metaFee}</span>
        </div>
        <div class="dossier__meta-cell">
          <span class="dossier__meta-label">Typical Timeline</span>
          <span class="dossier__meta-val">${tx.metaVisit}</span>
        </div>
        <div class="dossier__meta-cell">
          <span class="dossier__meta-label">Schemes / Cover</span>
          <span class="dossier__meta-val">${tx.metaCover}</span>
        </div>
      </div>

      <div class="dossier__body">
        <p class="dossier__summary">${tx.summary}</p>

        <div class="dossier__subgrid">
          <div class="dossier__block">
            <h4>${tx.whyTitle}</h4>
            <ul class="dossier__list">
              ${tx.whyList.map((item) => `<li>${item}</li>`).join("")}
            </ul>
          </div>
          <div class="dossier__block">
            <h4>${tx.stepsTitle}</h4>
            <ul class="dossier__list">
              ${tx.stepsList.map((item) => `<li>${item}</li>`).join("")}
            </ul>
          </div>
        </div>

        <div class="dossier__entitlement">${tx.entitlement}</div>

        <div class="dossier__actions">
          <button type="button" class="btn btn--primary btn--sm" data-book-tx="${tx.title}">
            Book ${tx.short}
          </button>
          <a href="tel:012809576" class="btn btn--outline btn--sm">
            Call 01 280 9576
          </a>
        </div>
      </div>
    `;
    triggerSwapAnimation(panel);
  }

  function initAtlas() {
    const grid = document.getElementById("atlas-grid");
    const dossier = document.getElementById("atlas-dossier");
    if (!grid || !dossier) return;

    renderAtlasGrid();
    renderDossier(selectedTxId);

    grid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-tx-id]");
      if (!btn) return;
      selectedTxId = btn.getAttribute("data-tx-id");
      selectedToothCode = null;
      renderAtlasGrid();
      renderDossier(selectedTxId);
      applyOdontogramService(selectedTxId);

      if (window.innerWidth <= 1060) {
        dossier.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });

    initDentalArch();

    dossier.addEventListener("click", (e) => {
      const bookBtn = e.target.closest("[data-book-tx]");
      if (!bookBtn) return;
      const txName = bookBtn.getAttribute("data-book-tx");
      prefillBooking(txName);
    });
  }

  /* ------------------------------------------------------------------------
     3. Interactive Fee Schedule Tabs
     ------------------------------------------------------------------------ */
  function renderFeeTable(groupKey) {
    const tbody = document.getElementById("fee-table-body");
    if (!tbody) return;
    const rows = FEES_DATA[groupKey] || FEES_DATA.general;
    tbody.innerHTML = rows
      .map(
        (r) => `
      <tr data-fee-book="${r.name}" title="Click to request this appointment">
        <td>
          <span class="fee-table__name">${r.name} <span class="fee-book-hint">Book →</span></span>
          <span class="fee-table__note">${r.note}</span>
        </td>
        <td class="fee-table__price">${r.price}</td>
      </tr>
    `
      )
      .join("");
    triggerSwapAnimation(tbody);
  }

  function initFees() {
    const tabs = document.getElementById("fee-tabs");
    const tbody = document.getElementById("fee-table-body");
    if (!tabs) return;
    renderFeeTable("general");

    tabs.addEventListener("click", (e) => {
      const tab = e.target.closest("[data-fee-group]");
      if (!tab) return;
      const key = tab.getAttribute("data-fee-group");
      tabs.querySelectorAll("[data-fee-group]").forEach((btn) => {
        btn.classList.toggle("is-active", btn === tab);
      });
      renderFeeTable(key);
    });

    if (tbody) {
      tbody.addEventListener("click", (e) => {
        const row = e.target.closest("[data-fee-book]");
        if (!row) return;
        prefillBooking(row.getAttribute("data-fee-book"));
      });
    }
  }

  /* ------------------------------------------------------------------------
     4. Practice Gallery Lightbox
     ------------------------------------------------------------------------ */
  function initLightbox() {
    const lightbox = document.getElementById("gallery-lightbox");
    const lbImg = document.getElementById("lightbox-img");
    const lbTitle = document.getElementById("lightbox-title");
    const lbSub = document.getElementById("lightbox-sub");
    const closeBtn = document.getElementById("lightbox-close");
    if (!lightbox || !lbImg) return;

    function openLightbox(src, title, sub) {
      lbImg.src = src;
      lbImg.alt = title;
      lbTitle.textContent = title;
      lbSub.textContent = sub;
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
    }

    function closeLightbox() {
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
    }

    document.querySelectorAll("[data-lightbox-src]").forEach((card) => {
      card.addEventListener("click", () => {
        openLightbox(
          card.getAttribute("data-lightbox-src"),
          card.getAttribute("data-lightbox-title") || "",
          card.getAttribute("data-lightbox-sub") || ""
        );
      });
    });

    if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && lightbox.classList.contains("is-open")) {
        closeLightbox();
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. Appointment Request Form & Prefill
     ------------------------------------------------------------------------ */
  function prefillBooking(treatmentName) {
    const select = document.getElementById("booking-treatment");
    const contactSec = document.getElementById("book-appointment");
    if (select) {
      let matched = false;
      for (const opt of select.options) {
        if (opt.value.toLowerCase().includes(treatmentName.toLowerCase()) || treatmentName.toLowerCase().includes(opt.value.toLowerCase())) {
          select.value = opt.value;
          matched = true;
          break;
        }
      }
      if (!matched) {
        const customOpt = new Option(treatmentName, treatmentName, true, true);
        select.add(customOpt);
      }
    }
    if (contactSec) {
      contactSec.scrollIntoView({ behavior: "smooth" });
      const nameInput = document.getElementById("booking-name");
      if (nameInput) setTimeout(() => nameInput.focus(), 450);
    }
  }

  function initBookingForm() {
    const form = document.getElementById("appointment-form");
    const resultBox = document.getElementById("booking-result");
    if (!form || !resultBox) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("booking-name").value.trim();
      const phone = document.getElementById("booking-phone").value.trim();
      const email = document.getElementById("booking-email").value.trim();
      const patientType = document.getElementById("booking-patient-type").value;
      const treatment = document.getElementById("booking-treatment").value;
      const timePref = document.getElementById("booking-time").value;
      const notes = document.getElementById("booking-notes").value.trim();

      const subject = encodeURIComponent(`Appointment Request: ${treatment} (${name})`);
      const bodyLines = [
        `Hello Dun Laoghaire Dental team,`,
        ``,
        `I would like to request an appointment:`,
        `- Patient Name: ${name}`,
        `- Phone: ${phone}`,
        `- Email: ${email}`,
        `- Patient Category: ${patientType}`,
        `- Treatment / Reason: ${treatment}`,
        `- Preferred Window: ${timePref}`,
        notes ? `- Notes: ${notes}` : ``,
        ``,
        `I understand a €50 deposit applies for Private, PRSI, and Emergency examinations upon confirmation.`,
        `Thank you!`
      ].filter((line) => line !== undefined);

      const mailtoUrl = `mailto:info@dunlaoghairedental.ie?subject=${subject}&body=${encodeURIComponent(bodyLines.join("\n"))}`;

      resultBox.innerHTML = `
        <strong>Appointment request prepared for ${name}</strong><br />
        <span>Selected: <strong>${treatment}</strong> · ${timePref} (${patientType}).</span>
        <div style="margin-top:0.65rem; display:flex; flex-wrap:wrap; gap:0.5rem;">
          <a class="btn btn--primary btn--sm" href="${mailtoUrl}">Open &amp; Send Email to Reception</a>
          <a class="btn btn--outline btn--sm" href="tel:012809576">Or Call 01 280 9576 Now</a>
        </div>
      `;
      resultBox.classList.add("is-visible");
    });
  }

  /* ------------------------------------------------------------------------
     6. Header Scroll & Mobile Menu
     ------------------------------------------------------------------------ */
  function initHeader() {
    const header = document.getElementById("site-header");
    const toggle = document.getElementById("nav-toggle");
    const nav = document.getElementById("main-nav");
    const progress = document.getElementById("scroll-progress");
    const navLinks = nav ? Array.from(nav.querySelectorAll('a[href^="#"]')) : [];
    const trackedSections = navLinks
      .map((a) => document.querySelector(a.getAttribute("href")))
      .filter(Boolean);

    function updateScrollUI() {
      const y = window.scrollY;
      if (header) header.classList.toggle("is-scrolled", y > 18);

      if (progress) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;
        progress.style.transform = `scaleX(${pct.toFixed(4)})`;
      }

      if (trackedSections.length) {
        let currentId = "";
        const offset = 150;
        for (const sec of trackedSections) {
          if (sec.offsetTop <= y + offset) currentId = sec.id;
        }
        navLinks.forEach((a) => {
          a.classList.toggle("is-active", a.getAttribute("href") === `#${currentId}`);
        });
      }
    }

    window.addEventListener("scroll", updateScrollUI, { passive: true });
    updateScrollUI();

    if (toggle && nav) {
      toggle.addEventListener("click", () => {
        const open = nav.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
      });

      nav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          nav.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
        });
      });
    }
  }

  function showToast(message) {
    const toast = document.getElementById("site-toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2400);
  }

  function initEircodeCopy() {
    document.querySelectorAll("[data-copy-eircode]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const code = btn.getAttribute("data-copy-eircode");
        try {
          await navigator.clipboard.writeText(code);
          showToast(`Copied Eircode ${code}`);
        } catch {
          showToast(`Eircode: ${code}`);
        }
      });
    });
  }

  function initEmergencyModal() {
    const trigger = document.getElementById("open-emergency-guide");
    const modal = document.getElementById("emergency-modal");
    const closeBtn = document.getElementById("emergency-modal-close");
    const bookBtn = document.getElementById("emergency-book-btn");
    if (!trigger || !modal) return;

    const closeModal = () => {
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
    };

    trigger.addEventListener("click", () => {
      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
    });

    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("is-open")) closeModal();
    });

    if (bookBtn) {
      bookBtn.addEventListener("click", () => {
        closeModal();
        prefillBooking("Emergency Dentistry");
      });
    }
  }

  let selectedToothCode = null;
  let currentHighlightState = { selected: null, targets: SERVICE_TEETH.exam.teeth, anim: "sweep" };

  function getToothMeta(fdi) {
    const q = fdi.slice(0, 1);
    const pos = fdi.slice(1);
    const meta = TOOTH_POSITION_MAP[pos] || { name: "Tooth", zone: "molars", txId: "exam" };
    const quad = QUADRANT_NAMES[q] || "Mouth";
    return {
      q,
      pos,
      meta,
      quad,
      shortLabel: `${quad} ${meta.name}`,
      fullLabel: `${quad} ${meta.name} (Tooth #${fdi})`
    };
  }

  function updateResetVisibility() {
    const resetRow = document.getElementById("arch-reset-row");
    if (!resetRow) return;
    resetRow.hidden = !selectedToothCode && activeArchZone === "all";
  }

  function setToothStates(nextState = {}) {
    currentHighlightState = {
      selected: nextState.selected || null,
      targets: nextState.targets || [],
      anim: nextState.anim || "sweep"
    };
    if (window.Dental3D && typeof window.Dental3D.setHighlight === "function") {
      window.Dental3D.setHighlight(currentHighlightState);
    }
  }

  function applyOdontogramService(txId) {
    const cfg = SERVICE_TEETH[txId] || SERVICE_TEETH.exam;
    const titleEl = document.getElementById("arch-zone-title");
    const descEl = document.getElementById("arch-zone-desc");
    const badgeEl = document.getElementById("arch-active-badge");

    if (titleEl) titleEl.textContent = cfg.title;
    if (descEl) descEl.textContent = cfg.desc;
    if (badgeEl) badgeEl.textContent = cfg.badge;

    setToothStates({
      selected: null,
      targets: cfg.teeth,
      anim: cfg.anim
    });
    updateResetVisibility();
  }

  function updateArchUI(zoneKey, toothCode) {
    const cfg = ARCH_ZONES[zoneKey] || ARCH_ZONES.all;
    const titleEl = document.getElementById("arch-zone-title");
    const descEl = document.getElementById("arch-zone-desc");
    const badgeEl = document.getElementById("arch-active-badge");

    if (toothCode) {
      const info = getToothMeta(toothCode);
      if (titleEl) titleEl.textContent = info.fullLabel;
      if (descEl && info.meta?.desc) descEl.textContent = info.meta.desc;
      if (badgeEl) badgeEl.textContent = `Tooth #${toothCode} Selected`;
    } else {
      if (titleEl) titleEl.textContent = cfg.title;
      if (descEl) descEl.textContent = cfg.desc;
      if (badgeEl) badgeEl.textContent = cfg.badge;
    }

    document.querySelectorAll("#arch-zone-pills [data-arch-zone], .arch-zone-legend [data-arch-zone]").forEach((btn) => {
      const btnZone = btn.getAttribute("data-arch-zone");
      const active = !toothCode && btnZone === zoneKey;
      btn.classList.toggle("is-active", Boolean(active));
    });

    if (toothCode) {
      const info = getToothMeta(toothCode);
      const txId = info.meta?.txId || "exam";
      const anim = (SERVICE_TEETH[txId] && SERVICE_TEETH[txId].anim) || "crown";
      setToothStates({ selected: toothCode, targets: [], anim });
    } else {
      setToothStates({
        selected: null,
        targets: cfg.teeth || [],
        anim: cfg.anim || "sweep"
      });
    }
    updateResetVisibility();
  }

  function resetToAllTeeth() {
    selectedToothCode = null;
    activeArchZone = "all";
    updateArchUI("all", null);
    renderAtlasGrid();
  }

  function selectToothByFdi(fdi) {
    if (!fdi) return;
    if (selectedToothCode === fdi) {
      resetToAllTeeth();
      return;
    }

    const info = getToothMeta(fdi);
    selectedToothCode = fdi;
    activeArchZone = info.meta.zone;
    updateArchUI(info.meta.zone, fdi);
    if (info.meta.txId && SERVICE_TEETH[info.meta.txId]) {
      selectedTxId = info.meta.txId;
      renderDossier(selectedTxId);
    }
    renderAtlasGrid();
  }

  window.DentalAtlas = {
    onToothClick: selectToothByFdi,
    getHoverLabel(fdi) {
      const info = getToothMeta(fdi);
      return `${info.shortLabel} · #${fdi}`;
    },
    getCurrentHighlight() {
      return currentHighlightState;
    }
  };

  function initDentalArch() {
    const card = document.getElementById("dental-arch-card");
    if (!card) return;

    applyOdontogramService(selectedTxId);

    const resetBtn = document.getElementById("arch-reset-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", resetToAllTeeth);
    }

    card.addEventListener("click", (e) => {
      const target = e.target.closest("[data-arch-zone]");
      if (!target) return;
      const zone = target.getAttribute("data-arch-zone");
      selectedToothCode = null;
      activeArchZone = zone;

      updateArchUI(zone, null);

      const zoneIds = ARCH_ZONES[zone]?.ids;
      if (zoneIds && zoneIds.length) {
        selectedTxId = zoneIds[0];
        renderDossier(selectedTxId);
      }
      renderAtlasGrid();
    });
  }

  function initEraSwitcher() {
    const timeline = document.getElementById("heritage-timeline");
    const spotlight = document.getElementById("era-spotlight");
    if (!timeline || !spotlight) return;

    timeline.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-era]");
      if (!btn) return;
      const era = btn.getAttribute("data-era");
      const info = ERA_DATA[era];
      if (!info) return;

      timeline.querySelectorAll("[data-era]").forEach((el) => {
        const active = el === btn;
        el.classList.toggle("is-active", active);
        el.setAttribute("aria-selected", active ? "true" : "false");
      });

      spotlight.innerHTML = `
        <span class="era-spotlight__tag">${info.tag}</span>
        <h3>${info.title}</h3>
        <p>${info.body}</p>
      `;
      triggerSwapAnimation(spotlight);
    });
  }

  /* ------------------------------------------------------------------------
     2C. Interactive Visit & PRSI Cost Estimator
     ------------------------------------------------------------------------ */
  const EST_ITEMS = [
    { id: "exam", label: "Routine Exam & Plan", privateCost: 45, prsiCost: 0, medicalCost: 0, txName: "Routine Examination" },
    { id: "clean", label: "Basic Scale & Polish", privateCost: 75, prsiCost: 30, medicalCost: 75, note: "PRSI €30 incl. exam", txName: "Oral Hygiene & Cleaning" },
    { id: "xray", label: "Digital X-Ray", privateCost: 15, prsiCost: 15, medicalCost: 15, txName: "Routine Examination" },
    { id: "filling", label: "White Filling (from)", privateCost: 120, prsiCost: 120, medicalCost: 0, note: "2/yr on Med Card", txName: "Dental Fillings" },
    { id: "emergency", label: "Emergency Consult", privateCost: 60, prsiCost: 60, medicalCost: 60, txName: "Emergency Dentistry" },
    { id: "whitening", label: "Custom Tray Whitening", privateCost: 290, prsiCost: 290, medicalCost: 290, txName: "Teeth Whitening" }
  ];

  function initVisitEstimator() {
    const schemesBox = document.getElementById("estimator-schemes");
    const itemsBox = document.getElementById("estimator-items");
    const summaryBox = document.getElementById("estimator-summary");
    if (!schemesBox || !itemsBox || !summaryBox) return;

    let scheme = "prsi";
    const selected = new Set(["exam", "clean"]);

    function renderEstimator() {
      itemsBox.innerHTML = EST_ITEMS.map((item) => {
        const checked = selected.has(item.id);
        let displayPrice = `€${item.privateCost}`;
        if (scheme === "prsi") {
          displayPrice = item.prsiCost === 0 ? "Free (PRSI)" : `€${item.prsiCost}`;
        } else if (scheme === "medical") {
          displayPrice = item.medicalCost === 0 ? "Covered*" : `€${item.medicalCost}`;
        }
        return `
          <button type="button" class="est-item ${checked ? "is-checked" : ""}" data-est-id="${item.id}">
            <span>${checked ? "✓ " : ""}${item.label}</span>
            <span class="est-item__price">${displayPrice}</span>
          </button>
        `;
      }).join("");

      let total = 0;
      let privateTotal = 0;
      const picked = EST_ITEMS.filter((i) => selected.has(i.id));

      if (scheme === "prsi" && selected.has("exam") && selected.has("clean")) {
        // Basic Scale & Polish including free dental examination = €30 total per PRSI page
        total = 30;
        privateTotal = 45 + 75;
        picked.forEach((i) => {
          if (i.id !== "exam" && i.id !== "clean") {
            total += i.prsiCost;
            privateTotal += i.privateCost;
          }
        });
      } else {
        picked.forEach((i) => {
          privateTotal += i.privateCost;
          if (scheme === "prsi") total += i.prsiCost;
          else if (scheme === "medical") total += i.medicalCost;
          else total += i.privateCost;
        });
      }

      const saved = Math.max(0, privateTotal - total);
      let badgeText = "Transparent Practice Guide";
      let noteText = "A €50 deposit applies when booking Private, PRSI, or Emergency examinations (refunded if filled or transferred).";

      if (scheme === "prsi" && saved > 0) {
        badgeText = `You save approx. €${saved} with PRSI`;
        noteText = "Based on 1 free annual exam + €42 scale & polish contribution (€30 basic clean balance). Bring your PPSN & DOB.";
      } else if (scheme === "vhi") {
        badgeText = "VHI Direct Pay Eligible";
        noteText = "Call VHI Dental on 046 907 7337 before visiting—we bill VHI directly and you pay only any uncovered balance.";
      } else if (scheme === "medical") {
        badgeText = "Medical Card (DTSS) 16+";
        noteText = "*Valid Medical Card covers annual exam, 2 fillings/year, and necessary extractions. Cleaning may require clinical criteria.";
      }

      const mainLabel = picked.length ? `€${total}` : "€0";
      const schemeTitles = {
        prsi: "PRSI Treatment Benefit",
        private: "New Private Patient",
        vhi: "VHI Dental Direct Pay",
        medical: "Medical Card (DTSS)"
      };

      summaryBox.innerHTML = `
        <span style="font-size:0.75rem; text-transform:uppercase; letter-spacing:0.09em; color:#76c4bd; font-weight:700;">Estimated Visit (${picked.length} selected)</span>
        <div class="estimator-total">${mainLabel}</div>
        <div class="estimator-savings">${badgeText}</div>
        <p class="estimator-note">${noteText}</p>
        <button type="button" class="btn btn--light btn--sm" id="est-book-btn" style="width:100%;">
          Book This ${scheme === "prsi" ? "PRSI " : ""}Visit Plan →
        </button>
      `;

      const bookBtn = document.getElementById("est-book-btn");
      if (bookBtn) {
        bookBtn.addEventListener("click", () => {
          const schemeSelect = document.getElementById("booking-patient-type");
          if (schemeSelect) schemeSelect.value = schemeTitles[scheme];
          const firstTx = picked[0]?.txName || "Routine Examination";
          const notesEl = document.getElementById("booking-notes");
          if (notesEl && picked.length) {
            notesEl.value = `Interested in: ${picked.map((p) => p.label).join(", ")} (${schemeTitles[scheme]}, est. €${total}).`;
          }
          prefillBooking(firstTx);
        });
      }
    }

    schemesBox.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-scheme]");
      if (!btn) return;
      scheme = btn.getAttribute("data-scheme");
      schemesBox.querySelectorAll("[data-scheme]").forEach((el) => {
        el.classList.toggle("is-active", el === btn);
      });
      renderEstimator();
    });

    itemsBox.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-est-id]");
      if (!btn) return;
      const id = btn.getAttribute("data-est-id");
      if (selected.has(id)) selected.delete(id);
      else selected.add(id);
      renderEstimator();
    });

    renderEstimator();
  }

  function initScrollReveals() {
    const targets = document.querySelectorAll(
      ".section-head, .trust-strip__inner, .arch-card, .pathway-bar, .atlas-dossier, .heritage-photos, .timeline-chip, .era-spotlight, .pillar-card, .team-card, .gallery-item, .estimator-card, .fee-card, .info-panel, .review-card, .map-card, .booking-card"
    );
    if (!targets.length) return;

    if (!("IntersectionObserver" in window)) {
      return;
    }

    targets.forEach((el) => {
      el.classList.add("reveal");
      const parent = el.parentElement;
      if (parent) {
        const idx = Array.from(parent.children).indexOf(el);
        if (idx > 0 && idx < 6) {
          el.style.transitionDelay = `${idx * 65}ms`;
        }
      }
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );

    targets.forEach((el) => observer.observe(el));
  }

  function initLiveMapToggle() {
    const btn = document.getElementById("load-live-map");
    const stage = document.getElementById("map-stage");
    if (!btn || !stage) return;

    btn.addEventListener("click", () => {
      stage.innerHTML = `
        <iframe
          class="map-embed"
          title="Google Map of Dun Laoghaire Dental at 99 George's Street Upper"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2384.8906537051184!2d-6.136295722655731!3d53.29149377227341!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4867062464014dfd%3A0xa92f9d5052ef956c!2sDun%20Laoghaire%20Dental%20(Dr.%20Tom%20O&#39;Connor)!5e0!3m2!1sen!2sie!4v1776406598769!5m2!1sen!2sie"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
          allowfullscreen
        ></iframe>
      `;
    });
  }

  function initReviewsCarousel() {
    const track = document.getElementById("reviews-track");
    const prevBtn = document.getElementById("reviews-prev");
    const nextBtn = document.getElementById("reviews-next");
    const dotsWrap = document.getElementById("reviews-dots");
    const counter = document.getElementById("reviews-counter");
    if (!track) return;

    const cards = Array.from(track.querySelectorAll(".review-card"));
    const total = cards.length;
    if (!total) return;

    let currentIdx = 0;

    function syncIndicators(idx) {
      currentIdx = Math.max(0, Math.min(total - 1, idx));
      if (counter) counter.textContent = `${currentIdx + 1} / ${total}`;
      if (dotsWrap) {
        dotsWrap.querySelectorAll("[data-review-idx]").forEach((dot) => {
          dot.classList.toggle("is-active", Number(dot.getAttribute("data-review-idx")) === currentIdx);
        });
      }
    }

    function goToReview(idx) {
      const targetIdx = (idx + total) % total;
      const card = cards[targetIdx];
      if (!card) return;
      track.scrollTo({ left: card.offsetLeft, behavior: "smooth" });
      syncIndicators(targetIdx);
    }

    if (prevBtn) prevBtn.addEventListener("click", () => goToReview(currentIdx - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => goToReview(currentIdx + 1));

    if (dotsWrap) {
      dotsWrap.addEventListener("click", (e) => {
        const dot = e.target.closest("[data-review-idx]");
        if (!dot) return;
        goToReview(Number(dot.getAttribute("data-review-idx")));
      });
    }

    let scrollTimer;
    track.addEventListener(
      "scroll",
      () => {
        clearTimeout(scrollTimer);
        scrollTimer = setTimeout(() => {
          const center = track.scrollLeft + track.clientWidth / 2;
          let nearest = 0;
          let bestDist = Infinity;
          cards.forEach((card, i) => {
            const dist = Math.abs(card.offsetLeft + card.clientWidth / 2 - center);
            if (dist < bestDist) {
              bestDist = dist;
              nearest = i;
            }
          });
          syncIndicators(nearest);
        }, 50);
      },
      { passive: true }
    );
  }

  document.addEventListener("DOMContentLoaded", () => {
    updateDublinStatus();
    setInterval(updateDublinStatus, 60000);
    initHeader();
    initAtlas();
    initEraSwitcher();
    initVisitEstimator();
    initFees();
    initLightbox();
    initBookingForm();
    initReviewsCarousel();
    initLiveMapToggle();
    initEircodeCopy();
    initEmergencyModal();
    initScrollReveals();
  });
})();
