"use strict";

const SOURCE_LIBRARY = [
  {
    label: "DailyMed: Acetaminophen OTC tablet label",
    url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=bbc48c9e-7eb8-2c67-e053-2a95a90a8552",
    note: "Drug Facts, uses, warnings, adult maximum warnings."
  },
  {
    label: "DailyMed: Children's acetaminophen suspension label",
    url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=46d9d8cd-e3db-492c-9386-7e8255beff64",
    note: "Pediatric suspension strength and weight chart."
  },
  {
    label: "DailyMed: Ibuprofen suspension label",
    url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=07f01136-4649-4c5d-93c5-a8a7dbced9a1",
    note: "Pediatric fever and analgesia mg/kg dosing."
  },
  {
    label: "FDA: NSAIDs in pregnancy at 20 weeks or later",
    url: "https://www.fda.gov/drugs/drug-safety-and-availability/fda-recommends-avoiding-use-nsaids-pregnancy-20-weeks-or-later-because-they-can-result-low-amniotic",
    note: "Avoid NSAIDs at 20 weeks or later unless advised."
  },
  {
    label: "DailyMed: Cetirizine OTC label",
    url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=214936a2-adc4-422a-a8fe-4c3ce9e01f36",
    note: "Allergy uses, adult dose, renal/liver cautions, pregnancy text."
  },
  {
    label: "DailyMed: Cetirizine oral solution pediatric directions",
    url: "https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0dc5a72f-1cc4-4cfc-a969-0ed781f7aa6f",
    note: "Children 2 to under 6 years and 6 years and older liquid directions."
  },
  {
    label: "DailyMed: Loratadine OTC label",
    url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=04a49370-7617-4097-9921-75cbd9fc4420",
    note: "Allergy uses and 24-hour directions."
  },
  {
    label: "DailyMed: Loratadine oral solution pediatric directions",
    url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=78e11f1c-c8a4-4b2a-b7dc-ae1b2dea26d0",
    note: "Children 2 to under 6 years and 6 years and older oral solution directions."
  },
  {
    label: "DailyMed: Diphenhydramine OTC label",
    url: "https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=365bb414-8425-a900-e063-6394a90aa887",
    note: "Sedating antihistamine uses, warnings, pregnancy text, and dose directions."
  },
  {
    label: "DailyMed: Diphenhydramine liquid pediatric directions",
    url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=c4ed2f1f-20e8-7d01-e053-2a95a90ae1d5",
    note: "Children 6 to under 12 years liquid dosing and 24-hour maximum."
  },
  {
    label: "FDA: Pregnancy and Lactation Labeling Rule",
    url: "https://www.fda.gov/drugs/labeling/questions-and-answers-pregnancy-and-lactation-labeling-rule",
    note: "Pregnancy letter categories were removed because they are too simplistic."
  },
  {
    label: "FDA: Prilosec OTC omeprazole information",
    url: "https://www.fda.gov/about-fda/about-center-drug-evaluation-and-research/prilosec-otc-omeprazole-information",
    note: "14-day OTC course for frequent heartburn."
  },
  {
    label: "DailyMed: Loperamide OTC label",
    url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=237b845b-0f02-410d-9750-c95123e6142d",
    note: "Diarrhea use, red flags, adult and child dosing chart."
  },
  {
    label: "FDA: Loperamide heart risk information",
    url: "https://www.fda.gov/drugs/postmarket-drug-safety-information-patients-and-providers/loperamide-marketed-imodium-d-information",
    note: "Approved adult daily maximums and cardiac risk warning."
  },
  {
    label: "MSF: Oral rehydration salts",
    url: "https://medicalguidelines.msf.org/en/viewport/EssDr/english/oral-rehydration-salts-ors-16684387.html",
    note: "WHO treatment plans for ORS use."
  },
  {
    label: "MedlinePlus: Diarrhea",
    url: "https://medlineplus.gov/diarrhea.html",
    note: "Dehydration and referral guidance for adults and children."
  },
  {
    label: "DailyMed: Hydrocortisone 1% cream label",
    url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=141aa2a7-8789-1127-e063-6294a90a2d23",
    note: "Topical anti-itch uses and age directions."
  },
  {
    label: "DailyMed: Clotrimazole 1% cream label",
    url: "https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=cdb619ea-29a3-4c17-a6ec-8ff0b2f31ab4",
    note: "Athlete's foot, jock itch, ringworm directions and stop criteria."
  },
  {
    label: "DailyMed: Calcium carbonate antacid label",
    url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=24cec2bc-cf12-b513-e063-6394a90a9447",
    note: "Antacid directions, prescription-drug interaction warning, pregnancy limit."
  },
  {
    label: "DailyMed: Naproxen sodium OTC label",
    url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1fde52e7-7a7f-40e8-e063-6394a90a922a",
    note: "NSAID pain/fever uses, 12-hour directions, pregnancy warning."
  },
  {
    label: "DailyMed: Aspirin OTC label",
    url: "https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=e8c87ccb-8c0c-7830-e053-2995a90a88b7",
    note: "Pain/fever uses, Reye syndrome warning, NSAID cautions."
  },
  {
    label: "DailyMed: Famotidine OTC label",
    url: "https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=27314f55-5e31-703c-b98c-ec89bf308472",
    note: "Heartburn relief/prevention directions and alarm-symptom warnings."
  },
  {
    label: "DailyMed: Simethicone chewable label",
    url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=2a82a06d-7511-4fc0-b182-9c1774b2af48",
    note: "Antigas use and adult/child 12 years directions."
  },
  {
    label: "DailyMed: Simethicone infant gas relief drops label",
    url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=b479bf22-3469-7916-e053-2995a90addc8",
    note: "Infant drops age/weight dose chart and 12-dose daily limit."
  },
  {
    label: "DailyMed: Polyethylene glycol 3350 label",
    url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=5aba6bb1-d25d-4901-8e9c-4cd4a3a06471",
    note: "Osmotic laxative use, adult dose, kidney and pregnancy warnings."
  },
  {
    label: "DailyMed: Bisacodyl delayed-release label",
    url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a82d21a9-1c40-447d-a880-4804e889459a",
    note: "Stimulant laxative directions and antacid/milk separation warning."
  },
  {
    label: "DailyMed: Fexofenadine OTC label",
    url: "https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d7fe71e4-aada-40f5-86a8-bf0d7eb9b851",
    note: "Allergy directions and fruit juice/antacid interaction warnings."
  },
  {
    label: "DailyMed: Fexofenadine oral suspension pediatric directions",
    url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=b21bb11d-bf74-4ee7-9cfe-5b599a3c4775",
    note: "Children 2 to under 12 years oral suspension directions and maximum."
  },
  {
    label: "DailyMed: Dimenhydrinate chewable label",
    url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=7a43a0bb-6b0c-440a-9216-9e2eba28a06d",
    note: "Motion-sickness chewable tablet directions for ages 2 years and older."
  },
  {
    label: "DailyMed: Pseudoephedrine label",
    url: "https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=3b5c81b7-7464-129f-e063-6294a90a48c0",
    note: "Nasal decongestant directions and cardiovascular cautions."
  },
  {
    label: "DailyMed: Guaifenesin ER label",
    url: "https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=fd913bc8-9e1e-3a63-e053-6394a90a34fb",
    note: "Expectorant use and chronic cough referral warnings."
  },
  {
    label: "DailyMed: Dextromethorphan label",
    url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a43d59f9-3a6c-4a7c-b98d-b86d6035f716",
    note: "Cough suppressant directions and MAOI contraindication."
  },
  {
    label: "DailyMed: Oxymetazoline nasal spray label",
    url: "https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1dd36aa7-f085-4350-8cf2-f9fa29b583e4",
    note: "Nasal decongestant directions and 3-day limit."
  },
  {
    label: "DailyMed: Saline nasal spray label",
    url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=06906744-49a5-4bab-8539-af2d235df9e8",
    note: "Sodium chloride 0.65% nasal moisture directions."
  },
  {
    label: "DailyMed: Terbinafine cream label",
    url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=222a461b-3f83-4e03-a7a1-9f695a5e5232",
    note: "Topical antifungal directions for athlete's foot, jock itch, ringworm."
  },
  {
    label: "DailyMed: Miconazole vaginal cream label",
    url: "https://www.dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=85a52081-d9cc-44f0-a8d3-851a45c4eb10&type=display",
    note: "Vaginal antifungal uses, first-episode and warfarin warnings."
  }
];

const BASE_DRUGS = [
  {
    id: "acetaminophen",
    name: "Acetaminophen",
    generic: "Paracetamol / acetaminophen",
    category: "Pain and fever",
    directSupply: true,
    supplyStatus: "Direct pharmacist supply in many settings; verify local law and product strength.",
    tags: ["Analgesic", "Antipyretic", "Pediatric calculator"],
    uses: [
      "Temporary relief of minor aches and pains.",
      "Fever reduction.",
      "Pain from headache, sore throat, toothache, musculoskeletal pain, menstrual cramps, common cold, or flu symptoms."
    ],
    forms: [
      "Tablet and caplet: commonly 325 mg, 500 mg, or 650 mg extended release.",
      "Oral suspension: commonly 160 mg per 5 mL.",
      "Suppository and IV forms exist; use product-specific labeling."
    ],
    adultDose: {
      summary: "Common adult oral dosing is 325 to 650 mg every 4 to 6 hours or 1,000 mg every 6 hours as needed. Keep total acetaminophen from all products within the product label limit and never exceed 4,000 mg/day without a prescriber.",
      max: "Many OTC labels cap the specific product at 3,250 mg/day; all-source maximum warning is 4,000 mg/day.",
      notes: [
        "Screen for duplicate acetaminophen in cold/flu, opioid-combination, and prescription products.",
        "Use lower maximums or refer for liver disease, heavy alcohol use, frailty, or chronic use."
      ]
    },
    pediatric: {
      summary: "Use weight first when possible. Common single-dose range is 10 to 15 mg/kg per dose every 4 to 6 hours, with no more than 5 doses in 24 hours. Children under 2 years require prescriber direction on OTC labels.",
      calculator: {
        doseMgKg: 15,
        intervalHours: 6,
        maxDailyMgKg: 75,
        maxDailyMgAbsolute: 3750,
        maxSingleMg: 750,
        concentrationMgPer5Ml: 160,
        minAgeMonths: 24,
        referralAgeText: "Under 2 years: ask a doctor or pediatric prescriber."
      },
      cautions: [
        "Use the supplied oral syringe or dosing cup.",
        "Avoid if the child is already receiving another acetaminophen-containing medicine.",
        "Urgent poison-center contact is needed for suspected overdose, even if symptoms are absent."
      ]
    },
    pregnancy: {
      level: "review",
      summary: "Ask a health professional before use in pregnancy or breastfeeding. If selected, use the lowest effective dose for the shortest practical time and verify the current product label."
    },
    interactions: [
      {
        with: "Warfarin",
        terms: ["warfarin", "coumadin"],
        severity: "moderate",
        note: "Repeated or high-dose use may increase INR/bleeding risk; monitor and coordinate with prescriber."
      },
      {
        with: "Alcohol or liver-toxic medicines",
        terms: ["alcohol", "isoniazid", "rifampin", "carbamazepine", "phenytoin"],
        severity: "moderate",
        note: "Higher hepatic risk; reduce dose or refer when risk factors are present."
      }
    ],
    contraindications: [
      "Known hypersensitivity to acetaminophen.",
      "Severe hepatic impairment or active severe liver disease unless prescriber-directed."
    ],
    counseling: [
      "Check every medicine label for acetaminophen, APAP, paracetamol, or PCM.",
      "Do not exceed the daily maximum.",
      "Seek care for fever lasting more than 3 days, severe sore throat, rash, persistent pain, or overdose concern."
    ],
    redFlags: [
      "Infant younger than 3 months with fever.",
      "Fever with stiff neck, confusion, dehydration, rash, breathing difficulty, or persistent vomiting.",
      "Suspected overdose or accidental double dosing."
    ],
    references: ["DailyMed: Acetaminophen OTC tablet label", "DailyMed: Children's acetaminophen suspension label"]
  },
  {
    id: "ibuprofen",
    name: "Ibuprofen",
    generic: "Ibuprofen",
    category: "Pain and fever",
    directSupply: true,
    supplyStatus: "Direct pharmacist supply in many settings for short-term pain/fever; verify local law and patient risk.",
    tags: ["NSAID", "Analgesic", "Antipyretic", "Pediatric calculator", "Pregnancy caution"],
    uses: [
      "Short-term relief of minor aches and pains.",
      "Fever reduction.",
      "Inflammatory pain such as dental pain, dysmenorrhea, sprain, or minor arthritis symptoms when appropriate."
    ],
    forms: [
      "Tablet/caplet: commonly 200 mg OTC; higher strengths may be prescription.",
      "Oral suspension: commonly 100 mg per 5 mL.",
      "Chewable tablets and drops exist; confirm concentration before dosing."
    ],
    adultDose: {
      summary: "OTC adult dosing commonly uses 200 to 400 mg every 4 to 6 hours as needed. Do not exceed 1,200 mg/day OTC unless directed by a prescriber.",
      max: "Prescription maximums are higher but require prescriber oversight.",
      notes: [
        "Take with food or milk if stomach upset occurs.",
        "Avoid combining multiple NSAIDs."
      ]
    },
    pediatric: {
      summary: "For children 6 months and older, fever dosing is commonly 5 mg/kg if temperature is lower, or 10 mg/kg if higher; pain dosing is often 10 mg/kg every 6 to 8 hours. Maximum daily dose is 40 mg/kg/day.",
      calculator: {
        doseMgKg: 10,
        intervalHours: 8,
        maxDailyMgKg: 40,
        maxDailyMgAbsolute: 2400,
        maxSingleMg: 400,
        concentrationMgPer5Ml: 100,
        minAgeMonths: 6,
        referralAgeText: "Under 6 months: do not supply without prescriber direction."
      },
      cautions: [
        "Avoid in dehydration, persistent vomiting, kidney disease, or history of NSAID allergy.",
        "Use weight-based dose and the device supplied with the product.",
        "Refer if fever persists, child is very unwell, or symptoms suggest serious infection."
      ]
    },
    pregnancy: {
      level: "avoid",
      summary: "Avoid NSAIDs at 20 weeks gestation or later unless specifically advised by a health professional; avoid after 30 weeks because of fetal risks. Ask a health professional before any pregnancy or breastfeeding use."
    },
    interactions: [
      {
        with: "Anticoagulants and antiplatelets",
        terms: ["warfarin", "apixaban", "rivaroxaban", "dabigatran", "clopidogrel", "aspirin"],
        severity: "high",
        note: "Increased bleeding and GI injury risk; refer unless prescriber has planned combination."
      },
      {
        with: "ACE inhibitor/ARB plus diuretic",
        terms: ["lisinopril", "enalapril", "losartan", "valsartan", "furosemide", "hydrochlorothiazide", "diuretic"],
        severity: "moderate",
        note: "Kidney injury risk is higher, especially dehydration or older age."
      },
      {
        with: "Steroids or SSRIs",
        terms: ["prednisone", "dexamethasone", "sertraline", "fluoxetine", "citalopram", "escitalopram"],
        severity: "moderate",
        note: "GI bleeding risk may increase."
      }
    ],
    contraindications: [
      "NSAID allergy, aspirin-sensitive asthma, active GI bleeding or ulcer without medical advice.",
      "Severe kidney disease, severe heart failure, high-risk anticoagulation, or late pregnancy."
    ],
    counseling: [
      "Use the lowest effective dose for the shortest time.",
      "Take with food if dyspepsia occurs.",
      "Stop and seek care for black stool, vomiting blood, chest pain, shortness of breath, facial swelling, or severe rash."
    ],
    redFlags: [
      "Pregnancy at 20 weeks or later.",
      "Dehydrated child, kidney disease, anticoagulant use, ulcer bleeding history.",
      "Severe headache, neck stiffness, chest pain, trauma, or fever in a very young infant."
    ],
    references: ["DailyMed: Ibuprofen suspension label", "FDA: NSAIDs in pregnancy at 20 weeks or later"]
  },
  {
    id: "cetirizine",
    name: "Cetirizine",
    generic: "Cetirizine hydrochloride",
    category: "Allergy",
    directSupply: true,
    supplyStatus: "Direct pharmacist supply in many settings for allergic rhinitis/urticaria symptoms; verify local law.",
    tags: ["Antihistamine", "24 hour", "Sedation caution", "Pediatric calculator"],
    uses: [
      "Temporary relief of hay fever and upper respiratory allergy symptoms.",
      "Runny nose, sneezing, itchy/watery eyes, and itchy nose or throat.",
      "May help uncomplicated hives or itching when no anaphylaxis signs are present."
    ],
    forms: [
      "Tablet: 5 mg or 10 mg.",
      "Chewable tablet and oral solution may be available.",
      "Combination products with decongestants require additional screening."
    ],
    adultDose: {
      summary: "Adults and children 6 years and older: 5 to 10 mg once daily depending on symptom severity. Do not exceed 10 mg in 24 hours unless directed.",
      max: "10 mg/day for typical OTC use.",
      notes: [
        "Older adults and patients with liver or kidney disease should ask a doctor for dose choice.",
        "Drowsiness can occur even though it is less sedating than older antihistamines."
      ]
    },
    pediatric: {
      summary: "Children 2 to under 6 years: 2.5 mg once daily; some labels allow increase to 5 mg/day. Children 6 years and older: 5 to 10 mg once daily. Children under 2 years: ask a doctor.",
      calculator: {
        concentrationMgPer5Ml: 5,
        minAgeMonths: 24,
        referralAgeText: "Children under 2 years: ask a doctor before use.",
        ageBands: [
          {
            label: "2 to under 6 years",
            minAgeMonths: 24,
            maxAgeMonths: 71,
            doseMg: 2.5,
            frequency: "Once daily; may increase to 5 mg/day if needed per product label.",
            maxDailyMg: 5
          },
          {
            label: "6 years and older",
            minAgeMonths: 72,
            maxAgeMonths: null,
            doseMg: 5,
            doseText: "5 to 10 mg once daily depending on symptom severity.",
            frequency: "Once daily.",
            maxDailyMg: 10
          }
        ]
      },
      cautions: [
        "Avoid duplicate antihistamines.",
        "Check school/daytime sedation impact.",
        "Ask a doctor for liver or kidney disease."
      ]
    },
    pregnancy: {
      level: "review",
      summary: "OTC labels advise asking a health professional before use in pregnancy. Some labels state breastfeeding is not recommended; verify product label and patient context."
    },
    interactions: [
      {
        with: "Alcohol, sedatives, tranquilizers",
        terms: ["alcohol", "diazepam", "lorazepam", "alprazolam", "zolpidem", "opioid", "morphine", "codeine", "tramadol"],
        severity: "moderate",
        note: "Additive drowsiness, psychomotor impairment, and fall risk."
      }
    ],
    contraindications: [
      "Allergy to cetirizine, levocetirizine, hydroxyzine, or ingredients."
    ],
    counseling: [
      "Avoid alcohol if drowsy.",
      "Use caution driving or operating machinery until response is known.",
      "Refer for wheezing, facial/tongue swelling, widespread rapidly progressing hives, or suspected anaphylaxis."
    ],
    redFlags: [
      "Breathing difficulty, swelling of lips/tongue/throat, hypotension, or collapse.",
      "Eye pain, purulent discharge, or vision change.",
      "Symptoms linked to a new medicine with fever, rash, or mucosal lesions."
    ],
    references: ["DailyMed: Cetirizine OTC label", "DailyMed: Cetirizine oral solution pediatric directions"]
  },
  {
    id: "loratadine",
    name: "Loratadine",
    generic: "Loratadine",
    category: "Allergy",
    directSupply: true,
    supplyStatus: "Direct pharmacist supply in many settings for allergic rhinitis; verify local law.",
    tags: ["Antihistamine", "Non-drowsy", "24 hour", "Pediatric calculator"],
    uses: [
      "Temporary relief of hay fever and upper respiratory allergy symptoms.",
      "Runny nose, sneezing, itchy/watery eyes, and itchy nose or throat."
    ],
    forms: [
      "Tablet: 10 mg.",
      "Orally disintegrating tablets, chewables, and syrup may be available.",
      "Combination decongestant products require blood pressure and contraindication screening."
    ],
    adultDose: {
      summary: "Adults and children 6 years and older: 10 mg once daily. Do not exceed 10 mg in 24 hours unless directed.",
      max: "10 mg/day for typical OTC use.",
      notes: [
        "Liver or kidney disease: ask a doctor for adjusted interval or dose.",
        "Usually less sedating, but excess dosing may cause drowsiness."
      ]
    },
    pediatric: {
      summary: "Children 2 to under 6 years: 5 mg (5 mL of 5 mg/5 mL solution) once daily. Children 6 years and older: 10 mg once daily. Children under 2 years: ask a doctor.",
      calculator: {
        concentrationMgPer5Ml: 5,
        minAgeMonths: 24,
        referralAgeText: "Children under 2 years: ask a doctor before use.",
        ageBands: [
          {
            label: "2 to under 6 years",
            minAgeMonths: 24,
            maxAgeMonths: 71,
            doseMg: 5,
            frequency: "Once daily.",
            maxDailyMg: 5
          },
          {
            label: "6 years and older",
            minAgeMonths: 72,
            maxAgeMonths: null,
            doseMg: 10,
            frequency: "Once daily.",
            maxDailyMg: 10
          }
        ]
      },
      cautions: [
        "Choose liquid or chewable product only when concentration and age directions are clear.",
        "Ask a doctor for liver or kidney disease."
      ]
    },
    pregnancy: {
      level: "review",
      summary: "Ask a health professional before use in pregnancy or breastfeeding."
    },
    interactions: [
      {
        with: "Strong CYP3A4/CYP2D6 inhibitors",
        terms: ["ketoconazole", "erythromycin", "clarithromycin", "cimetidine"],
        severity: "low",
        note: "May increase loratadine exposure; usually modest but use caution in hepatic impairment."
      }
    ],
    contraindications: [
      "Allergy to loratadine or product ingredients."
    ],
    counseling: [
      "Use once daily; do not double dose for missed doses.",
      "Refer if symptoms persist despite correct use or if infection signs are present."
    ],
    redFlags: [
      "Anaphylaxis signs.",
      "Severe sinus pain, high fever, purulent discharge, or symptoms lasting more than 10 days with worsening."
    ],
    references: ["DailyMed: Loratadine OTC label", "DailyMed: Loratadine oral solution pediatric directions"]
  },
  {
    id: "diphenhydramine",
    name: "Diphenhydramine",
    generic: "Diphenhydramine hydrochloride",
    category: "Allergy",
    directSupply: true,
    supplyStatus: "Direct pharmacist supply in many settings with sedation and anticholinergic screening; verify local law.",
    tags: ["Sedating antihistamine", "Night use", "Fall risk", "Pediatric calculator"],
    uses: [
      "Temporary relief of allergy symptoms such as runny nose, sneezing, itchy/watery eyes, and itchy throat/nose.",
      "Some products are labeled as nighttime sleep aids; avoid using it to sedate a child."
    ],
    forms: [
      "Capsule/tablet: commonly 25 mg or 50 mg.",
      "Liquid and topical products exist; avoid duplicate diphenhydramine across routes unless label-directed."
    ],
    adultDose: {
      summary: "For many allergy capsules: 25 to 50 mg every 4 to 6 hours as needed. Do not exceed label maximum; many labels limit to 6 doses in 24 hours.",
      max: "Product-specific; commonly no more than 300 mg/day for 50 mg six-dose labels.",
      notes: [
        "Avoid routine use in older adults when safer alternatives are suitable.",
        "Marked drowsiness and impaired driving can occur."
      ]
    },
    pediatric: {
      summary: "Do not use to make a child sleepy. Children 6 to under 12 years on pediatric liquid labels: 12.5 to 25 mg every 4 to 6 hours, not more than 150 mg/day. Children under 6 years: consult a doctor.",
      calculator: {
        concentrationMgPer5Ml: 12.5,
        minAgeMonths: 72,
        referralAgeText: "Children under 6 years: consult a doctor before use.",
        ageBands: [
          {
            label: "6 to under 12 years",
            minAgeMonths: 72,
            maxAgeMonths: 143,
            doseMgMin: 12.5,
            doseMgMax: 25,
            doseText: "12.5 to 25 mg per dose.",
            frequency: "Every 4 to 6 hours as needed.",
            maxDailyMg: 150
          },
          {
            label: "12 years and older",
            minAgeMonths: 144,
            maxAgeMonths: null,
            doseMgMin: 25,
            doseMgMax: 50,
            doseText: "25 to 50 mg per dose.",
            frequency: "Every 4 to 6 hours as needed.",
            maxDailyMg: 300
          }
        ]
      },
      cautions: [
        "Excitability may occur in children.",
        "Avoid with other sedating antihistamines or cough/cold combinations.",
        "Do not use to make a child sleepy."
      ]
    },
    pregnancy: {
      level: "review",
      summary: "Ask a health professional before use in pregnancy or breastfeeding."
    },
    interactions: [
      {
        with: "Alcohol, sedatives, opioids, sleep medicines",
        terms: ["alcohol", "benzodiazepine", "diazepam", "lorazepam", "alprazolam", "zolpidem", "opioid", "morphine", "codeine", "tramadol", "oxycodone"],
        severity: "high",
        note: "Additive CNS depression, impaired driving, respiratory risk, falls, and confusion."
      },
      {
        with: "Anticholinergic medicines",
        terms: ["oxybutynin", "amitriptyline", "nortriptyline", "benztropine", "cyclobenzaprine"],
        severity: "moderate",
        note: "Additive dry mouth, urinary retention, constipation, blurred vision, and delirium risk."
      }
    ],
    contraindications: [
      "Use with another diphenhydramine product.",
      "Use to sedate a child.",
      "Caution or referral for glaucoma, urinary retention/prostate enlargement, chronic lung disease, older age, or high fall risk."
    ],
    counseling: [
      "Do not drive, drink alcohol, or combine with sedatives.",
      "May cause dry mouth, constipation, blurred vision, urinary retention, or next-day impairment.",
      "Choose a less sedating antihistamine for daytime allergy symptoms when appropriate."
    ],
    redFlags: [
      "Anaphylaxis signs need emergency care, not oral antihistamine alone.",
      "Confusion, severe drowsiness, palpitations, urinary retention, or overdose."
    ],
    references: ["DailyMed: Diphenhydramine OTC label", "DailyMed: Diphenhydramine liquid pediatric directions"]
  },
  {
    id: "omeprazole",
    name: "Omeprazole OTC",
    generic: "Omeprazole delayed-release",
    category: "Gastrointestinal",
    directSupply: true,
    supplyStatus: "Direct pharmacist supply in many settings for frequent heartburn in adults; verify local law and red flags.",
    tags: ["PPI", "Heartburn", "14 day course"],
    uses: [
      "Frequent heartburn occurring 2 or more days per week.",
      "Not for immediate relief of occasional heartburn."
    ],
    forms: [
      "Delayed-release tablet: commonly 20 mg OTC.",
      "Prescription capsules, packets, and higher/different regimens exist for diagnosed conditions."
    ],
    adultDose: {
      summary: "Adults 18 years and older: 20 mg once daily before eating in the morning for 14 days. Do not use more than 14 days or more often than every 4 months unless directed.",
      max: "One 20 mg OTC tablet daily during a 14-day course.",
      notes: [
        "Full effect may take 1 to 4 days.",
        "Swallow delayed-release tablets whole unless the product label says otherwise."
      ]
    },
    pediatric: {
      summary: "Children under 18 years with heartburn should be assessed by a doctor; OTC heartburn in children may signal another condition.",
      calculator: null,
      cautions: [
        "Do not manage persistent pediatric reflux symptoms as OTC self-care without clinical evaluation."
      ]
    },
    pregnancy: {
      level: "review",
      summary: "Ask a health professional before use in pregnancy or breastfeeding."
    },
    interactions: [
      {
        with: "Clopidogrel",
        terms: ["clopidogrel", "plavix"],
        severity: "high",
        note: "Omeprazole can reduce clopidogrel activation; refer to prescriber for acid-suppression choice."
      },
      {
        with: "Warfarin or narrow-index medicines",
        terms: ["warfarin", "phenytoin", "diazepam", "digoxin", "tacrolimus"],
        severity: "moderate",
        note: "May alter exposure or monitoring needs."
      },
      {
        with: "pH-dependent absorption medicines",
        terms: ["ketoconazole", "itraconazole", "erlotinib", "iron"],
        severity: "moderate",
        note: "Reduced absorption is possible when gastric acidity is suppressed."
      }
    ],
    contraindications: [
      "Allergy to omeprazole or other proton-pump inhibitors.",
      "Alarm symptoms such as trouble swallowing, vomiting blood, black stools, unexplained weight loss, or chest pain."
    ],
    counseling: [
      "Take before food in the morning every day for the course.",
      "Do not use as immediate rescue for occasional heartburn.",
      "Lifestyle measures can reduce recurrence: avoid trigger meals, late meals, smoking, and excess alcohol."
    ],
    redFlags: [
      "Heartburn with sweating, chest pain, shoulder/jaw pain, shortness of breath, or dizziness.",
      "Trouble swallowing, vomiting blood, black stools, unexplained weight loss.",
      "Symptoms lasting more than 14 days or returning before 4 months."
    ],
    references: ["FDA: Prilosec OTC omeprazole information"]
  },
  {
    id: "loperamide",
    name: "Loperamide",
    generic: "Loperamide hydrochloride",
    category: "Gastrointestinal",
    directSupply: true,
    supplyStatus: "Direct pharmacist supply in many settings for short-term non-bloody diarrhea; verify local law and red flags.",
    tags: ["Antidiarrheal", "Traveler diarrhea", "Heart warning"],
    uses: [
      "Control of diarrhea symptoms, including travelers' diarrhea.",
      "Use with oral fluids to prevent dehydration."
    ],
    forms: [
      "Caplet/tablet: 2 mg.",
      "Oral solution forms exist; dosing device and concentration must match the product."
    ],
    adultDose: {
      summary: "Adults and children 12 years and older on many OTC labels: 4 mg after the first loose stool, then 2 mg after each subsequent loose stool. Do not exceed 8 mg/day OTC.",
      max: "FDA lists adult maximum approved daily dose as 8 mg/day OTC and 16 mg/day prescription.",
      notes: [
        "Stop and refer if diarrhea lasts more than 2 days, symptoms worsen, or abdominal swelling occurs.",
        "Hydration is the priority."
      ]
    },
    pediatric: {
      summary: "OTC tablet labels dose by weight/age for 6 to 11 years and say not to use under 2 years. Many cases in young children require medical advice; prioritize ORS and referral for dehydration risk.",
      calculator: null,
      cautions: [
        "Children under 2 years: do not use.",
        "Children 2 to 5 years: ask a doctor on many labels.",
        "Avoid in bloody diarrhea, fever, mucus in stool, suspected bacterial dysentery, or C. difficile."
      ]
    },
    pregnancy: {
      level: "review",
      summary: "Ask a health professional before use in pregnancy or breastfeeding."
    },
    interactions: [
      {
        with: "CYP/P-gp inhibitors or QT-risk medicines",
        terms: ["clarithromycin", "erythromycin", "ketoconazole", "itraconazole", "ritonavir", "quinidine", "amiodarone", "sotalol"],
        severity: "high",
        note: "Can increase loperamide exposure or arrhythmia risk; refer when clinically relevant."
      }
    ],
    contraindications: [
      "Bloody or black stool, fever, mucus in stool, abdominal swelling, abnormal heart rhythm history, or severe liver disease without medical advice.",
      "Use above labeled dose."
    ],
    counseling: [
      "Drink clear fluids or ORS.",
      "Do not exceed the dose on the label.",
      "Stop and seek care if diarrhea lasts more than 2 days or dehydration signs appear."
    ],
    redFlags: [
      "Blood or pus in stool, black stool, high fever, severe abdominal pain, dehydration.",
      "Infant or frail older adult with diarrhea.",
      "Recent antibiotic use or suspected C. difficile."
    ],
    references: ["DailyMed: Loperamide OTC label", "FDA: Loperamide heart risk information"]
  },
  {
    id: "ors",
    name: "Oral Rehydration Salts",
    generic: "WHO oral rehydration salts / ORS",
    category: "Gastrointestinal",
    directSupply: true,
    supplyStatus: "Direct pharmacist supply; verify preparation instructions and dehydration severity.",
    tags: ["Hydration", "Children", "Pregnancy compatible"],
    uses: [
      "Prevention and treatment of dehydration from acute diarrhea, vomiting, or cholera when oral rehydration is appropriate.",
      "First-line supportive care for many uncomplicated diarrhea cases."
    ],
    forms: [
      "Powder sachet intended for dilution in a specified volume, commonly 1 liter of clean water.",
      "Ready-to-drink oral rehydration solution."
    ],
    adultDose: {
      summary: "For prevention of dehydration: adults and children over 10 years commonly use 200 to 400 mL after each loose stool, guided by thirst and clinical status.",
      max: "No fixed maximum for plan A; reassess hydration status and refer severe dehydration.",
      notes: [
        "Prepared ORS should match the sachet's water volume exactly.",
        "Use within the product's recommended time after mixing, commonly within 24 hours."
      ]
    },
    pediatric: {
      summary: "Plan A prevention: under 24 months 50 to 100 mL after each loose stool; 2 to 10 years 100 to 200 mL after each loose stool. Moderate dehydration needs a weight/age-based plan and reassessment.",
      calculator: {
        doseMgKg: null,
        intervalHours: null,
        maxDailyMgKg: null,
        maxDailyMgAbsolute: null,
        maxSingleMg: null,
        concentrationMgPer5Ml: null,
        minAgeMonths: 0,
        referralAgeText: "Any infant with dehydration signs needs urgent clinical assessment.",
        ors: true
      },
      cautions: [
        "If vomiting occurs, pause briefly and restart with small frequent sips.",
        "Do not mix with less water to make it stronger.",
        "Severe dehydration requires urgent care."
      ]
    },
    pregnancy: {
      level: "compatible",
      summary: "ORS has no pregnancy or breastfeeding contraindication in the MSF guideline; assess the cause and severity of fluid loss."
    },
    interactions: [],
    contraindications: [
      "Severe dehydration, altered consciousness, shock, or inability to drink safely requires urgent referral.",
      "Do not use incorrectly mixed concentrated solution."
    ],
    counseling: [
      "Mix the full sachet with the exact labeled volume of safe water.",
      "Continue feeding or breastfeeding when appropriate.",
      "Avoid high-sugar drinks for children with diarrhea."
    ],
    redFlags: [
      "No urine, lethargy, sunken eyes, very dry mouth, blood in stool, persistent vomiting, severe pain, or high fever.",
      "Diarrhea more than 24 hours in a young child or more than 2 days in an adult."
    ],
    references: ["MSF: Oral rehydration salts", "MedlinePlus: Diarrhea"]
  },
  {
    id: "hydrocortisone",
    name: "Hydrocortisone 1% Cream",
    generic: "Hydrocortisone topical 1%",
    category: "Dermatology",
    directSupply: true,
    supplyStatus: "Direct pharmacist supply in many settings for minor inflammatory itch/rash; verify local law.",
    tags: ["Topical steroid", "Anti-itch", "Short course"],
    uses: [
      "Temporary relief of itching with minor skin irritation, inflammation, and rashes.",
      "Examples include eczema flares, insect bites, poison ivy/oak/sumac, soaps, detergents, cosmetics, jewelry, seborrheic dermatitis, psoriasis, and external anal/genital itch when label-appropriate."
    ],
    forms: [
      "Cream, ointment, lotion: commonly 0.5% or 1% OTC.",
      "Higher-potency topical steroids are prescription or protocol-dependent."
    ],
    adultDose: {
      summary: "Apply a thin layer to the affected area up to 3 to 4 times daily, depending on product label. Use for short duration and reassess if not improving.",
      max: "Do not use more often or longer than directed; many labels advise medical review if symptoms last more than 7 days or recur quickly.",
      notes: [
        "Avoid eyes and large areas unless clinician-directed.",
        "Do not use on infected, open, or undiagnosed rash without assessment."
      ]
    },
    pediatric: {
      summary: "Adults and children 2 years and older: apply to affected area not more than 3 to 4 times daily on many labels. Under 2 years: do not use unless directed by a doctor.",
      calculator: null,
      cautions: [
        "Avoid diaper rash unless doctor-directed.",
        "Use the smallest effective amount; children absorb proportionally more through skin."
      ]
    },
    pregnancy: {
      level: "review",
      summary: "Ask a health professional before use in pregnancy or breastfeeding, especially for large areas, prolonged use, occlusion, or breast application."
    },
    interactions: [],
    contraindications: [
      "Fungal, bacterial, viral, or parasitic rash unless appropriate anti-infective plan exists.",
      "Eye use, diaper rash without medical advice, or allergy to product ingredients."
    ],
    counseling: [
      "Apply thinly and wash hands after use unless treating hands.",
      "Avoid occlusive dressings unless directed.",
      "Stop and refer if rash worsens, spreads, becomes painful, drains pus, or does not improve."
    ],
    redFlags: [
      "Facial swelling, rapidly spreading cellulitis, fever, severe pain, eye involvement.",
      "Rash in infant, immunocompromised patient, pregnancy with extensive rash, or suspected shingles."
    ],
    references: ["DailyMed: Hydrocortisone 1% cream label"]
  },
  {
    id: "clotrimazole",
    name: "Clotrimazole 1% Cream",
    generic: "Clotrimazole topical 1%",
    category: "Dermatology",
    directSupply: true,
    supplyStatus: "Direct pharmacist supply in many settings for typical superficial fungal infection; verify local law.",
    tags: ["Antifungal", "Athlete foot", "Ringworm"],
    uses: [
      "Treatment of most athlete's foot, jock itch, and ringworm.",
      "Relief of itching, burning, cracking, scaling, and discomfort linked to these fungal infections."
    ],
    forms: [
      "Topical cream 1%.",
      "Vaginal clotrimazole products have different labeling and triage requirements."
    ],
    adultDose: {
      summary: "Apply to affected area as product directs, commonly twice daily. Continue for the full labeled duration; athlete's foot and ringworm often require up to 4 weeks, jock itch up to 2 weeks.",
      max: "External use only; avoid eyes.",
      notes: [
        "Keep area clean and dry.",
        "Treat footwear/socks and hygiene contributors for tinea pedis."
      ]
    },
    pediatric: {
      summary: "Do not use on children under 2 years unless directed by a doctor.",
      calculator: null,
      cautions: [
        "Refer if infection is widespread, recurrent, painful, or involves scalp/nails."
      ]
    },
    pregnancy: {
      level: "review",
      summary: "Ask a health professional before pregnancy or breastfeeding use, especially for vaginal symptoms or application near breast."
    },
    interactions: [],
    contraindications: [
      "Do not use in eyes.",
      "Do not self-treat children under 2 years."
    ],
    counseling: [
      "Continue treatment for the recommended duration even if symptoms improve early.",
      "Stop and refer if irritation occurs or no improvement by the label time frame.",
      "For vaginal symptoms, first episode, pregnancy, pelvic pain, fever, foul discharge, or recurrent infections require medical evaluation."
    ],
    redFlags: [
      "Diabetic foot infection, cellulitis, ulcers, nail/scalp involvement, immunocompromised patient.",
      "No improvement after 2 to 4 weeks depending on site."
    ],
    references: ["DailyMed: Clotrimazole 1% cream label"]
  },
  {
    id: "calcium-carbonate",
    name: "Calcium Carbonate Antacid",
    generic: "Calcium carbonate",
    category: "Gastrointestinal",
    directSupply: true,
    supplyStatus: "Direct pharmacist supply in many settings for occasional heartburn/acid indigestion; verify local law.",
    tags: ["Antacid", "Heartburn", "Pregnancy review"],
    uses: [
      "Relief of heartburn, acid indigestion, sour stomach, and upset stomach associated with these symptoms.",
      "Occasional symptoms without alarm features."
    ],
    forms: [
      "Chewable tablets: commonly 500 mg, 750 mg, or 1000 mg calcium carbonate.",
      "Liquid antacid combinations may contain magnesium or aluminum and have different cautions."
    ],
    adultDose: {
      summary: "Chew 2 to 3 tablets as symptoms occur for many 1000 mg products, or follow the exact product label. Do not exceed the labeled 24-hour maximum.",
      max: "Product-specific. Some 1000 mg labels limit to 7 tablets/24 hours, or 5 tablets/24 hours if pregnant.",
      notes: [
        "Chew or crush completely before swallowing.",
        "Do not use maximum dosage for more than 2 weeks unless directed."
      ]
    },
    pediatric: {
      summary: "Many antacid labels are for adults and children 12 years and older; children under 12 should consult a doctor.",
      calculator: null,
      cautions: [
        "Persistent pediatric abdominal pain, vomiting, or reflux needs assessment."
      ]
    },
    pregnancy: {
      level: "review",
      summary: "Many labels include a lower maximum during pregnancy and advise health professional review. Avoid excessive total calcium intake and separate from iron when relevant."
    },
    interactions: [
      {
        with: "Prescription medicines affected by antacids",
        terms: ["levothyroxine", "tetracycline", "doxycycline", "ciprofloxacin", "levofloxacin", "iron", "bisphosphonate", "alendronate"],
        severity: "moderate",
        note: "Calcium can bind or reduce absorption; separate dosing and verify drug-specific instructions."
      }
    ],
    contraindications: [
      "History of kidney stones or kidney disease without medical advice.",
      "Hypercalcemia or use beyond label maximum."
    ],
    counseling: [
      "Separate from interacting medicines as directed.",
      "Refer if symptoms persist more than 2 weeks or require frequent antacid use.",
      "Avoid excessive use with calcium supplements unless total intake is checked."
    ],
    redFlags: [
      "Chest pain, shortness of breath, sweating, jaw/arm pain, vomiting blood, black stools.",
      "Unexplained weight loss, trouble swallowing, persistent vomiting, severe abdominal pain."
    ],
    references: ["DailyMed: Calcium carbonate antacid label"]
  },
  {
    id: "naproxen",
    name: "Naproxen Sodium",
    generic: "Naproxen sodium 220 mg",
    category: "Pain and fever",
    directSupply: true,
    supplyStatus: "Direct pharmacist supply in many settings for short-term pain/fever in adults and children 12 years and older; verify local law and NSAID risk.",
    tags: ["NSAID", "12 hour", "Pregnancy caution"],
    uses: [
      "Temporary relief of minor aches and pains such as arthritis pain, muscular aches, backache, menstrual cramps, headache, toothache, and common-cold pain.",
      "Temporary fever reduction."
    ],
    forms: [
      "Tablet/caplet: commonly naproxen sodium 220 mg, equivalent to naproxen 200 mg.",
      "Prescription strengths and indications require prescriber oversight."
    ],
    adultDose: {
      summary: "Adults and children 12 years and older: 1 caplet every 8 to 12 hours while symptoms last. For the first dose, 2 caplets may be taken within the first hour on many OTC labels.",
      max: "Do not exceed the product label maximum, commonly 2 caplets in any 8 to 12 hours and 3 caplets in 24 hours.",
      notes: [
        "Use the smallest effective dose for the shortest time.",
        "Drink a full glass of water with each dose."
      ]
    },
    pediatric: {
      summary: "OTC naproxen sodium tablets are generally labeled for children 12 years and older. Children under 12 years: ask a doctor.",
      calculator: null,
      cautions: [
        "Avoid in dehydration, kidney disease, NSAID allergy, or active GI bleeding risk.",
        "Do not combine with ibuprofen, aspirin analgesic doses, or other NSAIDs unless prescriber-directed."
      ]
    },
    pregnancy: {
      level: "avoid",
      summary: "Ask a health professional before use in pregnancy or breastfeeding. Avoid NSAIDs at 20 weeks or later unless specifically directed by a doctor."
    },
    interactions: [
      {
        with: "Anticoagulants and antiplatelets",
        terms: ["warfarin", "apixaban", "rivaroxaban", "dabigatran", "clopidogrel", "aspirin"],
        severity: "high",
        note: "Higher bleeding and GI injury risk; refer unless the combination is prescriber-planned."
      },
      {
        with: "ACE inhibitor/ARB plus diuretic",
        terms: ["lisinopril", "enalapril", "losartan", "valsartan", "furosemide", "hydrochlorothiazide", "diuretic"],
        severity: "moderate",
        note: "Kidney injury risk is higher, especially with dehydration or older age."
      },
      {
        with: "Steroids or SSRIs",
        terms: ["prednisone", "dexamethasone", "sertraline", "fluoxetine", "citalopram", "escitalopram"],
        severity: "moderate",
        note: "GI bleeding risk may increase."
      }
    ],
    contraindications: [
      "Aspirin/NSAID allergy or asthma triggered by NSAIDs.",
      "Active stomach bleeding, ulcer disease without medical advice, severe kidney disease, severe heart failure, or late pregnancy."
    ],
    counseling: [
      "Avoid duplicate NSAIDs.",
      "Stop and seek care for black stool, vomiting blood, chest pain, shortness of breath, weakness on one side, slurred speech, swelling, or severe rash.",
      "Refer if pain lasts more than 10 days or fever lasts more than 3 days."
    ],
    redFlags: [
      "Pregnancy at 20 weeks or later.",
      "Anticoagulant use, ulcer bleeding history, kidney disease, uncontrolled blood pressure, or severe cardiovascular disease.",
      "Severe pain, neurologic symptoms, or fever with serious infection signs."
    ],
    references: ["DailyMed: Naproxen sodium OTC label", "FDA: NSAIDs in pregnancy at 20 weeks or later"]
  },
  {
    id: "aspirin",
    name: "Aspirin",
    generic: "Acetylsalicylic acid",
    category: "Pain and fever",
    directSupply: true,
    supplyStatus: "Direct pharmacist supply in many settings for adult pain/fever after careful bleeding, allergy, age, and pregnancy screening; verify local law.",
    tags: ["NSAID", "Antiplatelet", "Reye warning"],
    uses: [
      "Temporary relief of minor aches and pains such as headache, muscle pain, toothache, menstrual pain, common-cold pain, and minor arthritis pain.",
      "Temporary fever reduction."
    ],
    forms: [
      "Immediate-release tablet: commonly 325 mg.",
      "Enteric-coated and low-dose antiplatelet products exist; do not start cardioprotective aspirin without clinician direction."
    ],
    adultDose: {
      summary: "For adult pain/fever, many 325 mg labels use 1 to 2 tablets every 4 hours while symptoms last, with product-specific maximums.",
      max: "Follow the product label exactly; avoid chronic or high-dose use without prescriber oversight.",
      notes: [
        "Use with food or water if stomach upset occurs.",
        "Aspirin for heart attack/stroke prevention is a separate clinical decision."
      ]
    },
    pediatric: {
      summary: "Children and teenagers with or recovering from chickenpox or flu-like symptoms should not use aspirin because of Reye syndrome risk. Pediatric use requires clinician direction.",
      calculator: null,
      cautions: [
        "Do not supply for viral illness in children or teenagers.",
        "Use acetaminophen or ibuprofen only when age and clinical status are appropriate."
      ]
    },
    pregnancy: {
      level: "avoid",
      summary: "Ask a health professional before use in pregnancy or breastfeeding. NSAID warnings apply; aspirin also has bleeding and delivery-related concerns unless specifically prescribed."
    },
    interactions: [
      {
        with: "Anticoagulants and antiplatelets",
        terms: ["warfarin", "apixaban", "rivaroxaban", "dabigatran", "clopidogrel", "heparin"],
        severity: "high",
        note: "Bleeding risk can be clinically important; refer unless prescriber-directed."
      },
      {
        with: "Other NSAIDs",
        terms: ["ibuprofen", "naproxen", "diclofenac", "ketorolac"],
        severity: "moderate",
        note: "Higher GI bleeding and kidney risk; ibuprofen may also interfere with aspirin antiplatelet effect."
      },
      {
        with: "Methotrexate or valproate",
        terms: ["methotrexate", "valproate", "valproic acid"],
        severity: "moderate",
        note: "Potential toxicity or protein-binding concerns; refer for clinical review."
      }
    ],
    contraindications: [
      "Aspirin/NSAID allergy, aspirin-sensitive asthma, active bleeding, bleeding disorder, active ulcer disease without medical advice.",
      "Children or teenagers with chickenpox or flu-like symptoms."
    ],
    counseling: [
      "Avoid alcohol excess because stomach bleeding risk rises.",
      "Stop before surgery or dental procedures only if the prescriber advises; do not stop prescribed antiplatelet aspirin casually.",
      "Seek care for ringing ears, severe stomach pain, black stool, vomiting blood, or allergic reaction."
    ],
    redFlags: [
      "Child or teenager with viral symptoms.",
      "Anticoagulant use, history of GI bleeding, pregnancy, severe kidney disease, or uncontrolled asthma.",
      "Chest pain, stroke symptoms, severe headache, or trauma."
    ],
    references: ["DailyMed: Aspirin OTC label", "FDA: NSAIDs in pregnancy at 20 weeks or later"]
  },
  {
    id: "famotidine",
    name: "Famotidine",
    generic: "Famotidine 10 mg / 20 mg",
    category: "Gastrointestinal",
    directSupply: true,
    supplyStatus: "Direct pharmacist supply in many settings for heartburn relief/prevention in adults and children 12 years and older; verify local law and alarm symptoms.",
    tags: ["H2 blocker", "Heartburn", "Fast relief"],
    uses: [
      "Relieves heartburn associated with acid indigestion and sour stomach.",
      "Prevents meal-triggered heartburn when taken before food or drink that causes symptoms."
    ],
    forms: [
      "Tablet: commonly 10 mg and 20 mg OTC.",
      "Prescription forms and higher regimens are used for diagnosed acid-related disease."
    ],
    adultDose: {
      summary: "Adults and children 12 years and older: 10 mg or 20 mg with water to relieve symptoms, or 15 to 60 minutes before food/drink that causes heartburn. Follow product-specific maximums.",
      max: "Many OTC labels limit to 2 tablets in 24 hours and no more than 14 days unless directed.",
      notes: [
        "Do not use with other acid reducers unless prescriber-directed.",
        "Kidney disease requires medical advice."
      ]
    },
    pediatric: {
      summary: "OTC heartburn labels generally cover children 12 years and older. Children under 12 years: ask a doctor.",
      calculator: null,
      cautions: [
        "Persistent pediatric abdominal pain, reflux, vomiting, or poor growth requires medical review."
      ]
    },
    pregnancy: {
      level: "review",
      summary: "Ask a health professional before use in pregnancy or breastfeeding."
    },
    interactions: [
      {
        with: "Prescription medicines affected by acid reducers",
        terms: ["atazanavir", "rilpivirine", "ketoconazole", "itraconazole", "erlotinib", "dasatinib"],
        severity: "moderate",
        note: "Reduced absorption or loss of effect is possible for pH-dependent medicines; refer."
      }
    ],
    contraindications: [
      "Allergy to famotidine or other acid reducers.",
      "Trouble swallowing, vomiting blood, black/bloody stools, unexplained weight loss, or chest-pain symptoms."
    ],
    counseling: [
      "For prevention, take before the trigger meal or drink.",
      "Refer if heartburn continues, worsens, or requires use beyond 14 days.",
      "Emergency symptoms can mimic heartburn; screen chest pain carefully."
    ],
    redFlags: [
      "Chest pain with sweating, shortness of breath, dizziness, arm/neck/shoulder pain.",
      "Trouble swallowing, vomiting blood, black stools, unexplained weight loss.",
      "Heartburn over 3 months, frequent wheezing with heartburn, or kidney disease."
    ],
    references: ["DailyMed: Famotidine OTC label"]
  },
  {
    id: "simethicone",
    name: "Simethicone",
    generic: "Simethicone 80 mg / 125 mg",
    category: "Gastrointestinal",
    directSupply: true,
    supplyStatus: "Direct pharmacist supply in many settings for uncomplicated gas/bloating; verify local law and abdominal red flags.",
    tags: ["Antigas", "Bloating", "Low interaction", "Pediatric calculator"],
    uses: [
      "Relief of pressure, bloating, fullness, and discomfort commonly referred to as gas."
    ],
    forms: [
      "Chewable tablets: commonly 80 mg or 125 mg.",
      "Drops and softgels may be available; dose is product-specific."
    ],
    adultDose: {
      summary: "Adults and children 12 years and older: commonly 1 to 2 chewable tablets as needed after meals and at bedtime.",
      max: "Follow product label; many 125 mg products limit to 4 chewable tablets in 24 hours unless directed.",
      notes: [
        "Chew or crush chewable tablets completely before swallowing."
      ]
    },
    pediatric: {
      summary: "Infant gas drops labeled 20 mg/0.3 mL: infants under 2 years/under 24 lb use 0.3 mL; children 2 years and older/24 lb and over use 0.6 mL. Do not exceed 12 doses/day.",
      calculator: {
        minAgeMonths: 0,
        referralAgeText: "Use infant-specific product directions and refer if symptoms suggest serious abdominal illness.",
        noLiquidVolumeText: "Use the enclosed dropper or syringe from the infant drops product.",
        ageBands: [
          {
            label: "Infants under 2 years / under 24 lb",
            minAgeMonths: 0,
            maxAgeMonths: 23,
            doseMg: 20,
            fixedVolumeMl: 0.3,
            frequency: "After meals and at bedtime as needed.",
            maxDailyDoses: 12
          },
          {
            label: "Children 2 years and older / 24 lb and over",
            minAgeMonths: 24,
            maxAgeMonths: null,
            doseMg: 40,
            fixedVolumeMl: 0.6,
            frequency: "After meals and at bedtime as needed.",
            maxDailyDoses: 12
          }
        ]
      },
      cautions: [
        "Do not use gas symptoms to mask severe abdominal pain or obstruction symptoms.",
        "Use the product's enclosed dropper or syringe; do not exceed the label maximum."
      ]
    },
    pregnancy: {
      level: "review",
      summary: "Some labels advise asking a health professional before pregnancy or breastfeeding use; verify the exact product label."
    },
    interactions: [],
    contraindications: [
      "Suspected bowel obstruction, severe abdominal pain, persistent vomiting, or abdominal distension with inability to pass stool/gas requires referral."
    ],
    counseling: [
      "Use after meals and at bedtime when symptoms occur.",
      "Review diet triggers, swallowing air, carbonated drinks, and constipation.",
      "Refer persistent, severe, or unexplained symptoms."
    ],
    redFlags: [
      "Severe or localized abdominal pain, rigid abdomen, fever, persistent vomiting, black/bloody stool.",
      "New bloating with weight loss, anemia symptoms, pregnancy with severe abdominal pain, or inability to pass stool/gas."
    ],
    references: ["DailyMed: Simethicone chewable label", "DailyMed: Simethicone infant gas relief drops label"]
  },
  {
    id: "dimenhydrinate",
    name: "Dimenhydrinate",
    generic: "Dimenhydrinate",
    category: "Gastrointestinal",
    directSupply: true,
    supplyStatus: "Direct pharmacist supply in many settings for motion sickness prevention/treatment; verify local law and sedation risk.",
    tags: ["Antiemetic", "Motion sickness", "Sedation caution", "Pediatric calculator"],
    uses: [
      "Prevention and treatment of nausea, vomiting, and dizziness associated with motion sickness.",
      "Short-term travel-related symptoms when serious causes of vomiting or dizziness are not suspected."
    ],
    forms: [
      "Chewable tablet: commonly 50 mg per tablet for many adult products.",
      "Children's chewable products may use different strengths; always verify exact label before calculating tablet fractions."
    ],
    adultDose: {
      summary: "Adults and children 12 years and older: many chewable labels use 1 to 2 tablets 1/2 to 1 hour before travel, then every 4 to 6 hours as needed.",
      max: "Do not exceed the product label; many 50 mg chewable labels limit to 8 tablets in 24 hours.",
      notes: [
        "May cause marked drowsiness.",
        "Avoid alcohol and other sedatives."
      ]
    },
    pediatric: {
      summary: "Children 2 to under 6 years: 1/2 tablet every 6 to 8 hours, max 1.5 tablets/day on many 50 mg chewable labels. Children 6 to under 12 years: 1/2 to 1 tablet every 6 to 8 hours, max 3 tablets/day.",
      calculator: {
        minAgeMonths: 24,
        referralAgeText: "Children under 2 years: do not use unless directed by a doctor.",
        noLiquidVolumeText: "Not an oral-liquid calculation; verify tablet strength and split only if the product is suitable.",
        ageBands: [
          {
            label: "2 to under 6 years",
            minAgeMonths: 24,
            maxAgeMonths: 71,
            doseMg: 25,
            doseText: "25 mg (1/2 of a 50 mg chewable tablet).",
            frequency: "Every 6 to 8 hours as needed.",
            maxDailyMg: 75
          },
          {
            label: "6 to under 12 years",
            minAgeMonths: 72,
            maxAgeMonths: 143,
            doseMgMin: 25,
            doseMgMax: 50,
            doseText: "25 to 50 mg (1/2 to 1 of a 50 mg chewable tablet).",
            frequency: "Every 6 to 8 hours as needed.",
            maxDailyMg: 150
          },
          {
            label: "12 years and older",
            minAgeMonths: 144,
            maxAgeMonths: null,
            doseMgMin: 50,
            doseMgMax: 100,
            doseText: "50 to 100 mg (1 to 2 of a 50 mg chewable tablet).",
            frequency: "Every 4 to 6 hours as needed.",
            maxDailyMg: 400
          }
        ]
      },
      cautions: [
        "Do not use for children under 2 years unless directed by a doctor.",
        "Sedation, paradoxical excitation, blurred vision, dry mouth, and impaired coordination can occur.",
        "Avoid with alcohol, sedatives, and other antihistamines."
      ]
    },
    pregnancy: {
      level: "review",
      summary: "Ask a health professional before use in pregnancy or breastfeeding."
    },
    interactions: [
      {
        with: "Alcohol, sedatives, opioids, sleep medicines",
        terms: ["alcohol", "benzodiazepine", "diazepam", "lorazepam", "alprazolam", "zolpidem", "opioid", "morphine", "codeine", "tramadol", "oxycodone"],
        severity: "high",
        note: "Additive drowsiness, impaired coordination, falls, and respiratory/CNS depression risk."
      },
      {
        with: "Anticholinergic medicines",
        terms: ["oxybutynin", "amitriptyline", "nortriptyline", "benztropine", "cyclobenzaprine", "diphenhydramine"],
        severity: "moderate",
        note: "Additive dry mouth, urinary retention, constipation, blurred vision, confusion, and overheating risk."
      }
    ],
    contraindications: [
      "Do not use for children under 2 years unless directed by a doctor.",
      "Caution or referral for glaucoma, urinary retention/prostate enlargement, chronic lung disease, older age, high fall risk, or use of sedatives."
    ],
    counseling: [
      "For motion sickness prevention, take the first dose 1/2 to 1 hour before travel.",
      "Avoid alcohol and driving or hazardous tasks if drowsy.",
      "Use the exact product strength on the label; children's products may differ."
    ],
    redFlags: [
      "Vomiting with severe headache, stiff neck, confusion, dehydration, blood, severe abdominal pain, fever, head injury, or pregnancy.",
      "Dizziness with chest pain, fainting, neurologic symptoms, severe weakness, or new hearing loss.",
      "Overdose, severe drowsiness, hallucinations, agitation, seizure, or abnormal heart symptoms."
    ],
    references: ["DailyMed: Dimenhydrinate chewable label"]
  },
  {
    id: "polyethylene-glycol",
    name: "Polyethylene Glycol 3350",
    generic: "PEG 3350 powder",
    category: "Gastrointestinal",
    directSupply: true,
    supplyStatus: "Direct pharmacist supply in many settings for occasional constipation in adults 17 years and older; verify local law and red flags.",
    tags: ["Osmotic laxative", "Constipation", "1 to 3 days"],
    uses: [
      "Relief of occasional constipation.",
      "Generally produces a bowel movement in 1 to 3 days."
    ],
    forms: [
      "Powder for solution: 17 g dose in cap or packet.",
      "Must be dissolved in a beverage before use."
    ],
    adultDose: {
      summary: "Adults and children 17 years and older: 17 g once daily, dissolved in 4 to 8 ounces of beverage, then drink.",
      max: "Do not take more than directed or use longer than 1 week unless advised by a doctor.",
      notes: [
        "Avoid in kidney disease unless supervised by a doctor.",
        "Loose, watery, or more frequent stools can occur."
      ]
    },
    pediatric: {
      summary: "Children 16 years and under: ask a doctor. Pediatric constipation dosing is clinician-directed, not OTC self-selection from this label.",
      calculator: null,
      cautions: [
        "Refer children with severe pain, vomiting, distension, blood in stool, poor growth, or chronic constipation."
      ]
    },
    pregnancy: {
      level: "review",
      summary: "Ask a health professional before use in pregnancy or breastfeeding."
    },
    interactions: [
      {
        with: "Prescription medicines",
        terms: ["prescription", "digoxin", "antiepileptic", "warfarin"],
        severity: "low",
        note: "Label advises asking a doctor or pharmacist if taking prescription drugs; diarrhea can affect absorption or hydration status."
      }
    ],
    contraindications: [
      "Allergy to polyethylene glycol.",
      "Kidney disease unless doctor-supervised.",
      "Nausea, vomiting, abdominal pain, sudden bowel habit change lasting more than 2 weeks, or IBS without medical advice."
    ],
    counseling: [
      "Dissolve fully in the labeled amount of beverage.",
      "Hydrate and review fiber/mobility when appropriate.",
      "Stop and refer for rectal bleeding, worsening abdominal symptoms, diarrhea, or need beyond 1 week."
    ],
    redFlags: [
      "Rectal bleeding, severe abdominal pain, persistent vomiting, bowel obstruction symptoms.",
      "Sudden change in bowel habits lasting more than 2 weeks.",
      "Unintentional weight loss, anemia symptoms, or constipation alternating with diarrhea."
    ],
    references: ["DailyMed: Polyethylene glycol 3350 label"]
  },
  {
    id: "bisacodyl",
    name: "Bisacodyl",
    generic: "Bisacodyl 5 mg delayed-release tablet",
    category: "Gastrointestinal",
    directSupply: true,
    supplyStatus: "Direct pharmacist supply in many settings for occasional constipation; verify local law and avoid chronic unsupervised use.",
    tags: ["Stimulant laxative", "Constipation", "6 to 12 hours"],
    uses: [
      "Relief of occasional constipation and irregularity.",
      "Generally produces bowel movement in 6 to 12 hours."
    ],
    forms: [
      "Delayed-release tablet: 5 mg.",
      "Suppository forms exist with different onset and directions."
    ],
    adultDose: {
      summary: "Adults and children 12 years and over: 1 to 3 tablets in a single daily dose with water.",
      max: "Do not take more than directed or use longer than 1 week unless advised by a doctor.",
      notes: [
        "Swallow delayed-release tablets whole.",
        "Do not take within 1 hour after antacid or milk."
      ]
    },
    pediatric: {
      summary: "Children 6 to under 12 years: 1 tablet in a single daily dose on many labels. Children under 6 years: ask a doctor.",
      calculator: null,
      cautions: [
        "Pediatric constipation with pain, vomiting, distension, blood, or chronic pattern needs assessment."
      ]
    },
    pregnancy: {
      level: "review",
      summary: "Ask a health professional before use in pregnancy or breastfeeding."
    },
    interactions: [
      {
        with: "Milk or antacids",
        terms: ["milk", "antacid", "calcium carbonate", "magnesium hydroxide", "aluminum hydroxide"],
        severity: "moderate",
        note: "Taking within 1 hour can disrupt delayed-release coating and increase cramping/irritation."
      },
      {
        with: "Diuretics or medicines affected by dehydration",
        terms: ["furosemide", "hydrochlorothiazide", "diuretic", "digoxin", "lithium"],
        severity: "low",
        note: "Excess laxative effect can disturb fluids/electrolytes; refer if frail or high-risk."
      }
    ],
    contraindications: [
      "Inability to swallow without chewing.",
      "Stomach pain, nausea, vomiting, or sudden bowel habit change lasting more than 2 weeks without medical advice."
    ],
    counseling: [
      "Take with a glass of water and swallow whole.",
      "Expect possible cramps or faintness.",
      "Stop and refer for rectal bleeding or failure to have bowel movement after use."
    ],
    redFlags: [
      "Rectal bleeding, severe abdominal pain, vomiting, fever, obstruction symptoms.",
      "Need for laxative longer than 1 week.",
      "Pregnancy with severe pain or dehydration."
    ],
    references: ["DailyMed: Bisacodyl delayed-release label"]
  },
  {
    id: "fexofenadine",
    name: "Fexofenadine",
    generic: "Fexofenadine hydrochloride",
    category: "Allergy",
    directSupply: true,
    supplyStatus: "Direct pharmacist supply in many settings for allergic rhinitis symptoms in adults and children 12 years and older; verify local law.",
    tags: ["Antihistamine", "Non-drowsy", "Fruit juice interaction", "Pediatric calculator"],
    uses: [
      "Temporary relief of runny nose, sneezing, itchy/watery eyes, and itching of the nose or throat due to hay fever or upper respiratory allergies."
    ],
    forms: [
      "Tablet/caplet: 60 mg or 180 mg depending on product.",
      "Oral suspension 30 mg per 5 mL and ODT products may have different age directions."
    ],
    adultDose: {
      summary: "Adults and children 12 years and older: 180 mg with water once daily, or 60 mg with water every 12 hours depending on product.",
      max: "Do not exceed the product label, commonly 180 mg/day or 60 mg twice daily.",
      notes: [
        "Avoid taking with fruit juices.",
        "Do not take at the same time as aluminum or magnesium antacids."
      ]
    },
    pediatric: {
      summary: "Oral suspension 30 mg/5 mL labels: children 2 to under 12 years take 5 mL every 12 hours; children 12 years and older take 10 mL every 12 hours. Children under 2 years: ask a doctor.",
      calculator: {
        concentrationMgPer5Ml: 30,
        minAgeMonths: 24,
        referralAgeText: "Children under 2 years: ask a doctor before use.",
        ageBands: [
          {
            label: "2 to under 12 years",
            minAgeMonths: 24,
            maxAgeMonths: 143,
            doseMg: 30,
            frequency: "Every 12 hours.",
            maxDailyMg: 60
          },
          {
            label: "12 years and older",
            minAgeMonths: 144,
            maxAgeMonths: null,
            doseMg: 60,
            frequency: "Every 12 hours.",
            maxDailyMg: 120
          }
        ]
      },
      cautions: [
        "Kidney disease and older age require medical advice.",
        "Avoid fruit juice and aluminum/magnesium antacids around dosing."
      ]
    },
    pregnancy: {
      level: "review",
      summary: "Ask a health professional before use in pregnancy or breastfeeding."
    },
    interactions: [
      {
        with: "Fruit juices",
        terms: ["grapefruit juice", "orange juice", "apple juice", "fruit juice"],
        severity: "moderate",
        note: "Can reduce fexofenadine absorption; take with water."
      },
      {
        with: "Aluminum or magnesium antacids",
        terms: ["aluminum hydroxide", "magnesium hydroxide", "antacid", "maalox", "mylanta"],
        severity: "moderate",
        note: "Can reduce fexofenadine absorption; separate dosing according to label/reference."
      }
    ],
    contraindications: [
      "Allergy to fexofenadine or product ingredients.",
      "Kidney disease without medical advice."
    ],
    counseling: [
      "Take with water.",
      "Avoid fruit juice around dosing.",
      "Refer for anaphylaxis symptoms, wheezing, eye pain, infection signs, or persistent symptoms."
    ],
    redFlags: [
      "Throat/tongue/lip swelling, breathing difficulty, collapse, or rapidly worsening hives.",
      "Severe sinus pain, high fever, purulent discharge, eye pain, or vision change."
    ],
    references: ["DailyMed: Fexofenadine OTC label", "DailyMed: Fexofenadine oral suspension pediatric directions"]
  },
  {
    id: "pseudoephedrine",
    name: "Pseudoephedrine",
    generic: "Pseudoephedrine hydrochloride",
    category: "Respiratory",
    directSupply: true,
    supplyStatus: "Behind-counter or pharmacist-controlled in some countries; supply only within legal limits and after cardiovascular/interaction screening.",
    tags: ["Decongestant", "BP caution", "Controlled sale"],
    uses: [
      "Temporary relief of nasal and sinus congestion due to colds, hay fever, or other upper respiratory allergies."
    ],
    forms: [
      "Immediate-release tablets: commonly 30 mg or 60 mg.",
      "Extended-release tablets: commonly 120 mg every 12 hours or 240 mg every 24 hours depending on label."
    ],
    adultDose: {
      summary: "For many 12-hour products, adults and children 12 years and over take 1 tablet every 12 hours.",
      max: "Do not exceed product label; a 120 mg ER product commonly limits to 2 tablets in 24 hours.",
      notes: [
        "Avoid near bedtime if insomnia occurs.",
        "Screen for blood pressure, cardiac disease, thyroid disease, diabetes, and prostate/urinary retention symptoms."
      ]
    },
    pediatric: {
      summary: "Many ER products are not for children under 12 years. Use only age-appropriate products and local pediatric cold-medicine guidance.",
      calculator: null,
      cautions: [
        "Avoid use in young children unless specifically directed by a clinician and an age-appropriate label."
      ]
    },
    pregnancy: {
      level: "review",
      summary: "Ask a health professional before use in pregnancy or breastfeeding; avoid self-treatment when hypertension, preeclampsia risk, or complicated pregnancy is present."
    },
    interactions: [
      {
        with: "MAOIs",
        terms: ["phenelzine", "tranylcypromine", "isocarboxazid", "selegiline", "rasagiline", "linezolid", "methylene blue"],
        severity: "high",
        note: "Contraindicated or requires urgent prescriber review because severe hypertension can occur."
      },
      {
        with: "Stimulants and sympathomimetics",
        terms: ["amphetamine", "methylphenidate", "phenylephrine", "caffeine", "decongestant"],
        severity: "moderate",
        note: "Additive palpitations, blood pressure, anxiety, and insomnia."
      },
      {
        with: "Blood pressure medicines",
        terms: ["beta blocker", "metoprolol", "atenolol", "lisinopril", "amlodipine", "losartan"],
        severity: "moderate",
        note: "May oppose blood-pressure control; screen and refer if uncontrolled."
      }
    ],
    contraindications: [
      "Current or recent MAOI use.",
      "Severe or uncontrolled hypertension, significant heart disease, hyperthyroidism, diabetes, or urinary retention without medical advice."
    ],
    counseling: [
      "Do not exceed legal purchase or dose limits.",
      "May cause nervousness, dizziness, sleeplessness, or palpitations.",
      "Refer if symptoms do not improve within 7 days or occur with fever."
    ],
    redFlags: [
      "Severe hypertension, chest pain, arrhythmia, shortness of breath, severe headache.",
      "Fever, facial swelling, severe sinus pain, symptoms longer than 10 days, or worsening after improvement.",
      "Pregnancy with hypertension or complicated disease."
    ],
    references: ["DailyMed: Pseudoephedrine label"]
  },
  {
    id: "guaifenesin",
    name: "Guaifenesin",
    generic: "Guaifenesin extended-release",
    category: "Respiratory",
    directSupply: true,
    supplyStatus: "Direct pharmacist supply in many settings for productive cough with mucus in adults and children 12 years and older; verify local law.",
    tags: ["Expectorant", "Mucus", "Hydration"],
    uses: [
      "Helps loosen phlegm and thin bronchial secretions to make coughs more productive."
    ],
    forms: [
      "Extended-release tablet: commonly 600 mg or 1200 mg.",
      "Immediate-release liquids/tablets exist with different dosing."
    ],
    adultDose: {
      summary: "For 1200 mg extended-release tablets, adults and children 12 years and over commonly take 1 tablet every 12 hours with water.",
      max: "Do not exceed 2400 mg/day for common adult ER labeling; verify product strength.",
      notes: [
        "Swallow ER tablets whole unless the product says otherwise.",
        "Adequate fluids can help secretion clearance."
      ]
    },
    pediatric: {
      summary: "Many ER products are not for children under 12 years. Use age-appropriate liquid products or refer.",
      calculator: null,
      cautions: [
        "Persistent cough in children, wheeze, fast breathing, or dehydration requires assessment."
      ]
    },
    pregnancy: {
      level: "review",
      summary: "Ask a health professional before use in pregnancy or breastfeeding."
    },
    interactions: [],
    contraindications: [
      "Children under the product's labeled age.",
      "Persistent/chronic cough from smoking, asthma, chronic bronchitis, or emphysema without medical advice."
    ],
    counseling: [
      "Drink water unless fluid-restricted.",
      "Do not use only to suppress warning symptoms of serious respiratory illness.",
      "Refer if cough lasts more than 7 days, comes back, or occurs with fever, rash, or persistent headache."
    ],
    redFlags: [
      "Shortness of breath, chest pain, blue lips, confusion, high fever, coughing blood.",
      "Cough in infant, frail older adult, pregnancy with fever, or chronic lung disease flare.",
      "Symptoms lasting more than 7 days or worsening."
    ],
    references: ["DailyMed: Guaifenesin ER label"]
  },
  {
    id: "dextromethorphan",
    name: "Dextromethorphan",
    generic: "Dextromethorphan hydrobromide",
    category: "Respiratory",
    directSupply: true,
    supplyStatus: "Direct pharmacist supply in many settings for short-term dry cough; verify local law, abuse risk, and MAOI/serotonergic interactions.",
    tags: ["Cough suppressant", "MAOI contraindication", "Serotonin caution"],
    uses: [
      "Temporary relief of cough due to minor throat and bronchial irritation as may occur with a cold or inhaled irritants.",
      "May reduce cough impulse to help sleep on some labels."
    ],
    forms: [
      "Capsule/caplet: commonly 15 mg.",
      "Liquid and extended-release suspension forms exist with different dose intervals."
    ],
    adultDose: {
      summary: "Product-specific. A 15 mg caplet product commonly uses 2 caplets every 6 to 8 hours, not exceeding the product label maximum.",
      max: "Verify exact product; many adult labels cap total daily dose at 120 mg/day.",
      notes: [
        "Avoid if cough has too much mucus unless clinician-directed.",
        "Screen for MAOIs and serotonergic medicines."
      ]
    },
    pediatric: {
      summary: "Use only age-appropriate pediatric products. Many adult caplet products are for children 12 years and older.",
      calculator: null,
      cautions: [
        "Do not use in young children without clinician direction.",
        "Cough with breathing difficulty, fever, or chronic disease needs assessment."
      ]
    },
    pregnancy: {
      level: "review",
      summary: "Ask a health professional before use in pregnancy or breastfeeding."
    },
    interactions: [
      {
        with: "MAOIs",
        terms: ["phenelzine", "tranylcypromine", "isocarboxazid", "selegiline", "rasagiline", "linezolid", "methylene blue"],
        severity: "high",
        note: "Do not use during MAOI therapy or within 2 weeks after stopping."
      },
      {
        with: "Serotonergic medicines",
        terms: ["sertraline", "fluoxetine", "paroxetine", "citalopram", "escitalopram", "venlafaxine", "duloxetine", "tramadol", "linezolid"],
        severity: "moderate",
        note: "Serotonin toxicity risk is higher with combinations or high doses; refer if multiple serotonergic drugs."
      }
    ],
    contraindications: [
      "Current MAOI use or use within the last 2 weeks.",
      "Chronic cough from smoking, asthma, chronic bronchitis, emphysema, or cough with too much phlegm without medical advice."
    ],
    counseling: [
      "Do not exceed dose; misuse can be dangerous.",
      "Avoid duplicate cough/cold products containing dextromethorphan.",
      "Stop and refer if cough lasts more than 7 days, returns, or occurs with fever, rash, or persistent headache."
    ],
    redFlags: [
      "Shortness of breath, wheezing, chest pain, coughing blood, high fever, blue lips.",
      "Cough in infant, pregnancy with fever, chronic lung disease flare, or immunocompromised patient.",
      "Confusion, agitation, tremor, sweating, diarrhea, or fever after serotonergic combination."
    ],
    references: ["DailyMed: Dextromethorphan label"]
  },
  {
    id: "oxymetazoline",
    name: "Oxymetazoline Nasal Spray",
    generic: "Oxymetazoline hydrochloride 0.05%",
    category: "Respiratory",
    directSupply: true,
    supplyStatus: "Direct pharmacist supply in many settings for short-term nasal congestion; verify local law and avoid prolonged use.",
    tags: ["Nasal decongestant", "3 day limit", "BP caution"],
    uses: [
      "Temporary relief of nasal congestion due to colds, hay fever, or upper respiratory allergies.",
      "Temporary sinus congestion/pressure relief on many labels."
    ],
    forms: [
      "Nasal spray: commonly oxymetazoline hydrochloride 0.05%."
    ],
    adultDose: {
      summary: "Adults and children 6 to under 12 years with adult supervision: commonly 2 or 3 sprays in each nostril every 10 to 12 hours.",
      max: "Do not exceed 2 doses in 24 hours and do not use for more than 3 days unless directed.",
      notes: [
        "Frequent or prolonged use can worsen congestion.",
        "Do not share bottle because infection can spread."
      ]
    },
    pediatric: {
      summary: "Children 6 to under 12 years require adult supervision. Children under 6 years: ask a doctor.",
      calculator: null,
      cautions: [
        "Avoid accidental swallowing and keep out of reach."
      ]
    },
    pregnancy: {
      level: "review",
      summary: "Ask a health professional before use in pregnancy or breastfeeding."
    },
    interactions: [
      {
        with: "MAOIs or stimulants",
        terms: ["phenelzine", "tranylcypromine", "selegiline", "rasagiline", "linezolid", "amphetamine", "methylphenidate", "pseudoephedrine"],
        severity: "moderate",
        note: "Potential additive sympathomimetic effects; screen blood pressure and refer when high-risk."
      }
    ],
    contraindications: [
      "Use longer than 3 days without clinician direction.",
      "Severe hypertension, heart disease, thyroid disease, diabetes, or urinary retention without medical advice."
    ],
    counseling: [
      "Limit to 3 days to reduce rebound congestion.",
      "Prime and use spray according to product instructions.",
      "Stop if symptoms persist, worsen, or significant burning/irritation occurs."
    ],
    redFlags: [
      "Severe sinus pain, high fever, facial swelling, symptoms over 10 days, or worsening after improvement.",
      "Chest pain, palpitations, severe headache, or uncontrolled hypertension."
    ],
    references: ["DailyMed: Oxymetazoline nasal spray label"]
  },
  {
    id: "saline-nasal",
    name: "Saline Nasal Spray",
    generic: "Sodium chloride 0.65% nasal spray/drops",
    category: "Respiratory",
    directSupply: true,
    supplyStatus: "Direct pharmacist supply in many settings for nasal dryness/congestion support across ages; verify product instructions.",
    tags: ["Nasal moisture", "Infants", "Non-drug"],
    uses: [
      "Moisturizes dry, irritated, or crusty nasal passages.",
      "Helps loosen mucus secretions for easier removal from nose and sinuses."
    ],
    forms: [
      "Nasal spray or drops, commonly sodium chloride 0.65%."
    ],
    adultDose: {
      summary: "Children and adults: many labels use 2 to 6 sprays/drops into each nostril as often as needed or as directed.",
      max: "No strict daily maximum on many labels; use hygienically and avoid sharing.",
      notes: [
        "Clean nozzle after use."
      ]
    },
    pediatric: {
      summary: "Newborns/infants: many labels use 2 to 6 drops in each nostril as often as needed, with gentle aspiration when appropriate.",
      calculator: null,
      cautions: [
        "Use gentle technique; avoid forceful aspiration.",
        "Infants with breathing difficulty, poor feeding, fever, or dehydration need urgent assessment."
      ]
    },
    pregnancy: {
      level: "compatible",
      summary: "Non-medicated saline is generally compatible with pregnancy and breastfeeding; verify product ingredients."
    },
    interactions: [],
    contraindications: [
      "Do not share between patients.",
      "Avoid contaminated products or damaged seals."
    ],
    counseling: [
      "Use before feeding/sleep in congested infants when helpful.",
      "Humidification and fluids may help when appropriate.",
      "Refer for severe symptoms or infection red flags."
    ],
    redFlags: [
      "Infant with fever, breathing difficulty, cyanosis, poor feeding, lethargy, or dehydration.",
      "Severe sinus pain, facial swelling, high fever, or symptoms lasting more than 10 days."
    ],
    references: ["DailyMed: Saline nasal spray label"]
  },
  {
    id: "terbinafine",
    name: "Terbinafine 1% Cream",
    generic: "Terbinafine hydrochloride topical 1%",
    category: "Dermatology",
    directSupply: true,
    supplyStatus: "Direct pharmacist supply in many settings for typical athlete's foot, jock itch, or ringworm in adults/children 12 years and older; verify local law.",
    tags: ["Antifungal", "Tinea", "Short course"],
    uses: [
      "Cures most athlete's foot, jock itch, and ringworm.",
      "Relieves itching, burning, cracking, and scaling that accompany these fungal infections."
    ],
    forms: [
      "Topical cream 1%."
    ],
    adultDose: {
      summary: "Adults and children 12 years and older: apply to clean, dry affected skin. Between toes: twice daily for 1 week; bottom/sides of feet: twice daily for 2 weeks; jock itch/ringworm: once daily for 1 week on many labels.",
      max: "External use only; do not use in or near mouth/eyes, on nails/scalp, or for vaginal yeast infections.",
      notes: [
        "Change socks/shoes and keep area dry."
      ]
    },
    pediatric: {
      summary: "Children under 12 years: ask a doctor.",
      calculator: null,
      cautions: [
        "Scalp, nail, widespread, recurrent, painful, or diabetic foot infections need referral."
      ]
    },
    pregnancy: {
      level: "review",
      summary: "Ask a health professional before use in pregnancy or breastfeeding, especially for large areas or breast-area application."
    },
    interactions: [],
    contraindications: [
      "Nail or scalp infection, eye/mouth use, vaginal yeast infection, or children under 12 without doctor direction."
    ],
    counseling: [
      "Apply for the full labeled duration.",
      "Wash hands after application unless treating hands.",
      "Stop and refer if irritation is severe or infection does not improve."
    ],
    redFlags: [
      "Diabetes with foot lesions, ulcers, cellulitis, fever, pus, severe pain.",
      "Scalp or nail involvement, immunocompromised patient, or recurrent infection."
    ],
    references: ["DailyMed: Terbinafine cream label"]
  },
  {
    id: "miconazole-vaginal",
    name: "Miconazole Vaginal Cream",
    generic: "Miconazole nitrate 2% vaginal cream",
    category: "Women's health",
    directSupply: true,
    supplyStatus: "Direct pharmacist supply in many settings for previously diagnosed uncomplicated vaginal yeast infection; verify local law and screen for first episode/red flags.",
    tags: ["Vaginal antifungal", "Warfarin caution", "Triage required"],
    uses: [
      "Treats vaginal yeast infections.",
      "Relieves external itching and irritation due to a vaginal yeast infection."
    ],
    forms: [
      "Vaginal cream 2%, commonly 100 mg per applicator.",
      "Shorter-course higher-strength products exist and have different directions."
    ],
    adultDose: {
      summary: "Product-specific. A 2% seven-day product commonly uses 1 applicatorful intravaginally at bedtime for 7 nights, with external cream to itchy/irritated areas if supplied.",
      max: "Use the full course exactly as labeled; do not use for first-ever symptoms without medical diagnosis.",
      notes: [
        "For vaginal use only.",
        "Avoid tampons, douches, or vaginal intercourse if product label advises."
      ]
    },
    pediatric: {
      summary: "Adolescents with first symptoms, pelvic pain, fever, pregnancy, recurrent symptoms, or STI risk need medical evaluation rather than simple OTC supply.",
      calculator: null,
      cautions: [
        "Do not assume pediatric or adolescent genital symptoms are yeast without assessment."
      ]
    },
    pregnancy: {
      level: "review",
      summary: "Pregnancy with vaginal symptoms should be assessed by a health professional before treatment."
    },
    interactions: [
      {
        with: "Warfarin",
        terms: ["warfarin", "coumadin"],
        severity: "high",
        note: "Label warns bleeding or bruising may occur; refer before use."
      }
    ],
    contraindications: [
      "Never had a vaginal yeast infection diagnosed by a doctor.",
      "Lower abdominal, back, or shoulder pain; fever; chills; nausea; vomiting; foul-smelling discharge.",
      "Frequent vaginal yeast infections or possible HIV exposure without medical assessment."
    ],
    counseling: [
      "Use at bedtime and complete the course.",
      "Symptoms should improve; stop and refer if allergic reaction or significant irritation occurs.",
      "Refer if symptoms do not improve in 3 days, last more than 7 days, or return within 2 months."
    ],
    redFlags: [
      "First episode, pregnancy, pelvic/lower abdominal pain, fever, foul-smelling discharge, sores, STI exposure.",
      "Recurrent infections, diabetes symptoms, immunocompromised state, or warfarin use."
    ],
    references: ["DailyMed: Miconazole vaginal cream label"]
  }
];

const CLINICAL_DETAILS = {
  acetaminophen: {
    clinicalUses: [
      "Mild to moderate pain when anti-inflammatory effect is not required.",
      "Fever reduction in adults and children when age-appropriate dosing is possible.",
      "Preferred non-NSAID option when GI bleeding, renal, or platelet risk makes NSAIDs unsuitable, if liver risk is acceptable."
    ],
    mechanism: [
      "Centrally acting analgesic and antipyretic.",
      "Inhibits central prostaglandin synthesis and reduces hypothalamic fever signaling.",
      "Has minimal peripheral anti-inflammatory activity at usual doses."
    ],
    adverseEffects: [
      "Usually well tolerated at labeled doses.",
      "Nausea, rash, hypersensitivity reactions, and rare severe skin reactions can occur.",
      "Hepatotoxicity risk increases with overdose, chronic high dose, alcohol use, liver disease, or duplicate acetaminophen products."
    ],
    overdoseToxicity: [
      "Potentially life-threatening liver injury may be delayed and initially asymptomatic.",
      "Urgent poison-center or emergency referral is needed for suspected overdose, dosing error, or unknown total daily intake.",
      "N-acetylcysteine is time-sensitive antidotal therapy in medical care."
    ]
  },
  ibuprofen: {
    clinicalUses: [
      "Mild to moderate pain with inflammatory component.",
      "Fever reduction in adults and children 6 months and older when appropriate.",
      "Dysmenorrhea, dental pain, musculoskeletal pain, and short-term minor arthritis pain."
    ],
    mechanism: [
      "Nonselective NSAID that reversibly inhibits COX-1 and COX-2 enzymes.",
      "Reduces prostaglandin synthesis, producing analgesic, antipyretic, and anti-inflammatory effects."
    ],
    adverseEffects: [
      "Dyspepsia, nausea, abdominal pain, heartburn, dizziness, and rash.",
      "GI bleeding/ulceration, kidney injury, fluid retention, hypertension, bronchospasm in aspirin-sensitive asthma, and serious skin reactions are important risks.",
      "NSAIDs can increase cardiovascular thrombotic risk, especially with higher dose or longer use."
    ],
    overdoseToxicity: [
      "Overdose may cause nausea, vomiting, abdominal pain, drowsiness, metabolic acidosis, seizures, hypotension, kidney injury, or coma.",
      "Refer urgently for large ingestion, intentional overdose, symptoms, young child exposure, or high-risk patient.",
      "Avoid use in dehydrated children because kidney toxicity risk rises."
    ]
  },
  cetirizine: {
    clinicalUses: [
      "Allergic rhinitis symptoms such as sneezing, rhinorrhea, itchy nose/throat, and itchy/watery eyes.",
      "Uncomplicated urticaria or itching when no anaphylaxis features are present.",
      "Daytime allergy option when mild sedation risk is acceptable."
    ],
    mechanism: [
      "Second-generation antihistamine and selective peripheral H1-receptor antagonist.",
      "Reduces histamine-mediated vasodilation, itching, sneezing, and mucus symptoms."
    ],
    adverseEffects: [
      "Somnolence, fatigue, dry mouth, dizziness, and headache.",
      "Sedation can be additive with alcohol, opioids, benzodiazepines, sleep medicines, or other sedating antihistamines.",
      "Dose adjustment or medical advice is important in kidney or liver disease."
    ],
    overdoseToxicity: [
      "Overdose may cause marked drowsiness, agitation, restlessness, tachycardia, or anticholinergic-like symptoms.",
      "Refer for intentional overdose, severe sedation, abnormal heart rhythm symptoms, or pediatric ingestion above label dose.",
      "Supportive care is the main toxicity management."
    ]
  },
  loratadine: {
    clinicalUses: [
      "Allergic rhinitis symptoms with low expected sedation.",
      "Seasonal or perennial allergy symptoms in adults and age-appropriate children.",
      "May be used for mild allergic itching when no emergency symptoms are present."
    ],
    mechanism: [
      "Second-generation peripheral H1-receptor antagonist.",
      "Active metabolite desloratadine contributes to antihistamine effect.",
      "Limited central nervous system penetration at labeled doses."
    ],
    adverseEffects: [
      "Headache, dry mouth, fatigue, and somnolence can occur.",
      "Rare hypersensitivity and palpitations have been reported.",
      "Higher exposure may occur with hepatic impairment or interacting CYP inhibitors."
    ],
    overdoseToxicity: [
      "Overdose may cause drowsiness, tachycardia, headache, or palpitations.",
      "Refer intentional overdose, significant symptoms, or pediatric dosing errors.",
      "Avoid doubling doses because benefit does not meaningfully increase."
    ]
  },
  diphenhydramine: {
    clinicalUses: [
      "Short-term relief of allergy symptoms when sedation is acceptable.",
      "Nighttime symptoms where a sedating antihistamine is appropriate.",
      "Adjunctive symptom relief for itching or hives after emergency symptoms have been excluded."
    ],
    mechanism: [
      "First-generation ethanolamine H1-receptor antagonist.",
      "Crosses the blood-brain barrier and has anticholinergic and sedative activity."
    ],
    adverseEffects: [
      "Drowsiness, impaired coordination, dizziness, dry mouth, blurred vision, constipation, and urinary retention.",
      "Confusion, falls, delirium, and paradoxical excitation are important concerns, especially in older adults and children.",
      "Additive CNS depression occurs with alcohol, opioids, benzodiazepines, sleep medicines, and other sedatives."
    ],
    overdoseToxicity: [
      "Toxicity can include severe anticholinergic syndrome, agitation, hallucinations, hyperthermia, seizures, wide-complex tachycardia, arrhythmias, coma, and death.",
      "Urgent emergency referral is needed for overdose, intentional ingestion, severe drowsiness, confusion, hallucinations, seizure, or abnormal heart symptoms.",
      "Do not recommend for sedating a child."
    ]
  },
  omeprazole: {
    clinicalUses: [
      "Frequent heartburn in adults when alarm symptoms are absent.",
      "Short OTC 14-day course for symptoms occurring 2 or more days per week.",
      "Prescription use includes GERD, erosive esophagitis, ulcer disease, and H. pylori regimens under clinician direction."
    ],
    mechanism: [
      "Proton-pump inhibitor that irreversibly inhibits gastric parietal cell H+/K+ ATPase.",
      "Suppresses final step of gastric acid secretion; maximal effect develops over several days."
    ],
    adverseEffects: [
      "Headache, abdominal pain, nausea, diarrhea, constipation, and flatulence.",
      "Longer-term or repeated use can be associated with hypomagnesemia, vitamin B12 deficiency, fractures, C. difficile infection, kidney injury, and rebound symptoms.",
      "Can reduce clopidogrel activation and affect pH-dependent drug absorption."
    ],
    overdoseToxicity: [
      "Overdose is usually supportive care but may cause confusion, drowsiness, blurred vision, tachycardia, nausea, vomiting, sweating, flushing, headache, or dry mouth.",
      "Refer for intentional overdose, severe symptoms, or significant interacting medicines.",
      "Alarm symptoms should not be masked with repeated OTC courses."
    ]
  },
  loperamide: {
    clinicalUses: [
      "Short-term control of non-bloody acute diarrhea in eligible adults and older children.",
      "Travelers' diarrhea symptom control when no dysentery or high fever is present.",
      "Adjunct to oral rehydration; does not replace fluid/electrolyte therapy."
    ],
    mechanism: [
      "Peripheral mu-opioid receptor agonist in the gut.",
      "Slows intestinal motility and increases transit time, improving fluid and electrolyte absorption.",
      "Limited CNS effect at labeled doses because of P-glycoprotein efflux."
    ],
    adverseEffects: [
      "Constipation, abdominal cramps, nausea, dizziness, and dry mouth.",
      "Can worsen infectious or inflammatory diarrhea by slowing clearance.",
      "High doses or interacting drugs can cause serious cardiac arrhythmias."
    ],
    overdoseToxicity: [
      "Toxicity can include ileus, CNS depression, respiratory depression in children, QT prolongation, torsades de pointes, ventricular arrhythmias, cardiac arrest, and death.",
      "Urgent referral for above-label dosing, intentional misuse, syncope, palpitations, severe constipation/distension, or pediatric exposure.",
      "Avoid use with bloody diarrhea, high fever, or suspected C. difficile."
    ]
  },
  ors: {
    clinicalUses: [
      "Prevention and treatment of mild to moderate dehydration from acute diarrhea or vomiting when oral intake is safe.",
      "First-line supportive therapy for pediatric diarrhea and gastroenteritis.",
      "Useful in adults, pregnancy, and older adults when dehydration risk is present."
    ],
    mechanism: [
      "Uses sodium-glucose cotransport in the small intestine to enhance water and electrolyte absorption.",
      "Replaces sodium, potassium, chloride/base, glucose, and water losses when mixed correctly."
    ],
    adverseEffects: [
      "Usually safe when prepared correctly.",
      "Incorrectly concentrated solution can cause sodium disturbance.",
      "Vomiting can occur if taken too quickly; small frequent sips improve tolerance."
    ],
    overdoseToxicity: [
      "Major toxicity risk comes from wrong dilution, contaminated water, or delayed referral in severe dehydration.",
      "Refer severe dehydration, shock, altered mental status, inability to drink, persistent vomiting, blood in stool, or infant with concerning symptoms.",
      "Do not mix sachets with less water than directed."
    ]
  },
  hydrocortisone: {
    clinicalUses: [
      "Short-term relief of minor inflammatory itch and rash.",
      "Mild eczema flares, insect bites, irritant/contact dermatitis, and other label-listed minor skin inflammation.",
      "External anal/genital itch only when product label and red-flag screening support self-care."
    ],
    mechanism: [
      "Low-potency topical corticosteroid.",
      "Activates glucocorticoid receptors to reduce inflammatory cytokines, vasodilation, edema, and itching."
    ],
    adverseEffects: [
      "Burning, stinging, dryness, irritation, acne-like eruption, and skin thinning with prolonged or excessive use.",
      "Can worsen untreated fungal, bacterial, viral, or parasitic skin infections.",
      "Systemic steroid effects are possible with large areas, occlusion, prolonged use, damaged skin, or young children."
    ],
    overdoseToxicity: [
      "Acute overdose is uncommon topically, but chronic excessive use may suppress adrenal function or cause skin atrophy.",
      "Refer for use on large areas, under occlusion, on face/genitals for prolonged periods, or in infants without medical advice.",
      "Accidental ingestion or eye exposure needs poison-center or medical advice."
    ]
  },
  clotrimazole: {
    clinicalUses: [
      "Superficial dermatophyte infections such as athlete's foot, jock itch, and ringworm.",
      "Cutaneous candidiasis when product and presentation are appropriate.",
      "Not for scalp, nail, deep, or complicated infections without medical evaluation."
    ],
    mechanism: [
      "Imidazole antifungal.",
      "Inhibits fungal ergosterol synthesis, disrupting cell membrane integrity."
    ],
    adverseEffects: [
      "Local burning, stinging, redness, itching, peeling, or irritation.",
      "Allergic contact dermatitis is uncommon but possible.",
      "Treatment failure may reflect wrong diagnosis, reinfection, poor adherence, or complicated infection."
    ],
    overdoseToxicity: [
      "Topical overdose is usually local irritation.",
      "Accidental ingestion, eye exposure, severe irritation, or widespread reaction should prompt medical or poison-center advice.",
      "Refer diabetic foot lesions, cellulitis, ulcers, immunocompromise, or nail/scalp involvement."
    ]
  },
  "calcium-carbonate": {
    clinicalUses: [
      "Occasional heartburn, acid indigestion, sour stomach, and upset stomach associated with acid symptoms.",
      "Short-term antacid relief while screening for alarm symptoms.",
      "Some products also contribute calcium intake, but supplementation requires total calcium review."
    ],
    mechanism: [
      "Neutralizes existing gastric acid by reacting with hydrochloric acid.",
      "Raises gastric pH and reduces acid irritation."
    ],
    adverseEffects: [
      "Constipation, belching, gas, nausea, and chalky taste.",
      "Excess use can cause hypercalcemia, kidney stones, alkalosis, and rebound acid symptoms.",
      "Can reduce absorption of levothyroxine, iron, tetracyclines, fluoroquinolones, and bisphosphonates."
    ],
    overdoseToxicity: [
      "Toxicity may include hypercalcemia, milk-alkali syndrome, kidney injury, confusion, weakness, vomiting, and arrhythmias.",
      "Refer overdose, kidney disease, kidney stones, severe constipation, confusion, persistent vomiting, or use above pregnancy maximum.",
      "Avoid chronic maximum-dose use without medical review."
    ]
  },
  naproxen: {
    clinicalUses: [
      "Short-term pain with inflammatory component requiring longer NSAID duration than ibuprofen.",
      "Musculoskeletal pain, dysmenorrhea, dental pain, headache, backache, minor arthritis pain, and fever when appropriate.",
      "Adults and children 12 years and older on OTC labels."
    ],
    mechanism: [
      "Nonselective NSAID that reversibly inhibits COX-1 and COX-2.",
      "Reduces prostaglandin synthesis, causing analgesic, antipyretic, and anti-inflammatory effects."
    ],
    adverseEffects: [
      "Dyspepsia, abdominal pain, nausea, dizziness, edema, rash, and headache.",
      "GI bleeding/ulcer, kidney injury, fluid retention, hypertension, bronchospasm, serious skin reactions, and cardiovascular events are important risks.",
      "Longer half-life can extend adverse-effect exposure."
    ],
    overdoseToxicity: [
      "Overdose can cause nausea, vomiting, abdominal pain, drowsiness, dizziness, metabolic acidosis, seizures, kidney injury, GI bleeding, or coma.",
      "Refer intentional overdose, large ingestion, symptoms, high-risk patient, or child exposure.",
      "Avoid at 20 weeks pregnancy or later unless prescriber-directed."
    ]
  },
  aspirin: {
    clinicalUses: [
      "Adult pain and fever when bleeding risk is acceptable.",
      "Anti-inflammatory effect at analgesic doses.",
      "Antiplatelet prevention is not an OTC self-start decision and should follow clinician direction."
    ],
    mechanism: [
      "Irreversibly acetylates COX-1 and COX-2 enzymes.",
      "Reduces prostaglandins for analgesic/antipyretic effects and thromboxane A2 for antiplatelet effect.",
      "Platelet inhibition lasts for the life of the platelet."
    ],
    adverseEffects: [
      "Dyspepsia, nausea, heartburn, easy bruising, tinnitus, and bleeding.",
      "GI ulcer/bleeding, bronchospasm, hypersensitivity, kidney injury, and serious bleeding can occur.",
      "Reye syndrome risk makes aspirin inappropriate for children/teenagers with viral illness."
    ],
    overdoseToxicity: [
      "Salicylate toxicity may cause tinnitus, hyperventilation, vomiting, fever, dehydration, acid-base disturbance, confusion, seizures, pulmonary edema, coma, and death.",
      "Urgent emergency referral is needed for overdose, tinnitus after excess dosing, intentional ingestion, or pediatric exposure.",
      "Chronic toxicity can occur from repeated excess doses, especially in older adults."
    ]
  },
  famotidine: {
    clinicalUses: [
      "Relief and prevention of heartburn associated with acid indigestion and sour stomach.",
      "Meal-triggered symptoms when taken before provoking food/drink.",
      "Prescription use includes ulcer disease and GERD under clinician direction."
    ],
    mechanism: [
      "Histamine H2-receptor antagonist at gastric parietal cells.",
      "Reduces basal and stimulated gastric acid secretion."
    ],
    adverseEffects: [
      "Headache, dizziness, constipation, diarrhea, nausea, and fatigue.",
      "Confusion can occur, especially in older adults or renal impairment.",
      "Renal impairment can increase exposure and adverse effects."
    ],
    overdoseToxicity: [
      "Overdose is usually managed supportively but may cause pronounced adverse effects such as dizziness, drowsiness, hypotension, or cardiac rhythm symptoms.",
      "Refer intentional overdose, severe symptoms, renal impairment with excess dosing, or alarm GI symptoms.",
      "Do not use repeated courses to mask serious disease."
    ]
  },
  simethicone: {
    clinicalUses: [
      "Symptomatic relief of gas, bloating, pressure, and fullness.",
      "Adjunct for benign functional gas symptoms after abdominal red flags are excluded.",
      "Infant products require infant-specific directions and assessment of serious symptoms."
    ],
    mechanism: [
      "Antifoaming agent that reduces surface tension of gas bubbles.",
      "Promotes coalescence and passage of gas; not systemically absorbed to a meaningful extent."
    ],
    adverseEffects: [
      "Generally well tolerated.",
      "Rare nausea, constipation, diarrhea, or hypersensitivity may occur.",
      "Persistent symptoms may indicate constipation, obstruction, GI disease, or dietary intolerance rather than simple gas."
    ],
    overdoseToxicity: [
      "Toxicity is unlikely because absorption is minimal.",
      "Refer severe abdominal pain, vomiting, fever, distension, inability to pass stool/gas, black/bloody stool, or unexplained weight loss.",
      "Accidental large ingestion should be discussed with poison control if symptoms occur."
    ]
  },
  dimenhydrinate: {
    clinicalUses: [
      "Prevention and treatment of nausea, vomiting, and dizziness from motion sickness.",
      "Travel-related symptoms when serious neurologic, infectious, GI, pregnancy, or vestibular red flags are absent.",
      "Short-term use only; recurrent or unexplained vomiting/dizziness needs assessment."
    ],
    mechanism: [
      "First-generation antihistamine with anticholinergic activity.",
      "Reduces vestibular stimulation and nausea signaling through H1 receptor blockade and central antimuscarinic effects.",
      "Sedation is part of its pharmacology and is clinically important."
    ],
    adverseEffects: [
      "Drowsiness, dizziness, dry mouth, blurred vision, constipation, urinary retention, and impaired coordination.",
      "Paradoxical excitation can occur in children.",
      "Additive CNS depression occurs with alcohol, opioids, benzodiazepines, sleep medicines, and other sedating antihistamines."
    ],
    overdoseToxicity: [
      "Toxicity can resemble anticholinergic poisoning with agitation, hallucinations, hyperthermia, tachycardia, urinary retention, seizures, coma, and arrhythmias.",
      "Urgent referral is needed for overdose, intentional ingestion, severe drowsiness, confusion, hallucinations, seizure, or abnormal heart symptoms.",
      "Children under 2 years should not use unless directed by a doctor."
    ]
  },
  "polyethylene-glycol": {
    clinicalUses: [
      "Occasional constipation in adults and adolescents 17 years and older per OTC label.",
      "Osmotic laxative option when stimulant laxatives are not preferred.",
      "Medical regimens may use PEG for other indications under clinician direction."
    ],
    mechanism: [
      "Osmotic polymer that retains water in stool.",
      "Softens stool and increases stool frequency without direct stimulant action."
    ],
    adverseEffects: [
      "Bloating, nausea, abdominal cramps, gas, loose stools, and diarrhea.",
      "Fluid/electrolyte problems are more concerning with excessive use, frailty, kidney disease, or dehydration.",
      "Allergic reactions are rare."
    ],
    overdoseToxicity: [
      "Excess use can cause diarrhea, dehydration, electrolyte imbalance, dizziness, or weakness.",
      "Refer rectal bleeding, severe abdominal pain, vomiting, no bowel movement after use, or need beyond 1 week.",
      "Kidney disease or significant dehydration warrants medical review before use."
    ]
  },
  bisacodyl: {
    clinicalUses: [
      "Short-term relief of occasional constipation.",
      "Bowel movement expected within 6 to 12 hours for delayed-release oral tablets.",
      "Useful when a stimulant laxative is appropriate and obstruction is not suspected."
    ],
    mechanism: [
      "Stimulant laxative.",
      "Directly stimulates colonic nerves and promotes peristalsis; increases water/electrolyte accumulation in the colon."
    ],
    adverseEffects: [
      "Abdominal cramps, diarrhea, nausea, dizziness, and rectal irritation with suppositories.",
      "Excessive use may cause dehydration, electrolyte imbalance, laxative dependence pattern, or worsening constipation.",
      "Milk or antacids can dissolve enteric coating early and increase gastric irritation/cramping."
    ],
    overdoseToxicity: [
      "Overdose can cause severe diarrhea, dehydration, hypokalemia, metabolic disturbance, weakness, and cramps.",
      "Refer severe symptoms, rectal bleeding, no bowel movement after use, suspected obstruction, or use beyond 1 week.",
      "Children under labeled age need medical guidance."
    ]
  },
  fexofenadine: {
    clinicalUses: [
      "Allergic rhinitis symptoms with very low sedation risk.",
      "Seasonal allergy symptoms in adults and age-appropriate children.",
      "Useful when driving/work performance makes sedating antihistamines undesirable."
    ],
    mechanism: [
      "Second-generation selective peripheral H1-receptor antagonist.",
      "Blocks histamine-mediated allergy symptoms with low CNS penetration."
    ],
    adverseEffects: [
      "Headache, nausea, dizziness, fatigue, and dyspepsia.",
      "Fruit juices and aluminum/magnesium antacids can reduce absorption.",
      "Renal impairment may require medical advice."
    ],
    overdoseToxicity: [
      "Overdose may cause dizziness, drowsiness, dry mouth, or palpitations.",
      "Refer intentional overdose, significant symptoms, or pediatric ingestion above label dose.",
      "Supportive care is typical; avoid taking with fruit juice to compensate for poor response."
    ]
  },
  pseudoephedrine: {
    clinicalUses: [
      "Temporary relief of nasal and sinus congestion.",
      "Congestion from colds, hay fever, or upper respiratory allergies in eligible patients.",
      "Use is often behind-counter or legally restricted."
    ],
    mechanism: [
      "Sympathomimetic decongestant with alpha-adrenergic activity.",
      "Constricts swollen nasal mucosal blood vessels and reduces nasal congestion."
    ],
    adverseEffects: [
      "Insomnia, nervousness, tremor, palpitations, increased blood pressure, dizziness, and urinary retention.",
      "Can worsen hypertension, heart disease, hyperthyroidism, diabetes, glaucoma, anxiety, or prostate symptoms.",
      "High misuse/diversion concern in some jurisdictions."
    ],
    overdoseToxicity: [
      "Overdose can cause severe hypertension, tachyarrhythmias, agitation, psychosis, seizures, stroke-like symptoms, chest pain, or hyperthermia.",
      "Urgent referral for overdose, severe headache, chest pain, palpitations, neurologic symptoms, or MAOI exposure.",
      "Do not combine with other stimulants/decongestants without review."
    ]
  },
  guaifenesin: {
    clinicalUses: [
      "Productive cough with thick mucus when hydration and airway clearance are appropriate.",
      "Temporary relief of chest congestion associated with cold/flu-like illness.",
      "Adjunct, not a treatment for pneumonia, asthma exacerbation, or serious respiratory disease."
    ],
    mechanism: [
      "Expectorant thought to increase respiratory tract fluid and reduce mucus viscosity.",
      "Helps make cough more productive and secretions easier to clear."
    ],
    adverseEffects: [
      "Nausea, vomiting, stomach upset, dizziness, headache, and rash.",
      "Large doses may worsen GI upset.",
      "Persistent cough may indicate asthma, chronic bronchitis, infection, smoking-related disease, or another cause."
    ],
    overdoseToxicity: [
      "Overdose is usually GI-predominant but can cause significant nausea/vomiting or dizziness.",
      "Refer intentional overdose, persistent vomiting, dehydration, or respiratory red flags.",
      "Do not use repeated courses for cough lasting more than 7 days without assessment."
    ]
  },
  dextromethorphan: {
    clinicalUses: [
      "Short-term suppression of dry, irritating cough.",
      "Nighttime cough when reducing cough frequency may improve sleep.",
      "Not appropriate for cough with excessive mucus unless clinician-directed."
    ],
    mechanism: [
      "Acts centrally on the medullary cough center to raise cough threshold.",
      "Also has NMDA receptor antagonist and serotonergic properties at higher doses."
    ],
    adverseEffects: [
      "Drowsiness, dizziness, nausea, vomiting, stomach upset, and nervousness.",
      "Misuse can cause dissociation, hallucinations, agitation, and impaired coordination.",
      "Serotonin toxicity risk rises with MAOIs, SSRIs/SNRIs, tramadol, linezolid, or high doses."
    ],
    overdoseToxicity: [
      "Toxicity may include agitation, confusion, hallucinations, nystagmus, ataxia, hypertension, tachycardia, seizures, serotonin syndrome, coma, or respiratory depression.",
      "Urgent referral for overdose, misuse, MAOI exposure, serotonin-toxicity symptoms, or severe CNS symptoms.",
      "Avoid duplicate cough/cold products containing dextromethorphan."
    ]
  },
  oxymetazoline: {
    clinicalUses: [
      "Short-term nasal congestion relief from colds, hay fever, or upper respiratory allergies.",
      "Temporary sinus pressure/congestion relief when no bacterial sinusitis red flags are present.",
      "Best limited to 3 days to avoid rebound congestion."
    ],
    mechanism: [
      "Topical alpha-adrenergic agonist.",
      "Constricts nasal mucosal blood vessels, reducing edema and congestion."
    ],
    adverseEffects: [
      "Nasal burning, stinging, dryness, sneezing, bitter taste, and irritation.",
      "Rebound congestion/rhinitis medicamentosa with prolonged or frequent use.",
      "Systemic sympathomimetic effects can occur, especially with excess use or young children."
    ],
    overdoseToxicity: [
      "Overdose or ingestion can cause hypertension or hypotension, bradycardia or tachycardia, CNS depression, agitation, hypothermia, or breathing problems, especially in children.",
      "Urgent referral for child ingestion, overuse with systemic symptoms, severe headache, chest pain, palpitations, or altered mental status.",
      "Do not use longer than 3 days unless directed."
    ]
  },
  "saline-nasal": {
    clinicalUses: [
      "Nasal dryness, crusting, mild congestion, and infant nasal care support.",
      "Loosening mucus before gentle suction or nose blowing.",
      "Non-drug supportive option in pregnancy, breastfeeding, and many pediatric situations."
    ],
    mechanism: [
      "Moistens nasal mucosa and mechanically loosens secretions.",
      "Does not cause pharmacologic vasoconstriction or rebound congestion."
    ],
    adverseEffects: [
      "Usually well tolerated.",
      "Transient burning, stinging, sneezing, or irritation can occur.",
      "Contaminated shared bottles can spread infection."
    ],
    overdoseToxicity: [
      "Toxicity is unlikely with normal nasal use.",
      "Refer infant breathing difficulty, poor feeding, cyanosis, lethargy, dehydration, or fever.",
      "Avoid forceful application or shared contaminated devices."
    ]
  },
  terbinafine: {
    clinicalUses: [
      "Most athlete's foot, jock itch, and ringworm in adults and children 12 years and older.",
      "Shorter-course dermatophyte treatment than many azoles on some labels.",
      "Not for nails, scalp, mouth, eye, or vaginal infections."
    ],
    mechanism: [
      "Allylamine antifungal.",
      "Inhibits fungal squalene epoxidase, reducing ergosterol synthesis and causing squalene accumulation."
    ],
    adverseEffects: [
      "Local irritation, burning, stinging, itching, dryness, or rash.",
      "Allergic reaction is uncommon but possible.",
      "Treatment failure may mean wrong diagnosis or complicated infection."
    ],
    overdoseToxicity: [
      "Topical overdose usually causes local irritation.",
      "Accidental ingestion, eye exposure, extensive rash, or swelling should prompt medical or poison-center advice.",
      "Refer diabetic foot lesions, cellulitis, ulcers, scalp/nail disease, or immunocompromised patients."
    ]
  },
  "miconazole-vaginal": {
    clinicalUses: [
      "Previously diagnosed uncomplicated vulvovaginal candidiasis.",
      "Relief of external vulvar itching and irritation associated with yeast infection when supplied with external cream.",
      "Not for first episode, pregnancy symptoms, pelvic pain, fever, foul discharge, STI concern, or recurrent symptoms without medical review."
    ],
    mechanism: [
      "Imidazole antifungal.",
      "Inhibits fungal ergosterol synthesis, disrupting cell membrane function."
    ],
    adverseEffects: [
      "Vaginal burning, itching, irritation, cramps, headache, or local discomfort.",
      "Allergic reaction or severe irritation can occur.",
      "Can increase bleeding/bruising risk in patients using warfarin."
    ],
    overdoseToxicity: [
      "Overuse may worsen irritation; accidental oral ingestion needs poison-center advice if symptomatic or large.",
      "Refer warfarin use, pregnancy, pelvic pain, fever, foul-smelling discharge, sores, recurrent infection, or no improvement by label time.",
      "Stop and refer if severe burning, rash, swelling, or allergic symptoms occur."
    ]
  }
};

const SUPPLY_GUIDE = [
  {
    title: "Pain or Fever",
    options: ["Acetaminophen when liver risk is acceptable.", "Ibuprofen when NSAID risks are acceptable.", "Non-drug support such as fluids, rest, cooling measures for fever comfort."],
    refer: ["Infant younger than 3 months with fever.", "Pregnancy at 20 weeks or later for NSAID request.", "Severe pain, trauma, chest pain, stiff neck, confusion, rash, dehydration, or fever lasting more than 3 days."]
  },
  {
    title: "Allergy",
    options: ["Cetirizine or loratadine for daytime allergic rhinitis.", "Diphenhydramine only when sedation risk is acceptable.", "Saline spray or allergen avoidance when symptoms are mild."],
    refer: ["Wheezing, facial/tongue swelling, throat tightness, collapse, or suspected anaphylaxis.", "Eye pain, vision change, purulent discharge.", "Symptoms after a new medicine with fever or widespread rash."]
  },
  {
    title: "Diarrhea",
    options: ["ORS for hydration.", "Loperamide for short-term non-bloody diarrhea in eligible patients.", "Diet and fluid counseling."],
    refer: ["Blood, black stool, high fever, severe abdominal pain, dehydration.", "Diarrhea more than 24 hours in a young child or more than 2 days in an adult.", "Recent antibiotic use, pregnancy with significant dehydration, or immunocompromised patient."]
  },
  {
    title: "Heartburn",
    options: ["Calcium carbonate for occasional symptoms.", "Omeprazole OTC for frequent heartburn in adults when no alarm symptoms.", "Lifestyle and trigger review."],
    refer: ["Chest pain, shortness of breath, sweating, jaw/arm pain.", "Trouble swallowing, vomiting blood, black stools, unexplained weight loss.", "Symptoms needing OTC PPI more than every 4 months."]
  },
  {
    title: "Minor Rash or Itch",
    options: ["Hydrocortisone 1% for short-term inflammatory itch.", "Clotrimazole 1% or terbinafine 1% for typical tinea pattern.", "Moisturizer, barrier care, and irritant avoidance."],
    refer: ["Eye/face involvement, fever, severe pain, spreading redness, pus.", "Infants, immunocompromised patients, diabetic foot problems.", "No improvement within labeled time frame."]
  },
  {
    title: "Cough, Cold, Congestion",
    options: ["Saline spray/drops for nasal dryness or infant congestion support.", "Guaifenesin for productive cough with thick mucus.", "Dextromethorphan for short-term dry cough when MAOI/serotonin risks are acceptable.", "Pseudoephedrine or oxymetazoline only after cardiovascular and duration screening."],
    refer: ["Shortness of breath, chest pain, blue lips, confusion, coughing blood, high fever.", "Infant, frail older adult, pregnancy with fever, chronic lung disease flare, or immunocompromised patient.", "Symptoms longer than 7 to 10 days, worsening after improvement, severe sinus pain, or facial swelling."]
  },
  {
    title: "Constipation",
    options: ["Polyethylene glycol 3350 for occasional adult constipation when no obstruction/red flags.", "Bisacodyl for short-term stimulant effect when cramping risk is acceptable.", "Fiber, fluids, mobility, and medication review when appropriate."],
    refer: ["Rectal bleeding, severe abdominal pain, vomiting, fever, obstruction symptoms.", "Sudden bowel habit change lasting more than 2 weeks, weight loss, anemia symptoms.", "Children, pregnancy, kidney disease, or need for laxative beyond 1 week."]
  },
  {
    title: "Vaginal Yeast Symptoms",
    options: ["Miconazole vaginal cream only for previously diagnosed uncomplicated yeast symptoms.", "Screen pregnancy, warfarin, recurrent symptoms, first episode, STI risk, and pelvic pain before supply.", "Explain full-course use and return criteria."],
    refer: ["First-ever symptoms, pregnancy, pelvic/lower abdominal pain, fever, chills, nausea, vomiting, foul smell.", "Warfarin use, recurrent infections, diabetes/immunocompromise concerns, STI exposure.", "No improvement in 3 days, symptoms lasting more than 7 days, or recurrence within 2 months."]
  },
  {
    title: "Future Protocols",
    options: ["Add local formulary items with the Add Drug form.", "Record protocol-dependent supply rules.", "Export custom JSON for backup or team review."],
    refer: ["Any medicine outside legal scope.", "Uncertain diagnosis, high-risk patient, or unclear product strength.", "Missing dose data or incomplete contraindication screening."]
  }
];

const STORAGE_KEY = "pharmacist-drug-guide-custom-records-v1";
const UI_STORAGE_KEY = "pharmacist-drug-guide-ui-v1";
const RTL_LANGS = new Set(["ar", "ckb"]);
const CONTENT_I18N = window.MED_PI_CONTENT_I18N || {};
const CATEGORY_KEYS = {
  "Pain and fever": "painAndFever",
  Allergy: "allergy",
  Gastrointestinal: "giFull",
  Respiratory: "respFull",
  Dermatology: "skinFull",
  "Women's health": "womenFull"
};

const I18N = {
  en: {
    language: "Language",
    searchLabel: "Drug search",
    searchPlaceholder: "Search drug name",
    all: "All",
    pain: "Pain",
    allergy: "Allergy",
    gi: "GI",
    resp: "Resp",
    skin: "Skin",
    women: "Women",
    painAndFever: "Pain and fever",
    giFull: "Gastrointestinal",
    respFull: "Respiratory",
    skinFull: "Dermatology",
    womenFull: "Women's health",
    directSupply: "Direct pharmacist supply",
    directory: "Directory",
    tools: "Tools",
    supply: "Supply",
    sources: "Sources",
    clinicalSafety: "Clinical safety",
    clinicalSafetyText: "Verify dose, contraindications, pregnancy/lactation, interactions, product label, and local law before supply.",
    medicines: "Medicines",
    reset: "Reset",
    children: "Children",
    doseCalculator: "Dose Calculator",
    drug: "Drug",
    weightKg: "Weight (kg)",
    ageMonths: "Age (months)",
    concentration: "Concentration (mg / 5 mL)",
    calculateDose: "Calculate Dose",
    safety: "Safety",
    interactionChecker: "Interaction Checker",
    add: "Add",
    patientMedicines: "Patient medicines",
    patientMedsPlaceholder: "Warfarin, alcohol, clopidogrel",
    checkInteractions: "Check Interactions",
    directSupplyTitle: "Direct Supply",
    pharmacistTriage: "Pharmacist Triage",
    evidence: "Evidence",
    referenceLinks: "Reference Links",
    findMedicine: "Find a Medicine",
    findMedicineText: "Search by drug name to show matching records.",
    keepTyping: "Keep Typing",
    keepTypingText: "Enter at least 2 letters of the drug name.",
    clinicalReference: "Clinical Reference",
    clinicalReferenceText: "Results stay hidden until you search, keeping the screen focused.",
    noDrugSelected: "No Drug Selected",
    noDrugSelectedText: "Type more letters to narrow the list to a specific medicine.",
    noMatching: "No matching drug records.",
    selectDrug: "Select a drug.",
    noDataRecorded: "No data recorded.",
    supplyStatus: "Supply Status",
    uses: "Uses",
    clinicalUses: "Clinical Uses",
    mechanism: "Mechanism",
    adverseEffects: "Adverse Effects",
    overdoseToxicity: "Overdose and Toxicity",
    dosageForms: "Dosage Forms",
    adultDose: "Adult Dose",
    maximum: "Maximum",
    pregnancyBreastfeeding: "Pregnancy and Breastfeeding",
    interactions: "Interactions",
    noInteractions: "No seed interactions recorded. Verify with a full interaction reference.",
    contraindications: "Contraindications and Cautions",
    counseling: "Counseling",
    redFlags: "Referral Red Flags",
    references: "References",
    direct: "Direct",
    directSupplyTag: "Direct supply",
    refer: "Refer",
    calculator: "Calculator",
    pregnancy: "Pregnancy",
    options: "Options",
    open: "Open",
    awaitingInput: "Awaiting input",
    noSelectedAppDrugs: "No selected app drugs",
    remove: "Remove",
    validWeightCalculator: "Enter a valid weight and select a calculator-enabled drug.",
    validAgeCalculator: "Enter a valid age in months for this age-band calculator.",
    numericCalculatorUnavailable: "This record does not have a numeric oral-liquid calculator.",
    concentrationNeeded: "Enter the liquid concentration from the product label.",
    formula: "Formula",
    dose: "Dose",
    liquidVolume: "Liquid volume",
    interval: "Interval",
    frequency: "Frequency",
    dailyMaximum: "Daily maximum",
    ageBand: "Age band",
    verifyLabel: "Always verify against the product label and patient-specific contraindications.",
    moderateDehydration: "Moderate or severe dehydration needs clinical assessment and a formal rehydration plan.",
    notNeeded: "Not needed",
    notApplicable: "Not applicable",
    dosesPerDay: "doses/day",
    clearConfirm: "Clear custom drug records and keep the built-in seed data?",
    noInteractionHit: "No seed interaction hit. Use a full interaction database for final checking.",
    with: "with",
    to: "to",
    atStrength: "at",
    labelDirections: "label",
    mgPerDay: "mg/day",
    perDose: "per dose",
    mgPerDose: "mg per dose",
    mgKgPerDose: "mg/kg per dose",
    cappedByMax: "capped by single-dose maximum",
    severity_high: "high",
    severity_moderate: "moderate",
    severity_low: "low",
    pregnancyLevel_review: "review",
    pregnancyLevel_avoid: "avoid",
    pregnancyLevel_compatible: "compatible",
    orsPlanSmall: "50 to 100 mL after each loose stool for many children under 24 months.",
    orsPlanChild: "100 to 200 mL after each loose stool for many children 2 to 10 years.",
    orsPlanOlder: "200 to 400 mL after each loose stool for older children and adults."
  },
  ar: {
    language: "اللغة",
    searchLabel: "بحث الدواء",
    searchPlaceholder: "ابحث باسم الدواء",
    all: "الكل",
    pain: "ألم",
    allergy: "حساسية",
    gi: "هضمي",
    resp: "تنفسي",
    skin: "جلد",
    women: "نساء",
    painAndFever: "الألم والحمى",
    giFull: "الجهاز الهضمي",
    respFull: "الجهاز التنفسي",
    skinFull: "الأمراض الجلدية",
    womenFull: "صحة النساء",
    directSupply: "صرف مباشر من الصيدلي",
    directory: "الدليل",
    tools: "الأدوات",
    supply: "الصرف",
    sources: "المصادر",
    clinicalSafety: "السلامة السريرية",
    clinicalSafetyText: "تحقق من الجرعة، الموانع، الحمل والرضاعة، التداخلات، نشرة المنتج، والقانون المحلي قبل الصرف.",
    medicines: "الأدوية",
    reset: "إعادة",
    children: "الأطفال",
    doseCalculator: "حاسبة الجرعة",
    drug: "الدواء",
    weightKg: "الوزن (كغم)",
    ageMonths: "العمر (بالأشهر)",
    concentration: "التركيز (ملغم / 5 مل)",
    calculateDose: "احسب الجرعة",
    safety: "السلامة",
    interactionChecker: "فحص التداخلات",
    add: "إضافة",
    patientMedicines: "أدوية المريض",
    patientMedsPlaceholder: "وارفارين، كحول، كلوبيدوغريل",
    checkInteractions: "افحص التداخلات",
    directSupplyTitle: "الصرف المباشر",
    pharmacistTriage: "فرز الصيدلي",
    evidence: "الدليل",
    referenceLinks: "روابط المراجع",
    findMedicine: "ابحث عن دواء",
    findMedicineText: "اكتب اسم الدواء لإظهار النتائج المطابقة.",
    keepTyping: "استمر بالكتابة",
    keepTypingText: "اكتب حرفين على الأقل من اسم الدواء.",
    clinicalReference: "مرجع سريري",
    clinicalReferenceText: "تبقى النتائج مخفية حتى تبحث، للحفاظ على شاشة مركزة.",
    noDrugSelected: "لم يتم اختيار دواء",
    noDrugSelectedText: "اكتب حروفا أكثر لتحديد دواء معين.",
    noMatching: "لا توجد سجلات مطابقة.",
    selectDrug: "اختر دواء.",
    noDataRecorded: "لا توجد بيانات مسجلة.",
    supplyStatus: "حالة الصرف",
    uses: "الاستخدامات",
    clinicalUses: "الاستخدامات السريرية",
    mechanism: "آلية العمل",
    adverseEffects: "الآثار الجانبية",
    overdoseToxicity: "الجرعة الزائدة والسمية",
    dosageForms: "الأشكال الصيدلانية",
    adultDose: "جرعة البالغين",
    maximum: "الحد الأقصى",
    pregnancyBreastfeeding: "الحمل والرضاعة",
    interactions: "التداخلات",
    noInteractions: "لا توجد تداخلات أولية مسجلة. تحقق من مرجع تداخلات كامل.",
    contraindications: "الموانع والتحذيرات",
    counseling: "الإرشاد",
    redFlags: "علامات تستدعي الإحالة",
    references: "المراجع",
    direct: "مباشر",
    directSupplyTag: "صرف مباشر",
    refer: "إحالة",
    calculator: "حاسبة",
    pregnancy: "الحمل",
    options: "الخيارات",
    open: "فتح",
    awaitingInput: "بانتظار الإدخال",
    noSelectedAppDrugs: "لا توجد أدوية مختارة",
    remove: "حذف",
    validWeightCalculator: "أدخل وزنا صحيحا واختر دواء يدعم الحاسبة.",
    validAgeCalculator: "أدخل عمرا صحيحا بالأشهر لهذه الحاسبة العمرية.",
    numericCalculatorUnavailable: "هذا السجل لا يحتوي على حاسبة رقمية لسائل فموي.",
    concentrationNeeded: "أدخل تركيز السائل من نشرة المنتج.",
    formula: "المعادلة",
    dose: "الجرعة",
    liquidVolume: "حجم السائل",
    interval: "الفاصل",
    frequency: "التكرار",
    dailyMaximum: "الحد اليومي",
    ageBand: "الفئة العمرية",
    verifyLabel: "تحقق دائما من نشرة المنتج وموانع الاستعمال الخاصة بالمريض.",
    moderateDehydration: "الجفاف المتوسط أو الشديد يحتاج تقييما سريريا وخطة إماهة رسمية.",
    notNeeded: "غير مطلوب",
    notApplicable: "لا ينطبق",
    dosesPerDay: "جرعات/يوم",
    clearConfirm: "هل تريد حذف سجلات الأدوية المضافة مع إبقاء البيانات الأساسية؟",
    noInteractionHit: "لا توجد نتيجة تداخل أولية. استخدم قاعدة بيانات تداخلات كاملة للفحص النهائي.",
    with: "مع",
    to: "إلى",
    atStrength: "بتركيز",
    labelDirections: "تعليمات النشرة",
    mgPerDay: "ملغم/اليوم",
    perDose: "لكل جرعة",
    mgPerDose: "ملغم لكل جرعة",
    mgKgPerDose: "ملغم/كغم لكل جرعة",
    cappedByMax: "تم تحديدها بالحد الأقصى للجرعة الواحدة",
    severity_high: "عال",
    severity_moderate: "متوسط",
    severity_low: "منخفض",
    pregnancyLevel_review: "يحتاج مراجعة",
    pregnancyLevel_avoid: "تجنب",
    pregnancyLevel_compatible: "متوافق",
    orsPlanSmall: "50 إلى 100 مل بعد كل براز رخو لكثير من الأطفال دون 24 شهرا.",
    orsPlanChild: "100 إلى 200 مل بعد كل براز رخو لكثير من الأطفال بعمر 2 إلى 10 سنوات.",
    orsPlanOlder: "200 إلى 400 مل بعد كل براز رخو للأطفال الأكبر والبالغين."
  },
  ckb: {
    language: "زمان",
    searchLabel: "گەڕانی دەرمان",
    searchPlaceholder: "بە ناوی دەرمان بگەڕێ",
    all: "هەموو",
    pain: "ئازار",
    allergy: "هەستیاری",
    gi: "هەرسکردن",
    resp: "هەناسە",
    skin: "پێست",
    women: "ئافرەتان",
    painAndFever: "ئازار و تا",
    giFull: "کێشەکانی هەرسکردن",
    respFull: "کێشەکانی هەناسە",
    skinFull: "پێست",
    womenFull: "تەندروستی ئافرەتان",
    directSupply: "دابینکردنی ڕاستەوخۆ لەلایەن دەرمانساز",
    directory: "لیست",
    tools: "ئامرازەکان",
    supply: "دابینکردن",
    sources: "سەرچاوەکان",
    clinicalSafety: "سەلامەتی کلینیکی",
    clinicalSafetyText: "پێش دابینکردن دۆز، قەدەغەکان، دووگیانی/شیردان، تێکەڵکارییەکان، لیبڵی بەرهەم، و یاسای ناوخۆیی بپشکنە.",
    medicines: "دەرمانەکان",
    reset: "ڕیسێت",
    children: "منداڵان",
    doseCalculator: "ژمێریاری دۆز",
    drug: "دەرمان",
    weightKg: "کێش (کگم)",
    ageMonths: "تەمەن (مانگ)",
    concentration: "چەڕی (ملغم / 5 مل)",
    calculateDose: "دۆز هەژمار بکە",
    safety: "سەلامەتی",
    interactionChecker: "پشکنینی تێکەڵکاری",
    add: "زیادکردن",
    patientMedicines: "دەرمانەکانی نەخۆش",
    patientMedsPlaceholder: "وارفارین، ئەلکۆل، کلۆپیدۆگرێل",
    checkInteractions: "تێکەڵکارییەکان بپشکنە",
    directSupplyTitle: "دابینکردنی ڕاستەوخۆ",
    pharmacistTriage: "هەڵسەنگاندنی دەرمانساز",
    evidence: "بەڵگە",
    referenceLinks: "بەستەری سەرچاوەکان",
    findMedicine: "دەرمان بدۆزەرەوە",
    findMedicineText: "ناوی دەرمان بنووسە بۆ پیشاندانی ئەنجامە هاوشێوەکان.",
    keepTyping: "بەردەوام بە لە نووسین",
    keepTypingText: "لانیکەم 2 پیت لە ناوی دەرمان بنووسە.",
    clinicalReference: "سەرچاوەی کلینیکی",
    clinicalReferenceText: "ئەنجامەکان شاراوە دەمێنن تا گەڕان ئەنجام بدەیت، بۆ ئەوەی شاشەکە سادە بێت.",
    noDrugSelected: "هیچ دەرمانێک هەڵنەبژێردراوە",
    noDrugSelectedText: "پیت زیاتر بنووسە بۆ کەمکردنەوەی لیست بۆ دەرمانێکی دیاریکراو.",
    noMatching: "هیچ تۆمارێکی هاوشێوە نییە.",
    selectDrug: "دەرمانێک هەڵبژێرە.",
    noDataRecorded: "هیچ داتایەک تۆمار نەکراوە.",
    supplyStatus: "دۆخی دابینکردن",
    uses: "بەکارهێنانەکان",
    clinicalUses: "بەکارهێنانی کلینیکی",
    mechanism: "میکانیزمی کار",
    adverseEffects: "کاریگەرییە نەخوازراوەکان",
    overdoseToxicity: "دۆزی زۆر و ژەهراویی",
    dosageForms: "شێوە دەرمانییەکان",
    adultDose: "دۆزی گەوران",
    maximum: "زۆرترین",
    pregnancyBreastfeeding: "دووگیانی و شیردان",
    interactions: "تێکەڵکارییەکان",
    noInteractions: "هیچ تێکەڵکارییەکی بنەڕەتی تۆمار نەکراوە. بە سەرچاوەیەکی تەواوی تێکەڵکاری بپشکنە.",
    contraindications: "قەدەغەکان و ئاگادارییەکان",
    counseling: "ڕێنمایی",
    redFlags: "نیشانەکانی ڕەوانەکردن",
    references: "سەرچاوەکان",
    direct: "ڕاستەوخۆ",
    directSupplyTag: "دابینکردنی ڕاستەوخۆ",
    refer: "ڕەوانەکردن",
    calculator: "ژمێریار",
    pregnancy: "دووگیانی",
    options: "هەڵبژاردنەکان",
    open: "کردنەوە",
    awaitingInput: "چاوەڕوانی داخڵکردن",
    noSelectedAppDrugs: "هیچ دەرمانێکی هەڵبژێردراو نییە",
    remove: "لابردن",
    validWeightCalculator: "کێشێکی دروست بنووسە و دەرمانێکی هەژمارکردن هەڵبژێرە.",
    validAgeCalculator: "تەمەنێکی دروست بە مانگ بنووسە بۆ ئەم هەژمارکردنەی تەمەن.",
    numericCalculatorUnavailable: "ئەم تۆمارە ژمێریاری ژمارەیی بۆ شلەی دەم نییە.",
    concentrationNeeded: "چەڕی شلەکە لە لیبڵی بەرهەم بنووسە.",
    formula: "فۆرمولا",
    dose: "دۆز",
    liquidVolume: "قەبارەی شلە",
    interval: "ماوە",
    frequency: "دووبارەبوونەوە",
    dailyMaximum: "زۆرترین دۆزی ڕۆژانە",
    ageBand: "گروپی تەمەن",
    verifyLabel: "هەمیشە بە لیبڵی بەرهەم و قەدەغە تایبەتییەکانی نەخۆش بپشکنە.",
    moderateDehydration: "وشکبوونی مامناوەند یان توند پێویستی بە هەڵسەنگاندنی کلینیکی و پلانی فەرمی هەیە.",
    notNeeded: "پێویست نییە",
    notApplicable: "ناتوانرێت",
    dosesPerDay: "دۆز/ڕۆژ",
    clearConfirm: "دەتەوێت تۆمارە زیادکراوەکانی دەرمان بسڕیتەوە و داتای بنەڕەتی بهێڵیتەوە؟",
    noInteractionHit: "هیچ تێکەڵکارییەکی بنەڕەتی نەدۆزرایەوە. بۆ پشکنینی کۆتایی بنکەدراوەی تەواوی تێکەڵکاری بەکاربهێنە.",
    with: "لەگەڵ",
    to: "بۆ",
    atStrength: "لە چڕی",
    labelDirections: "ڕێنمایی لیبڵ",
    mgPerDay: "ملغم/ڕۆژ",
    perDose: "بۆ هەر دۆز",
    mgPerDose: "ملغم بۆ هەر دۆز",
    mgKgPerDose: "ملغم/کگم بۆ هەر دۆز",
    cappedByMax: "بە زۆرترین دۆزی تاک سنووردارکرا",
    severity_high: "بەرز",
    severity_moderate: "مامناوەند",
    severity_low: "نزم",
    pregnancyLevel_review: "پێویستی بە پشکنینە",
    pregnancyLevel_avoid: "دووربکەوەرەوە",
    pregnancyLevel_compatible: "گونجاوە",
    orsPlanSmall: "50 بۆ 100 مل دوای هەر پیساییەکی شل بۆ زۆربەی منداڵانی خوار 24 مانگ.",
    orsPlanChild: "100 بۆ 200 مل دوای هەر پیساییەکی شل بۆ زۆربەی منداڵانی 2 بۆ 10 ساڵ.",
    orsPlanOlder: "200 بۆ 400 مل دوای هەر پیساییەکی شل بۆ منداڵانی گەورەتر و گەوران."
  }
};

function preferredLanguage() {
  const nav = String(navigator.language || "").toLowerCase();
  if (nav.startsWith("ar")) return "ar";
  if (nav.startsWith("ckb") || nav.startsWith("ku")) return "ckb";
  return "en";
}

function preferredTheme() {
  const currentTheme = document.documentElement.dataset.theme;
  if (currentTheme === "dark" || currentTheme === "light") return currentTheme;
  try {
    const raw = localStorage.getItem(UI_STORAGE_KEY);
    if (raw) {
      const saved = JSON.parse(raw);
      if (saved.theme === "dark" || saved.theme === "light") return saved.theme;
    }
  } catch {
    // Fall through to the system preference.
  }
  return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

const state = {
  lang: preferredLanguage(),
  theme: preferredTheme(),
  query: "",
  filter: "all",
  directOnly: false,
  selectedId: BASE_DRUGS[0].id,
  view: "directory",
  interactionIds: [BASE_DRUGS[0].id]
};

const dom = {
  languageSelect: document.getElementById("languageSelect"),
  searchInput: document.getElementById("searchInput"),
  searchSubmit: document.getElementById("searchSubmit"),
  searchSuggestions: document.getElementById("searchSuggestions"),
  themeToggle: document.getElementById("themeToggle"),
  themeToggleText: document.getElementById("themeToggleText"),
  directOnly: document.getElementById("directOnly"),
  drugList: document.getElementById("drugList"),
  drugDetail: document.getElementById("drugDetail"),
  calcDrug: document.getElementById("calcDrug"),
  calcWeight: document.getElementById("calcWeight"),
  calcAge: document.getElementById("calcAge"),
  calcConcentration: document.getElementById("calcConcentration"),
  calculateDose: document.getElementById("calculateDose"),
  calcResult: document.getElementById("calcResult"),
  interactionDrug: document.getElementById("interactionDrug"),
  addInteractionDrug: document.getElementById("addInteractionDrug"),
  selectedInteractions: document.getElementById("selectedInteractions"),
  patientMeds: document.getElementById("patientMeds"),
  checkInteractions: document.getElementById("checkInteractions"),
  interactionResult: document.getElementById("interactionResult"),
  resetData: document.getElementById("resetData"),
  supplyGuide: document.getElementById("supplyGuide"),
  sourceList: document.getElementById("sourceList")
};

function loadCustomDrugs() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveCustomDrugs(drugs) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(drugs, null, 2));
}

let customDrugs = loadCustomDrugs();
let searchSuggestionsOpen = false;
let searchSuggestionIndex = -1;
let searchSuggestionIds = [];

function saveUiState() {
  localStorage.setItem(UI_STORAGE_KEY, JSON.stringify({
    query: state.query,
    filter: state.filter,
    directOnly: state.directOnly,
    selectedId: state.selectedId,
    view: state.view,
    interactionIds: state.interactionIds,
    lang: state.lang,
    theme: state.theme
  }));
}

function restoreUiState() {
  try {
    const raw = localStorage.getItem(UI_STORAGE_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (typeof saved.query === "string") {
      state.query = saved.query;
      dom.searchInput.value = saved.query;
    }
    if (typeof saved.filter === "string") state.filter = saved.filter;
    if (typeof saved.directOnly === "boolean") {
      state.directOnly = saved.directOnly;
      dom.directOnly.checked = saved.directOnly;
    }
    if (typeof saved.selectedId === "string" && allDrugs().some((drug) => drug.id === saved.selectedId)) {
      state.selectedId = saved.selectedId;
    }
    if (typeof saved.view === "string" && document.getElementById(`${saved.view}View`)) state.view = saved.view;
    if (Array.isArray(saved.interactionIds)) {
      state.interactionIds = saved.interactionIds.filter((id) => allDrugs().some((drug) => drug.id === id));
    }
    if (typeof saved.lang === "string" && I18N[saved.lang]) {
      state.lang = saved.lang;
    }
    if (saved.theme === "dark" || saved.theme === "light") {
      state.theme = saved.theme;
    }
  } catch {
    localStorage.removeItem(UI_STORAGE_KEY);
  }
}

function allDrugs() {
  return [...BASE_DRUGS, ...customDrugs];
}

function normalize(value) {
  return String(value || "").trim().toLowerCase();
}

function t(key) {
  return I18N[state.lang]?.[key] || I18N.en[key] || key;
}

function tMaybe(key, fallback) {
  return I18N[state.lang]?.[key] || I18N.en[key] || fallback;
}

function contentPack() {
  return CONTENT_I18N[state.lang] || null;
}

function mergeLocalized(base, override) {
  if (!override) return base;
  if (Array.isArray(base)) {
    if (!Array.isArray(override)) return base;
    const canMergeItems = base.every((item) => item && typeof item === "object" && !Array.isArray(item))
      && override.every((item) => item && typeof item === "object" && !Array.isArray(item));
    if (!canMergeItems) return override;
    return base.map((item, index) => mergeLocalized(item, override[index] || {}));
  }
  if (!base || typeof base !== "object") return override ?? base;

  const merged = { ...base };
  Object.entries(override).forEach(([key, value]) => {
    if (Array.isArray(value)) {
      merged[key] = value;
    } else if (value && typeof value === "object" && base[key] && typeof base[key] === "object" && !Array.isArray(base[key])) {
      merged[key] = mergeLocalized(base[key], value);
    } else {
      merged[key] = value;
    }
  });
  return merged;
}

function localizedDrug(drug) {
  if (!drug) return drug;
  return mergeLocalized(drug, contentPack()?.drugs?.[drug.id]);
}

function localizedClinicalDetails(drugId, clinical) {
  return mergeLocalized(clinical, contentPack()?.clinical?.[drugId]);
}

function localizedSupplyItem(item, index) {
  return mergeLocalized(item, contentPack()?.supplyGuide?.[index]);
}

function localizedSource(source) {
  const override = contentPack()?.sources?.[source.label];
  if (override) return mergeLocalized(source, override);
  if (state.lang === "ar") {
    const provider = source.label.split(":")[0] || t("references");
    return {
      ...source,
      label: `${provider}: مرجع سريري`,
      note: "رابط مرجعي رسمي للجرعات والتحذيرات والاستعمالات وتعليمات المنتج."
    };
  }
  if (state.lang === "ckb") {
    const provider = source.label.split(":")[0] || t("references");
    return {
      ...source,
      label: `${provider}: سەرچاوەی کلینیکی`,
      note: "بەستەری فەرمی بۆ دۆز، ئاگاداری، بەکارهێنان و ڕێنمایی بەرهەم."
    };
  }
  return source;
}

function localizedSeverity(severity) {
  return tMaybe(`severity_${severity}`, severity);
}

function localizedPregnancyLevel(level) {
  return tMaybe(`pregnancyLevel_${level}`, level);
}

function categoryLabel(category) {
  const key = CATEGORY_KEYS[category];
  return key ? t(key) : category;
}

function formatNumber(value, decimals = 1) {
  if (!Number.isFinite(Number(value))) return "";
  const fixed = Number(value).toFixed(decimals);
  return fixed.replace(/\.0+$/, "").replace(/(\.\d*[1-9])0+$/, "$1");
}

function applyLanguage() {
  const lang = I18N[state.lang] ? state.lang : "en";
  state.lang = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = RTL_LANGS.has(lang) ? "rtl" : "ltr";
  if (dom.languageSelect) dom.languageSelect.value = lang;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.placeholder = t(element.dataset.i18nPlaceholder);
  });
  [dom.calcResult, dom.interactionResult].forEach((element) => {
    if (element) element.dataset.empty = t("awaitingInput");
  });
}

function applyTheme() {
  const theme = state.theme === "dark" ? "dark" : "light";
  const isDark = theme === "dark";
  state.theme = theme;
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;

  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeMeta) themeMeta.content = isDark ? "#080d12" : "#172331";

  if (dom.themeToggle) {
    dom.themeToggle.setAttribute("aria-pressed", String(isDark));
    dom.themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
  }
  if (dom.themeToggleText) {
    dom.themeToggleText.textContent = isDark ? "Light" : "Dark";
  }
}

function listText(items) {
  if (!items || !items.length) return "";
  return items.map((item) => (typeof item === "string" ? item : JSON.stringify(item))).join(" ");
}

function getBaseClinicalDetails(drug) {
  return CLINICAL_DETAILS[drug.id] || {
    clinicalUses: drug.uses || ["Custom record: add verified clinical uses before clinical use."],
    mechanism: ["Custom record: add verified mechanism before clinical use."],
    adverseEffects: ["Custom record: add verified adverse effects before clinical use."],
    overdoseToxicity: ["Custom record: add verified overdose and toxicity considerations before clinical use."]
  };
}

function getClinicalDetails(drug) {
  return localizedClinicalDetails(drug.id, getBaseClinicalDetails(drug));
}

function drugSearchParts(drug, clinical) {
  return [
    drug.name,
    drug.generic,
    drug.category,
    drug.supplyStatus,
    listText(drug.tags),
    listText(drug.uses),
    listText(drug.forms),
    drug.adultDose?.summary,
    drug.pediatric?.summary,
    drug.pregnancy?.summary,
    listText(clinical.clinicalUses),
    listText(clinical.mechanism),
    listText(clinical.adverseEffects),
    listText(clinical.overdoseToxicity),
    listText(drug.interactions?.map((item) => `${item.with} ${item.note}`)),
    listText(drug.counseling),
    listText(drug.redFlags)
  ];
}

function drugSearchHaystack(drug) {
  const clinical = getBaseClinicalDetails(drug);
  const localized = localizedDrug(drug);
  const localizedClinical = localizedClinicalDetails(drug.id, clinical);
  return normalize([
    ...drugSearchParts(drug, clinical),
    ...drugSearchParts(localized, localizedClinical)
  ].join(" "));
}

function filteredDrugs() {
  const baseDrugs = allDrugs().filter((drug) => {
    const matchesFilter = state.filter === "all" || drug.category === state.filter;
    const matchesDirect = !state.directOnly || drug.directSupply;
    return matchesFilter && matchesDirect;
  });

  const query = normalize(state.query);
  if (!query && state.filter === "all") return [];
  if (!query) return baseDrugs;
  if (isLookupShortSearch()) return [];

  const exactNameMatches = baseDrugs.filter((drug) => {
    const names = [drug.name, drug.generic].map(normalize);
    return names.some((name) => name === query);
  });
  if (exactNameMatches.length) return exactNameMatches;

  const nameMatches = baseDrugs.filter((drug) => {
    const names = [drug.name, drug.generic].map(normalize);
    return names.some((name) => name.includes(query));
  });
  if (nameMatches.length) return nameMatches;

  return baseDrugs.filter((drug) => drugSearchHaystack(drug).includes(query));
}

function getDrug(id) {
  return allDrugs().find((drug) => drug.id === id) || allDrugs()[0];
}

function isFocusedLookupViewport() {
  return window.matchMedia && window.matchMedia("(max-width: 680px)").matches;
}

function isLookupStartState() {
  return !normalize(state.query) && state.filter === "all";
}

function isLookupShortSearch() {
  return isFocusedLookupViewport() && normalize(state.query).length === 1;
}

function sourceByLabel(label) {
  return SOURCE_LIBRARY.find((source) => source.label === label);
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function tagClass(tag) {
  const lower = normalize(tag);
  if (lower === normalize(t("direct")) || lower === normalize(t("directSupplyTag"))) return "green";
  if (lower === normalize(t("refer"))) return "rose";
  if (["pregnancy", "heart warning", "fall", "الحمل", "القلب", "السقوط", "دووگیانی", "دڵ", "کەوتن"].some((term) => lower.includes(normalize(term)))) return "rose";
  if (["calculator", "children", "حاسبة", "الأطفال", "ژمێریار", "منداڵ"].some((term) => lower.includes(normalize(term)))) return "teal";
  if (["compatible", "hydration", "متوافق", "الإماهة", "گونجاو", "ئاودان"].some((term) => lower.includes(normalize(term)))) return "green";
  if (["caution", "short", "تحذير", "قصير", "ئاگاداری", "کورت"].some((term) => lower.includes(normalize(term)))) return "amber";
  return "";
}

function searchSuggestionItems() {
  const query = normalize(dom.searchInput?.value || state.query);
  return allDrugs()
    .map((drug) => {
      const displayDrug = localizedDrug(drug);
      const label = displayDrug.name || drug.name;
      const sublabel = displayDrug.generic && normalize(displayDrug.generic) !== normalize(label)
        ? displayDrug.generic
        : "";
      const suggestionKey = normalize([label, drug.name].join(" "));
      const labelKey = normalize(label);
      return { id: drug.id, label, sublabel, suggestionKey, labelKey };
    })
    .filter((item) => !query || item.suggestionKey.includes(query))
    .sort((a, b) => {
      if (!query) return a.label.localeCompare(b.label);
      const aStarts = a.labelKey.startsWith(query) ? 0 : 1;
      const bStarts = b.labelKey.startsWith(query) ? 0 : 1;
      if (aStarts !== bStarts) return aStarts - bStarts;
      return a.label.localeCompare(b.label);
    })
    .slice(0, 60);
}

function renderSearchSuggestions() {
  if (!dom.searchSuggestions || !searchSuggestionsOpen) return;
  const items = searchSuggestionItems();
  searchSuggestionIds = items.map((item) => item.id);
  if (searchSuggestionIndex >= items.length) searchSuggestionIndex = items.length - 1;
  if (!items.length) searchSuggestionIndex = -1;

  dom.searchSuggestions.innerHTML = items.length
    ? items.map((item, index) => `
      <button class="search-suggestion ${index === searchSuggestionIndex ? "active" : ""}" id="searchSuggestion-${index}" data-id="${escapeHtml(item.id)}" role="option" type="button" aria-selected="${index === searchSuggestionIndex ? "true" : "false"}">
        <strong>${escapeHtml(item.label)}</strong>
        ${item.sublabel ? `<span>${escapeHtml(item.sublabel)}</span>` : ""}
      </button>
    `).join("")
    : `<div class="search-suggestion" role="option" aria-selected="false"><strong>${escapeHtml(t("noMatching"))}</strong></div>`;

  dom.searchSuggestions.hidden = false;
  dom.searchInput.setAttribute("aria-expanded", "true");
  if (searchSuggestionIndex >= 0) {
    dom.searchInput.setAttribute("aria-activedescendant", `searchSuggestion-${searchSuggestionIndex}`);
  } else {
    dom.searchInput.removeAttribute("aria-activedescendant");
  }
}

function openSearchSuggestions() {
  searchSuggestionsOpen = true;
  renderSearchSuggestions();
}

function closeSearchSuggestions() {
  searchSuggestionsOpen = false;
  searchSuggestionIndex = -1;
  searchSuggestionIds = [];
  if (dom.searchSuggestions) {
    dom.searchSuggestions.hidden = true;
    dom.searchSuggestions.innerHTML = "";
  }
  if (dom.searchInput) {
    dom.searchInput.setAttribute("aria-expanded", "false");
    dom.searchInput.removeAttribute("aria-activedescendant");
  }
}

function selectSearchSuggestion(id) {
  const drug = allDrugs().find((item) => item.id === id);
  if (!drug) return;
  const displayDrug = localizedDrug(drug);
  state.query = displayDrug.name || drug.name;
  state.filter = "all";
  state.selectedId = drug.id;
  dom.searchInput.value = state.query;
  syncControlsFromState();
  switchView("directory");
  renderDrugList();
  renderDrugDetail();
  closeSearchSuggestions();
  saveUiState();
}

function moveSearchSuggestion(delta) {
  const items = searchSuggestionItems();
  if (!items.length) return;
  searchSuggestionIndex = searchSuggestionIndex < 0
    ? (delta > 0 ? 0 : items.length - 1)
    : (searchSuggestionIndex + delta + items.length) % items.length;
  renderSearchSuggestions();
  const active = dom.searchSuggestions.querySelector(".search-suggestion.active");
  if (active) active.scrollIntoView({ block: "nearest" });
}

function submitSearch() {
  const selectedId = searchSuggestionIndex >= 0 ? searchSuggestionIds[searchSuggestionIndex] : "";
  if (selectedId) {
    selectSearchSuggestion(selectedId);
    return;
  }
  state.query = dom.searchInput.value;
  if (state.view !== "directory") switchView("directory");
  renderDrugList();
  renderDrugDetail();
  closeSearchSuggestions();
  saveUiState();
}

function renderDrugList() {
  if (isLookupStartState()) {
    dom.drugList.innerHTML = `
      <div class="empty-state mobile-start">
        <h3>${escapeHtml(t("findMedicine"))}</h3>
        <p>${escapeHtml(t("findMedicineText"))}</p>
      </div>
    `;
    return;
  }

  if (isLookupShortSearch()) {
    dom.drugList.innerHTML = `
      <div class="empty-state mobile-start">
        <h3>${escapeHtml(t("keepTyping"))}</h3>
        <p>${escapeHtml(t("keepTypingText"))}</p>
      </div>
    `;
    return;
  }

  const drugs = filteredDrugs();
  if (!drugs.length) {
    dom.drugList.innerHTML = `<div class="empty-state">${escapeHtml(t("noMatching"))}</div>`;
    return;
  }

  if (!drugs.some((drug) => drug.id === state.selectedId)) {
    state.selectedId = drugs[0].id;
  }

  dom.drugList.innerHTML = drugs.map((drug) => {
    const displayDrug = localizedDrug(drug);
    const tags = [categoryLabel(drug.category), drug.directSupply ? t("direct") : t("refer")].concat(displayDrug.tags || []).slice(0, 4);
    return `
      <button class="drug-card ${drug.id === state.selectedId ? "active" : ""}" data-id="${escapeHtml(drug.id)}" type="button">
        <h3>${escapeHtml(displayDrug.name)}</h3>
        <p>${escapeHtml(displayDrug.generic)}</p>
        <div class="tag-row">
          ${tags.map((tag) => `<span class="tag ${tagClass(tag)}">${escapeHtml(tag)}</span>`).join("")}
        </div>
      </button>
    `;
  }).join("");
}

function renderListBlock(title, items, emptyText = t("noDataRecorded")) {
  if (!items || !items.length) {
    return `<div class="info-block"><h3>${escapeHtml(title)}</h3><p>${escapeHtml(emptyText)}</p></div>`;
  }
  return `
    <div class="info-block">
      <h3>${escapeHtml(title)}</h3>
      <ul>${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
    </div>
  `;
}

function renderInteractions(interactions) {
  if (!interactions || !interactions.length) {
    return `<div class="info-block"><h3>${escapeHtml(t("interactions"))}</h3><p>${escapeHtml(t("noInteractions"))}</p></div>`;
  }

  return `
    <div class="info-block full">
      <h3>${escapeHtml(t("interactions"))}</h3>
      <ul>
        ${interactions.map((item) => `
          <li><span class="severity ${escapeHtml(item.severity)}">${escapeHtml(localizedSeverity(item.severity))}</span><strong>${escapeHtml(item.with)}:</strong> ${escapeHtml(item.note)}</li>
        `).join("")}
      </ul>
    </div>
  `;
}

function renderReferences(labels) {
  if (!labels || !labels.length) return "";
  return `
    <div class="info-block full">
      <h3>${escapeHtml(t("references"))}</h3>
      <ul>
        ${labels.map((label) => {
          const source = sourceByLabel(label);
          if (!source) return `<li>${escapeHtml(label)}</li>`;
          const displaySource = localizedSource(source);
          return `<li><a href="${escapeHtml(source.url)}" target="_blank" rel="noreferrer">${escapeHtml(displaySource.label)}</a></li>`;
        }).join("")}
      </ul>
    </div>
  `;
}

function renderDrugDetail() {
  if (isLookupStartState()) {
    dom.drugDetail.innerHTML = `
      <div class="empty-state mobile-start detail-start">
        <h3>${escapeHtml(t("clinicalReference"))}</h3>
        <p>${escapeHtml(t("clinicalReferenceText"))}</p>
      </div>
    `;
    return;
  }

  if (isLookupShortSearch()) {
    dom.drugDetail.innerHTML = `
      <div class="empty-state mobile-start detail-start">
        <h3>${escapeHtml(t("noDrugSelected"))}</h3>
        <p>${escapeHtml(t("noDrugSelectedText"))}</p>
      </div>
    `;
    return;
  }

  const baseDrug = getDrug(state.selectedId);
  if (!baseDrug) {
    dom.drugDetail.innerHTML = `<div class="empty-state">${escapeHtml(t("selectDrug"))}</div>`;
    return;
  }

  const drug = localizedDrug(baseDrug);
  const clinical = getClinicalDetails(baseDrug);
  const pregnancyLevel = baseDrug.pregnancy?.level || "review";
  const pregnancyClass = pregnancyLevel === "avoid" ? "rose" : pregnancyLevel === "compatible" ? "green" : "amber";
  const pediatricSummary = drug.pediatric?.summary || "No pediatric data recorded.";
  const calculatorTag = drug.pediatric?.calculator ? `<span class="tag teal">${escapeHtml(t("calculator"))}</span>` : "";
  dom.drugDetail.innerHTML = `
    <div class="detail-title">
      <div>
        <p class="eyebrow">${escapeHtml(categoryLabel(drug.category))}</p>
        <h2>${escapeHtml(drug.name)}</h2>
        <p>${escapeHtml(drug.generic)}</p>
      </div>
      <div class="tag-row">
        <span class="tag ${drug.directSupply ? "green" : "rose"}">${drug.directSupply ? escapeHtml(t("directSupplyTag")) : escapeHtml(t("refer"))}</span>
        <span class="tag ${pregnancyClass}">${escapeHtml(t("pregnancy"))}: ${escapeHtml(localizedPregnancyLevel(pregnancyLevel))}</span>
        ${calculatorTag}
        ${(drug.tags || []).map((tag) => `<span class="tag ${tagClass(tag)}">${escapeHtml(tag)}</span>`).join("")}
      </div>
    </div>

    <div class="detail-grid">
      <div class="info-block full">
        <h3>${escapeHtml(t("supplyStatus"))}</h3>
        <p>${escapeHtml(drug.supplyStatus)}</p>
      </div>
      ${renderListBlock(t("uses"), drug.uses)}
      ${renderListBlock(t("clinicalUses"), clinical.clinicalUses)}
      ${renderListBlock(t("mechanism"), clinical.mechanism)}
      ${renderListBlock(t("adverseEffects"), clinical.adverseEffects)}
      ${renderListBlock(t("overdoseToxicity"), clinical.overdoseToxicity)}
      ${renderListBlock(t("dosageForms"), drug.forms)}
      <div class="info-block">
        <h3>${escapeHtml(t("adultDose"))}</h3>
        <p>${escapeHtml(drug.adultDose?.summary || "No adult dose recorded.")}</p>
        ${drug.adultDose?.max ? `<p><strong>${escapeHtml(t("maximum"))}:</strong> ${escapeHtml(drug.adultDose.max)}</p>` : ""}
        ${drug.adultDose?.notes?.length ? `<ul>${drug.adultDose.notes.map((note) => `<li>${escapeHtml(note)}</li>`).join("")}</ul>` : ""}
      </div>
      <div class="info-block">
        <h3>${escapeHtml(t("children"))}</h3>
        <p>${escapeHtml(pediatricSummary)}</p>
        ${drug.pediatric?.cautions?.length ? `<ul>${drug.pediatric.cautions.map((note) => `<li>${escapeHtml(note)}</li>`).join("")}</ul>` : ""}
      </div>
      <div class="info-block full">
        <h3>${escapeHtml(t("pregnancyBreastfeeding"))}</h3>
        <p>${escapeHtml(drug.pregnancy?.summary || "Ask a health professional before use.")}</p>
      </div>
      ${renderInteractions(drug.interactions)}
      ${renderListBlock(t("contraindications"), drug.contraindications)}
      ${renderListBlock(t("counseling"), drug.counseling)}
      ${renderListBlock(t("redFlags"), drug.redFlags)}
      ${renderReferences(baseDrug.references)}
    </div>
  `;
}

function renderCalcOptions() {
  const previous = dom.calcDrug.value;
  const options = allDrugs()
    .filter((drug) => drug.pediatric?.calculator)
    .map((drug) => `<option value="${escapeHtml(drug.id)}">${escapeHtml(localizedDrug(drug).name)}</option>`)
    .join("");
  dom.calcDrug.innerHTML = options;
  if (previous && allDrugs().some((drug) => drug.id === previous && drug.pediatric?.calculator)) {
    dom.calcDrug.value = previous;
  }
  updateCalcConcentration(false);
}

function updateCalcConcentration(clearResult = true) {
  const calc = getDrug(dom.calcDrug.value)?.pediatric?.calculator;
  const defaultConcentration = calc?.concentrationMgPer5Ml || "";
  const needsConcentration = Boolean(calc?.doseMgKg || defaultConcentration);
  dom.calcConcentration.disabled = !needsConcentration;
  dom.calcConcentration.value = defaultConcentration;
  dom.calcConcentration.placeholder = needsConcentration ? "" : t("notNeeded");
  if (clearResult) dom.calcResult.innerHTML = "";
}

function renderInteractionOptions() {
  dom.interactionDrug.innerHTML = allDrugs()
    .map((drug) => `<option value="${escapeHtml(drug.id)}">${escapeHtml(localizedDrug(drug).name)}</option>`)
    .join("");
}

function renderSelectedInteractions() {
  if (!state.interactionIds.length) {
    dom.selectedInteractions.innerHTML = `<span class="chip">${escapeHtml(t("noSelectedAppDrugs"))}</span>`;
    return;
  }
  dom.selectedInteractions.innerHTML = state.interactionIds.map((id) => {
    const drug = localizedDrug(getDrug(id));
    return `
      <span class="chip">
        ${escapeHtml(drug.name)}
        <button class="tiny-button" data-remove-interaction="${escapeHtml(id)}" type="button">${escapeHtml(t("remove"))}</button>
      </span>
    `;
  }).join("");
}

function renderSupplyGuide() {
  dom.supplyGuide.innerHTML = SUPPLY_GUIDE.map((item, index) => localizedSupplyItem(item, index)).map((item) => `
    <article class="supply-card">
      <h3>${escapeHtml(item.title)}</h3>
      <p><strong>${escapeHtml(t("options"))}</strong></p>
      <ul>${item.options.map((text) => `<li>${escapeHtml(text)}</li>`).join("")}</ul>
      <p><strong>${escapeHtml(t("refer"))}</strong></p>
      <ul>${item.refer.map((text) => `<li>${escapeHtml(text)}</li>`).join("")}</ul>
    </article>
  `).join("");
}

function renderSources() {
  dom.sourceList.innerHTML = SOURCE_LIBRARY.map((source) => localizedSource(source)).map((source) => `
    <article class="source-item">
      <div>
        <a href="${escapeHtml(source.url)}" target="_blank" rel="noreferrer">${escapeHtml(source.label)}</a>
        <p>${escapeHtml(source.note)}</p>
      </div>
      <span class="tag teal">${escapeHtml(t("open"))}</span>
    </article>
  `).join("");
}

function switchView(view) {
  state.view = view;
  document.querySelectorAll(".view").forEach((element) => {
    element.classList.toggle("active-view", element.id === `${view}View`);
  });
  document.querySelectorAll(".view-tab").forEach((button) => {
    button.classList.toggle("active", button.dataset.view === view);
  });
  syncMagicNav();
  window.setTimeout(syncMagicNav, 80);
  saveUiState();
}

function syncMagicNav() {
  const nav = document.querySelector(".view-tabs");
  if (!nav) return;
  const active = nav.querySelector(".view-tab.active") || nav.querySelector(".view-tab");
  if (!active) return;

  const updateMagicNav = () => {
    const navRect = nav.getBoundingClientRect();
    const activeRect = active.getBoundingClientRect();
    if (!navRect.width || !activeRect.width) return;

    nav.style.setProperty("--magic-x", `${Math.round(activeRect.left - navRect.left)}px`);
    nav.style.setProperty("--magic-y", `${Math.round(activeRect.top - navRect.top)}px`);
    nav.style.setProperty("--magic-w", `${Math.round(activeRect.width)}px`);
    nav.style.setProperty("--magic-h", `${Math.round(activeRect.height)}px`);
  };

  updateMagicNav();
  window.requestAnimationFrame(updateMagicNav);
}

if ("ResizeObserver" in window) {
  const navResizeObserver = new ResizeObserver(syncMagicNav);
  window.addEventListener("DOMContentLoaded", () => {
    const nav = document.querySelector(".view-tabs");
    if (nav) navResizeObserver.observe(nav);
    document.querySelectorAll(".view-tab").forEach((button) => navResizeObserver.observe(button));
  });
}

function renderAll() {
  applyLanguage();
  applyTheme();
  renderDrugList();
  renderDrugDetail();
  renderCalcOptions();
  renderInteractionOptions();
  renderSelectedInteractions();
  renderSupplyGuide();
  renderSources();
  renderSearchSuggestions();
  syncMagicNav();
}

function calculateDose() {
  const baseDrug = getDrug(dom.calcDrug.value);
  const drug = localizedDrug(baseDrug);
  const calc = drug?.pediatric?.calculator;
  const weight = Number(dom.calcWeight.value);
  const ageMonths = Number(dom.calcAge.value);
  const concentration = Number(dom.calcConcentration.value);

  if (!drug || !calc) {
    dom.calcResult.innerHTML = `<p>${escapeHtml(t("validWeightCalculator"))}</p>`;
    return;
  }

  if (calc.ors) {
    if (!weight || weight <= 0) {
      dom.calcResult.innerHTML = `<p>${escapeHtml(t("validWeightCalculator"))}</p>`;
      return;
    }
    const planA = weight < 10 ? t("orsPlanSmall") : weight < 30 ? t("orsPlanChild") : t("orsPlanOlder");
    dom.calcResult.innerHTML = `
      <p><strong>${escapeHtml(drug.name)}</strong></p>
      <p>${escapeHtml(planA)}</p>
      <p>${escapeHtml(t("moderateDehydration"))}</p>
    `;
    return;
  }

  if (Array.isArray(calc.ageBands) && calc.ageBands.length) {
    if (!Number.isFinite(ageMonths) || ageMonths < 0) {
      dom.calcResult.innerHTML = `<p>${escapeHtml(t("validAgeCalculator"))}</p>`;
      return;
    }

    const band = calc.ageBands.find((item) => {
      const min = item.minAgeMonths ?? 0;
      const max = item.maxAgeMonths;
      return ageMonths >= min && (max == null || ageMonths <= max);
    });

    if (!band) {
      dom.calcResult.innerHTML = `<p><span class="severity high">${escapeHtml(t("refer"))}</span>${escapeHtml(calc.referralAgeText || t("selectDrug"))}</p>`;
      return;
    }

    const ageWarning = calc.minAgeMonths != null && ageMonths < calc.minAgeMonths
      ? `<p><span class="severity high">${escapeHtml(t("refer"))}</span> ${escapeHtml(calc.referralAgeText)}</p>`
      : "";
    const doseMin = Number(band.doseMgMin ?? band.doseMg);
    const doseMax = Number(band.doseMgMax ?? band.doseMgMin ?? band.doseMg);
    const isRange = Number.isFinite(doseMin) && Number.isFinite(doseMax) && doseMin !== doseMax;
    const doseText = band.doseText || (isRange
      ? `${formatNumber(doseMin)} ${t("to")} ${formatNumber(doseMax)} mg ${t("perDose")}`
      : `${formatNumber(doseMax)} ${t("mgPerDose")}`);
    const concentrationValue = concentration > 0 ? concentration : (calc.concentrationMgPer5Ml || band.concentrationMgPer5Ml || 0);
    let volumeText = calc.noLiquidVolumeText || t("notApplicable");

    if (Number.isFinite(Number(band.fixedVolumeMl))) {
      volumeText = `${formatNumber(Number(band.fixedVolumeMl), Number(band.fixedVolumeMl) < 1 ? 2 : 1)} mL ${t("perDose")}`;
    } else if (Number.isFinite(doseMin) && Number.isFinite(doseMax) && concentrationValue > 0) {
      const mgPerMl = concentrationValue / 5;
      const minMl = doseMin / mgPerMl;
      const maxMl = doseMax / mgPerMl;
      volumeText = isRange
        ? `${formatNumber(minMl)} ${t("to")} ${formatNumber(maxMl)} mL ${t("perDose")} ${t("atStrength")} ${formatNumber(concentrationValue)} mg/5 mL`
        : `${formatNumber(maxMl)} mL ${t("perDose")} ${t("atStrength")} ${formatNumber(concentrationValue)} mg/5 mL`;
    } else if (!calc.noLiquidVolumeText) {
      volumeText = t("notApplicable");
    }

    const dailyMaxText = band.maxDailyText
      || (band.maxDailyMg ? `${formatNumber(band.maxDailyMg)} ${t("mgPerDay")}` : "")
      || (band.maxDailyDoses ? `${formatNumber(band.maxDailyDoses)} ${t("dosesPerDay")}` : "")
      || t("verifyLabel");

    dom.calcResult.innerHTML = `
      ${ageWarning}
      <table>
        <tbody>
          <tr><th>${escapeHtml(t("drug"))}</th><td>${escapeHtml(drug.name)}</td></tr>
          <tr><th>${escapeHtml(t("ageBand"))}</th><td>${escapeHtml(band.label)}</td></tr>
          <tr><th>${escapeHtml(t("dose"))}</th><td>${escapeHtml(doseText)}</td></tr>
          <tr><th>${escapeHtml(t("liquidVolume"))}</th><td>${escapeHtml(volumeText)}</td></tr>
          <tr><th>${escapeHtml(t("frequency"))}</th><td>${escapeHtml(band.frequency || t("verifyLabel"))}</td></tr>
          <tr><th>${escapeHtml(t("dailyMaximum"))}</th><td>${escapeHtml(dailyMaxText)}</td></tr>
        </tbody>
      </table>
      <p>${escapeHtml(t("verifyLabel"))}</p>
    `;
    return;
  }

  if (!weight || weight <= 0) {
    dom.calcResult.innerHTML = `<p>${escapeHtml(t("validWeightCalculator"))}</p>`;
    return;
  }

  if (!calc.doseMgKg || !concentration || concentration <= 0) {
    dom.calcResult.innerHTML = `<p>${escapeHtml(calc.doseMgKg ? t("concentrationNeeded") : t("numericCalculatorUnavailable"))}</p>`;
    return;
  }

  const rawDoseMg = weight * calc.doseMgKg;
  const cappedDoseMg = calc.maxSingleMg ? Math.min(rawDoseMg, calc.maxSingleMg) : rawDoseMg;
  const mgPerMl = concentration / 5;
  const mlPerDose = cappedDoseMg / mgPerMl;
  const rawDailyMax = weight * calc.maxDailyMgKg;
  const dailyMax = calc.maxDailyMgAbsolute ? Math.min(rawDailyMax, calc.maxDailyMgAbsolute) : rawDailyMax;
  const intervalDoses = calc.intervalHours ? Math.floor(24 / calc.intervalHours) : "";
  const dailyByDose = cappedDoseMg ? Math.floor(dailyMax / cappedDoseMg) : "";
  const doseLimitText = intervalDoses && dailyByDose ? Math.min(intervalDoses, dailyByDose) : dailyByDose || intervalDoses || t("labelDirections");
  const ageWarning = Number.isFinite(ageMonths) && ageMonths < calc.minAgeMonths
    ? `<p><span class="severity high">${escapeHtml(t("refer"))}</span> ${escapeHtml(calc.referralAgeText)}</p>`
    : "";

  dom.calcResult.innerHTML = `
    ${ageWarning}
    <table>
      <tbody>
        <tr><th>${escapeHtml(t("drug"))}</th><td>${escapeHtml(drug.name)}</td></tr>
        <tr><th>${escapeHtml(t("formula"))}</th><td>${escapeHtml(calc.doseMgKg)} ${escapeHtml(t("mgKgPerDose"))}</td></tr>
        <tr><th>${escapeHtml(t("dose"))}</th><td>${cappedDoseMg.toFixed(0)} ${escapeHtml(t("mgPerDose"))}${rawDoseMg !== cappedDoseMg ? ` (${escapeHtml(t("cappedByMax"))})` : ""}</td></tr>
        <tr><th>${escapeHtml(t("liquidVolume"))}</th><td>${mlPerDose.toFixed(1)} mL ${escapeHtml(t("perDose"))} ${escapeHtml(t("atStrength"))} ${escapeHtml(concentration)} mg/5 mL</td></tr>
        <tr><th>${escapeHtml(t("interval"))}</th><td>${escapeHtml(calc.intervalHours)} h</td></tr>
        <tr><th>${escapeHtml(t("dailyMaximum"))}</th><td>${dailyMax.toFixed(0)} ${escapeHtml(t("mgPerDay"))}, ${escapeHtml(doseLimitText)} ${escapeHtml(t("dosesPerDay"))}</td></tr>
      </tbody>
    </table>
    <p>${escapeHtml(t("verifyLabel"))}</p>
  `;
}

function checkInteractionMatch(interaction, terms) {
  return terms.some((term) => interaction.terms?.some((known) => normalize(term).includes(normalize(known)) || normalize(known).includes(normalize(term))));
}

function parsePatientTerms() {
  return dom.patientMeds.value
    .split(/[\n,;]+/)
    .map((term) => term.trim())
    .filter(Boolean);
}

function checkInteractions() {
  const selectedDrugs = state.interactionIds.map(getDrug).filter(Boolean);
  const patientTerms = parsePatientTerms();
  const selectedNames = selectedDrugs.flatMap((drug) => {
    const displayDrug = localizedDrug(drug);
    return [drug.name, drug.generic, ...(drug.tags || []), displayDrug.name, displayDrug.generic, ...(displayDrug.tags || [])];
  });
  const terms = [...patientTerms, ...selectedNames];
  const findings = [];

  selectedDrugs.forEach((drug) => {
    const displayDrug = localizedDrug(drug);
    (drug.interactions || []).forEach((interaction, interactionIndex) => {
      if (checkInteractionMatch(interaction, terms)) {
        const displayInteraction = displayDrug.interactions?.[interactionIndex] || interaction;
        findings.push({
          drug: displayDrug.name,
          with: displayInteraction.with,
          severity: interaction.severity,
          note: displayInteraction.note
        });
      }
    });
  });

  selectedDrugs.forEach((drugA, index) => {
    selectedDrugs.slice(index + 1).forEach((drugB) => {
      const termsB = [drugB.name, drugB.generic, ...(drugB.tags || [])];
      const displayDrugA = localizedDrug(drugA);
      const displayDrugB = localizedDrug(drugB);
      (drugA.interactions || []).forEach((interaction, interactionIndex) => {
        if (checkInteractionMatch(interaction, termsB)) {
          const displayInteraction = displayDrugA.interactions?.[interactionIndex] || interaction;
          findings.push({ drug: displayDrugA.name, with: displayDrugB.name, severity: interaction.severity, note: displayInteraction.note });
        }
      });
      const termsA = [drugA.name, drugA.generic, ...(drugA.tags || [])];
      (drugB.interactions || []).forEach((interaction, interactionIndex) => {
        if (checkInteractionMatch(interaction, termsA)) {
          const displayInteraction = displayDrugB.interactions?.[interactionIndex] || interaction;
          findings.push({ drug: displayDrugB.name, with: displayDrugA.name, severity: interaction.severity, note: displayInteraction.note });
        }
      });
    });
  });

  const unique = findings.filter((item, index, array) => {
    const key = `${item.drug}|${item.with}|${item.note}`;
    return array.findIndex((other) => `${other.drug}|${other.with}|${other.note}` === key) === index;
  });

  if (!unique.length) {
    dom.interactionResult.innerHTML = `<p>${escapeHtml(t("noInteractionHit"))}</p>`;
    return;
  }

  dom.interactionResult.innerHTML = `
    <ul>
      ${unique.map((item) => `
        <li><span class="severity ${escapeHtml(item.severity)}">${escapeHtml(localizedSeverity(item.severity))}</span><strong>${escapeHtml(item.drug)} ${escapeHtml(t("with"))} ${escapeHtml(item.with)}:</strong> ${escapeHtml(item.note)}</li>
      `).join("")}
    </ul>
  `;
}

function resetCustomData() {
  if (!confirm(t("clearConfirm"))) return;
  customDrugs = [];
  saveCustomDrugs(customDrugs);
  state.selectedId = BASE_DRUGS[0].id;
  renderAll();
}

function bindEvents() {
  dom.languageSelect.addEventListener("change", (event) => {
    state.lang = event.target.value;
    dom.calcResult.innerHTML = "";
    dom.interactionResult.innerHTML = "";
    renderAll();
    syncMagicNav();
    saveUiState();
  });

  dom.themeToggle.addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    applyTheme();
    saveUiState();
  });

  dom.searchInput.addEventListener("input", (event) => {
    state.query = event.target.value;
    if (state.view !== "directory") {
      switchView("directory");
    }
    renderDrugList();
    renderDrugDetail();
    openSearchSuggestions();
    saveUiState();
  });

  dom.searchInput.addEventListener("focus", () => {
    openSearchSuggestions();
  });

  dom.searchInput.addEventListener("keydown", (event) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (!searchSuggestionsOpen) openSearchSuggestions();
      moveSearchSuggestion(1);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (!searchSuggestionsOpen) openSearchSuggestions();
      moveSearchSuggestion(-1);
    } else if (event.key === "Enter") {
      event.preventDefault();
      submitSearch();
    } else if (event.key === "Escape") {
      closeSearchSuggestions();
    }
  });

  dom.searchSubmit.addEventListener("click", () => {
    if (!normalize(dom.searchInput.value) && !searchSuggestionsOpen) {
      openSearchSuggestions();
      dom.searchInput.focus();
      return;
    }
    submitSearch();
  });

  dom.searchSuggestions.addEventListener("pointerdown", (event) => {
    const option = event.target.closest(".search-suggestion[data-id]");
    if (!option) return;
    event.preventDefault();
    selectSearchSuggestion(option.dataset.id);
  });

  document.addEventListener("pointerdown", (event) => {
    if (event.target.closest(".search-control")) return;
    closeSearchSuggestions();
  });

  dom.directOnly.addEventListener("change", (event) => {
    state.directOnly = event.target.checked;
    renderDrugList();
    renderDrugDetail();
    renderSearchSuggestions();
    saveUiState();
  });

  document.querySelectorAll(".filter-pill").forEach((button) => {
    button.addEventListener("click", () => {
      state.filter = button.dataset.filter;
      document.querySelectorAll(".filter-pill").forEach((item) => item.classList.toggle("active", item === button));
      renderDrugList();
      renderDrugDetail();
      renderSearchSuggestions();
      saveUiState();
    });
  });

  document.querySelectorAll(".view-tab").forEach((button) => {
    button.addEventListener("click", () => switchView(button.dataset.view));
  });

  dom.drugList.addEventListener("click", (event) => {
    const card = event.target.closest(".drug-card");
    if (!card) return;
    state.selectedId = card.dataset.id;
    renderDrugList();
    renderDrugDetail();
    saveUiState();
  });

  dom.calcDrug.addEventListener("change", () => {
    updateCalcConcentration();
  });

  dom.calculateDose.addEventListener("click", calculateDose);

  dom.addInteractionDrug.addEventListener("click", () => {
    const id = dom.interactionDrug.value;
    if (!state.interactionIds.includes(id)) {
      state.interactionIds.push(id);
      renderSelectedInteractions();
      saveUiState();
    }
  });

  dom.selectedInteractions.addEventListener("click", (event) => {
    const removeId = event.target.dataset.removeInteraction;
    if (!removeId) return;
    state.interactionIds = state.interactionIds.filter((id) => id !== removeId);
    renderSelectedInteractions();
    saveUiState();
  });

  dom.checkInteractions.addEventListener("click", checkInteractions);
  dom.resetData.addEventListener("click", resetCustomData);
}

function syncControlsFromState() {
  document.querySelectorAll(".filter-pill").forEach((button) => {
    button.classList.toggle("active", button.dataset.filter === state.filter);
  });
  dom.languageSelect.value = state.lang;
  dom.searchInput.value = state.query;
  dom.directOnly.checked = state.directOnly;
}

function registerServiceWorker() {
  if (!("serviceWorker" in navigator) || location.protocol === "file:") return;
  navigator.serviceWorker.register("service-worker.js").catch(() => {});
}

if (window.matchMedia) {
  window.matchMedia("(max-width: 680px)").addEventListener("change", () => {
    renderDrugList();
    renderDrugDetail();
  });
}

window.addEventListener("resize", syncMagicNav);
window.addEventListener("orientationchange", syncMagicNav);
window.addEventListener("load", syncMagicNav);
if (document.fonts?.ready) document.fonts.ready.then(syncMagicNav).catch(() => {});

restoreUiState();
syncControlsFromState();
bindEvents();
switchView(state.view);
renderAll();
syncMagicNav();
registerServiceWorker();
