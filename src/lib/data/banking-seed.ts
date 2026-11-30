import type { SectionDefinition } from "./hospital-seed";

/** Banking Industry Discovery Assessment - converted from A2000_Banking-Industry-Discovery-Assessment_Printable. */
export const BANKING_QUESTIONNAIRE_SECTIONS: SectionDefinition[] = [
  {
    number: 1,
    key: "company_profile",
    title: "1. Company Profile",
    defaultDepartment: "Management",
    description: "Banking model, services, markets and scale.",
    questions: [
      {
        key: "bk_q1_company_name",
        label: "Bank name",
        type: "text",
        placeholder: "Full registered name of the bank",
        required: true
      },
      {
        key: "bk_q1_contact_person",
        label: "Contact person & designation",
        type: "text",
        placeholder: "e.g., Priya Sharma, Chief Operating Officer",
        required: true
      },
      {
        key: "bk_q1_email",
        format: "email",
        label: "Email address",
        type: "text",
        placeholder: "name@company.com",
        required: true
      },
      {
        key: "bk_q1_phone",
        format: "phone",
        label: "Phone / mobile number",
        type: "text",
        placeholder: "e.g., +91 98765 43210",
        required: true
      },
      {
        key: "bk_q1_locations",
        label: "Operational locations",
        type: "text",
        placeholder: "e.g., Head office in Chennai; branches in Bengaluru and Pune"
      },
      {
        key: "bk_q1_type_bank",
        label: "Type of bank",
        type: "checkbox",
        options: [
          "Public sector",
          "Private sector",
          "Cooperative",
          "Regional rural",
          "Small finance",
          "Payments bank",
          "Foreign bank",
          "Other"
        ]
      },
      {
        key: "bk_q1_main_services_offered",
        label: "Main services offered",
        type: "checkbox",
        options: [
          "Savings / Current accounts",
          "Term deposits",
          "Retail lending",
          "Business / Corporate lending",
          "Payments / Remittances",
          "Trade finance",
          "Wealth / Investment distribution",
          "Other"
        ]
      },
      {
        key: "bk_q1_main_market",
        label: "Main market",
        type: "radio",
        options: [
          "Domestic only",
          "Mostly domestic",
          "Mostly international",
          "International only"
        ]
      },
      {
        key: "bk_q1_number_employees",
        label: "Number of employees",
        type: "radio",
        options: [
          "Under 50",
          "50–200",
          "201–500",
          "501–1000",
          "Over 1000"
        ]
      },
      {
        key: "bk_q1_annual_operating_income",
        label: "Annual operating income (approx.)",
        type: "radio",
        options: [
          "Under ₹10 Cr",
          "₹10–50 Cr",
          "Over ₹50–250 Cr",
          "Over ₹250–1000 Cr",
          "Over ₹1000 Cr",
          "Prefer not to disclose"
        ]
      },
      {
        key: "bk_q1_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "Branches",
            options: [
              "None",
              "1–10",
              "11–100",
              "Over 100",
              "Not sure"
            ]
          },
          {
            label: "Active customers",
            options: [
              "Under 10,000",
              "10,000–1 lakh",
              "Over 1–10 lakh",
              "Over 10 lakh",
              "Not sure"
            ]
          }
        ],
        helpText: "Approximate figures are fine. Select one per row and skip any that do not apply."
      }
    ]
  },
  {
    number: 2,
    key: "business_priorities",
    title: "2. Business Priorities",
    defaultDepartment: "Executive Leadership",
    description: "Identify the most valuable improvement opportunities.",
    questions: [
      {
        key: "bk_q2_rank_top_three_areas",
        label: "Rank your top three areas to improve",
        type: "rank",
        gridRows: [
          "Customer onboarding / KYC",
          "Lending / Credit",
          "Deposits / Payments",
          "Risk / Fraud",
          "Compliance / Audit",
          "Sales / Branch operations",
          "Customer service",
          "Finance",
          "HR / Administration",
          "Reporting / Analytics"
        ],
        helpText: "Choose your 1st, 2nd and 3rd priority.",
        required: true
      },
      {
        key: "bk_q2_single_biggest_problem_want",
        label: "What is the single biggest problem you want solved?",
        type: "textarea",
        required: true
      },
      {
        key: "bk_q2_approximate_annual_cost_this",
        label: "Approximate annual cost of this problem",
        type: "radio",
        options: [
          "Under ₹10 lakh",
          "₹10–50 lakh",
          "Over ₹50 lakh–2 Cr",
          "Over ₹2 Cr",
          "Not sure"
        ]
      },
      {
        key: "bk_q2_main_business_goals_next",
        label: "Main business goals for the next 1–3 years",
        type: "checkbox",
        options: [
          "Grow customer base",
          "Improve profitability",
          "Reduce operating costs",
          "Faster service delivery",
          "Reduce fraud losses",
          "Improve compliance",
          "Expand digital banking",
          "Other"
        ],
        maxSelect: 2,
        helpText: "Choose up to two."
      }
    ]
  },
  {
    number: 3,
    key: "current_technology_data",
    title: "3. Current Technology & Data",
    defaultDepartment: "IT / Banking Systems",
    description: "Systems, connectivity and how work is recorded.",
    questions: [
      {
        key: "bk_q3_systems_currently_use",
        label: "Systems currently in use (mention product names if known)",
        type: "checkbox",
        options: [
          "Core banking system",
          "Loan origination / Management",
          "KYC / AML systems",
          "Payment platforms",
          "CRM / Contact centre",
          "Risk / Fraud monitoring",
          "ERP / Reporting tools",
          "Other"
        ]
      },
      {
        key: "bk_q3_product_names_known",
        label: "Product names, if known",
        type: "textarea"
      },
      {
        key: "bk_q3_departments_connected",
        label: "How are departments connected?",
        type: "radio",
        options: [
          "Integrated system",
          "Partially integrated",
          "Separate systems",
          "Manual transfer",
          "Not sure"
        ]
      },
      {
        key: "bk_q3_house_it_team",
        label: "In-house IT team",
        type: "radio",
        options: [
          "None / Outsourced",
          "1–3 people",
          "4–10 people",
          "Over 10"
        ]
      },
      {
        key: "bk_q3_work_recorded",
        label: "How is work recorded?",
        type: "rating_grid",
        gridColumns: [
          "Paper",
          "Excel",
          "Software",
          "Mixed"
        ],
        gridRows: [
          "Onboarding / KYC",
          "Lending",
          "Payments",
          "Risk / Compliance",
          "Branch sales",
          "Customer service",
          "Finance / HR"
        ],
        helpText: "Select one per row. Skip rows that do not apply."
      },
      {
        key: "bk_q3_using_ai_automation_tools",
        label: "Are you using any AI or automation tools? Mention tools and purpose",
        type: "textarea"
      }
    ]
  },
  {
    number: 4,
    key: "customer_onboarding_kyc",
    title: "4. Customer Onboarding & KYC",
    defaultDepartment: "Banking Operations",
    description: "Account opening, verification and documentation effort.",
    questions: [
      {
        key: "bk_q4_onboarding_channels",
        label: "Onboarding channels",
        type: "checkbox",
        options: [
          "Branch",
          "Mobile app",
          "Website",
          "Business correspondents",
          "Video KYC",
          "Partner channels",
          "Other"
        ]
      },
      {
        key: "bk_q4_verification_activities",
        label: "Verification activities",
        type: "checkbox",
        options: [
          "Identity verification",
          "Address verification",
          "Document checks",
          "Customer due diligence",
          "Screening",
          "Periodic KYC updates",
          "Other"
        ]
      },
      {
        key: "bk_q4_major_challenges",
        label: "Major challenges",
        type: "checkbox",
        options: [
          "Incomplete documents",
          "Manual data entry",
          "Verification delays",
          "Duplicate records",
          "Customer drop-off",
          "Periodic KYC backlog",
          "Exception handling",
          "Other"
        ]
      },
      {
        key: "bk_q4_applications_documents_verification_approvals",
        label: "How are applications, documents, verification and approvals recorded and managed?",
        type: "textarea"
      },
      {
        key: "bk_q4_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "New applications per month",
            options: [
              "Under 500",
              "500–5,000",
              "5,001–50,000",
              "Over 50,000",
              "Not sure"
            ]
          },
          {
            label: "Typical account opening time",
            options: [
              "Under 30 min",
              "30 min–2 hours",
              "Over 2–24 hours",
              "Over 24 hours",
              "Not sure"
            ]
          },
          {
            label: "Applications requiring rework",
            options: [
              "Under 5%",
              "5–15%",
              "Over 15%",
              "Not sure"
            ]
          }
        ],
        helpText: "Approximate figures are fine. Select one per row and skip any that do not apply."
      }
    ]
  },
  {
    number: 5,
    key: "lending_credit_management",
    title: "5. Lending & Credit Management",
    defaultDepartment: "Loans & Credit Department",
    description: "Loan processing, credit assessment and servicing.",
    questions: [
      {
        key: "bk_q5_loan_products_handled",
        label: "Loan products handled",
        type: "checkbox",
        options: [
          "Personal loans",
          "Housing loans",
          "Vehicle loans",
          "MSME loans",
          "Corporate loans",
          "Agricultural loans",
          "Secured / Gold loans",
          "Other"
        ]
      },
      {
        key: "bk_q5_activities_performed",
        label: "Activities performed",
        type: "checkbox",
        options: [
          "Application processing",
          "Document verification",
          "Credit assessment",
          "Collateral valuation",
          "Approval / Disbursement",
          "Repayment monitoring",
          "Collections / Recovery",
          "Other"
        ]
      },
      {
        key: "bk_q5_major_challenges",
        label: "Major challenges",
        type: "checkbox",
        options: [
          "Manual document review",
          "Slow credit assessment",
          "Incomplete applications",
          "Approval delays",
          "Portfolio monitoring",
          "Early delinquency detection",
          "Collections effort",
          "Other"
        ]
      },
      {
        key: "bk_q5_loan_applications_credit_assessments",
        label: "How are loan applications, credit assessments, approvals and repayment records managed?",
        type: "textarea"
      },
      {
        key: "bk_q5_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "Loan applications per month",
            options: [
              "Under 100",
              "100–1,000",
              "1,001–10,000",
              "Over 10,000",
              "Not sure"
            ]
          },
          {
            label: "Typical time from complete application to decision",
            options: [
              "Under 1 day",
              "1–3 days",
              "4–7 days",
              "Over 7 days",
              "Not sure"
            ]
          },
          {
            label: "Applications requiring manual rework",
            options: [
              "Under 5%",
              "5–15%",
              "Over 15%",
              "Not sure"
            ]
          }
        ],
        helpText: "Approximate figures are fine. Select one per row and skip any that do not apply."
      }
    ]
  },
  {
    number: 6,
    key: "deposits_payments_transaction_operations",
    title: "6. Deposits, Payments & Transaction Operations",
    defaultDepartment: "Banking Operations",
    description: "Account servicing, payment processing and reconciliation.",
    questions: [
      {
        key: "bk_q6_activities_performed",
        label: "Activities performed",
        type: "checkbox",
        options: [
          "Deposit servicing",
          "Cash / Cheque processing",
          "Digital payments",
          "Fund transfers",
          "Card operations",
          "Remittances",
          "Transaction reconciliation",
          "Other"
        ]
      },
      {
        key: "bk_q6_transaction_channels",
        label: "Transaction channels",
        type: "checkbox",
        options: [
          "Branch",
          "ATM",
          "Mobile banking",
          "Internet banking",
          "UPI / Payment networks",
          "Partner channels",
          "Other"
        ]
      },
      {
        key: "bk_q6_major_challenges",
        label: "Major challenges",
        type: "checkbox",
        options: [
          "Failed transactions",
          "Reconciliation mismatches",
          "Manual exception handling",
          "Settlement delays",
          "Service downtime",
          "High transaction volumes",
          "Duplicate processing",
          "Other"
        ]
      },
      {
        key: "bk_q6_transactions_exceptions_settlements_reconciliation",
        label: "How are transactions, exceptions, settlements and reconciliation tracked?",
        type: "textarea"
      },
      {
        key: "bk_q6_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "Transactions per month",
            options: [
              "Under 10,000",
              "10,000–1 lakh",
              "Over 1–10 lakh",
              "Over 10 lakh",
              "Not sure"
            ]
          },
          {
            label: "Typical exception resolution time",
            options: [
              "Under 1 hour",
              "1–8 hours",
              "Over 8–24 hours",
              "Over 24 hours",
              "Not sure"
            ]
          },
          {
            label: "Staff hours per week on manual reconciliation",
            options: [
              "Under 20",
              "20–60",
              "Over 60",
              "Not sure"
            ]
          }
        ],
        helpText: "Approximate figures are fine. Select one per row and skip any that do not apply."
      }
    ]
  },
  {
    number: 7,
    key: "risk_management_fraud_detection_compliance",
    title: "7. Risk Management, Fraud Detection & Compliance",
    defaultDepartment: "Risk & Compliance",
    description: "Risk monitoring, alerts, regulatory reporting and audits.",
    questions: [
      {
        key: "bk_q7_activities_performed",
        label: "Activities performed",
        type: "checkbox",
        options: [
          "Credit risk monitoring",
          "Operational risk",
          "Transaction fraud monitoring",
          "AML monitoring",
          "Regulatory reporting",
          "Internal audit",
          "Cyber / Information risk",
          "Other"
        ]
      },
      {
        key: "bk_q7_applicable_compliance_areas",
        label: "Applicable compliance areas",
        type: "checkbox",
        options: [
          "KYC / AML",
          "Regulatory returns",
          "Data privacy",
          "Information security",
          "Credit risk / Provisioning",
          "Audit requirements",
          "Payment security",
          "Other"
        ]
      },
      {
        key: "bk_q7_major_challenges",
        label: "Major challenges",
        type: "checkbox",
        options: [
          "High alert volumes",
          "False-positive alerts",
          "Manual investigations",
          "Delayed risk identification",
          "Data consolidation",
          "Audit documentation",
          "Reporting deadlines",
          "Other"
        ]
      },
      {
        key: "bk_q7_risk_alerts_investigations_audit",
        label: "How are risk alerts, investigations, audit findings and compliance reports managed?",
        type: "textarea"
      },
      {
        key: "bk_q7_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "Alerts requiring review per month",
            options: [
              "Under 100",
              "100–1,000",
              "1,001–10,000",
              "Over 10,000",
              "Not sure"
            ]
          },
          {
            label: "Typical alert review time",
            options: [
              "Under 15 min",
              "15–60 min",
              "Over 1 hour",
              "Not sure"
            ]
          },
          {
            label: "Staff hours per week on manual compliance reporting",
            options: [
              "Under 20",
              "20–60",
              "Over 60",
              "Not sure"
            ]
          }
        ],
        helpText: "Approximate figures are fine. Select one per row and skip any that do not apply."
      }
    ]
  },
  {
    number: 8,
    key: "sales_marketing_branch_operations",
    title: "8. Sales, Marketing & Branch Operations",
    defaultDepartment: "Business Development / Branch Management",
    description: "Customer acquisition, product sales and branch performance.",
    questions: [
      {
        key: "bk_q8_sales_channels",
        label: "Sales channels",
        type: "checkbox",
        options: [
          "Branches",
          "Relationship managers",
          "Digital banking",
          "Contact centre",
          "Business correspondents",
          "Partner referrals",
          "Other"
        ]
      },
      {
        key: "bk_q8_major_challenges",
        label: "Major challenges",
        type: "checkbox",
        options: [
          "Lead conversion",
          "Customer segmentation",
          "Product suitability",
          "Branch workload",
          "Campaign performance",
          "Customer retention",
          "Sales reporting",
          "Other"
        ]
      },
      {
        key: "bk_q8_leads_campaigns_product_sales",
        label: "How are leads, campaigns, product sales and branch performance monitored?",
        type: "textarea"
      },
      {
        key: "bk_q8_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "Sales leads per month",
            options: [
              "Under 100",
              "100–1,000",
              "1,001–10,000",
              "Over 10,000",
              "Not sure"
            ]
          },
          {
            label: "Lead-to-customer conversion rate",
            options: [
              "Under 5%",
              "5–20%",
              "Over 20%",
              "Not sure"
            ]
          },
          {
            label: "Typical branch customer waiting time",
            options: [
              "Under 10 min",
              "10–30 min",
              "Over 30 min",
              "Not sure"
            ]
          }
        ],
        helpText: "Approximate figures are fine. Select one per row and skip any that do not apply."
      }
    ]
  },
  {
    number: 9,
    key: "customer_service_relationships",
    title: "9. Customer Service & Relationships",
    defaultDepartment: "Customer Service",
    description: "Enquiries, complaints and service effort.",
    questions: [
      {
        key: "bk_q9_customer_interaction_channels",
        label: "Customer interaction channels",
        type: "checkbox",
        options: [
          "Branch",
          "Phone / Contact centre",
          "Email",
          "WhatsApp",
          "Mobile app",
          "Website chat",
          "Social media",
          "Other"
        ]
      },
      {
        key: "bk_q9_common_enquiries",
        label: "Common enquiries",
        type: "checkbox",
        options: [
          "Account information",
          "Transaction status",
          "Loan status",
          "Card / Payment issues",
          "KYC updates",
          "Charges / Interest",
          "Complaints / Disputes",
          "Other"
        ]
      },
      {
        key: "bk_q9_enquiries_complaints_escalations_service",
        label: "How are enquiries, complaints, escalations and service records managed?",
        type: "textarea"
      },
      {
        key: "bk_q9_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "Enquiries per month",
            options: [
              "Under 500",
              "500–2,000",
              "2,001–10,000",
              "Over 10,000",
              "Not sure"
            ]
          },
          {
            label: "Staff handling enquiries",
            options: [
              "1–2",
              "3–10",
              "Over 10",
              "Not sure"
            ]
          },
          {
            label: "Typical first response time",
            options: [
              "Under 15 min",
              "15–60 min",
              "Over 1–24 hours",
              "Over 24 hours",
              "Not sure"
            ]
          }
        ],
        helpText: "Approximate figures are fine. Select one per row and skip any that do not apply."
      }
    ]
  },
  {
    number: 10,
    key: "finance_hr_administration",
    title: "10. Finance, HR & Administration",
    defaultDepartment: "Finance & Administration",
    description: "Financial reporting, workforce management and repetitive paperwork.",
    questions: [
      {
        key: "bk_q10_major_finance_challenges",
        label: "Major finance challenges",
        type: "checkbox",
        options: [
          "Invoice processing",
          "Expense management",
          "Financial reconciliation",
          "Profitability analysis",
          "Budgeting",
          "Tax / Reporting",
          "Month-end closing",
          "Other"
        ]
      },
      {
        key: "bk_q10_major_hr_challenges",
        label: "Major HR challenges",
        type: "checkbox",
        options: [
          "Recruitment",
          "Attendance / Shifts",
          "Payroll",
          "Staff allocation",
          "Performance tracking",
          "Training",
          "Employee records",
          "Other"
        ]
      },
      {
        key: "bk_q10_major_administrative_challenges",
        label: "Major administrative challenges",
        type: "checkbox",
        options: [
          "Document management",
          "Internal approvals",
          "Vendor contracts",
          "Policy records",
          "Asset records",
          "Audit documentation",
          "Report preparation",
          "Other"
        ]
      },
      {
        key: "bk_q10_repetitive_activities_consume_most",
        label: "Which repetitive activities consume the most employee time?",
        type: "textarea"
      },
      {
        key: "bk_q10_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "Staff hours per week on manual entry / reports",
            options: [
              "Under 20",
              "20–60",
              "Over 60",
              "Not sure"
            ]
          },
          {
            label: "Days to close monthly accounts / MIS",
            options: [
              "Under 5",
              "5–10",
              "Over 10",
              "Not sure"
            ]
          }
        ],
        helpText: "Approximate figures are fine. Select one per row and skip any that do not apply."
      }
    ]
  },
  {
    number: 11,
    key: "ai_readiness_expectations",
    title: "11. AI Readiness & Expectations",
    defaultDepartment: "Strategy & Technology",
    description: "Data availability, constraints, budget and measurable outcomes.",
    questions: [
      {
        key: "bk_q11_years_digital_historical_business",
        label: "Years of digital historical business data",
        type: "radio",
        options: [
          "Under 1 year",
          "1–3 years",
          "Over 3 years",
          "Not sure"
        ]
      },
      {
        key: "bk_q11_historical_records_linked_across",
        label: "Can historical records be linked across accounts, transactions and service channels using authorised identifiers?",
        type: "radio",
        options: [
          "Yes",
          "Partially",
          "No",
          "Not sure"
        ]
      },
      {
        key: "bk_q11_available_data_assets",
        label: "Available data or assets (indicate availability only)",
        type: "checkbox",
        options: [
          "Account / KYC records",
          "Loan / Repayment records",
          "Transaction histories",
          "Fraud / Risk alerts",
          "Service tickets / Call records",
          "Policies / Audit reports",
          "Financial / Operational reports",
          "Other"
        ]
      },
      {
        key: "bk_q11_complete_reliable_data_top",
        label: "How complete and reliable is data for your top-three areas?",
        type: "radio",
        options: [
          "Mostly complete and reliable",
          "Some missing / Inconsistent records",
          "Mostly manual / Incomplete",
          "Not sure"
        ]
      },
      {
        key: "bk_q11_business_data_processed_stored",
        label: "Can business data be processed or stored on approved cloud services?",
        type: "radio",
        options: [
          "Yes",
          "No, on-premise only",
          "Needs approval",
          "Not sure"
        ]
      },
      {
        key: "bk_q11_restrictions_ai_use_data",
        label: "Restrictions on AI use or data sharing",
        type: "checkbox",
        options: [
          "Customer confidentiality",
          "Data residency",
          "Third-party access",
          "Security approvals",
          "Human review of decisions",
          "Model validation / Auditability",
          "Not sure",
          "Other"
        ]
      },
      {
        key: "bk_q11_preferred_approach",
        label: "Preferred approach",
        type: "checkbox",
        options: [
          "Ready-made AI tools",
          "AI added to existing systems",
          "Custom solution",
          "Workflow automation",
          "Staff training",
          "Open to recommendations",
          "Other"
        ]
      },
      {
        key: "bk_q11_indicative_first_year_budget",
        label: "Indicative first-year budget",
        type: "radio",
        options: [
          "Under ₹5 lakh",
          "₹5–25 lakh",
          "Over ₹25 lakh–1 Cr",
          "Over ₹1 Cr",
          "To be decided"
        ]
      },
      {
        key: "bk_q11_expected_timeline",
        label: "Expected timeline",
        type: "radio",
        options: [
          "Immediately",
          "Within 3 months",
          "3–6 months",
          "6–12 months",
          "Exploring only"
        ]
      },
      {
        key: "bk_q11_concerns_about_ai_adoption",
        label: "Concerns about AI adoption",
        type: "checkbox",
        options: [
          "Cost / ROI",
          "Data privacy",
          "Regulatory compliance",
          "Staff adoption",
          "Integration",
          "Data quality",
          "Accuracy / Fairness",
          "Other"
        ]
      },
      {
        key: "bk_q11_would_evaluate_approve_ai",
        label: "Who would evaluate or approve an AI initiative? (name / role)",
        type: "textarea",
        required: true
      },
      {
        key: "bk_q11_measurable_result_should_improve",
        label: "Which measurable result should improve within six months? Give current and target values if known.",
        type: "textarea",
        required: true
      }
    ]
  },
  {
    number: 12,
    key: "additional_notes_sign_off",
    title: "12. Additional Notes & Sign-Off",
    defaultDepartment: "Executive Leadership",
    description: "Follow-up discovery and confirmation.",
    questions: [
      {
        key: "bk_q12_other_important_business_information",
        label: "Any other important business information or challenges?",
        type: "textarea"
      },
      {
        key: "bk_q12_open_follow_up_discovery",
        label: "Open to a follow-up discovery meeting and walkthrough of your top-priority process?",
        type: "radio",
        options: [
          "Yes, both",
          "Meeting only",
          "To be discussed",
          "No"
        ]
      },
      {
        key: "bk_q12_filled_designation_date",
        label: "Filled by, designation & date",
        type: "text",
        helpText: "I confirm that the information provided is accurate to the best of my knowledge and may be used by A2000 to prepare the AI Enablement discovery assessment.",
        required: true
      }
    ]
  }
];
