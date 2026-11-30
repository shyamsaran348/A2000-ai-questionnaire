import type { SectionDefinition } from "./hospital-seed";

/** Entertainment & Leisure Discovery Assessment - converted from A2000_Entertainment_and_Leisure_Industry_Discovery_Questions. */
export const ENTERTAINMENT_QUESTIONNAIRE_SECTIONS: SectionDefinition[] = [
  {
    number: 1,
    key: "company_profile",
    title: "1. Company Profile",
    defaultDepartment: "Management",
    description: "Business model, customer segments and operating scale.",
    questions: [
      {
        key: "en_q1_company_name",
        label: "Organisation name",
        type: "text",
        placeholder: "Full registered name of the organisation",
        required: true
      },
      {
        key: "en_q1_contact_person",
        label: "Contact person & designation",
        type: "text",
        placeholder: "e.g., Priya Sharma, Chief Operating Officer",
        required: true
      },
      {
        key: "en_q1_email",
        format: "email",
        label: "Email address",
        type: "text",
        placeholder: "name@company.com",
        required: true
      },
      {
        key: "en_q1_phone",
        format: "phone",
        label: "Phone / mobile number",
        type: "text",
        placeholder: "e.g., +91 98765 43210",
        required: true
      },
      {
        key: "en_q1_locations",
        label: "Operating locations",
        type: "text",
        placeholder: "e.g., Head office in Chennai; branches in Bengaluru and Pune"
      },
      {
        key: "en_q1_type_business",
        label: "Type of business",
        type: "checkbox",
        options: [
          "Cinema / Multiplex",
          "Theme / Amusement park",
          "Gaming / Arcade centre",
          "Recreation / Leisure centre",
          "Entertainment venue",
          "Event / Experience operator",
          "Family entertainment centre",
          "Other"
        ]
      },
      {
        key: "en_q1_main_revenue_sources",
        label: "Main revenue sources",
        type: "checkbox",
        options: [
          "Tickets / Admission",
          "Memberships / Passes",
          "Food and beverages",
          "Games / Activities",
          "Venue hire / Events",
          "Merchandise",
          "Sponsorships",
          "Other"
        ]
      },
      {
        key: "en_q1_number_employees",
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
        key: "en_q1_annual_turnover",
        label: "Annual turnover",
        type: "radio",
        options: [
          "Under ₹10 Cr",
          "₹10–50 Cr",
          "Above ₹50–250 Cr",
          "Above ₹250 Cr",
          "Prefer not to disclose"
        ]
      },
      {
        key: "en_q1_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "Operating venues",
            options: [
              "1",
              "2–5",
              "6–20",
              "Over 20",
              "Not sure"
            ]
          },
          {
            label: "Average monthly visitors across venues",
            options: [
              "Under 1,000",
              "1,000–10,000",
              "10,001–50,000",
              "Over 50,000",
              "Not sure"
            ]
          }
        ],
        helpText: "Approximate figures are fine. Select one per row and skip any that do not apply."
      },
      {
        key: "en_q1_main_customer_segments_seasonal",
        label: "Main customer segments and seasonal peaks",
        type: "textarea"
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
        key: "en_q2_rank_top_three_areas",
        label: "Rank your top three areas to improve",
        type: "rank",
        gridRows: [
          "Programming / Scheduling",
          "Ticketing / Revenue",
          "Facility / Equipment",
          "Visitor experience / Queues",
          "Safety / Compliance",
          "Marketing / Audience engagement",
          "Customer service",
          "Finance / HR / Administration",
          "Reporting / Analytics"
        ],
        helpText: "Choose your 1st, 2nd and 3rd priority.",
        required: true
      },
      {
        key: "en_q2_single_biggest_business_problem",
        label: "What is the single biggest business problem you want solved?",
        type: "textarea",
        required: true
      },
      {
        key: "en_q2_approximate_annual_cost_lost",
        label: "Approximate annual cost or lost revenue from this problem",
        type: "radio",
        options: [
          "Under ₹10 lakh",
          "₹10–50 lakh",
          "Above ₹50 lakh–2 Cr",
          "Over ₹2 Cr",
          "Not sure"
        ]
      },
      {
        key: "en_q2_main_goals_next_1",
        label: "Main goals for the next 1–3 years",
        type: "checkbox",
        options: [
          "Increase attendance",
          "Improve margins",
          "Increase repeat visits",
          "Reduce queues",
          "Reduce downtime",
          "Expand venues",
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
    description: "Systems, connectivity and record availability.",
    questions: [
      {
        key: "en_q3_systems_currently_used",
        label: "Systems currently used (mention names if known)",
        type: "checkbox",
        options: [
          "Ticketing / Booking",
          "POS / Payments",
          "CRM / Membership",
          "ERP / Accounting",
          "Scheduling / Workforce",
          "Facility / Maintenance",
          "Analytics / Excel",
          "Other"
        ]
      },
      {
        key: "en_q3_systems_connected",
        label: "How are systems connected?",
        type: "radio",
        options: [
          "Integrated",
          "Partially integrated",
          "Separate systems",
          "Manual transfer",
          "Not sure"
        ]
      },
      {
        key: "en_q3_house_it_team",
        label: "In-house IT team",
        type: "radio",
        options: [
          "None / Outsourced",
          "1–3",
          "4–10",
          "Over 10"
        ]
      },
      {
        key: "en_q3_work_recorded_each_area",
        label: "How is work recorded in each area?",
        type: "rating_grid",
        gridColumns: [
          "Paper",
          "Excel",
          "Software",
          "Mixed"
        ],
        gridRows: [
          "Scheduling",
          "Ticketing",
          "Maintenance",
          "Visitor operations",
          "Marketing",
          "Customer service",
          "Finance / HR"
        ],
        helpText: "Select one per row. Skip rows that do not apply."
      },
      {
        key: "en_q3_ai_automation_tools_already",
        label: "Which AI or automation tools are already used, and for what purpose?",
        type: "textarea"
      }
    ]
  },
  {
    number: 4,
    key: "entertainment_planning_scheduling",
    title: "4. Entertainment Planning & Scheduling",
    defaultDepartment: "Programming / Operations",
    description: "Demand, capacity and scheduling decisions.",
    questions: [
      {
        key: "en_q4_activities_managed",
        label: "Activities managed",
        type: "checkbox",
        options: [
          "Show / Event scheduling",
          "Attraction scheduling",
          "Session / Slot planning",
          "Capacity allocation",
          "Seasonal programming",
          "Staff coordination",
          "Partner coordination",
          "Other"
        ]
      },
      {
        key: "en_q4_demand_estimated",
        label: "How is demand estimated?",
        type: "checkbox",
        options: [
          "Historical attendance",
          "Advance bookings",
          "Season / Holidays",
          "Manual judgement",
          "Forecasting software",
          "No formal forecast",
          "Other"
        ]
      },
      {
        key: "en_q4_major_challenges",
        label: "Major challenges",
        type: "checkbox",
        options: [
          "Low attendance",
          "Peak overcrowding",
          "Scheduling conflicts",
          "Last-minute changes",
          "Unused capacity",
          "Poor demand visibility",
          "Manual planning",
          "Other"
        ]
      },
      {
        key: "en_q4_schedules_attendance_forecasts_capacity",
        label: "How are schedules, attendance forecasts and capacity decisions recorded?",
        type: "textarea"
      },
      {
        key: "en_q4_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "Staff hours per week spent preparing schedules",
            options: [
              "Under 5",
              "5–15",
              "Over 15",
              "Not sure"
            ]
          },
          {
            label: "Average capacity utilisation in off-peak periods",
            options: [
              "Under 30%",
              "30–60%",
              "Over 60%",
              "Not sure"
            ]
          },
          {
            label: "Schedule changes per month",
            options: [
              "Under 5",
              "5–20",
              "Over 20",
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
    key: "ticketing_reservations_revenue_management",
    title: "5. Ticketing, Reservations & Revenue Management",
    defaultDepartment: "Commercial Operations",
    description: "Booking conversion, pricing and revenue leakage.",
    questions: [
      {
        key: "en_q5_booking_channels",
        label: "Booking channels",
        type: "checkbox",
        options: [
          "Walk-in counter",
          "Own website / App",
          "Third-party platforms",
          "Phone / WhatsApp",
          "Group bookings",
          "Membership portal",
          "Other"
        ]
      },
      {
        key: "en_q5_pricing_methods",
        label: "Pricing methods",
        type: "checkbox",
        options: [
          "Fixed pricing",
          "Peak / Off-peak",
          "Packages / Bundles",
          "Membership pricing",
          "Promotional discounts",
          "Demand-based pricing",
          "Other"
        ]
      },
      {
        key: "en_q5_major_challenges",
        label: "Major challenges",
        type: "checkbox",
        options: [
          "Booking abandonment",
          "No-shows / Cancellations",
          "Low off-peak sales",
          "Manual reconciliation",
          "Discount leakage",
          "Booking errors",
          "Limited revenue visibility",
          "Other"
        ]
      },
      {
        key: "en_q5_bookings_refunds_prices_revenue",
        label: "How are bookings, refunds, prices and revenue reconciled across channels?",
        type: "textarea"
      },
      {
        key: "en_q5_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "Monthly bookings",
            options: [
              "Under 1,000",
              "1,000–10,000",
              "Over 10,000",
              "Not sure"
            ]
          },
          {
            label: "Booking cancellation / no-show rate",
            options: [
              "Under 5%",
              "5–15%",
              "Over 15%",
              "Not sure"
            ]
          },
          {
            label: "Staff hours per week on booking reconciliation",
            options: [
              "Under 5",
              "5–20",
              "Over 20",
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
    key: "venue_facility_equipment_management",
    title: "6. Venue, Facility & Equipment Management",
    defaultDepartment: "Facility Management",
    description: "Asset reliability, maintenance and operating costs.",
    questions: [
      {
        key: "en_q6_assets_managed",
        label: "Assets managed",
        type: "checkbox",
        options: [
          "Rides / Attractions",
          "Projection / AV",
          "Gaming equipment",
          "HVAC / Lighting",
          "Access control",
          "Utilities",
          "Cleaning facilities",
          "Other"
        ]
      },
      {
        key: "en_q6_maintenance_approach",
        label: "Maintenance approach",
        type: "checkbox",
        options: [
          "Reactive repairs",
          "Scheduled preventive",
          "Condition monitoring",
          "Vendor-managed",
          "Maintenance software",
          "Manual logs",
          "Other"
        ]
      },
      {
        key: "en_q6_major_challenges",
        label: "Major challenges",
        type: "checkbox",
        options: [
          "Unplanned downtime",
          "Recurring faults",
          "High energy costs",
          "Spare part delays",
          "Manual inspections",
          "Poor asset history",
          "Maintenance scheduling",
          "Other"
        ]
      },
      {
        key: "en_q6_equipment_faults_maintenance_history",
        label: "How are equipment faults, maintenance history, operating hours and utility consumption recorded?",
        type: "textarea"
      },
      {
        key: "en_q6_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "Unplanned equipment downtime per month",
            options: [
              "Under 5 hours",
              "5–20 hours",
              "Over 20 hours",
              "Not sure"
            ]
          },
          {
            label: "Maintenance work orders per month",
            options: [
              "Under 20",
              "20–100",
              "Over 100",
              "Not sure"
            ]
          },
          {
            label: "Monthly revenue lost from closures (if known)",
            options: [
              "Under ₹1 lakh",
              "₹1–5 lakh",
              "Over ₹5 lakh",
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
    key: "visitor_experience_safety_crowd_management",
    title: "7. Visitor Experience, Safety & Crowd Management",
    defaultDepartment: "Guest Operations / Safety",
    description: "Queues, service bottlenecks and incident reporting.",
    questions: [
      {
        key: "en_q7_activities_managed",
        label: "Activities managed",
        type: "checkbox",
        options: [
          "Entry / Exit",
          "Queue management",
          "Capacity monitoring",
          "Guest assistance",
          "Safety inspections",
          "Incident reporting",
          "Accessibility support",
          "Other"
        ]
      },
      {
        key: "en_q7_visitor_monitoring_methods",
        label: "Visitor monitoring methods",
        type: "checkbox",
        options: [
          "Manual counts",
          "Ticket scans",
          "Footfall sensors",
          "Queue sensors",
          "CCTV (authorised use)",
          "Guest feedback",
          "Other"
        ]
      },
      {
        key: "en_q7_major_challenges",
        label: "Major challenges",
        type: "checkbox",
        options: [
          "Long queues",
          "Crowd congestion",
          "Uneven staffing",
          "Delayed incident reporting",
          "Inconsistent inspections",
          "Accessibility barriers",
          "Limited real-time visibility",
          "Other"
        ]
      },
      {
        key: "en_q7_queue_times_visitor_counts",
        label: "How are queue times, visitor counts, safety checks and incidents recorded and reviewed?",
        type: "textarea"
      },
      {
        key: "en_q7_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "Typical peak-period waiting time",
            options: [
              "Under 10 min",
              "10–30 min",
              "Over 30 min",
              "Not sure"
            ]
          },
          {
            label: "Visitor complaints about queues per month",
            options: [
              "Under 10",
              "10–50",
              "Over 50",
              "Not sure"
            ]
          },
          {
            label: "Staff hours per week preparing safety / incident reports",
            options: [
              "Under 5",
              "5–20",
              "Over 20",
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
    key: "sales_marketing_audience_engagement",
    title: "8. Sales, Marketing & Audience Engagement",
    defaultDepartment: "Sales & Marketing",
    description: "Acquisition, repeat visits and campaign effectiveness.",
    questions: [
      {
        key: "en_q8_marketing_channels",
        label: "Marketing channels",
        type: "checkbox",
        options: [
          "Social media",
          "Search / Online ads",
          "Email / SMS",
          "Local partnerships",
          "Influencers",
          "Offline promotions",
          "Loyalty programmes",
          "Other"
        ]
      },
      {
        key: "en_q8_customer_insights_currently_tracked",
        label: "Customer insights currently tracked",
        type: "checkbox",
        options: [
          "Visit frequency",
          "Booking history",
          "Campaign source",
          "Membership usage",
          "Spend per visit",
          "Feedback",
          "None",
          "Other"
        ]
      },
      {
        key: "en_q8_major_challenges",
        label: "Major challenges",
        type: "checkbox",
        options: [
          "High acquisition cost",
          "Low repeat visits",
          "Poor campaign attribution",
          "Seasonal demand",
          "Manual content preparation",
          "Low membership renewal",
          "Limited audience insights",
          "Other"
        ]
      },
      {
        key: "en_q8_campaign_performance_repeat_visits",
        label: "How are campaign performance, repeat visits and customer spending measured?",
        type: "textarea"
      },
      {
        key: "en_q8_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "Repeat visitors as share of total visitors (if measurable)",
            options: [
              "Under 20%",
              "20–50%",
              "Over 50%",
              "Not sure"
            ]
          },
          {
            label: "Membership renewal rate (if applicable)",
            options: [
              "Under 40%",
              "40–70%",
              "Over 70%",
              "Not sure"
            ]
          },
          {
            label: "Staff hours per week on campaign reports / content",
            options: [
              "Under 5",
              "5–20",
              "Over 20",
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
    description: "Enquiries, complaints and service effort.",
    questions: [
      {
        key: "en_q9_interaction_channels",
        label: "Interaction channels",
        type: "checkbox",
        options: [
          "Phone",
          "WhatsApp",
          "Email",
          "Website / App",
          "Social media",
          "On-site help desk",
          "Other"
        ]
      },
      {
        key: "en_q9_common_enquiries",
        label: "Common enquiries",
        type: "checkbox",
        options: [
          "Timings / Availability",
          "Prices / Packages",
          "Booking changes",
          "Refunds",
          "Memberships",
          "Accessibility / Facilities",
          "Complaints",
          "Other"
        ]
      },
      {
        key: "en_q9_major_challenges",
        label: "Major challenges",
        type: "checkbox",
        options: [
          "Repetitive enquiries",
          "Slow responses",
          "Inconsistent information",
          "Refund delays",
          "Peak-time workload",
          "Fragmented records",
          "Limited multilingual support",
          "Other"
        ]
      },
      {
        key: "en_q9_enquiries_complaints_refunds_resolution",
        label: "How are enquiries, complaints, refunds and resolution histories tracked?",
        type: "textarea"
      },
      {
        key: "en_q9_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "Enquiries per month",
            options: [
              "Under 500",
              "500–2,000",
              "Over 2,000",
              "Not sure"
            ]
          },
          {
            label: "Typical first response time",
            options: [
              "Under 15 min",
              "15 min–2 hours",
              "Over 2 hours",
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
    description: "Cost visibility, workforce and paperwork.",
    questions: [
      {
        key: "en_q10_major_finance_challenges",
        label: "Major finance challenges",
        type: "checkbox",
        options: [
          "Revenue reconciliation",
          "Refund accounting",
          "Venue profitability",
          "Vendor payments",
          "Cash flow",
          "Cost allocation",
          "Tax / Reporting",
          "Other"
        ]
      },
      {
        key: "en_q10_major_hr_challenges",
        label: "Major HR challenges",
        type: "checkbox",
        options: [
          "Seasonal hiring",
          "Shift planning",
          "Attendance",
          "Payroll",
          "Staff allocation",
          "Training",
          "Employee records",
          "Other"
        ]
      },
      {
        key: "en_q10_major_administrative_challenges",
        label: "Major administrative challenges",
        type: "checkbox",
        options: [
          "Contracts",
          "Licences",
          "Approvals",
          "Vendor documents",
          "Insurance records",
          "Reports",
          "Multi-venue coordination",
          "Other"
        ]
      },
      {
        key: "en_q10_repetitive_tasks_consume_most",
        label: "Which repetitive tasks consume the most employee time?",
        type: "textarea"
      },
      {
        key: "en_q10_approximate_performance_indicators",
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
    description: "Data availability, constraints and measurable outcomes.",
    questions: [
      {
        key: "en_q11_years_digital_historical_data",
        label: "Years of digital historical data",
        type: "radio",
        options: [
          "Under 1 year",
          "1–3 years",
          "Over 3 years",
          "Not sure"
        ]
      },
      {
        key: "en_q11_at_level_attendance_revenue",
        label: "At what level can attendance and revenue be analysed?",
        type: "radio",
        options: [
          "Venue / Date / Session",
          "Venue / Date only",
          "Monthly totals only",
          "Not sure"
        ]
      },
      {
        key: "en_q11_available_data_assets",
        label: "Available data assets",
        type: "checkbox",
        options: [
          "Booking / POS records",
          "Attendance / Footfall",
          "Schedules / Capacity",
          "Maintenance / Sensor logs",
          "Feedback / Enquiry records",
          "Campaign / Membership data",
          "Incident / Inspection records",
          "Other"
        ]
      },
      {
        key: "en_q11_reliable_data_top_three",
        label: "How reliable is data for your top three priorities?",
        type: "radio",
        options: [
          "Mostly complete",
          "Some missing / inconsistent",
          "Mostly manual / incomplete",
          "Not sure"
        ]
      },
      {
        key: "en_q11_business_data_stored_cloud",
        label: "Can business data be stored in the cloud?",
        type: "radio",
        options: [
          "Yes",
          "On-premise only",
          "Needs approval",
          "Not sure"
        ]
      },
      {
        key: "en_q11_there_restrictions_using_visitor",
        label: "Are there restrictions on using visitor data, images or licensed content?",
        type: "radio",
        options: [
          "Yes",
          "No",
          "Not sure / Not applicable"
        ]
      },
      {
        key: "en_q11_preferred_approach",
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
        key: "en_q11_indicative_first_year_budget",
        label: "Indicative first-year budget",
        type: "radio",
        options: [
          "Under ₹5 lakh",
          "₹5–25 lakh",
          "Above ₹25 lakh–1 Cr",
          "Over ₹1 Cr",
          "To be decided"
        ]
      },
      {
        key: "en_q11_expected_timeline",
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
        key: "en_q11_concerns_about_ai_adoption",
        label: "Concerns about AI adoption",
        type: "checkbox",
        options: [
          "Cost / ROI",
          "Visitor privacy",
          "Content / IP rights",
          "System integration",
          "Data quality",
          "Accuracy / Safety",
          "Staff adoption",
          "Other"
        ]
      },
      {
        key: "en_q11_would_evaluate_approve_ai",
        label: "Who would evaluate or approve an AI initiative? (name / role)",
        type: "textarea",
        required: true
      },
      {
        key: "en_q11_measurable_result_should_improve",
        label: "Which measurable result should improve within six months? Give current and target values if known (e.g. waiting time, downtime, revenue per visitor).",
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
        key: "en_q12_other_important_business_information",
        label: "Any other important business information or challenges?",
        type: "textarea"
      },
      {
        key: "en_q12_open_follow_up_discovery",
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
        key: "en_q12_filled_designation_date",
        label: "Filled by, designation and date",
        type: "text",
        helpText: "I confirm that the information provided is accurate to the best of my knowledge and may be used by A2000 to prepare the AI Enablement discovery assessment.",
        required: true
      }
    ]
  }
];
