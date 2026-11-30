import type { SectionDefinition } from "./hospital-seed";

/** Apparel & Accessories Discovery Assessment - converted from A2000_Apparel-Accessories-Discovery-Assessment_Printable. */
export const APPAREL_QUESTIONNAIRE_SECTIONS: SectionDefinition[] = [
  {
    number: 1,
    key: "company_profile",
    title: "1. Company Profile",
    defaultDepartment: "Management",
    description: "Business model, product categories, markets and scale.",
    questions: [
      {
        key: "ap_q1_company_name",
        label: "Company name",
        type: "text",
        placeholder: "Full registered name of the company",
        required: true
      },
      {
        key: "ap_q1_contact_person",
        label: "Contact person & designation",
        type: "text",
        placeholder: "e.g., Priya Sharma, Chief Operating Officer",
        required: true
      },
      {
        key: "ap_q1_email",
        format: "email",
        label: "Email address",
        type: "text",
        placeholder: "name@company.com",
        required: true
      },
      {
        key: "ap_q1_phone",
        format: "phone",
        label: "Phone / mobile number",
        type: "text",
        placeholder: "e.g., +91 98765 43210",
        required: true
      },
      {
        key: "ap_q1_locations",
        label: "Operational locations",
        type: "text",
        placeholder: "e.g., Head office in Chennai; branches in Bengaluru and Pune"
      },
      {
        key: "ap_q1_type_business",
        label: "Type of business",
        type: "checkbox",
        options: [
          "Garment manufacturing",
          "Fashion brand / Private label",
          "Retail / E-commerce",
          "Footwear",
          "Accessories manufacturing",
          "Export house / Buying agency",
          "Wholesale / Distribution",
          "Other"
        ]
      },
      {
        key: "ap_q1_product_categories",
        label: "Product categories",
        type: "checkbox",
        options: [
          "Menswear / Womenswear",
          "Kidswear",
          "Sportswear",
          "Innerwear / Sleepwear",
          "Footwear",
          "Bags / Belts / Accessories",
          "Uniforms / Workwear",
          "Other"
        ]
      },
      {
        key: "ap_q1_main_markets",
        label: "Main markets",
        type: "radio",
        options: [
          "Domestic only",
          "Mostly domestic",
          "Mostly export",
          "Export only"
        ]
      },
      {
        key: "ap_q1_number_employees",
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
        key: "ap_q1_annual_turnover",
        label: "Annual turnover",
        type: "radio",
        options: [
          "Under ₹10 Cr",
          "₹10–50 Cr",
          "₹50–250 Cr",
          "₹250–1000 Cr",
          "Over ₹1000 Cr",
          "Prefer not to disclose"
        ]
      },
      {
        key: "ap_q1_business_scale",
        label: "Business scale",
        type: "indicators",
        indicatorRows: [
          {
            label: "Active SKUs",
            options: [
              "Under 500",
              "500–5,000",
              "5,001–50,000",
              "Over 50,000",
              "Not sure"
            ]
          },
          {
            label: "Factories / production units",
            options: [
              "None",
              "1",
              "2–5",
              "Over 5"
            ]
          },
          {
            label: "Monthly output (pieces)",
            options: [
              "Under 10,000",
              "10,000–1 lakh",
              "Over 1 lakh",
              "Not applicable"
            ]
          },
          {
            label: "Retail stores (own / franchise)",
            options: [
              "None",
              "1–5",
              "6–25",
              "Over 25"
            ]
          },
          {
            label: "Warehouses",
            options: [
              "None",
              "1",
              "2–5",
              "Over 5"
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
        key: "ap_q2_rank_top_three_areas",
        label: "Rank your top three areas to improve",
        type: "rank",
        gridRows: [
          "Procurement / Sourcing",
          "Design / Sampling",
          "Production",
          "Quality / Compliance",
          "Inventory / Logistics",
          "Sales / Demand planning",
          "Catalogue / Marketing",
          "Customer service",
          "Finance",
          "HR / Administration",
          "Reporting / Analytics"
        ],
        helpText: "Choose your 1st, 2nd and 3rd priority.",
        required: true
      },
      {
        key: "ap_q2_single_biggest_problem_want",
        label: "What is the single biggest problem you want solved?",
        type: "textarea",
        required: true
      },
      {
        key: "ap_q2_approximate_annual_cost_this",
        label: "Approximate annual cost of this problem",
        type: "radio",
        options: [
          "Under ₹10 lakh",
          "₹10–50 lakh",
          "₹50 lakh–2 Cr",
          "Over ₹2 Cr",
          "Not sure"
        ]
      },
      {
        key: "ap_q2_main_business_goals_next",
        label: "Main business goals for the next 1–3 years",
        type: "checkbox",
        options: [
          "Grow revenue",
          "Improve margins",
          "Reduce unsold stock",
          "Faster delivery",
          "Expand online / D2C",
          "Expand exports",
          "Reduce manual work",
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
    defaultDepartment: "IT / Systems",
    description: "Systems, connectivity and how work is recorded.",
    questions: [
      {
        key: "ap_q3_systems_currently_use",
        label: "Systems currently in use (mention product names if known)",
        type: "checkbox",
        options: [
          "ERP / Accounting (e.g. Tally, SAP)",
          "PLM / CAD",
          "Production planning",
          "Inventory / Warehouse software",
          "POS / E-commerce",
          "CRM",
          "Excel / Paper",
          "Other"
        ]
      },
      {
        key: "ap_q3_departments_connected",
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
        key: "ap_q3_house_it_team",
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
        key: "ap_q3_work_recorded_each_area",
        label: "How is work recorded in each area?",
        type: "rating_grid",
        gridColumns: [
          "Paper",
          "Excel",
          "Software",
          "Mixed"
        ],
        gridRows: [
          "Purchases",
          "Design / Production",
          "Quality",
          "Inventory",
          "Sales / Orders",
          "Customer service",
          "Finance / HR"
        ],
        helpText: "Select one per row. Skip rows that do not apply."
      },
      {
        key: "ap_q3_using_ai_automation_tools",
        label: "Are you using any AI or automation tools? Mention tools and purpose .",
        type: "textarea"
      }
    ]
  },
  {
    number: 4,
    key: "procurement_raw_materials",
    title: "4. Procurement & Raw Materials",
    defaultDepartment: "Procurement & Sourcing",
    description: "Sourcing, supplier reliability and purchasing effort.",
    questions: [
      {
        key: "ap_q4_materials_products_procured",
        label: "Materials or products procured",
        type: "checkbox",
        options: [
          "Fabric / Yarn",
          "Leather / Synthetics",
          "Trims / Zippers",
          "Threads / Labels",
          "Dyes / Finishing materials",
          "Finished goods",
          "Packaging",
          "Other"
        ]
      },
      {
        key: "ap_q4_sourcing_channels",
        label: "Sourcing channels",
        type: "checkbox",
        options: [
          "Textile mills",
          "Domestic suppliers",
          "Wholesalers",
          "Imports",
          "Contract manufacturers",
          "Buying agents",
          "Artisans",
          "Other"
        ]
      },
      {
        key: "ap_q4_major_procurement_challenges",
        label: "Major procurement challenges",
        type: "checkbox",
        options: [
          "Price fluctuations",
          "Material availability",
          "Supplier reliability",
          "Quality variation",
          "Minimum order quantities",
          "Delivery delays",
          "Manual cost tracking",
          "Other"
        ]
      },
      {
        key: "ap_q4_purchases_supplier_selection_prices",
        label: "How are purchases, supplier selection, prices and purchase orders managed?",
        type: "textarea"
      },
      {
        key: "ap_q4_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "Purchase orders per month",
            options: [
              "Under 50",
              "50–200",
              "201–1000",
              "Over 1000",
              "Not sure"
            ]
          },
          {
            label: "Supplier deliveries arriving late",
            options: [
              "Under 10%",
              "10–25%",
              "Over 25%",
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
    key: "product_design_manufacturing",
    title: "5. Product Design & Manufacturing",
    defaultDepartment: "Design & Production",
    description: "Design, sampling, production and operational efficiency.",
    questions: [
      {
        key: "ap_q5_activities_performed",
        label: "Activities performed",
        type: "checkbox",
        options: [
          "Trend research / Design",
          "Pattern making / Sampling",
          "Cutting",
          "Stitching / Assembly",
          "Printing / Embroidery",
          "Finishing / Packaging",
          "Planning / Job work",
          "Other"
        ]
      },
      {
        key: "ap_q5_level_automation",
        label: "Level of automation",
        type: "radio",
        options: [
          "Mostly manual",
          "Semi-automatic",
          "CAD / CAM assisted",
          "Highly automated",
          "Mixed",
          "Not sure"
        ]
      },
      {
        key: "ap_q5_major_challenges",
        label: "Major challenges",
        type: "checkbox",
        options: [
          "Sampling lead time",
          "Production scheduling",
          "Material wastage",
          "Labour availability",
          "Size / Fit consistency",
          "Defects / Rework",
          "Delivery deadlines",
          "Other"
        ]
      },
      {
        key: "ap_q5_designs_specifications_production_orders",
        label: "How are designs, specifications, production orders, material usage and progress tracked?",
        type: "textarea"
      },
      {
        key: "ap_q5_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "New styles per season",
            options: [
              "Under 50",
              "50–200",
              "201–1000",
              "Over 1000",
              "Not sure"
            ]
          },
          {
            label: "Days from design to approved sample",
            options: [
              "Under 15",
              "15–30",
              "31–60",
              "Over 60",
              "Not sure"
            ]
          },
          {
            label: "Material wastage",
            options: [
              "Under 5%",
              "5–10%",
              "Over 10%",
              "Not sure"
            ]
          },
          {
            label: "Orders shipped late",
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
    key: "quality_control_compliance",
    title: "6. Quality Control & Compliance",
    defaultDepartment: "Quality Assurance",
    description: "Inspection methods, defects, traceability and standards.",
    questions: [
      {
        key: "ap_q6_quality_inspection_methods",
        label: "Quality inspection methods",
        type: "checkbox",
        options: [
          "Incoming inspection",
          "In-process inspection",
          "Final visual inspection",
          "Measurement / Fit checks",
          "Fabric / Colour testing",
          "Third-party testing",
          "Buyer / AQL inspection",
          "Other"
        ]
      },
      {
        key: "ap_q6_applicable_compliance_requirements",
        label: "Applicable compliance requirements",
        type: "checkbox",
        options: [
          "ISO",
          "Buyer standards",
          "Labour compliance",
          "OEKO-TEX",
          "Sustainable textile certification",
          "Export / Labelling",
          "None / Not sure",
          "Other"
        ]
      },
      {
        key: "ap_q6_major_quality_challenges",
        label: "Major quality challenges",
        type: "checkbox",
        options: [
          "Material defects",
          "Shade variation",
          "Size deviations",
          "Stitching defects",
          "Rework / Rejection",
          "Traceability",
          "Buyer audits",
          "Other"
        ]
      },
      {
        key: "ap_q6_inspection_results_defect_records",
        label: "How are inspection results, defect records and certificates maintained?",
        type: "textarea"
      },
      {
        key: "ap_q6_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "Rejection / rework rate",
            options: [
              "Under 2%",
              "2–5%",
              "Over 5%",
              "Not sure"
            ]
          },
          {
            label: "Buyer inspections failed per year",
            options: [
              "None",
              "1–3",
              "Over 3",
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
    key: "inventory_supply_chain",
    title: "7. Inventory & Supply Chain",
    defaultDepartment: "Operations / Logistics",
    description: "Stock visibility, replenishment and logistics.",
    questions: [
      {
        key: "ap_q7_supply_chain_activities",
        label: "Supply chain activities",
        type: "checkbox",
        options: [
          "Raw material storage",
          "Work-in-progress tracking",
          "Finished goods storage",
          "Replenishment",
          "Picking / Packing",
          "Domestic dispatch",
          "Export logistics",
          "Other"
        ]
      },
      {
        key: "ap_q7_inventory_management_methods",
        label: "Inventory management methods",
        type: "checkbox",
        options: [
          "ERP",
          "Excel / Sheets",
          "Manual registers",
          "Barcode / RFID",
          "Warehouse system",
          "Mixed",
          "Other"
        ]
      },
      {
        key: "ap_q7_major_challenges",
        label: "Major challenges",
        type: "checkbox",
        options: [
          "Stock discrepancies",
          "Size / Colour tracking",
          "Unsold stock",
          "Demand planning",
          "Transport delays",
          "Stock reconciliation",
          "Reverse logistics",
          "Other"
        ]
      },
      {
        key: "ap_q7_materials_finished_goods_stock",
        label: "How are materials, finished goods, stock transfers and dispatches tracked?",
        type: "textarea"
      },
      {
        key: "ap_q7_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "Stock unsold at end of season",
            options: [
              "Under 10%",
              "10–25%",
              "Over 25%",
              "Not sure"
            ]
          },
          {
            label: "Stock mismatches in audits",
            options: [
              "Rare / Never",
              "Monthly",
              "Weekly or more",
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
    key: "sales_marketing_distribution",
    title: "8. Sales, Marketing & Distribution",
    defaultDepartment: "Sales & Marketing",
    description: "Sales channels, demand, pricing and catalogue operations.",
    questions: [
      {
        key: "ap_q8_sales_channels",
        label: "Sales channels",
        type: "checkbox",
        options: [
          "Retail stores",
          "Wholesale",
          "Marketplaces",
          "Own website / D2C",
          "B2B buyers",
          "Export buyers",
          "Social media / WhatsApp",
          "Other"
        ]
      },
      {
        key: "ap_q8_major_challenges",
        label: "Major challenges",
        type: "checkbox",
        options: [
          "Seasonal demand",
          "Trend forecasting",
          "Customer acquisition",
          "Pricing / Discounts",
          "Margin tracking",
          "Channel inventory",
          "Returns",
          "Other"
        ]
      },
      {
        key: "ap_q8_orders_pricing_sales_trends",
        label: "How are orders, pricing, sales trends and performance reports managed?",
        type: "textarea"
      },
      {
        key: "ap_q8_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "Sales made at a discount",
            options: [
              "Under 20%",
              "20–40%",
              "Over 40%",
              "Not sure"
            ]
          },
          {
            label: "Online return rate (if applicable)",
            options: [
              "Under 10%",
              "10–25%",
              "Over 25%",
              "Not sure"
            ]
          },
          {
            label: "New product listings per month",
            options: [
              "None",
              "1–49",
              "50–300",
              "Over 300",
              "Not sure"
            ]
          },
          {
            label: "Days to photograph and list a product",
            options: [
              "Under 3",
              "3–7",
              "Over 7",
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
    defaultDepartment: "Customer Relations",
    description: "Buyer communication, enquiries, returns and service effort.",
    questions: [
      {
        key: "ap_q9_customer_interaction_channels",
        label: "Customer interaction channels",
        type: "checkbox",
        options: [
          "Phone",
          "WhatsApp",
          "Email",
          "Store visits",
          "Sales agents",
          "Website",
          "Social media",
          "Other"
        ]
      },
      {
        key: "ap_q9_common_enquiries",
        label: "Common enquiries",
        type: "checkbox",
        options: [
          "Product information",
          "Size / Fit",
          "Availability",
          "Order status",
          "Bulk orders",
          "Billing",
          "Returns / Complaints",
          "Other"
        ]
      },
      {
        key: "ap_q9_customer_records_enquiries_returns",
        label: "How are customer records, enquiries, returns and complaints managed?",
        type: "textarea"
      },
      {
        key: "ap_q9_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "Enquiries per month",
            options: [
              "Under 500",
              "500–2000",
              "2001–10000",
              "Over 10000",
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
    description: "Costing, workforce management and repetitive paperwork.",
    questions: [
      {
        key: "ap_q10_major_finance_challenges",
        label: "Major finance challenges",
        type: "checkbox",
        options: [
          "Invoices",
          "Product costing",
          "Margin analysis",
          "Supplier payments",
          "Collections",
          "Cash flow",
          "Tax / Reporting",
          "Other"
        ]
      },
      {
        key: "ap_q10_major_hr_challenges",
        label: "Major HR challenges",
        type: "checkbox",
        options: [
          "Recruitment",
          "Attendance / Shifts",
          "Payroll / Piece rates",
          "Staff allocation",
          "Productivity",
          "Training / Safety",
          "Employee records",
          "Other"
        ]
      },
      {
        key: "ap_q10_major_administrative_challenges",
        label: "Major administrative challenges",
        type: "checkbox",
        options: [
          "Documents",
          "Contracts",
          "Order paperwork",
          "Approvals",
          "Compliance records",
          "Equipment records",
          "Reports",
          "Other"
        ]
      },
      {
        key: "ap_q10_repetitive_activities_consume_most",
        label: "Which repetitive activities consume the most employee time?",
        type: "textarea"
      },
      {
        key: "ap_q10_approximate_performance_indicators",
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
        key: "ap_q11_years_digital_historical_business",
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
        key: "ap_q11_historical_sales_viewed_style",
        label: "Can historical sales be viewed by style, size and colour?",
        type: "radio",
        options: [
          "Yes, SKU level",
          "Style / Category only",
          "Total sales only",
          "Not sure / Not applicable"
        ]
      },
      {
        key: "ap_q11_available_data_assets",
        label: "Available data or assets",
        type: "checkbox",
        options: [
          "Product photos",
          "Tech packs / Specifications",
          "Buyer / Supplier emails",
          "WhatsApp orders",
          "Inspection photos / Defect records",
          "Invoices / Purchase orders",
          "Production cameras",
          "Other"
        ]
      },
      {
        key: "ap_q11_complete_reliable_data_top",
        label: "How complete and reliable is the data for your top-3 areas?",
        type: "radio",
        options: [
          "Mostly complete and reliable",
          "Some missing / inconsistent records",
          "Mostly manual / incomplete",
          "Not sure"
        ]
      },
      {
        key: "ap_q11_business_data_stored_cloud",
        label: "Can business data be stored on the cloud?",
        type: "radio",
        options: [
          "Yes",
          "No, on-premise only",
          "Needs approval",
          "Not sure"
        ]
      },
      {
        key: "ap_q11_buyers_restrict_sharing_designs",
        label: "Do buyers restrict sharing designs or data?",
        type: "radio",
        options: [
          "Yes",
          "No",
          "Not sure / Not applicable"
        ]
      },
      {
        key: "ap_q11_preferred_approach",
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
        key: "ap_q11_indicative_first_year_budget",
        label: "Indicative first-year budget",
        type: "radio",
        options: [
          "Under ₹5 lakh",
          "₹5–25 lakh",
          "₹25 lakh–1 Cr",
          "Over ₹1 Cr",
          "To be decided"
        ]
      },
      {
        key: "ap_q11_expected_timeline",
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
        key: "ap_q11_concerns_about_ai_adoption",
        label: "Concerns about AI adoption",
        type: "checkbox",
        options: [
          "Cost / ROI",
          "Data privacy",
          "Design / IP protection",
          "Staff adoption",
          "Integration",
          "Data quality",
          "Accuracy",
          "Other"
        ]
      },
      {
        key: "ap_q11_would_evaluate_approve_ai",
        label: "Who would evaluate or approve an AI initiative? (name / role)",
        type: "textarea",
        required: true
      },
      {
        key: "ap_q11_measurable_result_should_improve",
        label: "Which measurable result should improve within six months? (e.g. wastage, reply time, unsold stock; give current and target values if known)",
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
        key: "ap_q12_other_important_business_information",
        label: "Any other important business information or challenges?",
        type: "textarea"
      },
      {
        key: "ap_q12_open_follow_up_discovery",
        label: "Open to a follow-up discovery meeting and a walkthrough of your top-priority process?",
        type: "radio",
        options: [
          "Yes, both",
          "Meeting only",
          "To be discussed",
          "No"
        ]
      },
      {
        key: "ap_q12_filled_designation_date",
        label: "Filled by, designation & date",
        type: "text",
        helpText: "I confirm that the information provided is accurate to the best of my knowledge and may be used by A2000 to prepare the AI Enablement discovery assessment.",
        required: true
      }
    ]
  }
];
