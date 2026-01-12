/**
 * ============================================================================
 * STATE DATA CONFIGURATION
 * ============================================================================
 * 
 * Purpose: Central configuration file containing static data for all states.
 *          Provides fallback data when backend API is unavailable.
 * 
 * State Usage: All states (Jammu and Kashmir, Telangana, Delhi, etc.)
 * 
 * Architecture:
 * - Static data ensures zero blocking time
 * - Backend API enhances this data when available
 * - Each state has complete configuration (hero, departments, FAQs, etc.)
 * 
 * Key Data Structures:
 * - StateData: Complete state configuration
 * - StateHero: Hero section content
 * - StateFAQ: Frequently asked questions
 * 
 * Usage:
 * - Imported by useStateData hook
 * - Used as fallback when API fails
 * - Provides immediate data for SSR/SSG
 * 
 * Used by: useStateData hook, all state pages
 * ============================================================================
 */

// ====== TYPE DEFINITIONS ======
export interface StateHero {
  title: string;
  subtitle: string;
  image: string;
  cta: string;
}

export interface StateFAQ {
  q: string;
  a: string;
}

export interface StateData {
  name: string;
  slug: string;
  languages: string[];
  hero: StateHero;
  departments: string[];
  highlights: string[];
  faqs: StateFAQ[];
  description?: string;
  rtiPortalUrl?: string;
  process?: {
    steps: Array<{
      step: number;
      title: string;
      description: string;
    }>;
  };
  commission?: string;
  fee?: string;
  designTheme?: 'telangana' | 'default'; // Design theme for different layouts
}

export const states: Record<string, StateData> = {
  'telangana': {
    name: "Telangana",
    slug: "telangana",
    languages: ["English", "Telugu", "Urdu"],
    designTheme: "telangana",
    hero: {
      title: "File RTI Online in Telangana — Simplest Way to Get Government Information",
      subtitle: "Draft and file RTI applications to Telangana Government departments and offices without visiting in person.",
      image: "/images/telangana-banner.jpg",
      cta: "Start RTI for Telangana",
    },
    departments: [
      "Telangana Secretariat",
      "Telangana Revenue Department",
      "Telangana Police Department",
      "Telangana Education Department",
      "Telangana Health & Family Welfare Department",
      "Telangana Transport Department",
      "Telangana Public Works Department (PWD)",
      "Telangana Irrigation & CAD Department",
      "Telangana Rural Development Department",
      "Telangana Municipal Administration & Urban Development Department",
      "Telangana Registration & Stamps Department",
      "Telangana Commercial Taxes Department",
      "Telangana Labour Department",
      "Telangana Social Welfare Department",
      "Telangana Scheduled Castes Development Department",
      "Telangana Scheduled Tribes Welfare Department",
      "Telangana Women & Child Development Department",
      "Telangana Backward Classes Welfare Department",
      "Telangana Minority Welfare Department",
      "Telangana Youth & Sports Department",
      "Telangana Information & Public Relations Department",
      "Telangana Finance Department",
      "Telangana Planning Department",
      "Telangana Home Department",
      "Telangana Law Department",
      "Telangana Forest Department",
      "Telangana Environment Department",
      "Telangana Mines & Geology Department",
      "Telangana Industries & Commerce Department",
      "Telangana Information Technology Department",
      "Telangana Tourism & Culture Department",
      "Telangana Housing Department",
      "Telangana Water Resources Department",
      "Telangana Energy Department",
      "Telangana Agriculture & Cooperation Department",
      "Telangana Food & Civil Supplies Department",
      "Telangana Panchayat Raj & Rural Development Department",
      "Telangana Urban Development Department",
      "Telangana Medical & Health Department",
      "Telangana School Education Department",
      "Telangana Higher Education Department",
      "Telangana Technical Education Department",
      "Telangana Animal Husbandry Department",
      "Telangana Fisheries Department",
      "Telangana Horticulture Department",
      "Telangana Sericulture Department",
      "Telangana Handlooms & Textiles Department",
      "Telangana Endowments Department",
      "Telangana BC Welfare Department",
    ],
    highlights: [
      "Covered: Telangana Secretariat & State Departments",
      "Expert-drafted RTI questions",
      "Online filing and tracking support",
    ],
    faqs: [
      { q: "Can I file RTI to Telangana Secretariat online?", a: "Yes, you can file RTI applications to Telangana Secretariat and all state departments online through FileMyRTI. We handle drafting, submission, and tracking for you." },
      { q: "How long does RTI reply take in Telangana?", a: "As per RTI Act 2005, government departments in Telangana must respond within 30 days. In case of information concerning life or liberty, the response must be provided within 48 hours." },
      { q: "Can I file RTI for land records and property disputes in Telangana?", a: "Yes, you can file RTI applications for land records, property documents, and related information from Telangana Revenue Department, Registration & Stamps Department, and other relevant authorities." },
      { q: "Can I file RTI without visiting Meeseva or government offices?", a: "Yes, with FileMyRTI, you can file RTI applications completely online without visiting Meeseva centers or government offices. We handle all the paperwork and submission for you." },
    ],
    process: {
      steps: [
        {
          step: 1,
          title: "Share your RTI details for Telangana department or office",
          description: "Tell us what information you need from any Telangana Government department or office.",
        },
        {
          step: 2,
          title: "Our team drafts your RTI as per RTI Act, 2005 and Telangana rules",
          description: "Our experts draft a professional RTI application compliant with RTI Act 2005 and Telangana state rules.",
        },
        {
          step: 3,
          title: "We file, track, and help you with replies or appeals",
          description: "We handle submission, fee payment, tracking, and assist with first/second appeals if needed.",
        },
      ],
    },
    commission: "Telangana State Information Commission (TSIC)",
    fee: "₹10",
  },
  'sikkim': {
    name: "Sikkim",
    slug: "sikkim",
    languages: ["English", "Nepali", "Hindi", "Bhutia", "Lepcha"],
    designTheme: "default",
    hero: {
      title: "File RTI Online for Sikkim Government Departments",
      subtitle: "Get expert-drafted RTI applications for Revenue, Police, Education, Transport and more – without visiting offices.",
      image: "/images/hero.webp",
      cta: "File RTI for Sikkim",
    },
    departments: [
      "Sikkim Secretariat",
      "Sikkim Home Department",
      "Sikkim Finance Department",
      "Sikkim Planning & Development Department",
      "Sikkim Law Department",
      "Sikkim Election Department",
      "Sikkim Information & Public Relations Department",
      "Sikkim Printing & Stationery Department",
      "Sikkim Ecclesiastical Department",
      "Sikkim Land Revenue & Disaster Management Department",
      "Sikkim Revenue Department",
      "Sikkim Registration & Stamps Department",
      "Sikkim Police Department",
      "Sikkim Fire Services Department",
      "Sikkim Prisons Department",
      "Sikkim Education Department",
      "Sikkim Human Resource Development Department",
      "Sikkim Skill Development Department",
      "Sikkim Health & Family Welfare Department",
      "Sikkim Social Justice, Empowerment & Welfare Department",
      "Sikkim Women, Child, Senior Citizen & Divyangjan Welfare Department",
      "Sikkim Public Works Department",
      "Sikkim Roads & Bridges Department",
      "Sikkim Urban Development Department",
      "Sikkim Building & Housing Department",
      "Sikkim Rural Development Department",
      "Sikkim Irrigation & Flood Control Department",
      "Sikkim Water Resources Department",
      "Sikkim Public Health Engineering Department",
      "Sikkim Agriculture Department",
      "Sikkim Food Security & Agriculture Development Department",
      "Sikkim Animal Husbandry & Veterinary Services Department",
      "Sikkim Cooperation Department",
      "Sikkim Food & Civil Supplies Department",
      "Sikkim Commerce & Industries Department",
      "Sikkim Labour Department",
      "Sikkim Mines & Geology Department",
      "Sikkim Power Department",
      "Sikkim Energy & Power Department",
      "Sikkim Transport Department",
      "Sikkim Tourism & Civil Aviation Department",
      "Sikkim Culture Department",
      "Sikkim Forest, Environment & Wildlife Management Department",
      "Sikkim Science & Technology Department",
      "Sikkim Information Technology Department",
      "Sikkim Sports & Youth Affairs Department",
      "Sikkim Excise Department",
    ],
    highlights: [
      "Covered: Sikkim Secretariat & State Departments",
      "Expert-drafted RTI questions",
      "Online filing and tracking support",
      "Service across all districts of Sikkim",
    ],
    faqs: [
      { q: "Can I file RTI online for Sikkim Government departments?", a: "Yes, you can file RTI applications for all Sikkim Government departments online through FileMyRTI. We handle drafting, submission, fee payment, and tracking for departments like Secretariat, Home, Finance, Revenue, Police, Education, Health, Public Works, and all other Sikkim state departments without requiring you to visit any office." },
      { q: "What is the RTI application fee in Sikkim?", a: "The RTI application fee in Sikkim is ₹10 for state government departments. Citizens holding BPL (Below Poverty Line) cards are exempted from paying the fee. We handle the fee payment process for you when filing your RTI application." },
      { q: "How long does Sikkim State Information Commission take to respond?", a: "As per the RTI Act 2005, the Public Information Officer (PIO) of Sikkim Government departments must provide information within 30 days from the date of receipt. For matters concerning life and liberty, the response must be provided within 48 hours. If no response is received, you can file a first appeal to the Sikkim State Information Commission." },
      { q: "Do I need to visit Sikkim Secretariat or district offices to file RTI?", a: "No, you don't need to visit any Sikkim government office including the Secretariat in Gangtok or district offices. The RTI filing process can be completed fully online with assistance from FileMyRTI. We handle all paperwork, submission to the correct department, fee payment, and tracking for you." },
      { q: "Which Sikkim Government departments accept RTI applications?", a: "You can file RTI applications for all Sikkim Government departments including Secretariat, Home Department, Finance, Planning & Development, Revenue, Land Revenue & Disaster Management, Police, Fire Services, Prisons, Education, Health & Family Welfare, Public Works, Urban Development, Rural Development, Agriculture, Commerce & Industries, Tourism & Civil Aviation, Forest & Environment, Information Technology, Transport, Power, Water Resources, Social Welfare, and all other state departments." },
      { q: "Can I file RTI for Sikkim district collectorates and sub-divisional offices?", a: "Yes, you can file RTI applications for district-level offices in all four districts of Sikkim - Gangtok District, Pakyong District, Mangan District, and Gyalshing District. This includes district collectorates, sub-divisional offices, and other district-level departments." },
      { q: "What information can I request from Sikkim Government through RTI?", a: "You can request any information held by Sikkim Government departments including government decisions, policies, public expenditure, service delivery status, project details, official records, documents, land records, scheme benefits, and any other information that is not exempted under the RTI Act 2005." },
      { q: "Can I file RTI anonymously for Sikkim departments?", a: "Yes, we offer anonymous RTI filing services for Sikkim Government departments where your identity is protected throughout the process. Our team files the application on behalf of our organization, ensuring your privacy while exercising your right to information. This is particularly useful for sensitive queries." },
      { q: "What if Sikkim State Information Commission doesn't respond or I'm unsatisfied?", a: "If you don't receive a response within 30 days from Sikkim Government departments or are unsatisfied with the reply, you can file a first appeal to the Sikkim State Information Commission within 30 days. If still unsatisfied, you can file a second appeal. FileMyRTI assists with drafting and filing appeals to ensure proper follow-up." },
      { q: "How do I file RTI for Sikkim Municipal Corporation or local bodies?", a: "Yes, you can file RTI applications for Sikkim municipal bodies including Gangtok Municipal Corporation and other local bodies. These are public authorities under the RTI Act and must provide information. FileMyRTI can help you file RTI applications to these local bodies as well." },
    ],
    process: {
      steps: [
        {
          step: 1,
          title: "Share your RTI details for Sikkim department or office",
          description: "Tell us what information you need from any Sikkim Government department or office.",
        },
        {
          step: 2,
          title: "Our team drafts your RTI as per RTI Act, 2005 and Sikkim rules",
          description: "Our experts draft a professional RTI application compliant with RTI Act 2005 and Sikkim Information Commission guidelines.",
        },
        {
          step: 3,
          title: "We file, track, and help you with replies or appeals",
          description: "We handle submission, fee payment, tracking, and assist with first/second appeals to Sikkim Information Commission if needed.",
        },
      ],
    },
    commission: "Sikkim State Information Commission",
    fee: "₹10",
  },
};

export const getStateBySlug = (slug: string): StateData | undefined => {
  return states[slug.toLowerCase()];
};

export const getAllStateSlugs = (): string[] => {
  return Object.keys(states);
};
