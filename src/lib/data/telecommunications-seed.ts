import type { SectionDefinition } from "./hospital-seed";

/** Telecommunications Industry - converted from A2000_Telecommunications_Industry_Discovery_Questions. */
export const TELECOM_QUESTIONNAIRE_SECTIONS: SectionDefinition[] = [
  {
    number: 1,
    key: "company_profile",
    title: "1. Company Profile",
    defaultDepartment: "Owner / Managing Director",
    description: "",
    questions: [
      {
        key: "tl_q1_company_name",
        label: "Organisation name",
        type: "text",
        placeholder: "Full registered name of the organisation",
        required: true
      },
      {
        key: "tl_q1_contact_person",
        label: "Contact person & designation",
        type: "text",
        placeholder: "e.g., Priya Sharma, Chief Operating Officer",
        required: true
      },
      {
        key: "tl_q1_email",
        format: "email",
        label: "Email address",
        type: "text",
        placeholder: "name@company.com",
        required: true
      },
      {
        key: "tl_q1_phone",
        format: "phone",
        label: "Phone / mobile number",
        type: "text",
        placeholder: "e.g., +91 98765 43210",
        required: true
      },
      {
        key: "tl_q1_telecommunications_activities_describe_organisation",
        label: "Which telecommunications activities describe your organisation?",
        type: "checkbox",
        options: [
          "Mobile network operator",
          "Fixed-line / broadband / ISP",
          "Fibre network / wholesale connectivity",
          "Tower / passive infrastructure provider",
          "Telecom equipment / technology supplier",
          "Managed network / telecom services provider",
          "Satellite / wireless / private network services",
          "Other"
        ]
      },
      {
        key: "tl_q1_customer_segments_primarily_serve",
        label: "Which customer segments do you primarily serve?",
        type: "checkbox",
        options: [
          "Consumers / households",
          "Small and medium businesses",
          "Large enterprises",
          "Government / public sector",
          "Wholesale carriers / network operators",
          "Mobile virtual network operators / resellers",
          "A mix of segments",
          "Other"
        ]
      },
      {
        key: "tl_q1_main_revenue_model",
        label: "What is your main revenue model?",
        type: "radio",
        options: [
          "Monthly subscriptions / service plans",
          "Prepaid usage / recharge",
          "Enterprise connectivity contracts",
          "Wholesale bandwidth / interconnect",
          "Equipment / installation charges",
          "Managed services / maintenance contracts",
          "Combination of models",
          "Other"
        ]
      },
      {
        key: "tl_q1_large_subscriber_customer_base",
        label: "How large is your subscriber or customer base?",
        type: "radio",
        options: [
          "Under 1,000",
          "1,000–10,000",
          "10,001–100,000",
          "100,001–1 million",
          "1–10 million",
          "More than 10 million",
          "Not applicable / not sure",
          "Other"
        ]
      },
      {
        key: "tl_q1_approximate_size_workforce_field",
        label: "What is the approximate size of your workforce and field partner network?",
        type: "radio",
        options: [
          "1–25",
          "26–100",
          "101–500",
          "501–2,000",
          "2,001–10,000",
          "More than 10,000",
          "Large contractor / dealer network",
          "Other"
        ]
      },
      {
        key: "tl_q1_geographic_footprint_operate",
        label: "Which geographic footprint do you operate?",
        type: "checkbox",
        options: [
          "Single town / district",
          "Multiple districts / one state",
          "National coverage",
          "Regional / multi-country",
          "International / global",
          "Urban and rural mixed coverage",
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
        key: "tl_q2_top_three_business_priorities",
        label: "What are your top three business priorities for the next 6–12 months?",
        type: "rank",
        gridRows: [
          "Increase subscriber acquisition",
          "Reduce churn and improve retention",
          "Improve network availability and quality",
          "Reduce operating and maintenance costs",
          "Expand coverage / capacity faster",
          "Improve customer experience and support",
          "Grow enterprise / wholesale revenue",
          "Other"
        ],
        helpText: "Choose your 1st, 2nd and 3rd priority."
      },
      {
        key: "tl_q2_largest_operational_challenge_affecting",
        label: "What is the largest operational challenge affecting performance?",
        type: "radio",
        options: [
          "Network outages / service degradation",
          "High customer complaints or repeat contacts",
          "Subscriber churn / low collections",
          "Slow fault detection and restoration",
          "Field workforce / maintenance inefficiency",
          "Capacity planning and network congestion",
          "Fragmented systems and data",
          "Other"
        ]
      },
      {
        key: "tl_q2_estimated_financial_impact_this",
        label: "What is the estimated financial impact of this challenge?",
        type: "radio",
        options: [
          "Less than ₹50,000 per month",
          "₹50,000–₹2 lakh per month",
          "₹2–₹5 lakh per month",
          "₹5–₹15 lakh per month",
          "More than ₹15 lakh per month",
          "Measured as churn / revenue loss / SLA penalties",
          "Not yet quantified",
          "Other"
        ]
      },
      {
        key: "tl_q2_performance_indicators_most_important",
        label: "Which performance indicators are most important to leadership?",
        type: "checkbox",
        options: [
          "Network availability / uptime",
          "Dropped-call / connection success rate",
          "Throughput, latency or packet loss",
          "Mean time to detect / repair (MTTD / MTTR)",
          "Churn, ARPU or subscriber growth",
          "First-contact resolution / customer satisfaction",
          "Cost per site / subscriber / service",
          "Other"
        ]
      },
      {
        key: "tl_q2_level_measurable_improvement_would",
        label: "What level of measurable improvement would be meaningful within six months?",
        type: "radio",
        options: [
          "5–10%",
          "11–20%",
          "21–30%",
          "31–40%",
          "More than 40%",
          "Meet a specific network / SLA target",
          "Not yet defined",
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
        key: "tl_q3_core_systems_used_operations",
        label: "Which core systems are used in your operations?",
        type: "checkbox",
        options: [
          "OSS / network operations systems",
          "BSS / billing and customer management",
          "CRM / subscriber management",
          "Network monitoring / NMS / EMS",
          "IT service management / ticketing",
          "Field service / workforce management",
          "GIS / network inventory / asset systems",
          "Other"
        ]
      },
      {
        key: "tl_q3_network_technologies_access_types",
        label: "Which network technologies and access types do you operate or support?",
        type: "checkbox",
        options: [
          "2G / 3G / 4G / 5G mobile",
          "Fibre / FTTH / FTTx",
          "DSL / fixed broadband",
          "Fixed wireless / microwave",
          "Satellite connectivity",
          "Enterprise LAN / WAN / SD-WAN",
          "Private / IoT / industrial networks",
          "Other"
        ]
      },
      {
        key: "tl_q3_data_sources_available_operational",
        label: "Which data sources are available for operational analysis?",
        type: "checkbox",
        options: [
          "Network alarms, counters and performance data",
          "Call detail / usage records and session data",
          "Subscriber, plan and billing records",
          "Trouble tickets and complaint history",
          "GIS, topology and asset inventory",
          "Field work orders and maintenance records",
          "Customer experience / probe / survey data",
          "Other"
        ]
      },
      {
        key: "tl_q3_oss_bss_crm_field",
        label: "How are OSS, BSS, CRM and field systems integrated?",
        type: "checkbox",
        options: [
          "Integrated through APIs / common data platform",
          "Key systems integrated with some gaps",
          "Point-to-point integrations",
          "Manual exports and spreadsheet updates",
          "Separate systems with duplicate records",
          "Not sure",
          "Other"
        ]
      },
      {
        key: "tl_q3_reliable_timely_operational_data",
        label: "How reliable and timely is your operational data?",
        type: "radio",
        options: [
          "Near real-time and quality-controlled",
          "Mostly reliable with limited gaps",
          "Delayed / batch updates",
          "Different formats or inconsistent identifiers",
          "Incomplete / duplicate / outdated records",
          "Data quality is not measured",
          "Other"
        ]
      },
      {
        key: "tl_q3_network_subscriber_data_access",
        label: "How are network and subscriber data access permissions controlled?",
        type: "radio",
        options: [
          "Central identity and role-based access",
          "Separate controls by system",
          "Manual approval by data owners",
          "Broad access in some teams",
          "Varies by vendor / operating unit",
          "Not sure",
          "Other"
        ]
      }
    ]
  },
  {
    number: 4,
    key: "network_planning_design_deployment",
    title: "4. Network Planning, Design & Deployment",
    defaultDepartment: "Product / Specialist teams",
    description: "",
    questions: [
      {
        key: "tl_q4_network_expansion_capacity_needs",
        label: "How are network expansion and capacity needs identified?",
        type: "checkbox",
        options: [
          "Traffic forecasts and demand models",
          "Coverage / quality gap analysis",
          "Customer and enterprise demand",
          "Regulatory / coverage obligations",
          "Competitor and market intelligence",
          "Manual engineering assessment",
          "Other"
        ]
      },
      {
        key: "tl_q4_network_planning_activities_consume",
        label: "Which network planning activities consume the most time?",
        type: "checkbox",
        options: [
          "Site selection and feasibility",
          "Radio / fibre / route planning",
          "Capacity and traffic forecasting",
          "Equipment and configuration planning",
          "Permits, rights-of-way and approvals",
          "Cost estimation and project documentation",
          "Other"
        ]
      },
      {
        key: "tl_q4_network_assets_topology_dependencies",
        label: "How are network assets, topology and dependencies documented?",
        type: "checkbox",
        options: [
          "Central GIS / network inventory",
          "Vendor network management tools",
          "Engineering drawings and documents",
          "Spreadsheets / local databases",
          "Multiple sources with reconciliation",
          "Other"
        ]
      },
      {
        key: "tl_q4_deployment_projects_monitored",
        label: "How are deployment projects monitored?",
        type: "checkbox",
        options: [
          "Integrated project and field dashboards",
          "Milestone / contractor management platform",
          "Periodic site progress reports",
          "Email, calls and spreadsheets",
          "Customer / vendor-specific portals",
          "Other"
        ]
      },
      {
        key: "tl_q4_most_often_delays_network",
        label: "What most often delays network rollout or upgrades?",
        type: "checkbox",
        options: [
          "Permits / site access / right-of-way",
          "Equipment or material lead times",
          "Contractor availability and productivity",
          "Design changes / inaccurate asset records",
          "Power, civil works or backhaul dependencies",
          "Testing, acceptance or integration issues",
          "Other"
        ]
      },
      {
        key: "tl_q4_new_sites_routes_network",
        label: "How are new sites, routes or network changes validated before service activation?",
        type: "radio",
        options: [
          "Automated configuration / acceptance tests",
          "Engineering and field inspection sign-off",
          "Drive tests / service quality tests",
          "Vendor / customer acceptance",
          "Manual checklist and documentation",
          "Varies by project",
          "Other"
        ]
      }
    ]
  },
  {
    number: 5,
    key: "network_operations_monitoring_service_assurance",
    title: "5. Network Operations, Monitoring & Service Assurance",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "tl_q5_network_performance_monitored",
        label: "How is network performance monitored?",
        type: "radio",
        options: [
          "Centralised NOC with 24×7 monitoring",
          "Network management systems by technology",
          "Cloud / infrastructure observability tools",
          "Vendor-managed monitoring",
          "Scheduled manual checks",
          "Combination of approaches",
          "Other"
        ]
      },
      {
        key: "tl_q5_many_network_alarms_events",
        label: "How many network alarms or events are handled on a typical day?",
        type: "radio",
        options: [
          "Under 100",
          "100–500",
          "501–2,000",
          "2,001–10,000",
          "More than 10,000",
          "Highly variable / event-driven",
          "Not measured",
          "Other"
        ]
      },
      {
        key: "tl_q5_alarms_correlated_prioritised",
        label: "How are alarms correlated and prioritised?",
        type: "checkbox",
        options: [
          "Automated correlation and root-cause rules",
          "Topology / dependency-based analysis",
          "Severity and service-impact rules",
          "Engineer-led investigation",
          "Multiple vendor consoles and manual review",
          "Other"
        ]
      },
      {
        key: "tl_q5_network_performance_issues_occur",
        label: "Which network performance issues occur most frequently?",
        type: "checkbox",
        options: [
          "Congestion / capacity constraints",
          "Coverage or signal quality problems",
          "Dropped calls / session failures",
          "Latency, jitter or packet loss",
          "Fibre cuts / backhaul failures",
          "Power, cooling or site equipment faults",
          "Other"
        ]
      },
      {
        key: "tl_q5_incidents_assigned_escalated",
        label: "How are incidents assigned and escalated?",
        type: "checkbox",
        options: [
          "Automated assignment by network domain / region",
          "NOC tier-based escalation",
          "Vendor / contractor dispatch",
          "Manual coordination by engineers",
          "Customer-impact-based incident command",
          "Other"
        ]
      },
      {
        key: "tl_q5_major_incidents_communicated_customers",
        label: "How are major incidents communicated to customers and stakeholders?",
        type: "radio",
        options: [
          "Automated status notifications",
          "Customer portal / service status page",
          "Account manager / enterprise communication",
          "Call centre and social channels",
          "Manual updates after approval",
          "No consistent communication process",
          "Other"
        ]
      }
    ]
  },
  {
    number: 6,
    key: "field_operations_maintenance_infrastructure",
    title: "6. Field Operations, Maintenance & Infrastructure",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "tl_q6_field_activities_teams_contractors",
        label: "Which field activities do your teams or contractors perform?",
        type: "checkbox",
        options: [
          "New site / network installation",
          "Preventive maintenance",
          "Fault repair and restoration",
          "Fibre / cable route inspection",
          "Customer premises installation",
          "Equipment replacement / upgrades",
          "Site power, cooling and physical security checks",
          "Other"
        ]
      },
      {
        key: "tl_q6_field_jobs_created_allocated",
        label: "How are field jobs created and allocated?",
        type: "checkbox",
        options: [
          "Automated work orders from network alarms",
          "Customer / service tickets",
          "Preventive maintenance schedules",
          "GIS / asset-based work planning",
          "Manual dispatcher assignment",
          "Vendor / contractor portal",
          "Other"
        ]
      },
      {
        key: "tl_q6_technicians_routed_scheduled",
        label: "How are technicians routed and scheduled?",
        type: "checkbox",
        options: [
          "Optimisation using location, skills and priority",
          "Field service management system",
          "Regional team / territory allocation",
          "Supervisor judgement",
          "Manual calls and spreadsheets",
          "Other"
        ]
      },
      {
        key: "tl_q6_causes_repeat_site_visits",
        label: "What causes repeat site visits or delayed restoration?",
        type: "checkbox",
        options: [
          "Incorrect fault diagnosis",
          "Missing tools, spares or access permissions",
          "Incomplete site / asset information",
          "Poor coordination with other teams",
          "Travel, weather or site-access constraints",
          "Vendor / contractor response delays",
          "Other"
        ]
      },
      {
        key: "tl_q6_preventive_maintenance_prioritised",
        label: "How is preventive maintenance prioritised?",
        type: "checkbox",
        options: [
          "Condition / telemetry-based alerts",
          "Criticality and risk-based schedules",
          "Fixed periodic maintenance plan",
          "Failure history and engineer judgement",
          "Vendor recommendations",
          "Mostly reactive maintenance",
          "Other"
        ]
      },
      {
        key: "tl_q6_field_work_completion_evidence",
        label: "How are field work completion and evidence recorded?",
        type: "radio",
        options: [
          "Mobile work-order application with photos / readings",
          "Technician checklist and digital sign-off",
          "Paper forms later entered into systems",
          "Email / messaging updates",
          "Contractor reports / customer confirmation",
          "Varies by region or team",
          "Other"
        ]
      }
    ]
  },
  {
    number: 7,
    key: "subscriber_customer_experience_churn",
    title: "7. Subscriber, Customer Experience & Churn",
    defaultDepartment: "Sales & Customer teams",
    description: "",
    questions: [
      {
        key: "tl_q7_customer_lifecycle_activities_managed",
        label: "Which customer lifecycle activities are managed internally?",
        type: "checkbox",
        options: [
          "Lead acquisition and sales",
          "KYC / identity and service activation",
          "Plan selection, changes and upgrades",
          "Recharge, payments and collections",
          "Complaints and technical support",
          "Renewals, retention and win-back",
          "Enterprise account management",
          "Other"
        ]
      },
      {
        key: "tl_q7_customer_contact_channels_supported",
        label: "Which customer contact channels are supported?",
        type: "checkbox",
        options: [
          "Call centre / IVR",
          "Retail stores / dealers",
          "Website / customer portal",
          "Mobile app",
          "WhatsApp / messaging",
          "Email / social media",
          "Enterprise account managers",
          "Other"
        ]
      },
      {
        key: "tl_q7_most_common_reasons_customer",
        label: "What are the most common reasons for customer complaints?",
        type: "checkbox",
        options: [
          "Poor coverage / weak signal",
          "Slow broadband / inconsistent speed",
          "Frequent disconnections / outages",
          "Billing, recharge or plan disputes",
          "Installation / repair delays",
          "Poor support experience",
          "Unexpected charges / service changes",
          "Other"
        ]
      },
      {
        key: "tl_q7_customer_churn_measured_investigated",
        label: "How is customer churn measured and investigated?",
        type: "checkbox",
        options: [
          "Predictive / behavioural churn models",
          "Cohort and retention dashboards",
          "Cancellation reason tracking",
          "Customer surveys / call analysis",
          "Manual account manager review",
          "Not analysed consistently",
          "Other"
        ]
      },
      {
        key: "tl_q7_service_quality_issues_linked",
        label: "How are service-quality issues linked to customer experience?",
        type: "checkbox",
        options: [
          "Subscriber experience linked to network telemetry",
          "Complaint trends linked to outage / fault records",
          "Regional performance and churn analysis",
          "Manual correlation by operations teams",
          "Separate network and customer reports",
          "Other"
        ]
      },
      {
        key: "tl_q7_vulnerable_customers_emergency_requests",
        label: "How are vulnerable customers, emergency requests or critical enterprise accounts prioritised?",
        type: "radio",
        options: [
          "Defined priority rules and escalation paths",
          "Dedicated support teams / service tiers",
          "Account manager or supervisor judgement",
          "Regulatory / contractual workflow",
          "No consistent approach",
          "Other"
        ]
      }
    ]
  },
  {
    number: 8,
    key: "billing_revenue_assurance_commercial_operations",
    title: "8. Billing, Revenue Assurance & Commercial Operations",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "tl_q8_billing_charging_models_used",
        label: "Which billing and charging models are used?",
        type: "checkbox",
        options: [
          "Prepaid usage / recharge",
          "Postpaid recurring billing",
          "Data / voice / SMS usage charging",
          "Enterprise fixed-fee contracts",
          "Usage-based / wholesale charging",
          "Roaming / interconnect settlements",
          "Combination of models",
          "Other"
        ]
      },
      {
        key: "tl_q8_billing_revenue_issues_occur",
        label: "Which billing or revenue issues occur most often?",
        type: "checkbox",
        options: [
          "Rating / charging discrepancies",
          "Duplicate or missing usage records",
          "Failed payments / recharge issues",
          "Unbilled services or leakage",
          "Discount / plan configuration errors",
          "Disputes and delayed collections",
          "Other"
        ]
      },
      {
        key: "tl_q8_revenue_assurance_reconciliation_performed",
        label: "How are revenue assurance and reconciliation performed?",
        type: "checkbox",
        options: [
          "Automated usage-to-billing reconciliation",
          "Dedicated revenue assurance tools",
          "Periodic exception reports",
          "Manual sample checks / spreadsheets",
          "Vendor or partner reports",
          "Not formalised",
          "Other"
        ]
      },
      {
        key: "tl_q8_interconnect_roaming_wholesale_partner",
        label: "How are interconnect, roaming or wholesale partner records reconciled?",
        type: "checkbox",
        options: [
          "Automated partner settlement platform",
          "Standardised file exchange and validation",
          "Manual reconciliation by finance teams",
          "Partner portal and exception workflow",
          "Not applicable",
          "Other"
        ]
      },
      {
        key: "tl_q8_pricing_offers_plan_changes",
        label: "How are pricing, offers and plan changes approved and published?",
        type: "radio",
        options: [
          "Central product catalogue and workflow",
          "BSS configuration with approvals",
          "Cross-functional review and release process",
          "Manual updates across multiple systems",
          "Varies by product / channel",
          "Other"
        ]
      }
    ]
  },
  {
    number: 9,
    key: "enterprise_services_wholesale_partner_management",
    title: "9. Enterprise Services, Wholesale & Partner Management",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "tl_q9_enterprise_wholesale_services_provide",
        label: "Which enterprise or wholesale services do you provide?",
        type: "checkbox",
        options: [
          "Dedicated internet / leased lines",
          "MPLS / SD-WAN / managed WAN",
          "Cloud connectivity / data centre interconnect",
          "Private mobile / IoT connectivity",
          "Wholesale fibre / bandwidth",
          "Managed voice / unified communications",
          "Network security / managed services",
          "Other"
        ]
      },
      {
        key: "tl_q9_enterprise_service_requests_provisioning",
        label: "How are enterprise service requests and provisioning managed?",
        type: "checkbox",
        options: [
          "Automated order orchestration",
          "OSS / BSS workflow with service inventory",
          "Manual engineering and provisioning",
          "Vendor / partner coordination",
          "Customer-specific project process",
          "Other"
        ]
      },
      {
        key: "tl_q9_enterprise_slas_monitored_reported",
        label: "How are enterprise SLAs monitored and reported?",
        type: "checkbox",
        options: [
          "Real-time service assurance dashboards",
          "Automated SLA calculation and alerts",
          "Monthly service review reports",
          "Manual ticket / outage analysis",
          "Customer-specific reporting",
          "Other"
        ]
      },
      {
        key: "tl_q9_third_party_network_providers",
        label: "How are third-party network providers and contractors evaluated?",
        type: "checkbox",
        options: [
          "SLA and quality scorecards",
          "Cost, availability and coverage metrics",
          "Incident and restoration performance",
          "Periodic audits / site inspections",
          "Informal relationship management",
          "Other"
        ]
      },
      {
        key: "tl_q9_partner_coordination_activities_create",
        label: "What partner coordination activities create the most manual effort?",
        type: "checkbox",
        options: [
          "Order and provisioning status updates",
          "Fault ownership and escalation",
          "Interconnect / settlement reconciliation",
          "Site access and maintenance coordination",
          "Contract / SLA reporting",
          "Compliance and evidence collection",
          "Other"
        ]
      }
    ]
  },
  {
    number: 10,
    key: "finance_hr_regulatory_administration",
    title: "10. Finance, HR, Regulatory & Administration",
    defaultDepartment: "Finance, HR & Administration",
    description: "",
    questions: [
      {
        key: "tl_q10_regulatory_licence_obligations_apply",
        label: "Which regulatory or licence obligations apply to your organisation?",
        type: "checkbox",
        options: [
          "Telecom licence / spectrum obligations",
          "Quality-of-service reporting",
          "Subscriber identity / KYC requirements",
          "Lawful interception / authorised requests",
          "Data protection / retention requirements",
          "Infrastructure / right-of-way permissions",
          "Multiple obligations / not sure",
          "Other"
        ]
      },
      {
        key: "tl_q10_regulatory_operational_reports_prepared",
        label: "Which regulatory or operational reports are prepared manually?",
        type: "checkbox",
        options: [
          "Network availability / QoS reports",
          "Coverage / rollout progress",
          "Subscriber / usage / service statistics",
          "Outage and complaint reporting",
          "Spectrum / asset / infrastructure records",
          "Audit and compliance evidence",
          "Other"
        ]
      },
      {
        key: "tl_q10_finance_administrative_workflows_consume",
        label: "Which finance and administrative workflows consume the most effort?",
        type: "checkbox",
        options: [
          "Site and network operating cost allocation",
          "Vendor / contractor invoice verification",
          "Capex project tracking and reconciliation",
          "Recharge / collections exception handling",
          "Interconnect / roaming settlement",
          "Procurement and inventory reconciliation",
          "Other"
        ]
      },
      {
        key: "tl_q10_network_assets_spares_equipment",
        label: "How are network assets, spares and equipment inventories tracked?",
        type: "checkbox",
        options: [
          "Integrated asset and inventory management",
          "Warehouse / regional stock systems",
          "Vendor / contractor-managed records",
          "Spreadsheets and manual stock counts",
          "Multiple systems with reconciliation gaps",
          "Other"
        ]
      },
      {
        key: "tl_q10_field_operations_workforce_skills",
        label: "How are field and operations workforce skills, certifications and safety training tracked?",
        type: "checkbox",
        options: [
          "Central HR / learning platform",
          "Role-based competency and certification matrix",
          "Contractor compliance portal",
          "Manager-maintained records",
          "Manual documents / spreadsheets",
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
        key: "tl_q11_current_level_ai_automation",
        label: "What is your current level of AI and automation adoption?",
        type: "radio",
        options: [
          "Mostly manual operations",
          "Rule-based workflow automation",
          "Analytics / predictive models in selected teams",
          "AI pilots in customer service or network operations",
          "AI integrated into core workflows",
          "AI capabilities offered as customer products",
          "Other"
        ]
      },
      {
        key: "tl_q11_workflows_would_most_valuable",
        label: "Which workflows would be most valuable to improve first?",
        type: "checkbox",
        options: [
          "Network alarm correlation and incident triage",
          "Fault prediction and preventive maintenance",
          "Network capacity / traffic forecasting",
          "Field technician scheduling and work-order automation",
          "Customer support and complaint analysis",
          "Churn / revenue assurance analytics",
          "Regulatory reporting and documentation",
          "Other"
        ]
      },
      {
        key: "tl_q11_ai_operating_model_acceptable",
        label: "Which AI operating model is acceptable?",
        type: "checkbox",
        options: [
          "Decision support for engineers / agents",
          "Recommendations requiring human approval",
          "Automation for low-risk routine tasks",
          "Closed-loop action only within approved guardrails",
          "Private / dedicated AI environment",
          "Different approach by workflow risk",
          "Not yet decided",
          "Other"
        ]
      },
      {
        key: "tl_q11_safeguards_essential",
        label: "What safeguards are essential?",
        type: "checkbox",
        options: [
          "Network and customer data access controls",
          "Data minimisation and privacy protection",
          "Audit trail for recommendations and actions",
          "Human approval for network changes",
          "Testing in simulation / non-production first",
          "Resilience, rollback and fail-safe procedures",
          "Other"
        ]
      },
      {
        key: "tl_q11_preferred_implementation_timeframe",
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
        key: "tl_q11_budget_range_has_been",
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
        key: "tl_q11_will_sponsor_evaluate_approve",
        label: "Who will sponsor, evaluate and approve an AI / automation initiative?",
        type: "checkbox",
        options: [
          "CTO / network engineering leadership",
          "COO / network operations leadership",
          "Customer experience / commercial leadership",
          "CIO / IT / digital transformation",
          "Security / regulatory / risk leadership",
          "Finance / procurement / executive team",
          "Other"
        ]
      },
      {
        key: "tl_q11_measurable_result_would_like",
        label: "What measurable result would you like to achieve within six months?",
        type: "checkbox",
        options: [
          "Lower MTTR / faster fault restoration",
          "Improved network availability / quality",
          "Reduced churn / improved customer satisfaction",
          "Lower field maintenance cost",
          "Improved revenue assurance / collections",
          "Faster network rollout / provisioning",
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
        key: "tl_q12_restrictions_dependencies_should_considered",
        label: "Which restrictions or dependencies should be considered?",
        type: "checkbox",
        options: [
          "Subscriber privacy and data retention",
          "Telecom licence / regulatory conditions",
          "Critical infrastructure security requirements",
          "Vendor equipment / OSS-BSS limitations",
          "Network change windows and service continuity",
          "Contractor / site access and safety requirements",
          "No known restrictions",
          "Other"
        ]
      },
      {
        key: "tl_q12_workflow_should_examined_first",
        label: "Which workflow should be examined first in a detailed process review?",
        type: "checkbox",
        options: [
          "Alarm-to-restoration incident lifecycle",
          "Network planning and rollout",
          "Field maintenance and technician dispatch",
          "Customer complaint-to-resolution",
          "Billing / revenue assurance",
          "Enterprise order-to-activation",
          "Regulatory reporting and evidence preparation",
          "Other"
        ]
      },
      {
        key: "tl_q12_please_describe_important_process",
        label: "Please describe any important process, exception or operational context not covered above.",
        type: "textarea"
      },
      {
        key: "tl_q12_should_validate_current_workflow",
        label: "Who should validate the current workflow and review proposed opportunities?",
        type: "textarea"
      },
      {
        key: "tl_q12_filled_designation_date",
        label: "Filled by, designation & date",
        type: "text",
        helpText: "I confirm that the information provided is an accurate high-level representation of our telecommunications operations.",
        required: true
      }
    ]
  }
];
