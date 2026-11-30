import type { SectionDefinition } from "./hospital-seed";

/** Retail, Wholesale & Grocery Industry - converted from A2000_Retail_Wholesale_and_Grocery_Industry_Discovery_Questions. */
export const RETAIL_QUESTIONNAIRE_SECTIONS: SectionDefinition[] = [
  {
    number: 1,
    key: "company_profile",
    title: "1. Company Profile",
    defaultDepartment: "Owner / Managing Director",
    description: "",
    questions: [
      {
        key: "rt_q1_company_name",
        label: "Organisation name",
        type: "text",
        placeholder: "Full registered name of the organisation",
        required: true
      },
      {
        key: "rt_q1_contact_person",
        label: "Contact person & designation",
        type: "text",
        placeholder: "e.g., Priya Sharma, Chief Operating Officer",
        required: true
      },
      {
        key: "rt_q1_email",
        format: "email",
        label: "Email address",
        type: "text",
        placeholder: "name@company.com",
        required: true
      },
      {
        key: "rt_q1_phone",
        format: "phone",
        label: "Phone / mobile number",
        type: "text",
        placeholder: "e.g., +91 98765 43210",
        required: true
      },
      {
        key: "rt_q1_business_model_best_describes",
        label: "Which business model best describes your organisation?",
        type: "radio",
        options: [
          "Retail stores",
          "Wholesale / distribution",
          "Grocery / supermarket",
          "Convenience / speciality store",
          "Online / e-commerce",
          "Mixed model",
          "Other"
        ]
      },
      {
        key: "rt_q1_product_categories_sell_distribute",
        label: "What product categories do you sell or distribute?",
        type: "checkbox",
        options: [
          "Food and grocery",
          "Fresh produce / meat / dairy",
          "Consumer goods / FMCG",
          "Apparel / lifestyle",
          "Electronics / appliances",
          "Building / industrial supplies",
          "Other"
        ]
      },
      {
        key: "rt_q1_many_active_locations_operate",
        label: "How many active locations do you operate (stores, branches, warehouses or fulfilment centres)?",
        type: "radio",
        options: [
          "1",
          "2–5",
          "6–20",
          "21–50",
          "51–100",
          "More than 100",
          "Not sure"
        ]
      },
      {
        key: "rt_q1_approximately_many_active_skus",
        label: "Approximately how many active SKUs (distinct products) do you manage?",
        type: "radio",
        options: [
          "Under 500",
          "500–2,000",
          "2,001–10,000",
          "10,001–50,000",
          "More than 50,000",
          "Varies significantly",
          "Not sure"
        ]
      },
      {
        key: "rt_q1_main_customer_groups",
        label: "Who are your main customer groups?",
        type: "checkbox",
        options: [
          "Individual consumers",
          "Small retailers / kirana stores",
          "Businesses / institutions",
          "Hotels / restaurants / caterers",
          "Government / public sector",
          "Mixed customer base",
          "Other"
        ]
      },
      {
        key: "rt_q1_approximate_annual_turnover",
        label: "What is your approximate annual turnover?",
        type: "radio",
        options: [
          "Under ₹1 crore",
          "₹1–10 crore",
          "₹10–50 crore",
          "₹50–250 crore",
          "₹250–1,000 crore",
          "Above ₹1,000 crore",
          "Prefer not to say"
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
        key: "rt_q2_top_three_business_priorities",
        label: "What are your top three business priorities for the next 12 months?",
        type: "rank",
        gridRows: [
          "Increase sales / market share",
          "Improve gross margin / profitability",
          "Reduce inventory and operating costs",
          "Improve product availability",
          "Improve customer experience / retention",
          "Expand locations or channels",
          "Other"
        ],
        helpText: "Choose your 1st, 2nd and 3rd priority."
      },
      {
        key: "rt_q2_operational_problem_currently_causes",
        label: "Which operational problem currently causes the greatest difficulty?",
        type: "checkbox",
        options: [
          "Stock-outs / excess stock",
          "Low or unpredictable demand",
          "Supplier delays / price changes",
          "Manual store or warehouse work",
          "Pricing / promotion errors",
          "Order, delivery or service delays",
          "Other"
        ]
      },
      {
        key: "rt_q2_estimated_monthly_financial_impact",
        label: "What is the estimated monthly financial impact of this problem?",
        type: "radio",
        options: [
          "Below ₹25,000",
          "₹25,000–₹1 lakh",
          "₹1–5 lakh",
          "₹5–20 lakh",
          "Above ₹20 lakh",
          "Not measured",
          "Not sure"
        ]
      },
      {
        key: "rt_q2_performance_measures_regularly_review",
        label: "Which performance measures do you regularly review?",
        type: "checkbox",
        options: [
          "Sales and revenue",
          "Gross margin / category profitability",
          "Inventory turnover / days of stock",
          "Stock-out and fill rate",
          "Waste, expiry or shrinkage",
          "Order fulfilment / delivery performance",
          "Other"
        ]
      },
      {
        key: "rt_q2_three_measurable_improvements_would",
        label: "Which three measurable improvements would make the biggest difference within six months?",
        type: "checkbox",
        options: [
          "Higher sales conversion",
          "Lower stock-outs",
          "Lower excess / obsolete stock",
          "Reduced wastage / shrinkage",
          "Faster order processing",
          "Lower operating cost",
          "Other"
        ],
        maxSelect: 3,
        helpText: "Choose up to three."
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
        key: "rt_q3_systems_currently_used",
        label: "Which systems are currently used?",
        type: "checkbox",
        options: [
          "POS / billing system",
          "ERP / accounting software",
          "Inventory / warehouse management system",
          "E-commerce / marketplace platform",
          "CRM / loyalty platform",
          "Spreadsheets / manual registers",
          "Other"
        ]
      },
      {
        key: "rt_q3_sales_stock_data_recorded",
        label: "How are sales and stock data recorded across locations?",
        type: "radio",
        options: [
          "Automatically in one central system",
          "Separate systems by location",
          "System plus spreadsheets",
          "Mostly manual records",
          "Varies by business unit",
          "Not sure",
          "Other"
        ]
      },
      {
        key: "rt_q3_frequently_inventory_information_updated",
        label: "How frequently is inventory information updated?",
        type: "radio",
        options: [
          "Real time",
          "Several times a day",
          "Daily",
          "Weekly",
          "Only during stock counts",
          "Not consistently",
          "Not sure"
        ]
      },
      {
        key: "rt_q3_reliable_complete_product_sales",
        label: "How reliable and complete are your product, sales and inventory records?",
        type: "radio",
        options: [
          "Very reliable and standardised",
          "Mostly reliable with some gaps",
          "Inconsistent across locations",
          "Significant missing / duplicate records",
          "Mostly manual / unstructured",
          "Not assessed",
          "Not sure"
        ]
      },
      {
        key: "rt_q3_systems_connect_each_other",
        label: "Do your systems connect with each other?",
        type: "checkbox",
        options: [
          "Most systems are integrated",
          "Some systems are integrated",
          "Data is transferred by spreadsheets",
          "Manual re-entry is common",
          "Systems are largely separate",
          "Not sure",
          "Other"
        ]
      },
      {
        key: "rt_q3_reports_data_exports_team",
        label: "What reports or data exports can your team access?",
        type: "checkbox",
        options: [
          "Sales by SKU / store / channel",
          "Stock and purchase history",
          "Supplier and purchase-order data",
          "Customer / loyalty / campaign data",
          "Returns, waste and shrinkage data",
          "Financial and workforce reports",
          "Other"
        ]
      }
    ]
  },
  {
    number: 4,
    key: "product_category_pricing_management",
    title: "4. Product, Category & Pricing Management",
    defaultDepartment: "Product / Specialist teams",
    description: "",
    questions: [
      {
        key: "rt_q4_new_products_skus_added",
        label: "How are new products or SKUs added and product information maintained?",
        type: "radio",
        options: [
          "Central product team / master data process",
          "Category managers maintain records",
          "Suppliers submit product details",
          "Each location manages its own records",
          "Spreadsheets and manual entry",
          "No consistent process",
          "Other"
        ]
      },
      {
        key: "rt_q4_decide_product_assortment_store",
        label: "How do you decide product assortment by store, region or customer type?",
        type: "checkbox",
        options: [
          "Sales and margin analysis",
          "Category manager judgement",
          "Customer demand / local preferences",
          "Supplier recommendations",
          "Standard assortment for all locations",
          "Ad hoc decisions",
          "Other"
        ]
      },
      {
        key: "rt_q4_selling_prices_set_updated",
        label: "How are selling prices set and updated?",
        type: "checkbox",
        options: [
          "Central pricing team / rules",
          "Margin-based calculations",
          "Competitor price monitoring",
          "Supplier cost changes",
          "Manual decisions by managers",
          "Different methods by category",
          "Other"
        ]
      },
      {
        key: "rt_q4_discounts_promotions_planned_approved",
        label: "How are discounts and promotions planned and approved?",
        type: "radio",
        options: [
          "Central campaign calendar and approval",
          "Category / brand managers decide",
          "Supplier-funded promotions",
          "Location-level decisions",
          "Manual spreadsheets / messages",
          "No formal process",
          "Other"
        ]
      },
      {
        key: "rt_q4_measure_whether_promotion_was",
        label: "How do you measure whether a promotion was successful?",
        type: "checkbox",
        options: [
          "Incremental sales and margin",
          "Units sold / sell-through",
          "Customer acquisition / repeat purchase",
          "Redemption or participation",
          "Compare with prior periods",
          "Not measured consistently",
          "Other"
        ]
      },
      {
        key: "rt_q4_much_effort_spent_correcting",
        label: "How much effort is spent correcting product data, pricing or promotion errors?",
        type: "radio",
        options: [
          "Under 2 hours per week",
          "2–5 hours",
          "6–15 hours",
          "16–40 hours",
          "More than 40 hours",
          "Not tracked",
          "Not sure"
        ]
      }
    ]
  },
  {
    number: 5,
    key: "procurement_supplier_management",
    title: "5. Procurement & Supplier Management",
    defaultDepartment: "Procurement / Supply Chain",
    description: "",
    questions: [
      {
        key: "rt_q5_replenishment_quantities_purchase_orders",
        label: "How are replenishment quantities and purchase orders determined?",
        type: "radio",
        options: [
          "Automated reorder rules",
          "Demand forecasts",
          "Buyer / manager judgement",
          "Supplier suggested orders",
          "Manual stock checks and spreadsheets",
          "A combination of methods",
          "Other"
        ]
      },
      {
        key: "rt_q5_many_active_suppliers_work",
        label: "How many active suppliers do you work with?",
        type: "radio",
        options: [
          "Fewer than 20",
          "20–100",
          "101–500",
          "501–2,000",
          "More than 2,000",
          "Varies / not tracked",
          "Not sure"
        ]
      },
      {
        key: "rt_q5_supplier_prices_terms_lead",
        label: "How are supplier prices, terms and lead times maintained?",
        type: "checkbox",
        options: [
          "Central supplier database",
          "ERP / procurement system",
          "Supplier portals / emails",
          "Spreadsheets",
          "Individual buyer records",
          "Not consistently maintained",
          "Other"
        ]
      },
      {
        key: "rt_q5_most_common_procurement_challenges",
        label: "What are the most common procurement challenges?",
        type: "checkbox",
        options: [
          "Unpredictable lead times",
          "Price changes / margin pressure",
          "Supplier quality or fill-rate issues",
          "Manual quotation comparison",
          "Purchase-order errors",
          "Supplier concentration / availability",
          "Other"
        ]
      },
      {
        key: "rt_q5_supplier_performance_delivery_reliability",
        label: "How are supplier performance and delivery reliability measured?",
        type: "checkbox",
        options: [
          "Formal scorecards",
          "On-time / in-full reports",
          "Quality and rejection records",
          "Buyer experience",
          "Only when problems occur",
          "Not measured",
          "Other"
        ]
      },
      {
        key: "rt_q5_much_time_team_spend",
        label: "How much time does the team spend on purchase orders, supplier follow-ups and invoice matching?",
        type: "radio",
        options: [
          "Under 5 hours per week",
          "5–15 hours",
          "16–30 hours",
          "31–60 hours",
          "More than 60 hours",
          "Not tracked",
          "Not sure"
        ]
      }
    ]
  },
  {
    number: 6,
    key: "inventory_warehousing_stock_control",
    title: "6. Inventory, Warehousing & Stock Control",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "rt_q6_stock_visibility_maintained_across",
        label: "How is stock visibility maintained across stores and warehouses?",
        type: "checkbox",
        options: [
          "Central real-time inventory",
          "Periodic system updates",
          "Separate location-level records",
          "Spreadsheets / manual counts",
          "Visibility is limited",
          "Not sure",
          "Other"
        ]
      },
      {
        key: "rt_q6_often_stock_outs_occur",
        label: "How often do stock-outs occur for fast-moving products?",
        type: "radio",
        options: [
          "Rarely",
          "A few times per month",
          "A few times per week",
          "Daily",
          "Varies greatly by category",
          "Not measured",
          "Not sure"
        ]
      },
      {
        key: "rt_q6_often_experience_excess_slow",
        label: "How often do you experience excess, slow-moving or obsolete stock?",
        type: "radio",
        options: [
          "Rarely",
          "A few times per year",
          "Monthly",
          "Weekly",
          "Constantly in some categories",
          "Not measured",
          "Not sure"
        ]
      },
      {
        key: "rt_q6_perishable_products_expiry_dates",
        label: "For perishable products, how are expiry dates, batches and FEFO (first-expiry-first-out) managed?",
        type: "checkbox",
        options: [
          "System alerts and batch tracking",
          "Barcode / handheld scanning",
          "Manual checks and labels",
          "Supplier / store staff checks",
          "Process differs by location",
          "Not applicable",
          "Other"
        ]
      },
      {
        key: "rt_q6_damaged_missing_expired_wasted",
        label: "How are damaged, missing, expired or wasted goods recorded?",
        type: "checkbox",
        options: [
          "Scanned and recorded in system",
          "Daily manual log",
          "Periodic stock adjustment",
          "Recorded only for major losses",
          "Not consistently recorded",
          "Not sure",
          "Other"
        ]
      },
      {
        key: "rt_q6_warehouse_activities_involve_most",
        label: "Which warehouse activities involve the most manual effort?",
        type: "checkbox",
        options: [
          "Receiving and put-away",
          "Picking and packing",
          "Cycle counts / stock reconciliation",
          "Inter-branch transfers",
          "Returns and damaged goods",
          "Dispatch / loading",
          "Other"
        ]
      },
      {
        key: "rt_q6_monitor_temperature_cold_chain",
        label: "Do you monitor temperature or cold-chain conditions where required?",
        type: "checkbox",
        options: [
          "Continuous sensor monitoring with alerts",
          "Periodic recorded checks",
          "Manual checks without central reporting",
          "Supplier / carrier provides records",
          "Not monitored",
          "Not applicable",
          "Other"
        ]
      }
    ]
  },
  {
    number: 7,
    key: "store_operations_checkout_omnichannel",
    title: "7. Store Operations, Checkout & Omnichannel",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "rt_q7_sales_channels_currently_operate",
        label: "Which sales channels do you currently operate?",
        type: "checkbox",
        options: [
          "Physical stores",
          "Own e-commerce website / app",
          "Online marketplaces",
          "Social / messaging commerce",
          "B2B sales team / field sales",
          "Phone / call-centre orders",
          "Other"
        ]
      },
      {
        key: "rt_q7_store_opening_closing_cash",
        label: "How are store opening, closing, cash handling and daily checklists managed?",
        type: "radio",
        options: [
          "Digital workflow with approvals",
          "POS / ERP records",
          "Paper checklists",
          "Messaging groups / spreadsheets",
          "Manager-led informal process",
          "Varies by location",
          "Other"
        ]
      },
      {
        key: "rt_q7_causes_most_delay_friction",
        label: "What causes the most delay or friction at checkout or order placement?",
        type: "checkbox",
        options: [
          "Billing / POS speed",
          "Price or barcode mismatches",
          "Payment failures",
          "Manual discounts / approvals",
          "Customer queue management",
          "Order entry / product lookup",
          "Other"
        ]
      },
      {
        key: "rt_q7_store_tasks_staff_schedules",
        label: "How are store tasks and staff schedules allocated?",
        type: "checkbox",
        options: [
          "Demand-based scheduling system",
          "Central roster / workforce tool",
          "Store manager judgement",
          "Fixed schedules",
          "Spreadsheets / messaging",
          "Other"
        ]
      },
      {
        key: "rt_q7_online_offline_stock_levels",
        label: "How are online and offline stock levels synchronised?",
        type: "checkbox",
        options: [
          "Real-time central inventory",
          "Frequent scheduled sync",
          "Manual updates",
          "Separate channel inventories",
          "Not synchronised",
          "Not applicable",
          "Not sure"
        ]
      },
      {
        key: "rt_q7_store_channel_operating_issues",
        label: "Which store or channel operating issues occur most often?",
        type: "checkbox",
        options: [
          "Queue / staffing shortages",
          "Shelf replenishment gaps",
          "Price-label mismatches",
          "Order picking errors",
          "Payment / POS downtime",
          "Customer complaints / service delays",
          "Other"
        ]
      }
    ]
  },
  {
    number: 8,
    key: "sales_customer_experience_marketing",
    title: "8. Sales, Customer Experience & Marketing",
    defaultDepartment: "Sales & Customer teams",
    description: "",
    questions: [
      {
        key: "rt_q8_customer_enquiries_complaints_received",
        label: "How are customer enquiries and complaints received and tracked?",
        type: "checkbox",
        options: [
          "Central CRM / helpdesk",
          "Phone / email ticketing",
          "Social media / messaging",
          "Store-level registers",
          "Personal phones / informal messages",
          "Multiple unconnected channels",
          "Other"
        ]
      },
      {
        key: "rt_q8_maintain_customer_purchase_history",
        label: "Do you maintain customer purchase history or loyalty information?",
        type: "radio",
        options: [
          "Central customer / loyalty platform",
          "POS-linked customer profiles",
          "E-commerce data only",
          "Campaign platform only",
          "Separate spreadsheets",
          "No structured customer records",
          "Other"
        ]
      },
      {
        key: "rt_q8_customer_segments_targeted_offers",
        label: "How are customer segments and targeted offers created?",
        type: "checkbox",
        options: [
          "Data-driven segmentation",
          "Loyalty / CRM rules",
          "Category or campaign manager judgement",
          "Broad offers to all customers",
          "Supplier-led promotions",
          "Not done consistently",
          "Other"
        ]
      },
      {
        key: "rt_q8_measure_customer_satisfaction_repeat",
        label: "How do you measure customer satisfaction and repeat business?",
        type: "checkbox",
        options: [
          "NPS / customer surveys",
          "Repeat purchase / retention reports",
          "Complaint and return trends",
          "Loyalty programme metrics",
          "Informal feedback",
          "Not measured",
          "Other"
        ]
      },
      {
        key: "rt_q8_most_common_reasons_returns",
        label: "What are the most common reasons for returns, refunds or customer complaints?",
        type: "checkbox",
        options: [
          "Wrong / damaged product",
          "Quality or freshness concerns",
          "Late / incomplete delivery",
          "Incorrect price / promotion",
          "Product information mismatch",
          "Service / billing issue",
          "Other"
        ]
      },
      {
        key: "rt_q8_much_time_spent_preparing",
        label: "How much time is spent preparing sales, category, store or customer reports?",
        type: "radio",
        options: [
          "Under 2 hours per week",
          "2–5 hours",
          "6–15 hours",
          "16–30 hours",
          "More than 30 hours",
          "Not tracked",
          "Not sure"
        ]
      }
    ]
  },
  {
    number: 9,
    key: "order_fulfilment_delivery_returns",
    title: "9. Order Fulfilment, Delivery & Returns",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "rt_q9_customer_wholesale_orders_received",
        label: "How are customer and wholesale orders received and entered?",
        type: "checkbox",
        options: [
          "Integrated ordering platform",
          "Customer portal / EDI",
          "Sales team enters into ERP",
          "Email / phone / messaging",
          "Paper orders / manual entry",
          "Different methods by customer",
          "Other"
        ]
      },
      {
        key: "rt_q9_orders_prioritised_allocated_picked",
        label: "How are orders prioritised, allocated and picked?",
        type: "radio",
        options: [
          "Automated allocation / picking rules",
          "Warehouse management system",
          "Staff / supervisor judgement",
          "Manual lists / spreadsheets",
          "Supplier or branch fulfilment",
          "Varies by channel",
          "Other"
        ]
      },
      {
        key: "rt_q9_delivery_routes_schedules_planned",
        label: "How are delivery routes and schedules planned?",
        type: "checkbox",
        options: [
          "Route optimisation software",
          "Transport management system",
          "Dispatcher planning",
          "Driver judgement",
          "Third-party logistics provider",
          "Not applicable",
          "Other"
        ]
      },
      {
        key: "rt_q9_fulfilment_measures_track",
        label: "Which fulfilment measures do you track?",
        type: "checkbox",
        options: [
          "Order processing time",
          "On-time delivery",
          "Order accuracy / fill rate",
          "Picking and packing productivity",
          "Delivery cost per order",
          "Returns / failed delivery rate",
          "Other"
        ]
      },
      {
        key: "rt_q9_returns_replacements_credits_refunds",
        label: "How are returns, replacements, credits and refunds processed?",
        type: "radio",
        options: [
          "Integrated workflow with status tracking",
          "POS / ERP process",
          "Customer service team manages manually",
          "Store / branch-level handling",
          "Spreadsheets / email approvals",
          "No consistent process",
          "Other"
        ]
      },
      {
        key: "rt_q9_wholesale_customers_quotations_customer",
        label: "For wholesale customers, how are quotations, customer-specific prices and credit limits managed?",
        type: "radio",
        options: [
          "Central ERP / CRM workflow",
          "Approved price lists and credit rules",
          "Sales team-managed records",
          "Spreadsheets and manual approvals",
          "Varies by customer",
          "Not applicable",
          "Other"
        ]
      }
    ]
  },
  {
    number: 10,
    key: "finance_hr_administration",
    title: "10. Finance, HR & Administration",
    defaultDepartment: "Finance, HR & Administration",
    description: "",
    questions: [
      {
        key: "rt_q10_finance_processes_require_most",
        label: "Which finance processes require the most manual work?",
        type: "checkbox",
        options: [
          "Supplier invoice entry / matching",
          "Customer invoicing and collections",
          "Cash / payment reconciliation",
          "Margin and profitability reporting",
          "Expense claims and approvals",
          "Month-end closing",
          "Other"
        ]
      },
      {
        key: "rt_q10_customer_credit_overdue_balances",
        label: "How are customer credit, overdue balances and collections monitored?",
        type: "checkbox",
        options: [
          "Automated credit and ageing alerts",
          "ERP / accounting reports",
          "Credit-control team follow-up",
          "Sales team follow-up",
          "Manual spreadsheets",
          "Not applicable",
          "Other"
        ]
      },
      {
        key: "rt_q10_staff_attendance_leave_payroll",
        label: "How are staff attendance, leave, payroll and performance records maintained?",
        type: "checkbox",
        options: [
          "Integrated HR system",
          "Separate HR / payroll software",
          "Biometric plus spreadsheets",
          "Manual registers",
          "Outsourced provider",
          "Other"
        ]
      },
      {
        key: "rt_q10_approximately_many_employees_work",
        label: "Approximately how many employees work across stores, warehouses, sales and head office?",
        type: "radio",
        options: [
          "Under 10",
          "10–50",
          "51–200",
          "201–500",
          "501–2,000",
          "More than 2,000",
          "Not sure"
        ]
      },
      {
        key: "rt_q10_administrative_activities_involve_repeated",
        label: "Which administrative activities involve repeated data entry or document handling?",
        type: "checkbox",
        options: [
          "Invoices / purchase orders",
          "Delivery notes / proof of delivery",
          "Supplier and customer forms",
          "Staff records / onboarding",
          "Compliance / audit documents",
          "Reports and approvals",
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
        key: "rt_q11_has_organisation_already_tested",
        label: "Has your organisation already tested or implemented AI or automation?",
        type: "radio",
        options: [
          "In regular use",
          "Pilot / proof of concept",
          "Exploring options",
          "No, but interested",
          "No current plans",
          "Not sure",
          "Other"
        ]
      },
      {
        key: "rt_q11_work_areas_should_assessed",
        label: "Which work areas should be assessed first for automation or AI opportunities?",
        type: "checkbox",
        options: [
          "Demand forecasting / replenishment",
          "Pricing, promotions and product data",
          "Warehouse / store operations",
          "Customer service and marketing",
          "Procurement and supplier management",
          "Finance, reporting and administration",
          "Other"
        ]
      },
      {
        key: "rt_q11_level_human_review_should",
        label: "What level of human review should apply to AI-generated recommendations or actions?",
        type: "radio",
        options: [
          "AI may prepare suggestions; staff approve all actions",
          "Routine low-risk actions may be automated with monitoring",
          "Automation only after a controlled pilot",
          "Human approval for all pricing / purchasing changes",
          "Human approval for customer-impacting decisions",
          "To be determined",
          "Other"
        ]
      },
      {
        key: "rt_q11_expected_timeframe_starting_suitable",
        label: "What is your expected timeframe for starting a suitable project?",
        type: "radio",
        options: [
          "Within 1 month",
          "1–3 months",
          "3–6 months",
          "6–12 months",
          "More than 12 months",
          "Exploratory only",
          "Not sure"
        ]
      },
      {
        key: "rt_q11_budget_range_could_considered",
        label: "What budget range could be considered for an initial project?",
        type: "radio",
        options: [
          "Below ₹50,000",
          "₹50,000–₹2 lakh",
          "₹2–5 lakh",
          "₹5–15 lakh",
          "₹15–50 lakh",
          "Above ₹50 lakh",
          "To be determined"
        ]
      },
      {
        key: "rt_q11_would_evaluate_approve_own",
        label: "Who would evaluate, approve and own an AI / automation project?",
        type: "checkbox",
        options: [
          "Business owner / leadership",
          "Retail / operations head",
          "Supply chain / procurement head",
          "Finance head",
          "IT / digital team",
          "Joint cross-functional team",
          "Other"
        ]
      },
      {
        key: "rt_q11_would_successful_six_month",
        label: "What would a successful six-month outcome look like? Please include measurable targets where possible.",
        type: "checkbox",
        options: [
          "Reduced stock-outs / improved availability",
          "Lower waste, shrinkage or excess stock",
          "Faster order-to-delivery time",
          "Higher sales / gross margin",
          "Reduced manual hours / operating cost",
          "Improved customer satisfaction",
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
        key: "rt_q12_locations_product_categories_processes",
        label: "Which locations, product categories or processes should be included in an initial assessment?",
        type: "textarea"
      },
      {
        key: "rt_q12_there_current_system_limitations",
        label: "Are there any current system limitations, supplier restrictions, regulatory requirements or data-sharing constraints we should understand?",
        type: "textarea"
      },
      {
        key: "rt_q12_please_describe_important_process",
        label: "Please describe any important process not covered above, including who performs it and how often it occurs.",
        type: "textarea"
      },
      {
        key: "rt_q12_should_involved_follow_up",
        label: "Who should be involved in a follow-up process walkthrough or demonstration?",
        type: "textarea"
      },
      {
        key: "rt_q12_filled_designation_date",
        label: "Filled by, designation & date",
        type: "text",
        helpText: "I confirm that the information provided is accurate to the best of my knowledge and may be used by A2000 to prepare the AI Enablement discovery assessment.",
        required: true
      }
    ]
  }
];
