import type { SectionDefinition } from "./hospital-seed";

/** Insurance Industry - converted from A2000_Insurance_Industry_Discovery_Questions. */
export const INSURANCE_QUESTIONNAIRE_SECTIONS: SectionDefinition[] = [
  {
    number: 1,
    key: "company_profile",
    title: "1. Company Profile",
    defaultDepartment: "Owner / Managing Director",
    description: "",
    questions: [
      {
        key: "ins_q1_company_name",
        label: "Organisation name",
        type: "text",
        placeholder: "Full registered name of the organisation",
        required: true
      },
      {
        key: "ins_q1_contact_person",
        label: "Contact person & designation",
        type: "text",
        placeholder: "e.g., Priya Sharma, Chief Operating Officer",
        required: true
      },
      {
        key: "ins_q1_email",
        format: "email",
        label: "Email address",
        type: "text",
        placeholder: "name@company.com",
        required: true
      },
      {
        key: "ins_q1_phone",
        format: "phone",
        label: "Phone / mobile number",
        type: "text",
        placeholder: "e.g., +91 98765 43210",
        required: true
      },
      {
        key: "ins_q1_part_insurance_value_chain",
        label: "Which part(s) of the insurance value chain does your organisation operate in?",
        type: "checkbox",
        options: [
          "Insurance carrier",
          "Reinsurer",
          "Broker / agent / corporate agency",
          "Third-party administrator (TPA)",
          "Claims / assistance service provider",
          "Insurtech / technology provider",
          "Other"
        ]
      },
      {
        key: "ins_q1_insurance_product_lines_primarily",
        label: "Which insurance product lines do you primarily handle?",
        type: "checkbox",
        options: [
          "Life / term / annuity",
          "Health / medical",
          "Motor / vehicle",
          "Property / home",
          "Commercial / liability / marine",
          "Travel / specialty / other general",
          "Other"
        ]
      },
      {
        key: "ins_q1_customer_segments_mainly_serve",
        label: "Which customer segments do you mainly serve?",
        type: "checkbox",
        options: [
          "Individuals / retail customers",
          "Families",
          "Small and medium businesses",
          "Large corporates",
          "Government / institutions",
          "Affinity / group schemes",
          "Other"
        ]
      },
      {
        key: "ins_q1_channels_contribute_most_business",
        label: "Which channels contribute most to your business?",
        type: "checkbox",
        options: [
          "Direct sales / website / app",
          "Agents / individual advisors",
          "Brokers / intermediaries",
          "Bancassurance / partner channels",
          "Corporate / group relationships",
          "Embedded / digital partnerships",
          "Other"
        ]
      },
      {
        key: "ins_q1_approximately_large_organisation",
        label: "Approximately how large is your organisation?",
        type: "radio",
        options: [
          "1–20 employees",
          "21–100",
          "101–500",
          "501–1,000",
          "1,001–5,000",
          "More than 5,000",
          "Other"
        ]
      },
      {
        key: "ins_q1_approximate_scale_insurance_operations",
        label: "What is the approximate scale of your insurance operations?",
        type: "radio",
        options: [
          "Below 10,000 active policies / members",
          "10,000–50,000",
          "50,001–250,000",
          "250,001–1 million",
          "More than 1 million",
          "Not sure",
          "Other"
        ]
      }
    ]
  },
  {
    number: 2,
    key: "business_priorities",
    title: "2. Business Priorities",
    defaultDepartment: "Leadership team",
    description: "",
    questions: [
      {
        key: "ins_q2_top_three_business_priorities",
        label: "What are your top three business priorities for the next 12–24 months?",
        type: "rank",
        gridRows: [
          "Increase new policy sales / premium",
          "Improve retention and renewals",
          "Accelerate underwriting and policy issuance",
          "Reduce claims cost and turnaround time",
          "Improve customer and intermediary experience",
          "Strengthen risk, fraud and regulatory controls",
          "Other"
        ],
        helpText: "Choose your 1st, 2nd and 3rd priority."
      },
      {
        key: "ins_q2_single_largest_operational_business",
        label: "What is the single largest operational or business problem affecting performance today?",
        type: "radio",
        options: [
          "Slow / inconsistent underwriting",
          "High claims processing time or leakage",
          "Customer acquisition / conversion challenges",
          "Policy servicing and renewal workload",
          "Fraud / risk identification challenges",
          "Fragmented systems / manual operations",
          "Other"
        ]
      },
      {
        key: "ins_q2_estimated_annual_financial_impact",
        label: "What is the estimated annual financial impact of this problem?",
        type: "radio",
        options: [
          "Less than ₹10 lakh",
          "₹10–50 lakh",
          "₹50 lakh–₹2 crore",
          "₹2–10 crore",
          "More than ₹10 crore",
          "Not quantified / Not sure",
          "Other"
        ]
      },
      {
        key: "ins_q2_performance_indicators_most_important",
        label: "Which performance indicators are most important to management?",
        type: "checkbox",
        options: [
          "Premium growth / new business conversion",
          "Loss ratio / combined ratio / claims ratio",
          "Underwriting turnaround time",
          "Claims settlement turnaround time",
          "Renewal / persistency / retention rate",
          "Customer satisfaction / complaints",
          "Other"
        ]
      },
      {
        key: "ins_q2_performance_operational_quality_reviewed",
        label: "How are performance and operational quality reviewed?",
        type: "checkbox",
        options: [
          "Live dashboards",
          "Daily operational reports",
          "Weekly team reviews",
          "Monthly management reviews",
          "Regulatory / board reporting cycles",
          "Mostly manual / ad hoc",
          "Other"
        ]
      },
      {
        key: "ins_q2_measurable_improvement_would_make",
        label: "What measurable improvement would make the greatest difference over the next six months?",
        type: "checkbox",
        options: [
          "Faster policy issuance",
          "Faster and more accurate claims handling",
          "Lower processing / claims administration cost",
          "Higher renewal and customer retention",
          "Improved fraud detection / reduced leakage",
          "Fewer errors and compliance exceptions",
          "Other"
        ]
      }
    ]
  },
  {
    number: 3,
    key: "current_technology_data",
    title: "3. Current Technology & Data",
    defaultDepartment: "IT / Data team",
    description: "",
    questions: [
      {
        key: "ins_q3_systems_currently_used_across",
        label: "Which systems are currently used across your insurance operations?",
        type: "checkbox",
        options: [
          "Core policy administration system",
          "Claims management system",
          "Underwriting / rating platform",
          "CRM / customer service platform",
          "Agency / broker management system",
          "Document management / workflow platform",
          "Other"
        ]
      },
      {
        key: "ins_q3_policyholder_claimant_risk_information",
        label: "How are policyholder, claimant and risk information collected?",
        type: "checkbox",
        options: [
          "Digital application / customer portal",
          "Agent / broker submissions",
          "Call centre / branch entry",
          "Partner / embedded channel feeds",
          "Third-party data providers",
          "Paper forms / scanned documents",
          "Other"
        ]
      },
      {
        key: "ins_q3_where_most_insurance_operational",
        label: "Where is most insurance and operational data stored?",
        type: "checkbox",
        options: [
          "Central data warehouse / lake",
          "Core insurance platforms",
          "Separate departmental systems",
          "Cloud applications / shared drives",
          "Spreadsheets",
          "Paper / scanned files",
          "Other"
        ]
      },
      {
        key: "ins_q3_reliable_complete_data_used",
        label: "How reliable and complete is the data used for underwriting, servicing and claims?",
        type: "radio",
        options: [
          "Consistently reliable",
          "Mostly reliable with some gaps",
          "Spread across disconnected systems",
          "Frequent errors / duplicate records",
          "Mostly manual and difficult to validate",
          "Not sure",
          "Other"
        ]
      },
      {
        key: "ins_q3_easily_systems_exchange_information",
        label: "How easily do your systems exchange information?",
        type: "radio",
        options: [
          "Integrated in real time",
          "Integrated through scheduled interfaces",
          "Some integrations; many manual transfers",
          "Mostly separate systems",
          "Not sure",
          "Other"
        ]
      },
      {
        key: "ins_q3_customer_consent_data_access",
        label: "How are customer consent, data access, retention and information security managed?",
        type: "radio",
        options: [
          "Formal policies and central controls",
          "Dedicated privacy / information security team",
          "Controls managed by system vendors",
          "Partly documented / inconsistent",
          "Not sure",
          "Other"
        ]
      }
    ]
  },
  {
    number: 4,
    key: "customer_acquisition_distribution_policy_sales",
    title: "4. Customer Acquisition, Distribution & Policy Sales",
    defaultDepartment: "Sales & Customer teams",
    description: "",
    questions: [
      {
        key: "ins_q4_prospective_customers_sales_leads",
        label: "How are prospective customers and sales leads captured and assigned?",
        type: "checkbox",
        options: [
          "CRM / lead management platform",
          "Website / digital campaigns",
          "Agent / broker networks",
          "Bank / partner referrals",
          "Call centre / branch enquiries",
          "Spreadsheets / manual allocation",
          "Other"
        ]
      },
      {
        key: "ins_q4_customer_needs_assessed_suitable",
        label: "How are customer needs assessed and suitable insurance products identified?",
        type: "radio",
        options: [
          "Structured needs assessment tools",
          "Advisor / agent assessment",
          "Product eligibility rules",
          "Partner / bank recommendations",
          "Manual forms and documents",
          "Combination of these",
          "Other"
        ]
      },
      {
        key: "ins_q4_commonly_delays_prevents_prospect",
        label: "What commonly delays or prevents a prospect from completing a policy purchase?",
        type: "checkbox",
        options: [
          "Complex application / documentation",
          "Slow quote or underwriting response",
          "Premium affordability / pricing",
          "Customer confusion about coverage",
          "Medical / inspection requirements",
          "Poor lead follow-up / channel coordination",
          "Other"
        ]
      },
      {
        key: "ins_q4_quotations_illustrations_proposals_policy",
        label: "How are quotations, illustrations, proposals and policy documents prepared?",
        type: "radio",
        options: [
          "Automatically from core systems",
          "Sales / quotation platform",
          "Standard document templates",
          "Manual data entry / spreadsheets",
          "Agent / broker prepared documents",
          "Combination of these",
          "Other"
        ]
      },
      {
        key: "ins_q4_agents_brokers_distribution_partners",
        label: "How are agents, brokers and distribution partners monitored and supported?",
        type: "checkbox",
        options: [
          "Intermediary management platform",
          "CRM / sales dashboards",
          "Commission and performance reports",
          "Regular relationship manager reviews",
          "Email / messaging",
          "Spreadsheets / manual records",
          "Other"
        ]
      },
      {
        key: "ins_q4_sales_conversion_commissions_channel",
        label: "How are sales conversion, commissions and channel performance analysed?",
        type: "checkbox",
        options: [
          "Real-time analytics dashboards",
          "CRM / sales reports",
          "Periodic commission reports",
          "Manual spreadsheets",
          "Partner-provided reporting",
          "Not systematically analysed",
          "Other"
        ]
      }
    ]
  },
  {
    number: 5,
    key: "underwriting_risk_assessment_policy_issuance",
    title: "5. Underwriting, Risk Assessment & Policy Issuance",
    defaultDepartment: "Quality, Risk & Compliance",
    description: "",
    questions: [
      {
        key: "ins_q5_underwriting_activities_handled_internally",
        label: "Which underwriting activities are handled internally?",
        type: "checkbox",
        options: [
          "Life / health risk assessment",
          "Motor / property risk assessment",
          "Commercial / specialty risk assessment",
          "Medical / financial underwriting",
          "Reinsurance referral / risk review",
          "Policy eligibility and pricing",
          "Other"
        ]
      },
      {
        key: "ins_q5_applications_supporting_documents_reviewed",
        label: "How are applications and supporting documents reviewed?",
        type: "radio",
        options: [
          "Automated rules / decision engine",
          "Digital document extraction",
          "Underwriter manual review",
          "Medical / inspection reports",
          "External data / verification providers",
          "Combination of these",
          "Other"
        ]
      },
      {
        key: "ins_q5_factors_most_commonly_cause",
        label: "Which factors most commonly cause underwriting delays?",
        type: "checkbox",
        options: [
          "Incomplete application details",
          "Missing / inconsistent documents",
          "Medical or inspection scheduling",
          "Third-party verification delays",
          "Complex risk assessment / referrals",
          "Manual approvals and handoffs",
          "Other"
        ]
      },
      {
        key: "ins_q5_risk_scores_pricing_exclusions",
        label: "How are risk scores, pricing, exclusions and referral decisions produced?",
        type: "radio",
        options: [
          "Approved actuarial / underwriting models",
          "Rules-based underwriting engine",
          "Underwriter judgement",
          "External risk data / scoring services",
          "Manual calculations / spreadsheets",
          "Combination of these",
          "Other"
        ]
      },
      {
        key: "ins_q5_underwriting_exceptions_approvals_escalated",
        label: "How are underwriting exceptions and approvals escalated?",
        type: "radio",
        options: [
          "Workflow / decision management system",
          "Authority matrix and approval queues",
          "Email approvals",
          "Manual case assignment",
          "Underwriter / manager meetings",
          "Combination of these",
          "Other"
        ]
      },
      {
        key: "ins_q5_policy_issuance_endorsements_document",
        label: "How are policy issuance, endorsements and document checks completed?",
        type: "radio",
        options: [
          "Automated core system workflow",
          "Document generation platform",
          "Manual verification and entry",
          "Agent / broker submission",
          "Email / shared-folder process",
          "Combination of these",
          "Other"
        ]
      }
    ]
  },
  {
    number: 6,
    key: "claims_registration_assessment_settlement",
    title: "6. Claims Registration, Assessment & Settlement",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "ins_q6_types_claims_process_most",
        label: "Which types of claims do you process most frequently?",
        type: "checkbox",
        options: [
          "Life / death / maturity",
          "Health / hospitalisation",
          "Motor accident / damage",
          "Property / fire / catastrophe",
          "Commercial / liability",
          "Travel / personal accident / other",
          "Other"
        ]
      },
      {
        key: "ins_q6_claims_first_reported_registered",
        label: "How are claims first reported and registered?",
        type: "checkbox",
        options: [
          "Customer / claimant portal or app",
          "Call centre",
          "Agent / broker",
          "Hospital / garage / repair network",
          "Email / branch",
          "Paper forms / manual entry",
          "Other"
        ]
      },
      {
        key: "ins_q6_claim_documents_bills_photos",
        label: "How are claim documents, bills, photos, medical records and evidence collected?",
        type: "radio",
        options: [
          "Digital upload / claim portal",
          "Partner / provider integration",
          "Email / messaging",
          "Field assessor / surveyor",
          "Physical documents / branch",
          "Combination of these",
          "Other"
        ]
      },
      {
        key: "ins_q6_claims_assessed_routed_review",
        label: "How are claims assessed and routed for review?",
        type: "radio",
        options: [
          "Rules-based triage / workflow",
          "Claims adjuster / examiner allocation",
          "Medical / technical specialist review",
          "Surveyor / investigator assessment",
          "Manual queue assignment",
          "Combination of these",
          "Other"
        ]
      },
      {
        key: "ins_q6_main_causes_claims_processing",
        label: "What are the main causes of claims processing delays?",
        type: "checkbox",
        options: [
          "Incomplete documents / information",
          "Medical / repair / survey reports",
          "Provider or third-party coordination",
          "Policy coverage verification",
          "Complex assessment / approval",
          "Payment / reconciliation delays",
          "Other"
        ]
      },
      {
        key: "ins_q6_claim_reserves_approvals_settlements",
        label: "How are claim reserves, approvals, settlements and payments managed?",
        type: "radio",
        options: [
          "Integrated claims platform",
          "Authority-based approval workflow",
          "Finance / payment system integration",
          "Manual review and spreadsheets",
          "Email / paper approvals",
          "Combination of these",
          "Other"
        ]
      },
      {
        key: "ins_q6_claims_disputes_repudiations_appeals",
        label: "How are claims disputes, repudiations, appeals and complaints tracked?",
        type: "checkbox",
        options: [
          "Dedicated case management system",
          "Claims platform workflow",
          "Customer service / CRM tickets",
          "Spreadsheets / email",
          "Manual registers",
          "Not consistently tracked",
          "Other"
        ]
      }
    ]
  },
  {
    number: 7,
    key: "fraud_compliance_risk_quality_controls",
    title: "7. Fraud, Compliance, Risk & Quality Controls",
    defaultDepartment: "Quality, Risk & Compliance",
    description: "",
    questions: [
      {
        key: "ins_q7_types_suspicious_activity_claims",
        label: "Which types of suspicious activity or claims leakage are most relevant to your business?",
        type: "checkbox",
        options: [
          "Inflated / duplicate claims",
          "False or altered documents",
          "Identity / application misrepresentation",
          "Provider / repairer collusion",
          "Premium / payment irregularities",
          "Agent / intermediary misconduct",
          "Other"
        ]
      },
      {
        key: "ins_q7_potential_fraud_indicators_identified",
        label: "How are potential fraud indicators identified and investigated?",
        type: "checkbox",
        options: [
          "Dedicated fraud analytics / detection tools",
          "Rules and exception reports",
          "Investigator / claims examiner review",
          "External intelligence / data providers",
          "Customer / partner alerts",
          "Manual sampling / audits",
          "Other"
        ]
      },
      {
        key: "ins_q7_regulatory_compliance_activities_apply",
        label: "Which regulatory and compliance activities apply to your operations?",
        type: "checkbox",
        options: [
          "Insurance regulator reporting",
          "KYC / AML / sanctions screening",
          "Data privacy and customer consent",
          "Product / policy disclosure requirements",
          "Solvency / risk / actuarial reporting",
          "Internal audit / conduct requirements",
          "Other"
        ]
      },
      {
        key: "ins_q7_compliance_checks_regulatory_changes",
        label: "How are compliance checks, regulatory changes and corrective actions tracked?",
        type: "checkbox",
        options: [
          "Central compliance management system",
          "GRC / audit platform",
          "Core system controls",
          "Spreadsheets / reminders",
          "Email / document review",
          "External compliance support",
          "Other"
        ]
      },
      {
        key: "ins_q7_customer_complaints_mis_selling",
        label: "How are customer complaints, mis-selling concerns and conduct risks reviewed?",
        type: "radio",
        options: [
          "Central complaint management system",
          "CRM / service ticketing",
          "Compliance / grievance team",
          "Manual escalation and registers",
          "Periodic sample audits",
          "Combination of these",
          "Other"
        ]
      },
      {
        key: "ins_q7_where_risk_compliance_activities",
        label: "Where do risk and compliance activities consume the most staff time?",
        type: "checkbox",
        options: [
          "Document and evidence review",
          "KYC / verification checks",
          "Regulatory report preparation",
          "Audit evidence collection",
          "Fraud case investigation",
          "Policy / process monitoring",
          "Other"
        ]
      }
    ]
  },
  {
    number: 8,
    key: "policy_servicing_renewals_customer_retention",
    title: "8. Policy Servicing, Renewals & Customer Retention",
    defaultDepartment: "Sales & Customer teams",
    description: "",
    questions: [
      {
        key: "ins_q8_policy_servicing_requests_most",
        label: "Which policy servicing requests are most frequent?",
        type: "checkbox",
        options: [
          "Policy changes / endorsements",
          "Beneficiary / nominee updates",
          "Address / contact changes",
          "Premium / payment queries",
          "Coverage / benefit clarification",
          "Policy copy / certificate requests",
          "Other"
        ]
      },
      {
        key: "ins_q8_service_requests_received_verified",
        label: "How are service requests received, verified and assigned?",
        type: "checkbox",
        options: [
          "Customer portal / app",
          "CRM / service workflow",
          "Call centre / branch",
          "Agent / broker",
          "Email / messaging",
          "Manual registers / spreadsheets",
          "Other"
        ]
      },
      {
        key: "ins_q8_renewals_premium_due_dates",
        label: "How are renewals, premium due dates and lapses managed?",
        type: "radio",
        options: [
          "Automated renewal platform",
          "CRM reminders / campaigns",
          "Agent / broker follow-up",
          "Call centre outreach",
          "Manual lists / spreadsheets",
          "Combination of these",
          "Other"
        ]
      },
      {
        key: "ins_q8_main_reasons_customers_not",
        label: "What are the main reasons customers do not renew or continue policies?",
        type: "checkbox",
        options: [
          "Premium affordability",
          "Poor service / claims experience",
          "Changed customer needs",
          "Competitor offers",
          "Limited understanding of coverage",
          "Missed reminders / payment difficulties",
          "Other"
        ]
      },
      {
        key: "ins_q8_customer_queries_about_coverage",
        label: "How are customer queries about coverage, exclusions, claims status and policy terms answered?",
        type: "radio",
        options: [
          "Knowledge base / customer portal",
          "CRM / agent scripts",
          "Call centre / service team",
          "Product and policy documents",
          "Manual escalation to specialists",
          "Combination of these",
          "Other"
        ]
      },
      {
        key: "ins_q8_customer_satisfaction_retention_policy",
        label: "How are customer satisfaction, retention and policy persistency measured?",
        type: "checkbox",
        options: [
          "Customer / policy analytics dashboards",
          "Surveys / feedback",
          "Complaint and service metrics",
          "Renewal / lapse reports",
          "Agent / broker feedback",
          "Not systematically measured",
          "Other"
        ]
      }
    ]
  },
  {
    number: 9,
    key: "reinsurance_provider_networks_external_partners",
    title: "9. Reinsurance, Provider Networks & External Partners",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "ins_q9_external_parties_critical_insurance",
        label: "Which external parties are critical to your insurance operations?",
        type: "checkbox",
        options: [
          "Reinsurers",
          "Hospitals / healthcare providers",
          "Garages / repair networks",
          "Surveyors / loss adjusters",
          "TPAs / claims administrators",
          "Agents / brokers / distribution partners",
          "Other"
        ]
      },
      {
        key: "ins_q9_provider_networks_partner_agreements",
        label: "How are provider networks and partner agreements maintained?",
        type: "radio",
        options: [
          "Provider / partner management platform",
          "Contract management system",
          "Regular audits / performance reviews",
          "Email / shared folders",
          "Spreadsheets / manual records",
          "Combination of these",
          "Other"
        ]
      },
      {
        key: "ins_q9_cashless_claims_pre_authorisations",
        label: "How are cashless claims, pre-authorisations or direct billing requests coordinated with providers?",
        type: "checkbox",
        options: [
          "Integrated provider portal / API",
          "TPA / network platform",
          "Email / phone",
          "Manual document exchange",
          "Paper forms",
          "Not applicable",
          "Other"
        ]
      },
      {
        key: "ins_q9_reinsurance_placements_treaty_terms",
        label: "How are reinsurance placements, treaty terms, facultative submissions or recoveries managed?",
        type: "checkbox",
        options: [
          "Reinsurance management system",
          "Core insurance / finance platform",
          "Specialist broker / reinsurer portal",
          "Spreadsheets",
          "Email / document exchange",
          "Not applicable",
          "Other"
        ]
      },
      {
        key: "ins_q9_main_challenges_working_external",
        label: "What are the main challenges in working with external partners?",
        type: "checkbox",
        options: [
          "Slow information exchange",
          "Incomplete / inconsistent documents",
          "Service quality / turnaround time",
          "Reconciliation / payment disputes",
          "Limited status visibility",
          "Contract / compliance monitoring",
          "Other"
        ]
      },
      {
        key: "ins_q9_partner_service_levels_operational",
        label: "How are partner service levels and operational performance measured?",
        type: "checkbox",
        options: [
          "Integrated partner dashboards",
          "Formal SLA reports",
          "Periodic scorecards / reviews",
          "Claims / service turnaround reports",
          "Manual follow-up",
          "Not systematically measured",
          "Other"
        ]
      }
    ]
  },
  {
    number: 10,
    key: "finance_actuarial_hr_administration",
    title: "10. Finance, Actuarial, HR & Administration",
    defaultDepartment: "Finance, HR & Administration",
    description: "",
    questions: [
      {
        key: "ins_q10_finance_administration_activities_take",
        label: "Which finance and administration activities take the most time?",
        type: "checkbox",
        options: [
          "Premium collection and reconciliation",
          "Commission calculation and payment",
          "Claims payment reconciliation",
          "Expense / invoice processing",
          "Management and regulatory reporting",
          "Document and contract administration",
          "Other"
        ]
      },
      {
        key: "ins_q10_actuarial_reserving_pricing_portfolio",
        label: "How are actuarial, reserving, pricing and portfolio reports prepared?",
        type: "radio",
        options: [
          "Actuarial / analytics platforms",
          "Data warehouse / BI tools",
          "Specialist modelling software",
          "Spreadsheets / manual calculations",
          "External actuarial support",
          "Combination of these",
          "Other"
        ]
      },
      {
        key: "ins_q10_employee_agent_claims_handler",
        label: "How are employee, agent and claims-handler workloads allocated?",
        type: "radio",
        options: [
          "Workforce / case management platform",
          "Department dashboards",
          "Manager assignment",
          "Spreadsheets / email",
          "Manual queue management",
          "Combination of these",
          "Other"
        ]
      },
      {
        key: "ins_q10_hr_activities_create_most",
        label: "Which HR activities create the most recurring workload?",
        type: "checkbox",
        options: [
          "Recruitment and onboarding",
          "Training / licensing / certification records",
          "Attendance and leave",
          "Performance and productivity reviews",
          "Agent / intermediary onboarding",
          "Employee helpdesk and policy queries",
          "Other"
        ]
      },
      {
        key: "ins_q10_approximately_much_staff_time",
        label: "Approximately how much staff time is spent each week on repetitive manual data entry, document handling or reporting?",
        type: "radio",
        options: [
          "Less than 5 hours",
          "5–15 hours",
          "16–40 hours",
          "41–80 hours",
          "More than 80 hours",
          "Not sure",
          "Other"
        ]
      }
    ]
  },
  {
    number: 11,
    key: "ai_readiness_expectations",
    title: "11. AI Readiness & Expectations",
    defaultDepartment: "Leadership & IT",
    description: "",
    questions: [
      {
        key: "ins_q11_has_organisation_already_implemented",
        label: "Has your organisation already implemented AI, machine learning, advanced analytics or workflow automation?",
        type: "radio",
        options: [
          "In regular production use",
          "Pilot projects underway",
          "Exploring / evaluating",
          "Previously tested but paused",
          "No current initiatives",
          "Not sure",
          "Other"
        ]
      },
      {
        key: "ins_q11_areas_would_benefit_most",
        label: "Which areas would benefit most from better automation or decision support?",
        type: "checkbox",
        options: [
          "Sales lead handling and customer onboarding",
          "Underwriting document review and triage",
          "Claims intake, assessment and processing",
          "Fraud / anomaly detection and investigation support",
          "Policy servicing, renewals and customer support",
          "Compliance, reporting and internal operations",
          "Other"
        ]
      },
      {
        key: "ins_q11_would_prefer_new_solution",
        label: "How would you prefer a new solution to work with existing systems?",
        type: "radio",
        options: [
          "Integrate with current core platforms",
          "Separate analytics / reporting layer",
          "Pilot with one product line / department",
          "Automate one manual workflow first",
          "Need assessment before deciding",
          "Other"
        ]
      },
      {
        key: "ins_q11_level_automation_acceptable_consequential",
        label: "What level of automation is acceptable for consequential insurance decisions?",
        type: "radio",
        options: [
          "Information extraction and summaries only",
          "Recommendations for qualified staff",
          "Automated low-risk administrative steps",
          "Rules-based processing with human exception review",
          "Human approval required for underwriting / claims decisions",
          "Not yet decided",
          "Other"
        ]
      },
      {
        key: "ins_q11_implementation_budget_range_could",
        label: "What implementation budget range could be considered for a successful initial project?",
        type: "radio",
        options: [
          "Below ₹5 lakh",
          "₹5–15 lakh",
          "₹15–50 lakh",
          "₹50 lakh–₹2 crore",
          "Above ₹2 crore",
          "Not yet decided",
          "Other"
        ]
      },
      {
        key: "ins_q11_preferred_timeline_initial_project",
        label: "What is your preferred timeline for an initial project?",
        type: "radio",
        options: [
          "Within 1 month",
          "1–3 months",
          "3–6 months",
          "6–12 months",
          "More than 12 months",
          "Not yet decided",
          "Other"
        ]
      },
      {
        key: "ins_q11_would_sponsor_evaluate_approve",
        label: "Who would sponsor, evaluate and approve an AI or automation initiative?",
        type: "checkbox",
        options: [
          "CEO / managing director",
          "Underwriting / claims head",
          "Operations / customer service head",
          "IT / data / information security head",
          "Risk / compliance / actuarial head",
          "Cross-functional management committee",
          "Other"
        ]
      },
      {
        key: "ins_q11_outcomes_would_define_success",
        label: "What outcomes would define success six months after implementation?",
        type: "checkbox",
        options: [
          "Faster policy issuance / underwriting",
          "Reduced claims turnaround time / handling cost",
          "Improved fraud detection / reduced leakage",
          "Higher renewals / customer satisfaction",
          "Lower manual processing workload",
          "Improved accuracy / audit readiness",
          "Other"
        ]
      }
    ]
  },
  {
    number: 12,
    key: "additional_notes_sign_off",
    title: "12. Additional Notes & Sign-Off",
    defaultDepartment: "Leadership team",
    description: "",
    questions: [
      {
        key: "ins_q12_there_important_workflows_recurring",
        label: "Are there any important workflows, recurring issues or business constraints not covered above?",
        type: "textarea"
      },
      {
        key: "ins_q12_product_line_department_process",
        label: "Which product line, department, process or customer journey should be considered first for a detailed assessment?",
        type: "textarea"
      },
      {
        key: "ins_q12_there_data_privacy_regulatory",
        label: "Are there any data privacy, regulatory, model governance, security or vendor restrictions to consider before a project begins?",
        type: "textarea"
      },
      {
        key: "ins_q12_please_share_non_sensitive",
        label: "Please share any non-sensitive examples of blank forms, process maps, report templates or redacted documents that could help explain the workflow.",
        type: "textarea"
      },
      {
        key: "ins_q12_additional_comments_expectations",
        label: "Additional comments or expectations:",
        type: "textarea"
      },
      {
        key: "ins_q12_filled_designation_date",
        label: "Filled by, designation & date",
        type: "text",
        helpText: "I confirm that the information provided is accurate to the best of my knowledge and may be used by A2000 to prepare the AI Enablement discovery assessment.",
        required: true
      }
    ]
  }
];
