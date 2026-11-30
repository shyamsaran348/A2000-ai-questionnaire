import type { SectionDefinition } from "./hospital-seed";

/** Agriculture Industry Discovery Assessment - converted from A2000_Agriculture-Industry-Discovery-Assessment_Printable. */
export const AGRICULTURE_QUESTIONNAIRE_SECTIONS: SectionDefinition[] = [
  {
    number: 1,
    key: "company_profile",
    title: "1. Company Profile",
    defaultDepartment: "Management",
    description: "Business model, agricultural activities, markets and scale.",
    questions: [
      {
        key: "ag_q1_company_name",
        label: "Company Name",
        type: "text",
        placeholder: "Full registered name of the company",
        required: true
      },
      {
        key: "ag_q1_contact_person",
        label: "Contact Person & Designation",
        type: "text",
        placeholder: "e.g., Priya Sharma, Chief Operating Officer",
        required: true
      },
      {
        key: "ag_q1_email",
        format: "email",
        label: "Email Address",
        type: "text",
        placeholder: "name@company.com",
        required: true
      },
      {
        key: "ag_q1_phone",
        format: "phone",
        label: "Phone / Mobile Number",
        type: "text",
        placeholder: "e.g., +91 98765 43210",
        required: true
      },
      {
        key: "ag_q1_locations",
        label: "Head Office & Operational Location(s)",
        type: "text",
        placeholder: "e.g., Head office in Chennai; branches in Bengaluru and Pune"
      },
      {
        key: "ag_q1_type_business",
        label: "Type of Business",
        type: "checkbox",
        options: [
          "Crop farming / Plantations",
          "Seed production / Nurseries",
          "Agricultural input supplier",
          "Agri-produce trading / Distribution",
          "FPO / Cooperative",
          "Agritech / Farm services",
          "Post-harvest / Primary processing",
          "Other"
        ]
      },
      {
        key: "ag_q1_number_employees",
        label: "Number of Employees",
        type: "radio",
        options: [
          "Under 50",
          "50-200",
          "201-500",
          "501-1000",
          "1000+"
        ]
      },
      {
        key: "ag_q1_annual_turnover",
        label: "Annual Turnover (approx.)",
        type: "radio",
        options: [
          "Under Rs. 10 Cr",
          "Rs. 10-50 Cr",
          "Rs. 50-250 Cr",
          "Rs. 250-1000 Cr",
          "Rs. 1000 Cr+",
          "Prefer not to disclose"
        ]
      },
      {
        key: "ag_q1_agricultural_categories_handled",
        label: "Agricultural Categories Handled",
        type: "checkbox",
        options: [
          "Cereals / Pulses",
          "Fruits / Vegetables",
          "Plantation crops / Spices",
          "Oilseeds / Commercial crops",
          "Seeds / Planting material",
          "Fertilisers / Crop protection inputs",
          "Farm equipment / Services",
          "Other"
        ]
      },
      {
        key: "ag_q1_business_scale",
        label: "Business Scale (acreage, farms, farmers served, seasonal production, facilities, as applicable)",
        type: "textarea"
      }
    ]
  },
  {
    number: 2,
    key: "current_technology_data",
    title: "2. Current Technology & Data",
    defaultDepartment: "IT / Systems",
    description: "Systems, data storage, connectivity and IT capabilities.",
    questions: [
      {
        key: "ag_q2_systems_currently_use",
        label: "Systems Currently in Use",
        type: "checkbox",
        options: [
          "Farm management software",
          "ERP / Accounting software",
          "Inventory / Procurement software",
          "CRM / Sales software",
          "GIS / Remote sensing tools",
          "IoT / Weather monitoring tools",
          "Excel / Paper records",
          "Other"
        ]
      },
      {
        key: "ag_q2_where_business_data_stored",
        label: "Where is Your Business Data Stored?",
        type: "checkbox",
        options: [
          "On-premise servers",
          "Cloud platforms",
          "Local computers",
          "Centralised databases",
          "Excel / Google Sheets",
          "Paper records",
          "Other"
        ]
      },
      {
        key: "ag_q2_different_departments_connected_through",
        label: "How are Different Departments Connected Through Technology?",
        type: "radio",
        options: [
          "Common integrated system",
          "Partially integrated systems",
          "Separate systems",
          "Information transferred manually",
          "Not sure",
          "Other"
        ]
      },
      {
        key: "ag_q2_house_it_team",
        label: "In-House IT Team",
        type: "radio",
        options: [
          "None / Outsourced",
          "1-3 people",
          "4-10 people",
          "More than 10 people"
        ]
      },
      {
        key: "ag_q2_currently_using_ai_tools",
        label: "Are you currently using AI tools or automation solutions? If yes, mention tools and purpose.",
        type: "textarea"
      }
    ]
  },
  {
    number: 3,
    key: "procurement_agricultural_inputs",
    title: "3. Procurement & Agricultural Inputs",
    defaultDepartment: "Procurement",
    description: "Input sourcing, supplier management and procurement challenges.",
    questions: [
      {
        key: "ag_q3_materials_inputs_primarily_procure",
        label: "What Materials or Inputs do you Primarily Procure?",
        type: "checkbox",
        options: [
          "Seeds / Saplings",
          "Fertilisers / Soil amendments",
          "Crop protection products",
          "Farm machinery / Spare parts",
          "Irrigation equipment",
          "Agricultural produce",
          "Packaging materials",
          "Other"
        ]
      },
      {
        key: "ag_q3_source_inputs_produce",
        label: "How do you Source Your Inputs or Produce?",
        type: "checkbox",
        options: [
          "Direct from farmers / Producers",
          "FPOs / Cooperatives",
          "Manufacturers",
          "Dealers / Distributors",
          "Mandis / Wholesale markets",
          "Contract farming partners",
          "Imports",
          "Other"
        ]
      },
      {
        key: "ag_q3_major_procurement_challenges",
        label: "Major Procurement Challenges",
        type: "checkbox",
        options: [
          "Price fluctuations",
          "Input availability",
          "Supplier reliability",
          "Quality / Authenticity",
          "Seasonal demand planning",
          "Delivery delays",
          "Purchase cost tracking",
          "Other"
        ]
      },
      {
        key: "ag_q3_supplier_selection_purchases_input",
        label: "How are supplier selection, purchases, input prices, purchase orders and supplier records currently managed?",
        type: "textarea"
      }
    ]
  },
  {
    number: 4,
    key: "crop_planning_farming_operations",
    title: "4. Crop Planning & Farming Operations",
    defaultDepartment: "Farm Management / Agronomy",
    description: "Applicable to farming, plantations, seed production and farm-service businesses.",
    questions: [
      {
        key: "ag_q4_activities_part_operations",
        label: "Which Activities are Part of Your Operations?",
        type: "checkbox",
        options: [
          "Crop / Seasonal planning",
          "Land preparation / Sowing",
          "Irrigation management",
          "Nutrient management",
          "Weed / Pest management",
          "Farm machinery operations",
          "Field labour management",
          "Other"
        ]
      },
      {
        key: "ag_q4_level_operational_automation",
        label: "Level of Operational Automation",
        type: "radio",
        options: [
          "Mostly manual",
          "Mechanised operations",
          "Sensor-assisted / Precision farming",
          "Highly automated",
          "Combination",
          "Other"
        ]
      },
      {
        key: "ag_q4_major_farming_challenges",
        label: "Major Farming Challenges",
        type: "checkbox",
        options: [
          "Weather variability",
          "Water availability",
          "Labour availability",
          "Input costs",
          "Crop yield variability",
          "Pest / Disease outbreaks",
          "Field scheduling / Monitoring",
          "Other"
        ]
      },
      {
        key: "ag_q4_crop_plans_field_activities",
        label: "How are crop plans, field activities, irrigation, input usage and crop progress currently recorded and monitored?",
        type: "textarea"
      },
      {
        key: "ag_q4_operational_details",
        label: "Operational Details (cultivated acreage, crop cycles, irrigation methods, approximate seasonal yield)",
        type: "textarea"
      }
    ]
  },
  {
    number: 5,
    key: "crop_health_quality_compliance",
    title: "5. Crop Health, Quality & Compliance",
    defaultDepartment: "Agronomy / Quality Assurance",
    description: "Crop monitoring, input and produce quality, traceability and applicable standards.",
    questions: [
      {
        key: "ag_q5_crop_health_product_quality",
        label: "How is Crop Health or Product Quality Monitored?",
        type: "checkbox",
        options: [
          "Manual field inspection",
          "Soil / Water testing",
          "Laboratory quality testing",
          "Pest / Disease scouting",
          "Weather / Sensor monitoring",
          "Satellite / Drone imagery",
          "Supplier / Third-party inspection",
          "Other"
        ]
      },
      {
        key: "ag_q5_certifications_compliance_requirements_applicable",
        label: "Certifications or Compliance Requirements Applicable",
        type: "checkbox",
        options: [
          "Organic certification",
          "Good Agricultural Practices / GLOBALG.A.P.",
          "Seed / Input quality standards",
          "Food safety requirements",
          "Export / Phytosanitary requirements",
          "Residue / Traceability requirements",
          "None / Not sure",
          "Other"
        ]
      },
      {
        key: "ag_q5_major_quality_compliance_challenges",
        label: "Major Quality and Compliance Challenges",
        type: "checkbox",
        options: [
          "Early pest / Disease identification",
          "Soil fertility variation",
          "Produce quality variation",
          "Residue / Contamination risks",
          "Grading consistency",
          "Traceability",
          "Documentation / Audits",
          "Other"
        ]
      },
      {
        key: "ag_q5_crop_health_observations_quality",
        label: "How are crop health observations, quality inspections, test results, certifications and traceability records maintained?",
        type: "textarea"
      }
    ]
  },
  {
    number: 6,
    key: "harvesting_inventory_supply_chain",
    title: "6. Harvesting, Inventory & Supply Chain",
    defaultDepartment: "Operations / Logistics",
    description: "Harvest scheduling, storage, stock tracking and movement of produce or inputs.",
    questions: [
      {
        key: "ag_q6_activities_part_supply_chain",
        label: "Which Activities are Part of Your Supply Chain?",
        type: "checkbox",
        options: [
          "Harvesting / Collection",
          "Sorting / Grading",
          "Cleaning / Primary processing",
          "Packaging",
          "Warehouse storage",
          "Cold storage",
          "Transport / Distribution",
          "Other"
        ]
      },
      {
        key: "ag_q6_inventory_currently_managed",
        label: "How is Inventory Currently Managed?",
        type: "checkbox",
        options: [
          "ERP / Inventory software",
          "Excel / Google Sheets",
          "Manual registers",
          "Barcode / Batch tracking",
          "Warehouse management system",
          "Combination",
          "Other"
        ]
      },
      {
        key: "ag_q6_major_harvesting_supply_chain",
        label: "Major Harvesting and Supply Chain Challenges",
        type: "checkbox",
        options: [
          "Harvest timing",
          "Post-harvest losses / Spoilage",
          "Stock discrepancies",
          "Storage / Cold-chain limitations",
          "Transport delays",
          "Demand and supply planning",
          "Batch traceability",
          "Other"
        ]
      },
      {
        key: "ag_q6_harvest_quantities_stock_levels",
        label: "How are harvest quantities, stock levels, batches, storage conditions and dispatches currently tracked?",
        type: "textarea"
      },
      {
        key: "ag_q6_operational_details",
        label: "Operational Details (warehouses, cold storage capacity, monthly or seasonal volumes, transport facilities)",
        type: "textarea"
      }
    ]
  },
  {
    number: 7,
    key: "sales_marketing_distribution",
    title: "7. Sales, Marketing & Distribution",
    defaultDepartment: "Sales & Marketing",
    description: "Market access, sales channels, pricing and demand monitoring.",
    questions: [
      {
        key: "ag_q7_sales_distribution_channels_used",
        label: "Sales and Distribution Channels Used",
        type: "checkbox",
        options: [
          "Mandis / Wholesale markets",
          "Direct to retailers",
          "Food processors / Institutional buyers",
          "Dealers / Distributors",
          "Direct to consumers",
          "Online / Agritech platforms",
          "Export markets",
          "Other"
        ]
      },
      {
        key: "ag_q7_major_sales_marketing_challenges",
        label: "Major Sales and Marketing Challenges",
        type: "checkbox",
        options: [
          "Market price fluctuations",
          "Demand forecasting",
          "Buyer acquisition / Retention",
          "Seasonal supply variation",
          "Sales and margin tracking",
          "Payment delays",
          "Market information availability",
          "Other"
        ]
      },
      {
        key: "ag_q7_enquiries_quotations_orders_prices",
        label: "How are enquiries, quotations, orders, prices and sales transactions received and processed?",
        type: "textarea"
      },
      {
        key: "ag_q7_monitor_demand_market_prices",
        label: "How do you monitor demand, market prices and sales performance across products, regions and channels?",
        type: "textarea"
      },
      {
        key: "ag_q7_sales_marketing_reports_review",
        label: "What sales and marketing reports do you review, and how frequently?",
        type: "textarea"
      }
    ]
  },
  {
    number: 8,
    key: "farmer_customer_partner_relationships",
    title: "8. Farmer, Customer & Partner Relationships",
    defaultDepartment: "Relationship Management / Field Services",
    description: "Farmer engagement, customer support, advisory services and partner coordination.",
    questions: [
      {
        key: "ag_q8_farmers_customers_partners_interact",
        label: "How do Farmers, Customers or Partners Interact With Your Company?",
        type: "checkbox",
        options: [
          "Phone / Call centre",
          "WhatsApp",
          "Email",
          "Field visits",
          "Dealer / Agent network",
          "Mobile app / Website",
          "Training / Demonstrations",
          "Other"
        ]
      },
      {
        key: "ag_q8_approximate_enquiries_service_requests",
        label: "Approximate Enquiries / Service Requests Per Month",
        type: "textarea"
      },
      {
        key: "ag_q8_common_enquiry_service_request",
        label: "Common Enquiry or Service Request Types",
        type: "checkbox",
        options: [
          "Product / Input information",
          "Crop advisory",
          "Pest / Disease concerns",
          "Pricing / Market information",
          "Order / Delivery status",
          "Payment enquiries",
          "Quality complaints / Returns",
          "Other"
        ]
      },
      {
        key: "ag_q8_farmer_customer_profiles_field",
        label: "How are farmer or customer profiles, field visits, enquiries, feedback and service requests recorded and managed?",
        type: "textarea"
      }
    ]
  },
  {
    number: 9,
    key: "finance_hr_administration",
    title: "9. Finance, HR & Administration",
    defaultDepartment: "Finance & Administration",
    description: "Costing, payments, seasonal labour and administrative activities.",
    questions: [
      {
        key: "ag_q9_major_finance_related_activities",
        label: "Major Finance-Related Activities and Challenges",
        type: "checkbox",
        options: [
          "Purchase / Sales invoices",
          "Crop / Product costing",
          "Profit margin analysis",
          "Farmer / Supplier payments",
          "Customer collections",
          "Cash flow / Seasonal budgeting",
          "Tax / Financial reporting",
          "Other"
        ]
      },
      {
        key: "ag_q9_major_hr_related_activities",
        label: "Major HR-Related Activities and Challenges",
        type: "checkbox",
        options: [
          "Recruitment / Seasonal labour",
          "Attendance / Shift management",
          "Payroll / Wage processing",
          "Field staff allocation",
          "Employee performance",
          "Training / Safety",
          "Employee records",
          "Other"
        ]
      },
      {
        key: "ag_q9_major_administrative_activities_challenges",
        label: "Major Administrative Activities and Challenges",
        type: "checkbox",
        options: [
          "Document management",
          "Land / Lease records",
          "Contract management",
          "Internal approvals",
          "Compliance documentation",
          "Asset / Equipment records",
          "Report preparation",
          "Other"
        ]
      },
      {
        key: "ag_q9_activities_across_finance_hr",
        label: "Which activities across finance, HR and administration involve the most manual work or consume the most employee time?",
        type: "textarea"
      }
    ]
  },
  {
    number: 10,
    key: "business_priorities",
    title: "10. Business Priorities",
    defaultDepartment: "Executive Leadership",
    description: "Priority ratings across key agricultural business operations.",
    questions: [
      {
        key: "ag_q10_rate_importance_improving_each",
        label: "Rate the Importance of Improving Each Area (1 = Low, 5 = Critical)",
        type: "rating_grid",
        gridColumns: [
          "1 (Low)",
          "2",
          "3",
          "4",
          "5 (Critical)"
        ],
        gridRows: [
          "Procurement & Inputs",
          "Crop Planning & Farming",
          "Crop Health & Quality",
          "Harvesting & Post-harvest",
          "Inventory & Logistics",
          "Sales & Distribution",
          "Farmer / Customer Relationships",
          "Finance & Accounting",
          "HR & Administration",
          "Reporting & Analytics"
        ]
      },
      {
        key: "ag_q10_top_three_business_challenges",
        label: "What are the Top Three Business Challenges you would like to address?",
        type: "textarea"
      },
      {
        key: "ag_q10_company_s_major_business",
        label: "What are your Company’s Major Business Goals for the next 1-3 years?",
        type: "textarea"
      }
    ]
  },
  {
    number: 11,
    key: "ai_readiness_expectations",
    title: "11. AI Readiness & Expectations",
    defaultDepartment: "Strategy & Technology",
    description: "Digital data maturity, preferred approach, budget, timeline and concerns.",
    questions: [
      {
        key: "ag_q11_much_historical_business_data",
        label: "How Much Historical Business Data is Available Digitally?",
        type: "radio",
        options: [
          "Less than 1 year",
          "1-3 years",
          "More than 3 years",
          "Not sure"
        ]
      },
      {
        key: "ag_q11_types_business_data_maintained",
        label: "What Types of Business Data are Maintained?",
        type: "checkbox",
        options: [
          "Farm / Crop / Yield records",
          "Weather / Soil / Sensor records",
          "Procurement / Supplier records",
          "Inventory / Logistics records",
          "Sales / Farmer / Customer records",
          "Financial / Employee records",
          "Quality / Certification records",
          "Other"
        ]
      },
      {
        key: "ag_q11_preferred_approach",
        label: "Preferred Approach",
        type: "checkbox",
        options: [
          "Ready-made AI tools",
          "AI added to existing systems",
          "Custom-built solution",
          "Workflow automation",
          "Staff AI training",
          "Open to recommendations",
          "Other"
        ]
      },
      {
        key: "ag_q11_indicative_budget_ai_initiatives",
        label: "Indicative Budget for AI Initiatives (first year)",
        type: "radio",
        options: [
          "Under Rs. 5 lakh",
          "Rs. 5-25 lakh",
          "Rs. 25 lakh-1 crore",
          "Rs. 1 crore+",
          "To be decided"
        ]
      },
      {
        key: "ag_q11_expected_timeline_start",
        label: "Expected Timeline to Start",
        type: "radio",
        options: [
          "Immediately",
          "Within 3 months",
          "3-6 months",
          "6-12 months",
          "Exploring only"
        ]
      },
      {
        key: "ag_q11_concerns_about_ai_adoption",
        label: "Concerns About AI Adoption",
        type: "checkbox",
        options: [
          "Cost / Unclear ROI",
          "Data privacy and security",
          "Limited rural connectivity",
          "Staff / Farmer adoption",
          "Integration with existing systems",
          "Poor data quality",
          "Accuracy / Reliability",
          "Other"
        ]
      },
      {
        key: "ag_q11_would_involved_evaluating_approving",
        label: "Who would be involved in evaluating or approving AI initiatives, and how would you measure success?",
        type: "textarea"
      }
    ]
  },
  {
    number: 12,
    key: "additional_notes_sign_off",
    title: "12. Additional Notes & Sign-Off",
    defaultDepartment: "Executive Leadership",
    description: "Operational notes, discovery meeting availability and executive sign-off.",
    questions: [
      {
        key: "ag_q12_there_other_important_information",
        label: "Is there any other important information about your business operations or challenges that we should know?",
        type: "textarea"
      },
      {
        key: "ag_q12_would_open_follow_up",
        label: "Would you be open to a follow-up discovery meeting?",
        type: "radio",
        options: [
          "Yes",
          "No",
          "To be discussed"
        ]
      },
      {
        key: "ag_q12_would_open_relevant_process",
        label: "Would you be open to a relevant process / operational walkthrough?",
        type: "radio",
        options: [
          "Yes",
          "No",
          "Depends on the process"
        ]
      },
      {
        key: "ag_q12_filled_designation",
        label: "Filled By & Designation",
        type: "text",
        required: true
      },
      {
        key: "ag_q12_date",
        label: "Date",
        type: "text",
        helpText: "I confirm that the information provided in this questionnaire is accurate to the best of my knowledge and may be used by A2000 to prepare the AI Enablement discovery assessment."
      }
    ]
  }
];
