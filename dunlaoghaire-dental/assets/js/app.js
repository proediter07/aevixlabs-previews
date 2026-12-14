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
  const ODONTOGRAM_TEETH = [{"name":"1","type":"Central Incisor","outlinePath":"M173.951 1.698c-2.198.16-5.302.862-5.302.862s-5.531 1.025-7.781 2.27c-2.403 1.333-5.553 3.299-6.013 5.258-.432 1.84-.78 4.734-.491 6.832l.027.2c.348 2.527.865 6.28 1.239 10.316.186 2-.101 3.21.751 6.16.895 3.1 1.395 4.573 2.013 5.687.646 1.164 1.493 2.087 2.03 3.28.866 1.924 2.393 4.29 3.87 6.1a48.805 48.805 0 0 0 2.36 2.663c1.016 1.078 2.819 3.11 3.898 4.331 1.526 1.727 3.076 3.248 4.423 3.742 1.217.446 2.709.642 3.793.936 1.369.372 2.494.638 4.597 0 1.545-.468 2.725-.621 4.372-2.424 2.064-2.258 2.846-3.517 3.512-4.746 1.065-1.964 2.524-4.648 3.541-6.422.611-1.068 2.221-3.089 4.086-8.845 1.54-4.752 2.367-7.76 2.731-8.994.415-1.408 1.079-3.583 1.355-6.196.44-4.176 1.114-7.482 1.062-11.026-.044-3.046.104-5.04-1.065-6.306-.95-1.029-1.988-2.001-3.306-2.534-1.959-.79-3.775-1.358-5.298-1.592-1.351-.207-7.05-.35-11.219-.057-1.567.11-3.61.097-9.185.505Z","shadowPath":"M188.269 50.215c19.275-41.867 10.766-43.612 4.937-44.684-5.829-1.073-28.455 2.53-29.72 2.817-.442.218-8.911 0-4.767 19.54 3.416 16.105 16.193 26.596 17.244 27.265 3.148 2.003 8.837 2.595 12.306-4.938Z","lineHighlightPath":"M160.472 14.727c.392-.402 4.317-3.309 8.941-5.47 3.097-1.448 7.773-1.629 11.207-1.749 8.759-.365 10.004.91 12.637 1.495.562.139.909.276 1.771.595"},{"name":"2","type":"Lateral Incisor","outlinePath":"M135.016 60.41c3.443 1.355 7.834 2.73 9.601 2.346 4.185-.91 7.044-4.017 8.123-8.152 2.069-7.927 2.249-16.288 1.995-24.436-.113-3.596.72-16.81-4.184-18.444-8.135-6.14-32.088.494-36.979 8.055-5.013 7.751.878 21.131 5.56 27.728 3.862 5.44 9.714 10.474 15.884 12.903Z","shadowPath":"M134.65 55.386c2.732 1.076 6.217 2.167 7.62 1.862 3.321-.723 5.59-3.188 6.446-6.47 1.642-6.29 1.786-12.927 1.583-19.393-.089-2.854.572-13.342-3.32-14.638-6.456-4.873-25.466.392-29.348 6.393-3.979 6.152.696 16.77 4.413 22.006 3.064 4.317 7.709 8.313 12.606 10.24Z","lineHighlightPath":"M121.569 28.952c.551-.984 6.354-8.214 12.866-9.045 3.238-.413 10.619-.17 11.838 0"},{"name":"3","type":"Canine","outlinePath":"M77.63 64.236c1.692 1.401 15.516 14.583 34.698 16.903 5.569.674 15.058-7.184 15.789-12.89 1.335-10.423-12.444-29.205-21.965-33.703-4.542-2.145-25.892-4.039-28.523 2.939-2.471 6.557-6.596 21.29 0 26.751Z","shadowPath":"M123.285 66.267c1.072-8.368-10.234-23.94-17.99-27.603-3.72-1.757-21.206-3.308-23.36 2.407-1.757 4.66-4.09 13.284-2.306 18.17 4.15 11.36 40.897 28.573 43.656 7.026Z","lineHighlightPath":["M82.84 60.043c-.01-.855-.193-4.63.256-8.12.667-5.185.703-5.866 1.29-8.106.437-1.666 2.083-4.91 17.487-3.748","M101.438 68.49c.376-.045 2.284-5.112 9.498-6.344"]},{"name":"4","type":"First Premolar","outlinePath":"M93.684 108.748c-7.498 3.397-35.368-7.397-35.596-7.441-1.429-.842-12.215-2.854-9.068-29.414.147-1.238 1.353-2.05 2.218-2.556.956-.559 3.157-1.595 7.587-2.794 2.707-.734 13.856-3.54 18.674-.92 2.216 1.206 6.363 4.117 10.473 7.036 4.11 2.919 10.958 8.715 13.327 11.338 2.291 2.537 10.324 13.75-7.615 24.751Z","shadowPath":"M91.495 105.931c-6.528 2.958-30.793-6.44-30.992-6.478-1.243-.734-10.634-2.486-7.895-25.61.128-1.078 1.178-1.785 1.932-2.225.832-.487 2.748-1.39 6.605-2.433 2.357-.639 12.064-3.082 16.258-.8 1.93 1.05 5.54 3.584 9.12 6.125 3.578 2.541 9.54 7.588 11.603 9.872 1.994 2.208 8.987 11.971-6.63 21.549Z","lineHighlightPath":["M55.234 92.414c.022-.242.06-1.469.875-7.79.46-3.573 1.813-5.49 3.134-7.01 1.18-1.359 3.524-3.193 5.88-4.365 1.46-.632 3.029-1.126 6.044-1.776.826-.138 1.477-.175 2.526-.395","M87.02 101.387c4.183-.792 8.747-9.774 8.747-9.774"]},{"name":"5","type":"Second Premolar","outlinePath":"M33.396 127.652c-1.088-2.713-4.486-11.852-3.962-15.246.477-3.085 14.47-12.008 23.595-12.008 2.178 0 25.157 6.665 35.073 17.908 4.551 9.324-1.624 23.339-16.22 23.339-8.193 0-23.563-1.897-25.453-2.215-1.896-.319-4.317-1.128-6.596-2.321-1.289-.675-2-1.035-2.478-1.647-.655-.84-2.101-3.178-3.96-7.81Z","shadowPath":"M36.837 126.778c-.945-2.356-3.895-10.289-3.44-13.235.414-2.679 12.561-10.424 20.483-10.424 1.89 0 21.837 5.785 30.445 15.545 3.951 8.094-1.41 20.26-14.08 20.26-7.112 0-20.454-1.647-22.095-1.922-1.645-.277-3.747-.98-5.725-2.015-1.12-.586-1.737-.899-2.151-1.43-.57-.729-1.825-2.759-3.437-6.779Z","lineHighlightPath":["M40.8 131.221c-4.003-20.278 8.442-20.974 13.779-23.692","M74.056 134.729c6.35-4.264 6.343-10.503 6.489-11.448"]},{"name":"6","type":"First Molar","outlinePath":"M35.539 203.323c-3.363.196-32.788-4.02-28.495-42.465 3.631-20.408 26.21-23.364 29.557-22.912 9.019-.745 25.727 6.743 29.255 9.403 4.546 3.427 7.384 5.681 8.606 7.092 2.436 2.814 4.499 5.11 4.7 6.313.284 1.703 1.317 4.72-2.248 9.687-2.453 3.418-2.957 6.663-2.856 10.223.118 4.185.37 9.754-.524 11.63-.592 1.244-.984 2.627-2.375 3.392-2.015 1.108-4.61 2.317-11.93 3.748-3.623.708-9.309 1.83-12.401 2.292-5.19.777-8.423 1.43-11.289 1.597Z","shadowPath":"M36.515 199.085c-2.927.17-28.54-3.499-24.803-36.963 3.16-17.764 22.814-20.337 25.727-19.944 10.82-.893 25.709 5.989 32.955 14.358 2.12 2.45 3.917 4.448 4.091 5.495.248 1.482.513 4.268-2.59 8.591-2.135 2.975-1.94 5.641-1.852 8.74.096 3.417 1.402 10.917-2.523 13.076-1.754.964-4.013 2.016-10.384 3.261-6.762 1.322-13.728 2.984-20.621 3.386Z","lineHighlightPath":["M37.132 192.147c1.288-.372 3.385-2.071 5.183-5.438m9.008-35.98c1.188 1.224 2.114 6.385.15 11.363m0 0c-1.537 3.899-4.944 9.378-11.195 9.378 6.877.321 4.651 10.343 2.037 15.239m9.159-24.617c1.47-2.589 4.966-7.572 8.068-8.217m-17.227 32.834c-.186 2.348.044 7.351 2.458 8.584"]},{"name":"7","type":"Second Molar","outlinePath":"M4.969 248.132c-1.188-2.74-14.708-27.152 12.319-42.139 1.836-1.018 24.508-7.711 45.28 10.874 2.274 2.035 4.455 3.579 5.403 5.102 1.414 2.271 2.128 3.435 1.687 5.606-.387 1.901-1.54 3.642-3.77 7.711-1.127 2.056-1.854 3.427-1.369 7.824.175 1.59.627 3.935.048 6.603-.466 2.147-.941 3.567-2.578 5.006-2.53 2.224-5.307 3.645-9.076 4.35-1.091.204-3.133.811-7.525 1.702-2.776.563-6.619 1.234-10.09 1.654-3.47.42-6.478.638-8.612.636-3.353-.002-6.734.031-9.465-1.48l-.018-.01c-1.654-.915-4.076-2.255-6.245-4.732-2.258-2.579-4.591-5.482-5.989-8.707Z","shadowPath":"M8.799 246.28c-1.128-2.352-12.843-23.709 10.756-36.796 1.604-.889 21.4-6.732 39.538 9.496 1.986 1.777 3.89 3.125 4.717 4.454 1.235 1.983 1.859 3 1.473 4.895-.337 1.66-1.343 3.18-3.291 6.734-.984 1.795-1.619 2.992-1.196 6.831.154 1.389.548 3.436.042 5.766-2.872 13.231-31.213 11.657-33.076 11.656h-.007c-2.936-.003-12.714-.01-18.956-13.036Z","lineHighlightPath":["M32.14 255.091c.748-.303 2.28-2.378 3.103-5.721m-1.99-35.481c3.009 1.363 4.015 4.888 3.736 8.716m0 0c-.424 5.835-3.832 12.377-7.683 13.049 6.954 1.18 7.244 8.414 5.937 13.716m1.746-26.765c.327-2.24 1.82-6.958 5.19-7.91m-6.936 34.675c.65 2.172 2.55 6.507 4.967 6.471"]},{"name":"8","type":"Third Molar","outlinePath":"M.895 291.331c-.362-1.218-.116-3.411-.164-3.892-.035-.34.124-3.438.727-5.558 1.04-2.82 1.808-4.74 2.573-5.752 1.413-1.872 3.913-4.769 7.135-7.2 2.288-1.726 5.003-3.187 8.133-4.339 2.249-.828 4.362-1.502 7.732-1.693 2.175-.123 5.25-.155 8.782.108s7.403.804 10.353 1.397 4.92 1.218 6.641 1.893c1.722.675 3.148 1.389 3.972 1.768 1.51.696 2.9 1.209 3.824 2.14 1.857 1.872 2.617 3.334 2.912 4.807.254 1.27.252 3.216-.224 4.531-.672 1.859-1.468 2.856-1.468 5.7 0 3.857 1.713 5.95 1.915 8.356.337 4.008.317 6.168-.42 7.485-.591 1.057-1.532 2.383-5.541 5.088-1.173.791-2.684 1.634-6.643 3.424-2.762 1.248-6.977 3.108-9.205 4.107-2.473 1.109-4.667 2.226-8.234 3.053-2.54.589-5.631.784-9.012.186-2.307-.408-5.449-1.183-9.107-3.827-3.928-2.839-6.53-4.897-7.497-6.041-.866-1.026-1.714-2.082-2.412-3.555-.904-1.905-2.272-3.643-3-5.916-.846-2.633-1.167-4.233-1.772-6.27Z","shadowPath":"M4.732 291.175c-.317-1.07-.101-2.994-.144-3.416-.03-.299.11-3.019.638-4.88.914-2.476 1.588-4.161 2.26-5.05 1.24-1.643 3.434-4.187 6.263-6.321 2.009-1.515 4.393-2.797 7.14-3.809 1.974-.727 3.83-1.318 6.788-1.486 1.91-.108 4.61-.136 7.71.095 3.1.231 6.498.706 9.088 1.226 2.59.521 4.319 1.07 5.83 1.662 1.512.592 2.764 1.22 3.487 1.553 1.326.61 2.547 1.061 3.357 1.878 1.63 1.643 2.298 2.927 2.557 4.22.223 1.115.221 2.824-.196 3.978-.59 1.632-1.29 2.507-1.29 5.004 0 3.385 1.504 5.223 1.682 7.335.296 3.519.278 5.416-.369 6.571-.52.928-1.345 2.093-4.865 4.467-1.03.695-2.355 1.435-5.831 3.006-2.425 1.096-6.126 2.728-8.082 3.606-2.17.973-4.096 1.954-7.228 2.68-2.229.517-4.944.688-7.912.163-2.024-.358-4.783-1.038-7.995-3.359-3.448-2.493-5.732-4.299-6.58-5.304-.761-.901-1.505-1.827-2.119-3.121-.793-1.672-1.994-3.198-2.634-5.193-.742-2.312-1.024-3.717-1.555-5.505Z","lineHighlightPath":["M31.732 309.511c1.462-.897 2.585-3.672 2.93-6.726m-2.93-29.453c2.114 1.092 3.49 4.44 3.61 8.062m4.133-7.58c-1.353 1.058-4.074 4.057-4.134 7.58m0 0c.155 4.693-1.797 9.846-6.983 11.152 5.379-.357 6.859 5.305 6.303 10.239m4.557 7.24c-1.678-.671-4.938-3.058-4.557-7.24"]}];

  const ODONTOGRAM_QUADRANTS = [
    { prefix: "1", label: "Upper Right", transform: "" },
    { prefix: "2", label: "Upper Left", transform: "scale(-1, 1) translate(-409, 0)" }
  ];

  // Order clockwise from Patient Right Wisdom (18) around Front Smile (11/21) to Left Wisdom (28)
  const ALL_FDI_TEETH = [
    "18", "17", "16", "15", "14", "13", "12", "11",
    "21", "22", "23", "24", "25", "26", "27", "28"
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
      badge: "All 16 Arch Teeth",
      title: "Routine Examination & Digital X-Ray — Full Arch",
      desc: "Every tooth, existing filling, bite contact, and gum pocket checked—plus 1 free PRSI dental exam per year."
    },
    cleaning: {
      teeth: ALL_FDI_TEETH,
      anim: "hygiene",
      badge: "Full Arch Hygiene",
      title: "Scale & Polish / Hygienist Cleaning (€30 PRSI)",
      desc: "Ultrasonic calculus removal and tea, coffee, or red wine stain polishing across every tooth surface and gumline."
    },
    "gum-treatment": {
      teeth: ALL_FDI_TEETH,
      anim: "hygiene",
      badge: "Periodontal Care",
      title: "Periodontal & Gum Disease Treatment",
      desc: "Targeted deep cleaning below the gum margin to halt bleeding, pocketing, and bone support loss around the arch."
    },
    invisalign: {
      teeth: ["15", "14", "13", "12", "11", "21", "22", "23", "24", "25"],
      anim: "aligner",
      badge: "10 Smile-Zone Teeth",
      title: "Invisalign Clear Aligners & 6 Month Smiles",
      desc: "Custom-mapped clear aligners apply gentle sequential forces across incisors, canines, and premolars."
    },
    whitening: {
      teeth: ["14", "13", "12", "11", "21", "22", "23", "24"],
      anim: "whiten",
      badge: "8 Smile Teeth",
      title: "Custom Lab-Made Home Teeth Whitening",
      desc: "Bespoke whitening trays lift deep enamel staining across the visible smile zone without harsh sensitivity."
    },
    veneers: {
      teeth: ["13", "12", "11", "21", "22", "23"],
      anim: "veneer",
      badge: "Front 6 (13–23)",
      title: "Porcelain & Composite Veneers — Front Smile",
      desc: "Ultra-thin custom facings bonded to upper front teeth to refine chipped edges, spacing, or shade harmony."
    },
    fillings: {
      teeth: ["16", "15", "25", "26"],
      anim: "restore",
      badge: "Premolars & Molars",
      title: "White Composite & Amalgam Dental Fillings",
      desc: "Removes decay and seals biting grooves or chipped cusps cleanly with shade-matched composite resin."
    },
    "root-canal": {
      teeth: ["26"],
      anim: "endo",
      badge: "Single-Tooth Nerve Care",
      title: "Painless Root Canal Treatment (Molar Demo)",
      desc: "Numbs and disinfects inflamed root canals so an aching natural tooth is saved instead of extracted."
    },
    crowns: {
      teeth: ["16", "26"],
      anim: "crown",
      badge: "First Molars (16, 26)",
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
      teeth: ["16", "25"],
      anim: "implant",
      badge: "Implant Sites (16, 25)",
      title: "Titanium Dental Implants — Permanent Roots",
      desc: "Biocompatible titanium posts placed to replace missing single teeth permanently for 20–30+ years."
    },
    dentures: {
      teeth: ["17", "16", "15", "14", "13", "12", "11", "21", "22", "23", "24", "25", "26", "27"],
      anim: "sweep",
      badge: "Partial / Full Arch",
      title: "Precision Acrylic & Chrome-Cobalt Dentures",
      desc: "Balanced partial or full dentures restoring natural facial support, clear speech, and comfortable chewing."
    },
    extractions: {
      teeth: ["18", "28"],
      anim: "extract",
      badge: "Wisdom Teeth (18, 28)",
      title: "Gentle & Surgical Wisdom Tooth Extractions",
      desc: "Comfortable numbing-first removal of impacted or painful wisdom teeth and non-restorable teeth."
    },
    emergency: {
      teeth: ["26", "11", "18"],
      anim: "urgent",
      badge: "Same-Day Urgent",
      title: "Same-Day Emergency Consult (€60) — Until 8 PM",
      desc: "Immediate pain relief for sudden toothache, broken front teeth, lost crowns, or wisdom flare-ups Mon–Thu."
    },
    "pain-free": {
      teeth: ["16", "26"],
      anim: "hygiene",
      badge: "Nervous Patient Care",
      title: "Unhurried Pain-Free Protocol — Since 1976",
      desc: "Topical gel before anaesthetic, clear stop signals, and quiet early morning or evening slots for anxious patients."
    },
    triage: {
      teeth: ALL_FDI_TEETH,
      anim: "sweep",
      badge: "All 15 Services",
      title: "Tap one troubled tooth—or pick a full-mouth zone",
      desc: "Have pain or a chip in one specific tooth? Tap that exact tooth on the arch to see fixes for it. Want full-mouth care? Pick any section below."
    }
  };

  const ARCH_ZONES = {
    all: {
      title: "Tap one troubled tooth—or pick a full-mouth zone",
      desc: "Have pain or a chip in one specific tooth? Tap that exact tooth on the arch to see fixes for it. Want a check-up, cleaning, whitening, or aligners for all teeth? Pick any section below.",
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
      teeth: ["13", "12", "11", "21", "22", "23"],
      anim: "aligner",
      ids: ["invisalign", "whitening", "veneers", "fillings"]
    },
    molars: {
      title: "Back Molars & Bite — Strength & Pain Relief",
      desc: "Protect cracked, heavily filled, or aching molars with white or amalgam fillings, painless root canal treatment, custom crowns, bridges, or emergency care.",
      badge: "6 Restorative & Urgent Options",
      svgZone: "molars",
      teeth: ["17", "16", "15", "14", "24", "25", "26", "27"],
      anim: "crown",
      ids: ["crowns", "root-canal", "fillings", "bridges", "emergency", "extractions"]
    },
    roots: {
      title: "Missing Teeth & Roots — Permanent Replacement",
      desc: "Replace missing teeth permanently with titanium dental implants (20–30 yr lifespan), fixed dental bridges, or custom acrylic & chrome-cobalt dentures.",
      badge: "4 Replacement Options",
      svgZone: "roots",
      teeth: ["14", "15", "16", "25"],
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
      desc: "Acute toothache, wisdom tooth flare-ups (18, 28), broken teeth, or loose crowns. Call 01 280 9576 during opening hours for a €60 emergency consult.",
      badge: "6 Urgent Care Options",
      svgZone: "urgent",
      teeth: ["18", "28", "26", "11"],
      anim: "urgent",
      ids: ["emergency", "extractions", "root-canal", "fillings", "pain-free", "gum-treatment"]
    },
    nervous: {
      title: "Nervous & Phobic Patient Care — Unhurried Pace",
      desc: "Decades of gentle experience helping anxious patients return comfortably. Local anaesthetic offered for every procedure, with quiet 8am or 6–8pm slots.",
      badge: "4 Gentle Care Options",
      svgZone: "nervous",
      teeth: ["16", "26"],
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

  function setArchCenterReadout(codeText, subText) {
    const codeEl = document.getElementById("odonto-center-code");
    const subEl = document.getElementById("odonto-center-sub");
    if (codeEl) codeEl.textContent = codeText;
    if (subEl) subEl.textContent = subText;
  }

  function updateResetVisibility() {
    const resetRow = document.getElementById("arch-reset-row");
    if (!resetRow) return;
    resetRow.hidden = !selectedToothCode && activeArchZone === "all";
  }

  function renderOdontogramSvg() {
    const svg = document.getElementById("odontogram-svg");
    if (!svg) return;

    const svgNs = "http://www.w3.org/2000/svg";
    svg.innerHTML = "";

    // Soft horseshoe gumline contour sitting behind the 16-tooth arch
    const gumArch = document.createElementNS(svgNs, "path");
    gumArch.setAttribute("class", "odonto-gum-arch");
    gumArch.setAttribute(
      "d",
      "M 28 312 C 26 168, 86 24, 204.5 24 C 323 24, 383 168, 381 312 C 362 312, 344 298, 340 264 C 334 176, 294 64, 204.5 64 C 115 64, 75 176, 69 264 C 65 298, 47 312, 28 312 Z"
    );
    svg.appendChild(gumArch);

    // Clinical midline divider + R/L + center palate readout
    const vLine = document.createElementNS(svgNs, "line");
    vLine.setAttribute("x1", "204.5");
    vLine.setAttribute("y1", "8");
    vLine.setAttribute("x2", "204.5");
    vLine.setAttribute("y2", "318");
    vLine.setAttribute("stroke", "rgba(118, 196, 189, 0.14)");
    vLine.setAttribute("stroke-dasharray", "4 6");
    vLine.setAttribute("stroke-width", "1.2");
    svg.appendChild(vLine);

    [
      { text: "R", x: "94", y: "312", anchor: "start" },
      { text: "L", x: "315", y: "312", anchor: "end" }
    ].forEach((lbl) => {
      const textEl = document.createElementNS(svgNs, "text");
      textEl.setAttribute("class", "odonto-label");
      textEl.setAttribute("x", lbl.x);
      textEl.setAttribute("y", lbl.y);
      textEl.setAttribute("text-anchor", lbl.anchor);
      textEl.textContent = lbl.text;
      svg.appendChild(textEl);
    });

    const centerCode = document.createElementNS(svgNs, "text");
    centerCode.setAttribute("id", "odonto-center-code");
    centerCode.setAttribute("class", "odonto-center-code");
    centerCode.setAttribute("x", "204.5");
    centerCode.setAttribute("y", "210");
    centerCode.setAttribute("text-anchor", "middle");
    centerCode.textContent = "Dental Arch";
    svg.appendChild(centerCode);

    const centerSub = document.createElementNS(svgNs, "text");
    centerSub.setAttribute("id", "odonto-center-sub");
    centerSub.setAttribute("class", "odonto-center-sub");
    centerSub.setAttribute("x", "204.5");
    centerSub.setAttribute("y", "232");
    centerSub.setAttribute("text-anchor", "middle");
    centerSub.textContent = "Tap 1 tooth or pick full-arch care";
    svg.appendChild(centerSub);

    ODONTOGRAM_QUADRANTS.forEach((quadrant) => {
      const qGroup = document.createElementNS(svgNs, "g");
      if (quadrant.transform) {
        qGroup.setAttribute("transform", quadrant.transform);
      }

      ODONTOGRAM_TEETH.forEach((tooth) => {
        const fdi = `${quadrant.prefix}${tooth.name}`;
        const meta = TOOTH_POSITION_MAP[tooth.name] || {
          name: tooth.type,
          zone: "molars",
          txId: "exam"
        };
        const fullLabel = `${quadrant.label} ${meta.name} (Tooth #${fdi})`;
        const archOrderIdx = ALL_FDI_TEETH.indexOf(fdi);

        const g = document.createElementNS(svgNs, "g");
        g.setAttribute("class", "odonto-tooth");
        g.setAttribute("data-tooth", fdi);
        g.setAttribute("data-tooth-pos", tooth.name);
        g.setAttribute("data-tooth-label", fullLabel);
        g.setAttribute("data-tooth-zone", meta.zone);
        g.setAttribute("data-tooth-tx", meta.txId);
        g.setAttribute("tabindex", "0");
        g.setAttribute("role", "button");
        g.setAttribute("aria-label", fullLabel);
        g.style.setProperty("--tooth-idx", String(archOrderIdx >= 0 ? archOrderIdx : 0));

        const titleEl = document.createElementNS(svgNs, "title");
        titleEl.textContent = fullLabel;
        g.appendChild(titleEl);

        const outline = document.createElementNS(svgNs, "path");
        outline.setAttribute("class", "odonto-outline");
        outline.setAttribute("d", tooth.outlinePath);
        g.appendChild(outline);

        const shadow = document.createElementNS(svgNs, "path");
        shadow.setAttribute("class", "odonto-shadow");
        shadow.setAttribute("d", tooth.shadowPath);
        g.appendChild(shadow);

        const detailPaths = Array.isArray(tooth.lineHighlightPath)
          ? tooth.lineHighlightPath
          : [tooth.lineHighlightPath];
        detailPaths.filter(Boolean).forEach((d) => {
          const detail = document.createElementNS(svgNs, "path");
          detail.setAttribute("class", "odonto-detail");
          detail.setAttribute("d", d);
          g.appendChild(detail);
        });

        qGroup.appendChild(g);
      });

      svg.appendChild(qGroup);
    });
  }

  function setToothStates({ selected = null, targets = [], anim = null, gumActive = false } = {}) {
    const targetSet = new Set(targets);
    document.querySelectorAll("#odontogram-svg .odonto-gum-arch").forEach((gum) => {
      gum.classList.toggle("is-active", Boolean(gumActive));
    });
    document.querySelectorAll("#odontogram-svg .odonto-tooth").forEach((el) => {
      const fdi = el.getAttribute("data-tooth");
      const isSelected = selected === fdi;
      const isTarget = !isSelected && targetSet.has(fdi);
      el.classList.toggle("is-selected", isSelected);
      el.classList.toggle("is-target", isTarget);
      if ((isSelected || isTarget) && anim) {
        el.setAttribute("data-anim", anim);
      } else {
        el.removeAttribute("data-anim");
      }
    });
  }

  function applyOdontogramService(txId) {
    const cfg = SERVICE_TEETH[txId] || SERVICE_TEETH.exam;
    const titleEl = document.getElementById("arch-zone-title");
    const descEl = document.getElementById("arch-zone-desc");
    const badgeEl = document.getElementById("arch-active-badge");

    if (titleEl) titleEl.textContent = cfg.title;
    if (descEl) descEl.textContent = cfg.desc;
    if (badgeEl) badgeEl.textContent = cfg.badge;

    setArchCenterReadout(cfg.badge, cfg.title.split("—")[0].trim());
    setToothStates({
      selected: null,
      targets: cfg.teeth,
      anim: cfg.anim,
      gumActive: cfg.anim === "hygiene" || cfg.anim === "sweep"
    });
    updateResetVisibility();
  }

  function updateArchUI(zoneKey, toothCode, toothLabel) {
    const cfg = ARCH_ZONES[zoneKey] || ARCH_ZONES.all;
    const titleEl = document.getElementById("arch-zone-title");
    const descEl = document.getElementById("arch-zone-desc");
    const badgeEl = document.getElementById("arch-active-badge");

    if (toothCode) {
      const pos = toothCode.slice(1);
      const posMeta = TOOTH_POSITION_MAP[pos];
      const shortName = toothLabel.replace(/\s*\(Tooth[^)]*\)$/, "");
      if (titleEl) titleEl.textContent = toothLabel;
      if (descEl && posMeta?.desc) descEl.textContent = posMeta.desc;
      if (badgeEl) badgeEl.textContent = `Tooth #${toothCode} Selected`;
      setArchCenterReadout(`Tooth #${toothCode}`, `${shortName} · Tap again to reset`);
    } else {
      if (titleEl) titleEl.textContent = cfg.title;
      if (descEl) descEl.textContent = cfg.desc;
      if (badgeEl) badgeEl.textContent = cfg.badge;
      setArchCenterReadout(
        zoneKey === "all" ? "Dental Arch" : cfg.badge,
        zoneKey === "all" ? "Tap 1 tooth or pick full-arch care" : cfg.title.split("—")[0].trim()
      );
    }

    document.querySelectorAll("#arch-zone-pills [data-arch-zone], .arch-zone-legend [data-arch-zone]").forEach((btn) => {
      const btnZone = btn.getAttribute("data-arch-zone");
      const active = !toothCode && btnZone === zoneKey;
      btn.classList.toggle("is-active", Boolean(active));
    });

    if (toothCode) {
      const toothEl = document.querySelector(`#odontogram-svg .odonto-tooth[data-tooth="${toothCode}"]`);
      const txId = toothEl?.getAttribute("data-tooth-tx") || "exam";
      const anim = (SERVICE_TEETH[txId] && SERVICE_TEETH[txId].anim) || "crown";
      setToothStates({ selected: toothCode, targets: [], anim, gumActive: false });
    } else {
      setToothStates({
        selected: null,
        targets: cfg.teeth || [],
        anim: cfg.anim || null,
        gumActive: zoneKey === "all" || zoneKey === "gums"
      });
    }
    updateResetVisibility();
  }

  function resetToAllTeeth() {
    selectedToothCode = null;
    activeArchZone = "all";
    updateArchUI("all", null, null);
    renderAtlasGrid();
  }

  function handleToothSelect(tooth) {
    const code = tooth.getAttribute("data-tooth");
    const label = tooth.getAttribute("data-tooth-label");
    const zone = tooth.getAttribute("data-tooth-zone");
    const recommendedTx = tooth.getAttribute("data-tooth-tx");

    if (selectedToothCode === code) {
      resetToAllTeeth();
      return;
    }

    selectedToothCode = code;
    activeArchZone = zone;
    updateArchUI(zone, code, label);
    if (recommendedTx && SERVICE_TEETH[recommendedTx]) {
      selectedTxId = recommendedTx;
      renderDossier(selectedTxId);
    }
    renderAtlasGrid();
  }

  function initDentalArch() {
    const card = document.getElementById("dental-arch-card");
    if (!card) return;

    renderOdontogramSvg();
    applyOdontogramService(selectedTxId);

    const resetBtn = document.getElementById("arch-reset-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", resetToAllTeeth);
    }

    card.addEventListener("click", (e) => {
      const tooth = e.target.closest("#odontogram-svg [data-tooth]");
      if (tooth) {
        handleToothSelect(tooth);
        return;
      }

      const target = e.target.closest("[data-arch-zone]");
      if (!target) return;
      const zone = target.getAttribute("data-arch-zone");
      selectedToothCode = null;
      activeArchZone = zone;

      updateArchUI(zone, null, null);

      const zoneIds = ARCH_ZONES[zone]?.ids;
      if (zoneIds && zoneIds.length) {
        selectedTxId = zoneIds[0];
        renderDossier(selectedTxId);
      }
      renderAtlasGrid();
    });

    card.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const tooth = e.target.closest("#odontogram-svg [data-tooth]");
      if (!tooth) return;
      e.preventDefault();
      handleToothSelect(tooth);
    });

    card.addEventListener("mouseover", (e) => {
      const tooth = e.target.closest("#odontogram-svg [data-tooth]");
      if (!tooth) return;
      const code = tooth.getAttribute("data-tooth");
      const label = tooth.getAttribute("data-tooth-label");
      const shortName = label.replace(/\s*\(Tooth[^)]*\)$/, "");
      const badgeEl = document.getElementById("arch-active-badge");
      if (badgeEl) badgeEl.textContent = `Tooth #${code} · ${shortName}`;
      setArchCenterReadout(`Tooth #${code}`, shortName);
    });

    card.addEventListener("mouseleave", () => {
      const badgeEl = document.getElementById("arch-active-badge");
      if (selectedToothCode) {
        const activeTooth = document.querySelector(`#odontogram-svg .odonto-tooth[data-tooth="${selectedToothCode}"]`);
        const shortName = activeTooth
          ? activeTooth.getAttribute("data-tooth-label").replace(/\s*\(Tooth[^)]*\)$/, "")
          : "Selected";
        if (badgeEl) badgeEl.textContent = `Tooth #${selectedToothCode} Selected`;
        setArchCenterReadout(`Tooth #${selectedToothCode}`, `${shortName} · Tap again to reset`);
      } else if (activeArchZone === "all" && SERVICE_TEETH[selectedTxId]) {
        const cfg = SERVICE_TEETH[selectedTxId];
        if (badgeEl) badgeEl.textContent = cfg.badge;
        setArchCenterReadout(cfg.badge, cfg.title.split("—")[0].trim());
      } else {
        const cfg = ARCH_ZONES[activeArchZone] || ARCH_ZONES.all;
        if (badgeEl) badgeEl.textContent = cfg.badge;
        setArchCenterReadout(
          activeArchZone === "all" ? "Dental Arch" : cfg.badge,
          activeArchZone === "all" ? "Tap 1 tooth or pick full-arch care" : cfg.title.split("—")[0].trim()
        );
      }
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
