import { JurisdictionOption, LegalTerm, ServiceCategory } from "../types";

export const JURISDICTIONS: JurisdictionOption[] = [
  { id: "us-federal", label: "US Federal (National Laws & Agencies)", country: "United States" },
  { id: "us-ca", label: "California (CA State & Local)", country: "United States" },
  { id: "us-ny", label: "New York (NY State & NYC)", country: "United States" },
  { id: "us-tx", label: "Texas (TX State & Local)", country: "United States" },
  { id: "us-fl", label: "Florida (FL State & Local)", country: "United States" },
  { id: "us-il", label: "Illinois (IL State & Cook County)", country: "United States" },
  { id: "us-wa", label: "Washington (WA State)", country: "United States" },
  { id: "uk-national", label: "United Kingdom (Gov.uk / HMRC)", country: "United Kingdom" },
  { id: "ca-federal", label: "Canada (Federal & Provincial)", country: "Canada" },
  { id: "in-central", label: "India (Central & State Services)", country: "India" },
  { id: "au-commonwealth", label: "Australia (Commonwealth & State)", country: "Australia" },
  { id: "general", label: "General / Other Jurisdiction", country: "Global" },
];

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: "identity",
    name: "Passports, IDs & Citizenship",
    iconName: "FileBadge",
    description: "Passport renewal, REAL ID, name changes, birth certificate copies, citizenship.",
    popularInquiries: [
      "How do I renew an expired passport and what are the expedited fees?",
      "What documents are required to obtain a REAL ID driver's license?",
      "How can I replace a lost social security card or birth certificate?",
    ],
  },
  {
    id: "business",
    name: "Business & Legal Registration",
    iconName: "Building2",
    description: "LLC setup, EIN tax IDs, local zoning permits, business licenses, trademark filing.",
    popularInquiries: [
      "What are the mandatory legal requirements and filings to start an LLC?",
      "Do I need a federal EIN number for a single-member LLC or sole proprietorship?",
      "How do I obtain a local commercial permit or health license for food services?",
    ],
  },
  {
    id: "housing",
    name: "Housing, Tenancy & Property",
    iconName: "Home",
    description: "Tenant rights, security deposit returns, lease termination, eviction notices.",
    popularInquiries: [
      "What legal notice must a landlord provide before raising rent or evicting?",
      "Can a landlord legally withhold my security deposit for normal wear and tear?",
      "What are my rights if my apartment heating or water stops working?",
    ],
  },
  {
    id: "benefits",
    name: "Healthcare & Social Benefits",
    iconName: "HeartHandshake",
    description: "Medicare, Medicaid, SNAP food benefits, Social Security Disability, Unemployment.",
    popularInquiries: [
      "What are the exact income eligibility criteria for Medicaid and SNAP benefits?",
      "How does Social Security Disability Insurance (SSDI) application work?",
      "How do I legally appeal a denied unemployment insurance claim?",
    ],
  },
  {
    id: "courts",
    name: "Courts, Citations & Civil Rights",
    iconName: "Scale",
    description: "Small claims court, traffic citation defense, power of attorney, notary rules.",
    popularInquiries: [
      "What is the maximum dollar limit and procedure for Small Claims Court?",
      "How do I create a legally binding Medical Power of Attorney?",
      "What are the statutory deadlines to contest a traffic or parking citation?",
    ],
  },
  {
    id: "tax",
    name: "Taxes & Regulatory Filings",
    iconName: "Receipt",
    description: "Tax filing deadlines, 1099 independent contractor rules, tax relief, audits.",
    popularInquiries: [
      "What are the quarterly estimated tax obligations for freelance 1099 workers?",
      "What happens if I miss the federal tax filing deadline and how do I file an extension?",
      "What deductions require mandatory itemized receipts vs standard deduction?",
    ],
  },
];

export const COMMON_LEGAL_TERMS: LegalTerm[] = [
  {
    term: "Affidavit",
    plainMeaning: "A written statement confirmed by oath or affirmation, for use as evidence in court or official government filings.",
    example: "Signing an affidavit of lost passport or affidavit of financial support.",
    context: "Courts, Immigration, Licensing",
  },
  {
    term: "Statute of Limitations / Statutory Deadline",
    plainMeaning: "The legally mandated maximum time limit within which legal action, appeal, or official response must be initiated.",
    example: "Filing an eviction contest within 5 business days of receiving a notice.",
    context: "Courts, Administrative Appeals, Tax",
  },
  {
    term: "Power of Attorney (POA)",
    plainMeaning: "A legal document giving one person the authority to make financial or medical decisions on behalf of another.",
    example: "Granting durable power of attorney to an adult child to manage health decisions.",
    context: "Civil Rights, Healthcare, Estate",
  },
  {
    term: "Subpoena",
    plainMeaning: "An official written court order compelling someone to produce documents or testify as a witness under legal penalty.",
    example: "Receiving a subpoena duces tecum to provide business accounting records.",
    context: "Courts & Dispute Resolution",
  },
  {
    term: "Notarization",
    plainMeaning: "The official fraud-deterrent process of verifying the identity of a document signer by a licensed public official (Notary Public).",
    example: "Notarizing a deed transfer or passport consent form for a minor child.",
    context: "Government Documentation, Real Estate",
  },
  {
    term: "Indemnity / Hold Harmless",
    plainMeaning: "An agreement where one party promises to compensate or protect another party against legal liability, damages, or losses.",
    example: "A vendor contract requiring the contractor to indemnify the city against accidents.",
    context: "Business, Contracts, Permits",
  },
  {
    term: "Lien",
    plainMeaning: "A legal claim or right against an asset (like a car or house) until a debt, tax obligation, or judgment is settled.",
    example: "A county property tax lien placed on a home for unpaid municipal taxes.",
    context: "Real Estate, Tax, Debt",
  },
  {
    term: "Pro Se Representation",
    plainMeaning: "Advocating on one's own behalf before a court or administrative agency without retaining a lawyer.",
    example: "Representing yourself pro se in a small claims dispute against a contractor.",
    context: "Courts & Dispute Resolution",
  },
];

export const INITIAL_GREETING = `Hello! I am your **Government Services & Legal Guide**.

I'm here to talk with you and guide you through complex public services, clarify legal requirements, decipher bureaucratic jargon into plain language, and outline required documents.

### How I can help:
- **Government Services**: Step-by-step guidance for passports, REAL IDs, licenses, benefits (Medicaid/SNAP), and voting.
- **Legal Requirements**: Clarifying statutes, LLC formation, tenant/landlord rights, and small claims court steps.
- **Checklists & Deadlines**: Document checklists and statutory time windows so you never miss a filing.
- **Voice-Ready**: Click the speaker icon to hear me talk, or tap the microphone to ask your questions aloud!

*What government service or legal question can I clarify for you today?*`;
