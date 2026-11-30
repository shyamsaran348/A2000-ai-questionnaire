import type { SectionDefinition } from "./hospital-seed";

/** Defense Industry - converted from A2000_Defense_Industry_Discovery_Questions. */
export const DEFENSE_QUESTIONNAIRE_SECTIONS: SectionDefinition[] = [
  {
    number: 1,
    key: "company_profile",
    title: "1. Company Profile",
    defaultDepartment: "Owner / Managing Director",
    description: "",
    questions: [
      {
        key: "df_q1_company_name",
        label: "Organisation name",
        type: "text",
        placeholder: "Full registered name of the organisation",
        required: true
      },
      {
        key: "df_q1_contact_person",
        label: "Contact person & designation",
        type: "text",
        placeholder: "e.g., Priya Sharma, Chief Operating Officer",
        required: true
      },
      {
        key: "df_q1_email",
        format: "email",
        label: "Email address",
        type: "text",
        placeholder: "name@company.com",
        required: true
      },
      {
        key: "df_q1_phone",
        format: "phone",
        label: "Phone / mobile number",
        type: "text",
        placeholder: "e.g., +91 98765 43210",
        required: true
      },
      {
        key: "df_q1_activities_best_describe_organisation",
        label: "Which activities best describe your organisation?",
        type: "checkbox",
        options: [
          "Defence equipment / component manufacturing",
          "Electronics, communications or systems supply",
          "Maintenance, repair and overhaul services",
          "Engineering, testing or technical services",
          "Protective equipment / support products",
          "Logistics, warehousing or procurement services",
          "Secure IT / professional support services",
          "Other"
        ]
      },
      {
        key: "df_q1_organisation_s_role_supply",
        label: "What is your organisation's role in the supply chain?",
        type: "checkbox",
        options: [
          "Prime contractor / principal supplier",
          "Tier 1 supplier",
          "Tier 2 / specialist component supplier",
          "Maintenance / service provider",
          "Distributor / authorised reseller",
          "Research / engineering / testing partner",
          "Government / public-sector service provider",
          "Other"
        ]
      },
      {
        key: "df_q1_customer_contract_categories_serve",
        label: "Which customer or contract categories do you serve?",
        type: "checkbox",
        options: [
          "National government / defence agencies",
          "Public-sector procurement organisations",
          "Prime defence contractors",
          "Domestic industrial customers",
          "International authorised customers",
          "Maintenance / service operators",
          "Mixed customer base",
          "Other"
        ]
      },
      {
        key: "df_q1_main_commercial_model",
        label: "What is your main commercial model?",
        type: "radio",
        options: [
          "Long-term supply contracts",
          "Project / programme-based contracts",
          "Manufacturing orders",
          "Maintenance / service agreements",
          "Time-and-materials services",
          "Distribution / resale",
          "Combination of models",
          "Other"
        ]
      },
      {
        key: "df_q1_approximate_size_organisation",
        label: "What is the approximate size of your organisation?",
        type: "radio",
        options: [
          "1–25 employees",
          "26–100",
          "101–500",
          "501–2,000",
          "2,001–10,000",
          "More than 10,000",
          "Primarily subcontracted / partner workforce",
          "Other"
        ]
      },
      {
        key: "df_q1_many_operating_sites_facilities",
        label: "How many operating sites or facilities do you manage?",
        type: "radio",
        options: [
          "One site",
          "2–5 sites",
          "6–20 sites",
          "More than 20 sites",
          "Multiple partner / subcontractor sites",
          "Primarily remote / project-based operations",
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
        key: "df_q2_top_three_business_priorities",
        label: "What are your top three business priorities for the next 6–12 months?",
        type: "rank",
        gridRows: [
          "Improve contract delivery and on-time performance",
          "Reduce production / service operating costs",
          "Improve quality and reduce rework",
          "Strengthen supplier reliability and traceability",
          "Improve maintenance turnaround time",
          "Improve compliance and audit readiness",
          "Increase capacity / delivery predictability",
          "Other"
        ],
        helpText: "Choose your 1st, 2nd and 3rd priority."
      },
      {
        key: "df_q2_largest_operational_challenge_affecting",
        label: "What is the largest operational challenge affecting performance?",
        type: "radio",
        options: [
          "Long procurement or supplier lead times",
          "Manual contract and documentation workflows",
          "Quality issues, rework or non-conformance",
          "Production / service scheduling constraints",
          "Parts availability and inventory accuracy",
          "Workforce skills / clearance administration",
          "Complex compliance and audit preparation",
          "Other"
        ]
      },
      {
        key: "df_q2_estimated_financial_operational_impact",
        label: "What is the estimated financial or operational impact?",
        type: "radio",
        options: [
          "Less than ₹50,000 per month",
          "₹50,000–₹2 lakh per month",
          "₹2–₹5 lakh per month",
          "₹5–₹15 lakh per month",
          "More than ₹15 lakh per month",
          "Primarily delay, rework or staff hours",
          "Not yet quantified",
          "Other"
        ]
      },
      {
        key: "df_q2_performance_indicators_most_important",
        label: "Which performance indicators are most important?",
        type: "checkbox",
        options: [
          "On-time contract / order delivery",
          "Cost variance and budget adherence",
          "First-pass yield / non-conformance rate",
          "Supplier on-time delivery",
          "Inventory accuracy / material availability",
          "Maintenance turnaround / asset availability",
          "Audit findings and corrective-action closure",
          "Other"
        ]
      },
      {
        key: "df_q2_measurable_improvement_would_meaningful",
        label: "What measurable improvement would be meaningful within six months?",
        type: "checkbox",
        options: [
          "5–10%",
          "11–20%",
          "21–30%",
          "31–40%",
          "More than 40%",
          "A defined delivery / quality / compliance target",
          "Not yet defined",
          "Other"
        ]
      }
    ]
  },
  {
    number: 3,
    key: "current_technology_data_security_governance",
    title: "3. Current Technology, Data & Security Governance",
    defaultDepartment: "IT / Data team",
    description: "",
    questions: [
      {
        key: "df_q3_business_systems_currently_used",
        label: "Which business systems are currently used?",
        type: "checkbox",
        options: [
          "ERP / finance / procurement",
          "Manufacturing execution / production planning",
          "Quality management system",
          "PLM / engineering document management",
          "Maintenance / asset management",
          "Supply-chain / inventory management",
          "HR, training or contract management",
          "Other"
        ]
      },
      {
        key: "df_q3_where_operational_contract_information",
        label: "Where is operational and contract information stored?",
        type: "radio",
        options: [
          "Approved enterprise systems",
          "Controlled document management repository",
          "Supplier / customer portals",
          "Restricted internal databases",
          "Spreadsheets and office documents",
          "Paper records / legacy archives",
          "Combination of sources",
          "Other"
        ]
      },
      {
        key: "df_q3_business_systems_connected",
        label: "How are business systems connected?",
        type: "radio",
        options: [
          "Approved integrations with governed interfaces",
          "Integrated enterprise platform",
          "Some integrations with manual handoffs",
          "Separate systems by department / site",
          "Spreadsheets and manual data entry",
          "Not sure",
          "Other"
        ]
      },
      {
        key: "df_q3_reliable_complete_business_data",
        label: "How reliable and complete is the business data used for reporting?",
        type: "radio",
        options: [
          "Standardised, validated and regularly updated",
          "Mostly reliable with some gaps",
          "Different formats across teams / sites",
          "Incomplete, duplicated or inconsistent",
          "Significant legacy / paper backlog",
          "Not measured",
          "Other"
        ]
      },
      {
        key: "df_q3_information_classifications_access_permissions",
        label: "How are information classifications and access permissions managed?",
        type: "checkbox",
        options: [
          "Formal classification and role-based access controls",
          "Approved identity and access management system",
          "Project / contract-specific access controls",
          "Manual approvals and restricted repositories",
          "Controls vary by business unit / customer",
          "Not sure / requires assessment",
          "Other"
        ]
      },
      {
        key: "df_q3_ai_cloud_services_approved",
        label: "Are AI and cloud services approved for any categories of organisational data?",
        type: "radio",
        options: [
          "Approved for public information only",
          "Approved for non-sensitive internal data",
          "Approved for specified controlled environments",
          "Only approved enterprise tools may be used",
          "Requires customer / government authorisation",
          "No use currently permitted",
          "Not sure",
          "Other"
        ]
      }
    ]
  },
  {
    number: 4,
    key: "contracts_programmes_project_delivery",
    title: "4. Contracts, Programmes & Project Delivery",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "df_q4_contracts_programmes_managed",
        label: "How are contracts and programmes managed?",
        type: "radio",
        options: [
          "Dedicated contract / programme management system",
          "ERP project and order modules",
          "Project management platform",
          "Customer / prime contractor portals",
          "Spreadsheets and document registers",
          "Combination of systems",
          "Other"
        ]
      },
      {
        key: "df_q4_contract_administration_tasks_consume",
        label: "Which contract administration tasks consume the most time?",
        type: "checkbox",
        options: [
          "Requirement and deliverable tracking",
          "Milestone / schedule updates",
          "Change requests and approvals",
          "Document version and transmittal control",
          "Progress reports and evidence collation",
          "Invoice, payment and acceptance tracking",
          "Other"
        ]
      },
      {
        key: "df_q4_programme_risks_issues_dependencies",
        label: "How are programme risks, issues and dependencies tracked?",
        type: "radio",
        options: [
          "Formal risk / issue register",
          "Integrated project dashboards",
          "Periodic review meetings",
          "Email and spreadsheet logs",
          "Escalation when problems arise",
          "No consistent process",
          "Other"
        ]
      },
      {
        key: "df_q4_changes_scope_schedule_cost",
        label: "How are changes to scope, schedule or cost assessed and approved?",
        type: "radio",
        options: [
          "Formal change-control workflow",
          "Customer / contract approval process",
          "Programme manager review",
          "Email and document-based approvals",
          "Manual tracking across teams",
          "Varies by contract",
          "Other"
        ]
      },
      {
        key: "df_q4_delivery_progress_reported_customers",
        label: "How is delivery progress reported to customers or contract authorities?",
        type: "checkbox",
        options: [
          "Automated milestone / KPI reporting",
          "Approved project dashboards",
          "Standard report templates",
          "Manual spreadsheet and document preparation",
          "Prime contractor / customer portal updates",
          "Other"
        ]
      },
      {
        key: "df_q4_programme_management_reports_prepared",
        label: "Which programme management reports are prepared manually?",
        type: "checkbox",
        options: [
          "Milestone and delivery status",
          "Cost / budget variance",
          "Risk, issue and corrective-action status",
          "Supplier and material readiness",
          "Quality / acceptance status",
          "Resource and workforce utilisation",
          "Other"
        ]
      }
    ]
  },
  {
    number: 5,
    key: "procurement_suppliers_supply_chain_assurance",
    title: "5. Procurement, Suppliers & Supply-Chain Assurance",
    defaultDepartment: "Procurement / Supply Chain",
    description: "",
    questions: [
      {
        key: "df_q5_suppliers_qualified_approved",
        label: "How are suppliers qualified and approved?",
        type: "radio",
        options: [
          "Formal supplier qualification system",
          "Quality / certification assessment",
          "Customer or government-approved supplier list",
          "Financial / legal due diligence",
          "Manual questionnaire and document review",
          "Varies by material / service category",
          "Other"
        ]
      },
      {
        key: "df_q5_procurement_activities_create_most",
        label: "Which procurement activities create the most workload?",
        type: "checkbox",
        options: [
          "Request-for-quotation preparation",
          "Technical / commercial bid comparison",
          "Purchase order preparation and changes",
          "Supplier document and certificate checks",
          "Lead-time and delivery follow-up",
          "Invoice and receipt reconciliation",
          "Other"
        ]
      },
      {
        key: "df_q5_supplier_risks_performance_monitored",
        label: "How are supplier risks and performance monitored?",
        type: "checkbox",
        options: [
          "Supplier scorecards and risk registers",
          "On-time delivery and quality dashboards",
          "Periodic audits / assessments",
          "Manual follow-up by buyers",
          "Customer / prime contractor feedback",
          "Not consistently measured",
          "Other"
        ]
      },
      {
        key: "df_q5_material_traceability_maintained",
        label: "How is material traceability maintained?",
        type: "radio",
        options: [
          "ERP lot / batch / serial traceability",
          "Barcode / RFID tracking",
          "Digital certificates and inspection records",
          "Supplier documentation and receiving checks",
          "Paper registers / manual records",
          "Traceability varies by item",
          "Other"
        ]
      },
      {
        key: "df_q5_restricted_source_origin_export",
        label: "How are restricted-source, origin, export or end-use requirements checked?",
        type: "checkbox",
        options: [
          "Formal trade-compliance workflow",
          "Approved supplier / item master controls",
          "Documented screening and approvals",
          "Specialist compliance team review",
          "Manual checks by procurement",
          "Not applicable / unsure",
          "Other"
        ]
      },
      {
        key: "df_q5_supplier_documentation_most_difficult",
        label: "Which supplier documentation is most difficult to collect or validate?",
        type: "checkbox",
        options: [
          "Quality certifications and audit evidence",
          "Material / product conformity certificates",
          "Origin and traceability documents",
          "Contractual declarations and attestations",
          "Inspection / test records",
          "Insurance, licences or financial documents",
          "Other"
        ]
      }
    ]
  },
  {
    number: 6,
    key: "manufacturing_assembly_service_delivery",
    title: "6. Manufacturing, Assembly & Service Delivery",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "df_q6_operational_activities_performed_house",
        label: "Which operational activities are performed in-house?",
        type: "checkbox",
        options: [
          "Machining / fabrication",
          "Electronics / equipment assembly",
          "Integration of approved components",
          "Inspection and acceptance testing",
          "Repair / refurbishment",
          "Packaging and dispatch",
          "Technical or field services",
          "Other"
        ]
      },
      {
        key: "df_q6_production_service_jobs_planned",
        label: "How are production or service jobs planned and allocated?",
        type: "checkbox",
        options: [
          "ERP / manufacturing execution system",
          "Capacity and resource planning tools",
          "Work-order / service management system",
          "Supervisor scheduling",
          "Spreadsheets and manual job cards",
          "Customer / contract-driven schedules",
          "Other"
        ]
      },
      {
        key: "df_q6_operational_bottlenecks_occur_most",
        label: "Which operational bottlenecks occur most often?",
        type: "checkbox",
        options: [
          "Material shortages",
          "Equipment downtime",
          "Skills / resource availability",
          "Inspection or acceptance delays",
          "Engineering / document approval queues",
          "Rework and non-conformance",
          "Customer / supplier dependencies",
          "Other"
        ]
      },
      {
        key: "df_q6_work_instructions_approved_procedures",
        label: "How are work instructions and approved procedures controlled?",
        type: "checkbox",
        options: [
          "Controlled document system with revision approval",
          "Manufacturing / service system links to released instructions",
          "Supervisor-issued controlled copies",
          "Manual document distribution",
          "Different processes by site / contract",
          "Other"
        ]
      },
      {
        key: "df_q6_work_completion_production_records",
        label: "How are work completion and production records captured?",
        type: "radio",
        options: [
          "Digital work orders and operator records",
          "MES / ERP transactions",
          "Inspection and service reports",
          "Paper travellers / job cards",
          "Spreadsheets and manual logs",
          "Mixed digital and paper",
          "Other"
        ]
      },
      {
        key: "df_q6_operational_performance_capacity_reviewed",
        label: "How are operational performance and capacity reviewed?",
        type: "checkbox",
        options: [
          "Live dashboards and production reports",
          "Daily / weekly operations reviews",
          "Job completion and labour-hour analysis",
          "Manual spreadsheet reporting",
          "Customer milestone tracking",
          "Not reviewed consistently",
          "Other"
        ]
      }
    ]
  },
  {
    number: 7,
    key: "quality_testing_configuration_compliance",
    title: "7. Quality, Testing, Configuration & Compliance",
    defaultDepartment: "Quality, Risk & Compliance",
    description: "",
    questions: [
      {
        key: "df_q7_quality_frameworks_customer_requirements",
        label: "Which quality frameworks or customer requirements apply?",
        type: "checkbox",
        options: [
          "ISO 9001 quality management",
          "AS9100 / aerospace quality requirements",
          "ISO 14001 / environmental management",
          "ISO 45001 / occupational health and safety",
          "Customer-specific quality requirements",
          "Government / defence procurement standards",
          "Other"
        ]
      },
      {
        key: "df_q7_inspections_tests_acceptance_records",
        label: "How are inspections, tests and acceptance records managed?",
        type: "radio",
        options: [
          "Digital quality management system",
          "Test / inspection data platform",
          "Controlled forms and approved reports",
          "Customer witness / acceptance workflow",
          "Paper records digitised later",
          "Varies by product / contract",
          "Other"
        ]
      },
      {
        key: "df_q7_non_conformances_corrective_actions",
        label: "How are non-conformances and corrective actions managed?",
        type: "checkbox",
        options: [
          "Formal CAPA / non-conformance workflow",
          "Quality management system",
          "Root-cause review and action register",
          "Email / spreadsheet tracking",
          "Manual escalation to quality leadership",
          "Other"
        ]
      },
      {
        key: "df_q7_configuration_document_revision_control",
        label: "How is configuration and document revision control maintained?",
        type: "checkbox",
        options: [
          "PLM / configuration management system",
          "Controlled engineering document repository",
          "Formal baseline and change approval process",
          "Customer / contract-specific document control",
          "Manual register and review",
          "Other"
        ]
      },
      {
        key: "df_q7_audits_compliance_evidence_prepared",
        label: "How are audits and compliance evidence prepared?",
        type: "checkbox",
        options: [
          "Central audit management system",
          "Controlled evidence repository",
          "Automated reminders and action tracking",
          "Manual document collection by teams",
          "External auditor / customer portal",
          "Other"
        ]
      },
      {
        key: "df_q7_product_process_service_releases",
        label: "How are product, process or service releases authorised?",
        type: "radio",
        options: [
          "Formal quality / technical approval workflow",
          "Independent inspection / acceptance sign-off",
          "Customer / authorised representative approval",
          "Dual-control approval process",
          "Manual sign-off and controlled records",
          "Varies by contract",
          "Other"
        ]
      }
    ]
  },
  {
    number: 8,
    key: "maintenance_assets_technical_support",
    title: "8. Maintenance, Assets & Technical Support",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "df_q8_assets_require_planned_maintenance",
        label: "Which assets require planned maintenance?",
        type: "checkbox",
        options: [
          "Production machinery and tools",
          "Test / measurement equipment",
          "Vehicles and material-handling equipment",
          "Facilities and utilities",
          "IT / business infrastructure",
          "Field-service equipment",
          "Other"
        ]
      },
      {
        key: "df_q8_preventive_maintenance_scheduled",
        label: "How is preventive maintenance scheduled?",
        type: "checkbox",
        options: [
          "Usage / condition-based maintenance system",
          "Time-based maintenance plans",
          "Manufacturer recommendations",
          "Calibration / inspection schedules",
          "Manual maintenance calendars",
          "Mostly reactive maintenance",
          "Other"
        ]
      },
      {
        key: "df_q8_maintenance_issues_create_greatest",
        label: "Which maintenance issues create the greatest disruption?",
        type: "checkbox",
        options: [
          "Unexpected equipment failure",
          "Spare parts not available",
          "Specialist technician availability",
          "Repair approval / procurement delays",
          "Incomplete asset history",
          "Calibration / inspection expiry",
          "Other"
        ]
      },
      {
        key: "df_q8_maintenance_work_orders_spare",
        label: "How are maintenance work orders and spare parts managed?",
        type: "checkbox",
        options: [
          "Integrated asset and inventory system",
          "Computerised maintenance management system",
          "ERP work orders and stock control",
          "Spreadsheets / paper job cards",
          "External service provider coordination",
          "Other"
        ]
      },
      {
        key: "df_q8_technical_support_requests_service",
        label: "How are technical support requests and service records managed?",
        type: "checkbox",
        options: [
          "Service desk / ticketing platform",
          "Customer or contract support portal",
          "Asset-linked service history",
          "Email / phone and manual logs",
          "Dedicated support team records",
          "Other"
        ]
      }
    ]
  },
  {
    number: 9,
    key: "workforce_training_operational_readiness",
    title: "9. Workforce, Training & Operational Readiness",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "df_q9_skills_qualifications_training_records",
        label: "How are skills, qualifications and training records managed?",
        type: "checkbox",
        options: [
          "Central HR / learning management system",
          "Role-based competency matrix",
          "Contract / project qualification records",
          "Training provider certificates",
          "Spreadsheets and paper files",
          "Not centrally managed",
          "Other"
        ]
      },
      {
        key: "df_q9_workforce_administration_tasks_take",
        label: "Which workforce administration tasks take the most time?",
        type: "checkbox",
        options: [
          "Training and qualification renewals",
          "Site / project access administration",
          "Shift and resource planning",
          "Contractor onboarding",
          "Timesheets and labour-cost allocation",
          "Travel and expense administration",
          "Other"
        ]
      },
      {
        key: "df_q9_staff_contractor_access_approvals",
        label: "How are staff and contractor access approvals managed?",
        type: "radio",
        options: [
          "Formal identity and access management",
          "Project / facility-specific approval workflow",
          "Customer / government authorisation process",
          "Manual security office review",
          "Contractor portal",
          "Not sure / varies by site",
          "Other"
        ]
      },
      {
        key: "df_q9_safety_security_compliance_incidents",
        label: "How are safety, security and compliance incidents reported?",
        type: "checkbox",
        options: [
          "Approved incident management platform",
          "Safety / security reporting workflow",
          "Supervisor and compliance escalation",
          "Paper forms and registers",
          "Customer / authority reporting process",
          "Other"
        ]
      },
      {
        key: "df_q9_operational_responsibilities_approvals_documented",
        label: "How are operational responsibilities and approvals documented?",
        type: "radio",
        options: [
          "Formal delegation / responsibility matrix",
          "Workflow-based approval controls",
          "Contract / programme responsibility register",
          "Manual sign-off and email records",
          "Varies by site / project",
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
        key: "df_q10_finance_activities_require_most",
        label: "Which finance activities require the most manual effort?",
        type: "checkbox",
        options: [
          "Contract billing and milestone invoicing",
          "Purchase order and supplier invoice matching",
          "Project cost and labour allocation",
          "Budget / forecast and variance analysis",
          "Asset, inventory and depreciation records",
          "Claims, warranty or service-cost tracking",
          "Other"
        ]
      },
      {
        key: "df_q10_project_contract_financials_monitored",
        label: "How are project and contract financials monitored?",
        type: "checkbox",
        options: [
          "ERP / project accounting dashboards",
          "Cost-to-complete and earned-value reporting",
          "Contract milestone / billing reports",
          "Manual spreadsheet consolidation",
          "Periodic finance and programme reviews",
          "Not measured consistently",
          "Other"
        ]
      },
      {
        key: "df_q10_procurement_payment_approvals_controlled",
        label: "How are procurement and payment approvals controlled?",
        type: "checkbox",
        options: [
          "ERP approval workflow and delegated limits",
          "Segregation of duties / dual approval",
          "Contract-specific approval matrix",
          "Email / manual sign-off",
          "Controls vary by business unit",
          "Other"
        ]
      },
      {
        key: "df_q10_administrative_documents_processed_frequently",
        label: "Which administrative documents are processed frequently?",
        type: "checkbox",
        options: [
          "Contracts, amendments and statements of work",
          "Purchase orders and supplier invoices",
          "Quality and compliance certificates",
          "Training and qualification records",
          "Inspection / acceptance reports",
          "Audit and customer progress reports",
          "Other"
        ]
      },
      {
        key: "df_q10_management_reports_prepared_manually",
        label: "Which management reports are prepared manually?",
        type: "checkbox",
        options: [
          "Contract / programme delivery status",
          "Procurement and supplier performance",
          "Production / service throughput",
          "Quality and corrective-action status",
          "Asset maintenance and downtime",
          "Finance, workforce and compliance",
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
        key: "df_q11_current_level_ai_automation",
        label: "What is your current level of AI and automation adoption?",
        type: "radio",
        options: [
          "Mostly manual workflows",
          "Basic rule-based automation",
          "ERP / quality / project workflow automation",
          "Analytics and reporting automation",
          "AI pilots using approved non-sensitive data",
          "AI integrated into approved enterprise processes",
          "Other"
        ]
      },
      {
        key: "df_q11_workflows_would_most_valuable",
        label: "Which workflows would be most valuable to improve first?",
        type: "checkbox",
        options: [
          "Contract and programme document administration",
          "Procurement and supplier document processing",
          "Production / service scheduling and reporting",
          "Quality records, audit preparation and CAPA tracking",
          "Maintenance work-order and parts administration",
          "Finance, invoice and milestone reconciliation",
          "HR, training and compliance reminders",
          "Other"
        ]
      },
      {
        key: "df_q11_ai_operating_model_acceptable",
        label: "Which AI operating model is acceptable?",
        type: "checkbox",
        options: [
          "Staff assistance using approved non-sensitive data",
          "Recommendations requiring authorised employee approval",
          "Automation for low-risk administrative workflows",
          "Deployment only in an approved secure environment",
          "Pilot limited to synthetic / public / sanitised data",
          "Different approach by data classification",
          "Not yet decided",
          "Other"
        ]
      },
      {
        key: "df_q11_safeguards_essential",
        label: "What safeguards are essential?",
        type: "radio",
        options: [
          "Data classification and approved hosting controls",
          "Customer / government authorisation where required",
          "Role-based access and audit logging",
          "Human approval for contractual / quality decisions",
          "No connection to restricted or operational systems",
          "Security testing and supplier due diligence",
          "Other"
        ]
      },
      {
        key: "df_q11_preferred_implementation_timeframe",
        label: "What is your preferred implementation timeframe?",
        type: "radio",
        options: [
          "Within 1 month",
          "1–3 months",
          "3–6 months",
          "6–12 months",
          "More than 12 months",
          "Exploration only / not decided",
          "Other"
        ]
      },
      {
        key: "df_q11_budget_range_has_been",
        label: "What budget range has been considered for an initial project?",
        type: "radio",
        options: [
          "Under ₹1 lakh",
          "₹1–3 lakh",
          "₹3–5 lakh",
          "₹5–10 lakh",
          "₹10–25 lakh",
          "More than ₹25 lakh",
          "Not yet decided",
          "Other"
        ]
      },
      {
        key: "df_q11_will_sponsor_evaluate_approve",
        label: "Who will sponsor, evaluate and approve an AI / automation initiative?",
        type: "checkbox",
        options: [
          "CEO / business leadership",
          "Programme / contract management",
          "Operations / manufacturing leadership",
          "Quality / compliance leadership",
          "IT / cybersecurity / data governance",
          "Finance / procurement",
          "Legal / export-control / security authority",
          "Other"
        ]
      },
      {
        key: "df_q11_measurable_result_would_like",
        label: "What measurable result would you like to achieve within six months?",
        type: "checkbox",
        options: [
          "Faster contract / programme reporting",
          "Reduced procurement administration time",
          "Improved on-time delivery",
          "Lower documentation errors and rework",
          "Faster audit evidence preparation",
          "Improved maintenance / service turnaround",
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
        key: "df_q12_restrictions_dependencies_must_considered",
        label: "Which restrictions or dependencies must be considered before any process review?",
        type: "checkbox",
        options: [
          "Classified or national-security information restrictions",
          "Export-control / technology-transfer requirements",
          "Customer / government data-handling clauses",
          "Cybersecurity and approved hosting requirements",
          "Facility / personnel security requirements",
          "Intellectual property and technical-data rights",
          "Contractual audit and record-retention obligations",
          "Other"
        ]
      },
      {
        key: "df_q12_workflow_should_examined_first",
        label: "Which workflow should be examined first using only authorised business-process information?",
        type: "checkbox",
        options: [
          "Contract milestone and reporting administration",
          "Supplier qualification document workflow",
          "Purchase order-to-receipt administration",
          "Quality record-to-audit evidence preparation",
          "Maintenance request-to-work-order closure",
          "Invoice-to-contract reconciliation",
          "Training / certification expiry tracking",
          "Other"
        ]
      },
      {
        key: "df_q12_please_describe_important_business",
        label: "Please describe any important business process, exception or constraint not covered above. Do not include restricted technical or operational details.",
        type: "textarea"
      },
      {
        key: "df_q12_authorised_validate_workflow_data",
        label: "Who is authorised to validate the workflow, data classification and any proposed system access?",
        type: "textarea"
      },
      {
        key: "df_q12_filled_designation_date",
        label: "Filled by, designation & date",
        type: "text",
        helpText: "I confirm that the information provided is an authorised, high-level representation of our business processes and does not disclose restricted information.",
        required: true
      }
    ]
  }
];
