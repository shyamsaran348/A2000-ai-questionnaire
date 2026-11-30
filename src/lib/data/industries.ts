import {
  Banknote,
  Briefcase,
  Building2,
  Cpu,
  DraftingCompass,
  FlaskConical,
  Gem,
  GraduationCap,
  Landmark,
  Megaphone,
  Palette,
  ShieldCheck,
  Shirt,
  Sprout,
  Ticket,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";
import type { SectionDefinition } from "./hospital-seed";
import { HOSPITAL_QUESTIONNAIRE_SECTIONS } from "./hospital-seed";
import { FINANCE_QUESTIONNAIRE_SECTIONS } from "./finance-seed";
import { FOOD_BEVERAGE_QUESTIONNAIRE_SECTIONS } from "./food-beverage-seed";
import { JEWELLERY_QUESTIONNAIRE_SECTIONS } from "./jewellery-seed";
import { ADVERTISING_QUESTIONNAIRE_SECTIONS } from "./advertising-seed";
import { AGRICULTURE_QUESTIONNAIRE_SECTIONS } from "./agriculture-seed";
import { APPAREL_QUESTIONNAIRE_SECTIONS } from "./apparel-seed";
import { ARCHITECTURE_QUESTIONNAIRE_SECTIONS } from "./architecture-seed";
import { BANKING_QUESTIONNAIRE_SECTIONS } from "./banking-seed";
import { BIOTECHNOLOGY_QUESTIONNAIRE_SECTIONS } from "./biotechnology-seed";
import { CONSULTING_QUESTIONNAIRE_SECTIONS } from "./consulting-seed";
import { CREATIVE_QUESTIONNAIRE_SECTIONS } from "./creative-seed";
import { EDUCATION_QUESTIONNAIRE_SECTIONS } from "./education-seed";
import { ELECTRONICS_QUESTIONNAIRE_SECTIONS } from "./electronics-seed";
import { ENTERTAINMENT_QUESTIONNAIRE_SECTIONS } from "./entertainment-seed";
import { TIC_QUESTIONNAIRE_SECTIONS } from "./testing-inspection-certification-seed";
import type { IndustryId } from "@/lib/validation";

export interface IndustryConfig {
  id: IndustryId;
  name: string;
  shortName: string;
  description: string;
  icon: LucideIcon;
  caseCode: string;
  /** Title used on the client portal and in the PDF. */
  assessmentTitle: string;
  sections: SectionDefinition[];
  /** Used only by the standalone (non-portal) questionnaire pages. */
  standalone: {
    title: string;
    industryLabel: string;
    draftKey: string;
    companyKey: string;
    companyFallback: string;
    contactKey: string;
    emailKey: string;
    phoneKey: string;
  };
}

export const INDUSTRIES: IndustryConfig[] = [
  {
    id: "hospital",
    name: "Hospital & Healthcare",
    shortName: "Healthcare",
    description: "Multi-specialty care, hospital networks and clinics",
    icon: Building2,
    caseCode: "A2000-HOSPITAL",
    assessmentTitle: "Hospital & Healthcare Discovery Assessment",
    sections: HOSPITAL_QUESTIONNAIRE_SECTIONS,
    standalone: {
      title: "Hospital Discovery Questionnaire",
      industryLabel: "Healthcare Provider",
      draftKey: "a2000_draft_hospital",
      companyKey: "q1_1_hospital_name",
      companyFallback: "Healthcare Facility",
      contactKey: "q1_contact_person",
      emailKey: "q1_email",
      phoneKey: "q1_phone",
    },
  },
  {
    id: "finance",
    name: "Finance & FinTech",
    shortName: "Financial Services",
    description: "NBFCs, digital lending, payments and wealth management",
    icon: Landmark,
    caseCode: "A2000-FN",
    assessmentTitle: "Finance & FinTech Discovery Assessment",
    sections: FINANCE_QUESTIONNAIRE_SECTIONS,
    standalone: {
      title: "Finance & FinTech Discovery Questionnaire",
      industryLabel: "Finance & FinTech",
      draftKey: "a2000_draft_finance",
      companyKey: "fn_q1_company_name",
      companyFallback: "Financial Services Enterprise",
      contactKey: "fn_q1_contact_person",
      emailKey: "fn_q1_email",
      phoneKey: "fn_q1_phone",
    },
  },
  {
    id: "food-and-beverage",
    name: "Food & Beverage",
    shortName: "Food & Beverage",
    description: "Packaged foods, FMCG manufacturing and beverage bottling",
    icon: UtensilsCrossed,
    caseCode: "A2000-FB",
    assessmentTitle: "Food & Beverage Discovery Assessment",
    sections: FOOD_BEVERAGE_QUESTIONNAIRE_SECTIONS,
    standalone: {
      title: "Food & Beverage Discovery Questionnaire",
      industryLabel: "Food & Beverage",
      draftKey: "a2000_draft_food_beverage",
      companyKey: "fb_q1_company_name",
      companyFallback: "Food & Beverage Enterprise",
      contactKey: "fb_q1_contact_person",
      emailKey: "fb_q1_email",
      phoneKey: "fb_q1_phone",
    },
  },
  {
    id: "jewellery",
    name: "Jewellery & Retail",
    shortName: "Jewellery & Retail",
    description: "Precious-metal manufacturing, wholesale and retail showrooms",
    icon: Gem,
    caseCode: "A2000-JW",
    assessmentTitle: "Jewellery & Retail Discovery Assessment",
    sections: JEWELLERY_QUESTIONNAIRE_SECTIONS,
    standalone: {
      title: "Jewellery Industry Discovery Questionnaire",
      industryLabel: "Jewellery Industry",
      draftKey: "a2000_draft_jewellery",
      companyKey: "jw_q1_company_name",
      companyFallback: "Jewellery Company",
      contactKey: "jw_q1_contact_person",
      emailKey: "jw_q1_email",
      phoneKey: "jw_q1_phone",
    },
  },
  {
    id: "advertising",
    name: "Advertising & Marketing",
    shortName: "Advertising",
    description: "Agencies, media buying, digital marketing and AdTech",
    icon: Megaphone,
    caseCode: "A2000-AD",
    assessmentTitle: "Advertising Industry Discovery Assessment",
    sections: ADVERTISING_QUESTIONNAIRE_SECTIONS,
    standalone: {
      title: "Advertising Industry Discovery Questionnaire",
      industryLabel: "Advertising & Marketing",
      draftKey: "a2000_draft_advertising",
      companyKey: "ad_q1_company_name",
      companyFallback: "Advertising Company",
      contactKey: "ad_q1_contact_person",
      emailKey: "ad_q1_email",
      phoneKey: "ad_q1_phone",
    },
  },
  {
    id: "agriculture",
    name: "Agriculture & Agri-business",
    shortName: "Agriculture",
    description: "Farming, FPOs, agri inputs, agritech and produce trading",
    icon: Sprout,
    caseCode: "A2000-AG",
    assessmentTitle: "Agriculture Industry Discovery Assessment",
    sections: AGRICULTURE_QUESTIONNAIRE_SECTIONS,
    standalone: {
      title: "Agriculture Industry Discovery Questionnaire",
      industryLabel: "Agriculture & Agri-business",
      draftKey: "a2000_draft_agriculture",
      companyKey: "ag_q1_company_name",
      companyFallback: "Agriculture Company",
      contactKey: "ag_q1_contact_person",
      emailKey: "ag_q1_email",
      phoneKey: "ag_q1_phone",
    },
  },
  {
    id: "apparel",
    name: "Apparel & Accessories",
    shortName: "Apparel",
    description: "Garment manufacturing, fashion brands, footwear and accessories",
    icon: Shirt,
    caseCode: "A2000-AP",
    assessmentTitle: "Apparel & Accessories Discovery Assessment",
    sections: APPAREL_QUESTIONNAIRE_SECTIONS,
    standalone: {
      title: "Apparel & Accessories Discovery Questionnaire",
      industryLabel: "Apparel & Accessories",
      draftKey: "a2000_draft_apparel",
      companyKey: "ap_q1_company_name",
      companyFallback: "Apparel Company",
      contactKey: "ap_q1_contact_person",
      emailKey: "ap_q1_email",
      phoneKey: "ap_q1_phone",
    },
  },
  {
    id: "architecture",
    name: "Architecture & Design",
    shortName: "Architecture",
    description: "Architectural practices, interiors, planning and BIM consultancy",
    icon: DraftingCompass,
    caseCode: "A2000-AR",
    assessmentTitle: "Architecture Discovery Assessment",
    sections: ARCHITECTURE_QUESTIONNAIRE_SECTIONS,
    standalone: {
      title: "Architecture Discovery Questionnaire",
      industryLabel: "Architecture & Design",
      draftKey: "a2000_draft_architecture",
      companyKey: "ar_q1_company_name",
      companyFallback: "Architecture Practice",
      contactKey: "ar_q1_contact_person",
      emailKey: "ar_q1_email",
      phoneKey: "ar_q1_phone",
    },
  },
  {
    id: "banking",
    name: "Banking",
    shortName: "Banking",
    description: "Public, private, cooperative and small finance banks",
    icon: Banknote,
    caseCode: "A2000-BK",
    assessmentTitle: "Banking Industry Discovery Assessment",
    sections: BANKING_QUESTIONNAIRE_SECTIONS,
    standalone: {
      title: "Banking Industry Discovery Questionnaire",
      industryLabel: "Banking",
      draftKey: "a2000_draft_banking",
      companyKey: "bk_q1_company_name",
      companyFallback: "Bank",
      contactKey: "bk_q1_contact_person",
      emailKey: "bk_q1_email",
      phoneKey: "bk_q1_phone",
    },
  },
  {
    id: "biotechnology",
    name: "Biotechnology",
    shortName: "Biotechnology",
    description: "Biopharma, diagnostics, CRO / CDMO and agri-biotech",
    icon: FlaskConical,
    caseCode: "A2000-BT",
    assessmentTitle: "Biotechnology Discovery Assessment",
    sections: BIOTECHNOLOGY_QUESTIONNAIRE_SECTIONS,
    standalone: {
      title: "Biotechnology Discovery Questionnaire",
      industryLabel: "Biotechnology",
      draftKey: "a2000_draft_biotechnology",
      companyKey: "bt_q1_company_name",
      companyFallback: "Biotechnology Company",
      contactKey: "bt_q1_contact_person",
      emailKey: "bt_q1_email",
      phoneKey: "bt_q1_phone",
    },
  },
  {
    id: "consulting",
    name: "Consulting",
    shortName: "Consulting",
    description: "Management, IT, HR, operations and advisory firms",
    icon: Briefcase,
    caseCode: "A2000-CS",
    assessmentTitle: "Consulting Discovery Assessment",
    sections: CONSULTING_QUESTIONNAIRE_SECTIONS,
    standalone: {
      title: "Consulting Discovery Questionnaire",
      industryLabel: "Consulting",
      draftKey: "a2000_draft_consulting",
      companyKey: "cs_q1_company_name",
      companyFallback: "Consulting Firm",
      contactKey: "cs_q1_contact_person",
      emailKey: "cs_q1_email",
      phoneKey: "cs_q1_phone",
    },
  },
  {
    id: "creative",
    name: "Creative Industry",
    shortName: "Creative",
    description: "Design, animation, photo / video and content studios",
    icon: Palette,
    caseCode: "A2000-CR",
    assessmentTitle: "Creative Industry Discovery Assessment",
    sections: CREATIVE_QUESTIONNAIRE_SECTIONS,
    standalone: {
      title: "Creative Industry Discovery Questionnaire",
      industryLabel: "Creative Industry",
      draftKey: "a2000_draft_creative",
      companyKey: "cr_q1_company_name",
      companyFallback: "Creative Studio",
      contactKey: "cr_q1_contact_person",
      emailKey: "cr_q1_email",
      phoneKey: "cr_q1_phone",
    },
  },
  {
    id: "education",
    name: "Education",
    shortName: "Education",
    description: "Schools, universities, training and coaching institutes",
    icon: GraduationCap,
    caseCode: "A2000-ED",
    assessmentTitle: "Education Industry Discovery Assessment",
    sections: EDUCATION_QUESTIONNAIRE_SECTIONS,
    standalone: {
      title: "Education Industry Discovery Questionnaire",
      industryLabel: "Education",
      draftKey: "a2000_draft_education",
      companyKey: "ed_q1_company_name",
      companyFallback: "Educational Institution",
      contactKey: "ed_q1_contact_person",
      emailKey: "ed_q1_email",
      phoneKey: "ed_q1_phone",
    },
  },
  {
    id: "electronics",
    name: "Electronics",
    shortName: "Electronics",
    description: "OEMs, EMS, PCBs, components and semiconductors",
    icon: Cpu,
    caseCode: "A2000-EL",
    assessmentTitle: "Electronics Discovery Assessment",
    sections: ELECTRONICS_QUESTIONNAIRE_SECTIONS,
    standalone: {
      title: "Electronics Discovery Questionnaire",
      industryLabel: "Electronics",
      draftKey: "a2000_draft_electronics",
      companyKey: "el_q1_company_name",
      companyFallback: "Electronics Company",
      contactKey: "el_q1_contact_person",
      emailKey: "el_q1_email",
      phoneKey: "el_q1_phone",
    },
  },
  {
    id: "entertainment",
    name: "Entertainment & Leisure",
    shortName: "Entertainment",
    description: "Cinemas, theme parks, gaming and leisure venues",
    icon: Ticket,
    caseCode: "A2000-EN",
    assessmentTitle: "Entertainment & Leisure Discovery Assessment",
    sections: ENTERTAINMENT_QUESTIONNAIRE_SECTIONS,
    standalone: {
      title: "Entertainment & Leisure Discovery Questionnaire",
      industryLabel: "Entertainment & Leisure",
      draftKey: "a2000_draft_entertainment",
      companyKey: "en_q1_company_name",
      companyFallback: "Entertainment Venue",
      contactKey: "en_q1_contact_person",
      emailKey: "en_q1_email",
      phoneKey: "en_q1_phone",
    },
  },
  {
    id: "testing-inspection-certification",
    name: "Testing, Inspection & Certification",
    shortName: "Testing & Certification",
    description: "Testing labs, inspection agencies and certification bodies",
    icon: ShieldCheck,
    caseCode: "A2000-TIC",
    assessmentTitle: "Testing, Inspection & Certification Discovery Assessment",
    sections: TIC_QUESTIONNAIRE_SECTIONS,
    standalone: {
      title: "Testing, Inspection & Certification Discovery Questionnaire",
      industryLabel: "Testing, Inspection & Certification",
      draftKey: "a2000_draft_testing_inspection_certification",
      companyKey: "tic_q1_company_name",
      companyFallback: "TIC Organisation",
      contactKey: "tic_q1_contact_person",
      emailKey: "tic_q1_email",
      phoneKey: "tic_q1_phone",
    },
  },
];

/** For pickers and filters: alphabetical by name. */
export const INDUSTRIES_BY_NAME: IndustryConfig[] = [...INDUSTRIES].sort((a, b) => a.name.localeCompare(b.name));

export function getIndustry(id: string | undefined): IndustryConfig {
  return INDUSTRIES.find((i) => i.id === id) ?? INDUSTRIES[0];
}
