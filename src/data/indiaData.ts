import { ServiceCategory, LegalTerm, CasteCategory, AreaType, OccupationStatus, StudentLevel, WorkingType, GenderOption } from "../types";

export const INDIAN_STATES_AND_UTS = [
  // 28 States
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  // 8 Union Territories
  "Andaman and Nicobar Islands",
  "Chandigarh",
  "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi (NCT)",
  "Jammu and Kashmir",
  "Ladakh",
  "Lakshadweep",
  "Puducherry",
];

export const GENDER_OPTIONS: { id: GenderOption; label: string; description: string }[] = [
  { id: "Female", label: "Female", description: "Unlocks women-centric schemes (Ladli Behna, Sukanya Samriddhi, PMMVY, Stand-Up India, etc.)" },
  { id: "Male", label: "Male", description: "Eligible for standard central & state individual welfare & enterprise schemes" },
  { id: "Other", label: "Other / Transgender", description: "Eligible for SMILE scheme, transgender welfare boards & specialized state benefits" },
];

export const CASTE_CATEGORIES: { id: CasteCategory; label: string; description: string }[] = [
  { id: "General", label: "General (Open Category)", description: "Unreserved social category" },
  { id: "EWS", label: "EWS (Economically Weaker Section)", description: "General category with family income below ₹8 Lakhs/year" },
  { id: "OBC", label: "OBC (Other Backward Classes)", description: "Non-Creamy Layer (< ₹8L) / Creamy Layer" },
  { id: "SC", label: "SC (Scheduled Castes)", description: "Eligible for specialized Central & State welfare and education schemes" },
  { id: "ST", label: "ST (Scheduled Tribes)", description: "Eligible for tribal welfare, scholarships, and forest rights schemes" },
];

export const AREA_TYPES: { id: AreaType; label: string; description: string }[] = [
  { id: "Rural", label: "Rural (Village / Gram Panchayat)", description: "Eligible for PM-KISAN, MGNREGA, PMAY-Gramin, etc." },
  { id: "Urban", label: "Urban (City / Municipality / Metro)", description: "Eligible for PMAY-Urban, PM SVANidhi, Smart City initiatives, etc." },
];

export const INCOME_SLABS = [
  { id: "below_1lakh", label: "Below ₹1 Lakh (BPL / Antyodaya)", note: "Eligible for maximum subsidized food, housing, healthcare & state social security" },
  { id: "1_to_2.5lakh", label: "₹1 Lakh - ₹2.5 Lakhs", note: "Eligible for most central post-matric scholarships & welfare programs" },
  { id: "2.5_to_5lakh", label: "₹2.5 Lakhs - ₹5 Lakhs", note: "Eligible for Ayushman Bharat (if listed), state health cards, student loans" },
  { id: "5_to_8lakh", label: "₹5 Lakhs - ₹8 Lakhs", note: "Qualifies under EWS and OBC-NCL ceilings (subject to assets)" },
  { id: "8_to_15lakh", label: "₹8 Lakhs - ₹15 Lakhs", note: "Eligible for credit-linked subsidies, general education loans, start-up grants" },
  { id: "above_15lakh", label: "Above ₹15 Lakhs", note: "Eligible for general enterprise loans, taxation benefits, MSME registration" },
];

export const OCCUPATION_OPTIONS: { id: OccupationStatus; label: string; hint: string }[] = [
  { id: "student", label: "Student", hint: "School, College, University, Competitive exams" },
  { id: "working", label: "Working / Employed", hint: "Job, Business, Farming, Defence, Freelance" },
  { id: "housewife_househusband", label: "Housewife / Househusband (Homemaker)", hint: "Women welfare, Mahila schemes, Subsidies" },
  { id: "unemployed", label: "Unemployed / Seeking Work", hint: "Unemployment allowance, Skill training, Rojgar schemes" },
  { id: "retired", label: "Retired / Senior Citizen", hint: "Pensions, Senior Citizen savings, Vayoshri, Health benefits" },
  { id: "other", label: "Other", hint: "Special category or other occupational status" },
];

export const STUDENT_LEVEL_OPTIONS: { id: StudentLevel; label: string }[] = [
  { id: "school", label: "School (Up to Class 10)" },
  { id: "11th_12th", label: "11th and 12th (Higher Secondary / Intermediate)" },
  { id: "undergraduate", label: "Undergraduate (BA, BSc, BTech, BCom, MBBS, etc.)" },
  { id: "postgraduate", label: "Postgraduate (MA, MSc, MTech, MBA, MD, etc.)" },
  { id: "phd", label: "PhD / Doctoral Research Fellow" },
];

export const WORKING_TYPE_OPTIONS: { id: WorkingType; label: string }[] = [
  { id: "agriculture", label: "Agriculture (Farmer, Cultivator, Agri-worker)" },
  { id: "business", label: "Business (MSME, Trader, Shopkeeper, Enterprise)" },
  { id: "job", label: "Job (Private Salaried, Corporate, Govt Employee)" },
  { id: "freelancer", label: "Freelancer / Self-Employed / Gig Worker" },
  { id: "army", label: "Army / Armed Forces / Ex-Servicemen / Paramilitary" },
  { id: "other", label: "Other Informal / Daily Wage Work" },
];

export const INDIAN_SCHEME_CATEGORIES: ServiceCategory[] = [
  {
    id: "agriculture",
    name: "Farmers & Agriculture",
    iconName: "Tractor",
    description: "PM-KISAN ₹6,000/yr, PM Fasal Bima Yojana, Kisan Credit Card (KCC), Agri-infrastructure fund.",
    popularInquiries: [
      "Am I eligible for PM-KISAN ₹6,000 yearly benefit and how do I complete e-KYC?",
      "How can I apply for a Kisan Credit Card (KCC) for subsidized crop loan interest?",
      "How to claim crop damage insurance under PM Fasal Bima Yojana (PMFBY)?",
    ],
  },
  {
    id: "education",
    name: "Scholarships & Education",
    iconName: "GraduationCap",
    description: "National Scholarship Portal (NSP), Post-Matric SC/ST/OBC, Vidyasaarathi, AICTE Pragati, PM-USP.",
    popularInquiries: [
      "Which Central and State scholarships am I eligible for based on my caste and family income?",
      "What is the step-by-step application process on the National Scholarship Portal (NSP)?",
      "What documents are needed for Post-Matric Scholarship verification by the college?",
    ],
  },
  {
    id: "healthcare",
    name: "Healthcare & Ayushman Bharat",
    iconName: "HeartPulse",
    description: "Ayushman Bharat PM-JAY (₹5 Lakh free cover), Jan Aushadhi generic medicines, State Health Schemes.",
    popularInquiries: [
      "How do I check if my name is in the SECC list for Ayushman Card (PM-JAY)?",
      "Which government schemes provide financial assistance for major surgeries and cancer treatments?",
      "Can senior citizens aged 70+ get the newly expanded Ayushman Bharat health insurance?",
    ],
  },
  {
    id: "women_child",
    name: "Women & Child Schemes",
    iconName: "Users",
    description: "Sukanya Samriddhi Yojana, PM Matru Vandana, Ladli Behna / Gruha Lakshmi, Lakhpati Didi SHGs.",
    popularInquiries: [
      "How do I open a Sukanya Samriddhi account in Post Office / Bank and what are the tax benefits?",
      "What are the cash benefits under Pradhan Mantri Matru Vandana Yojana (PMMVY) for pregnancy?",
      "What are the state monthly cash support schemes for women (e.g. Ladli Behna, Gruha Lakshmi, Mahalakshmi)?",
    ],
  },
  {
    id: "business_msme",
    name: "Business, Loans & MSME",
    iconName: "Briefcase",
    description: "PM Mudra Yojana (Shishu, Kishore, Tarun), PMEGP subsidy, PM SVANidhi street vendor loans, Stand-Up India.",
    popularInquiries: [
      "How do I get a collateral-free loan up to ₹10 Lakhs or ₹20 Lakhs under PM Mudra Yojana?",
      "What is the 35% government subsidy under Prime Minister Employment Generation Programme (PMEGP)?",
      "How can street vendors or small traders get a ₹10,000 to ₹50,000 loan under PM SVANidhi?",
    ],
  },
  {
    id: "housing_social",
    name: "Housing & Social Security",
    iconName: "Home",
    description: "PM Awas Yojana (PMAY Gramin & Urban), Atal Pension Yojana, PM Shram Yogi Maan-dhan, Ration Card.",
    popularInquiries: [
      "What is the eligibility and subsidy amount for house construction under PM Awas Yojana (PMAY)?",
      "How does Atal Pension Yojana (APY) work to guarantee ₹1,000 to ₹5,000 monthly pension?",
      "How can I apply for a new Ration Card or link my Aadhaar with existing Ration Card?",
    ],
  },
];

export const INDIAN_LEGAL_TERMS: LegalTerm[] = [
  {
    term: "Aadhaar-DBT (Direct Benefit Transfer) Seeding",
    plainMeaning: "Linking your bank account directly with your Aadhaar number at NPCI mapper, which is mandatory for government scheme money to be credited directly.",
    example: "Visiting your bank branch to submit Aadhaar DBT mandate form so PM-KISAN or scholarship funds don't bounce.",
    context: "All Central & State Direct Benefit Schemes",
  },
  {
    term: "Domicile / PRTC (Permanent Resident Certificate)",
    plainMeaning: "An official certificate issued by the Tehsildar/Revenue department confirming you are a permanent resident of that particular Indian state or UT.",
    example: "Required to claim 85% state quota seats in engineering/medical colleges or state-sponsored welfare stipends.",
    context: "State Govt Schemes & Admissions",
  },
  {
    term: "Income Certificate & OBC Non-Creamy Layer (NCL)",
    plainMeaning: "Revenue certificate certifying your family's annual income. For OBC, family income from salary/agriculture below ₹8 Lakhs qualifies for 27% reservation.",
    example: "Submitting a valid financial year Income Certificate issued by Sub-Divisional Magistrate (SDM) or Tehsildar.",
    context: "Scholarships, Subsidies & Quotas",
  },
  {
    term: "EWS (Economically Weaker Section) Certificate",
    plainMeaning: "Statutory certificate granting 10% reservation in government jobs and central schemes for General category individuals with annual family income under ₹8 Lakhs.",
    example: "Applying for EWS certificate through the state e-District portal or local Tehsil before UPSC/SSC or college admission.",
    context: "Reservations & Central Schemes",
  },
  {
    term: "Caste / Category Certificate (Jati Praman Patra)",
    plainMeaning: "Statutory legal proof of belonging to SC, ST, or OBC category issued by authorized district revenue authorities.",
    example: "Must be digitally verified on the State e-District portal before applying for National Scholarship Portal (NSP).",
    context: "Affirmative Action & Welfare Benefits",
  },
  {
    term: "RoR / 7/12 Extract / Khasra-Khatauni",
    plainMeaning: "Record of Rights from the state land revenue department establishing ownership, survey number, and area of agricultural land.",
    example: "Essential document upload for PM-KISAN, PMFBY crop insurance, and agricultural solar pump subsidies (KUSUM).",
    context: "Farmers, Agriculture & Land Rights",
  },
  {
    term: "Ration Card (NFSA - AAY / PHH / NPHH)",
    plainMeaning: "Document issued by Food & Civil Supplies Dept. Antyodaya (AAY) for poorest families (35kg grains), Priority Household (PHH) for BPL families.",
    example: "Serves as crucial baseline proof of economic vulnerability for housing, free rations, and Ayushman Bharat inclusion.",
    context: "Food Security & Welfare Inclusion",
  },
  {
    term: "DigiLocker Verification",
    plainMeaning: "Ministry of Electronics & IT cloud repository providing legally valid electronic versions of Indian official documents under Rule 9A of IT Rules 2016.",
    example: "Pulling driving licence, marksheet, or caste certificate directly into government portals without manual physical attestation.",
    context: "Paperless Government Applications",
  },
];
