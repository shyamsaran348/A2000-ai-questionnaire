import type { SectionDefinition } from "./hospital-seed";

/** Education Industry Discovery Assessment - converted from A2000_Education_Industry_Discovery_Questions_Revised. */
export const EDUCATION_QUESTIONNAIRE_SECTIONS: SectionDefinition[] = [
  {
    number: 1,
    key: "institution_profile",
    title: "1. Institution Profile",
    defaultDepartment: "Management",
    description: "Institution type, programmes and operating scale.",
    questions: [
      {
        key: "ed_q1_company_name",
        label: "Institution name",
        type: "text",
        placeholder: "Full registered name of the institution",
        required: true
      },
      {
        key: "ed_q1_contact_person",
        label: "Contact person & designation",
        type: "text",
        placeholder: "e.g., Priya Sharma, Chief Operating Officer",
        required: true
      },
      {
        key: "ed_q1_email",
        format: "email",
        label: "Email address",
        type: "text",
        placeholder: "name@company.com",
        required: true
      },
      {
        key: "ed_q1_phone",
        format: "phone",
        label: "Phone / mobile number",
        type: "text",
        placeholder: "e.g., +91 98765 43210",
        required: true
      },
      {
        key: "ed_q1_locations",
        label: "Operational locations",
        type: "text",
        placeholder: "e.g., Head office in Chennai; branches in Bengaluru and Pune"
      },
      {
        key: "ed_q1_institution_type",
        label: "Institution type",
        type: "checkbox",
        options: [
          "School",
          "College / University",
          "Training institute",
          "Coaching centre",
          "Vocational institution",
          "Online education provider",
          "Other"
        ]
      },
      {
        key: "ed_q1_delivery_mode",
        label: "Delivery mode",
        type: "radio",
        options: [
          "Classroom",
          "Online",
          "Hybrid",
          "Other"
        ]
      },
      {
        key: "ed_q1_programmes_offered",
        label: "Programmes offered",
        type: "checkbox",
        options: [
          "Primary / Secondary",
          "Undergraduate",
          "Postgraduate",
          "Professional certification",
          "Vocational / Skills",
          "Competitive exam preparation",
          "Other"
        ]
      },
      {
        key: "ed_q1_active_learners",
        label: "Active learners",
        type: "radio",
        options: [
          "Under 500",
          "500–2,000",
          "2,001–10,000",
          "Over 10,000"
        ]
      },
      {
        key: "ed_q1_total_employees",
        label: "Total employees",
        type: "radio",
        options: [
          "Under 50",
          "50–200",
          "201–500",
          "Over 500"
        ]
      },
      {
        key: "ed_q1_annual_operating_budget_revenue",
        label: "Annual operating budget / revenue",
        type: "radio",
        options: [
          "Under ₹5 Cr",
          "₹5–25 Cr",
          "Over ₹25–100 Cr",
          "Over ₹100 Cr",
          "Prefer not to disclose"
        ]
      },
      {
        key: "ed_q1_number_campuses_centres",
        label: "Number of campuses / centres",
        type: "radio",
        options: [
          "1",
          "2–5",
          "6–20",
          "Over 20",
          "Online only"
        ]
      }
    ]
  },
  {
    number: 2,
    key: "business_institutional_priorities",
    title: "2. Business & Institutional Priorities",
    defaultDepartment: "Executive Leadership",
    description: "Identify the most valuable improvement opportunities.",
    questions: [
      {
        key: "ed_q2_rank_top_three_areas",
        label: "Rank your top three areas to improve",
        type: "rank",
        gridRows: [
          "Admissions / Enrolment",
          "Teaching / Content preparation",
          "Assessment / Student performance",
          "Timetabling / Resource planning",
          "Student support / Retention",
          "Marketing / Outreach",
          "Finance / Fee collection",
          "HR / Administration",
          "Reporting / Analytics"
        ],
        helpText: "Choose your 1st, 2nd and 3rd priority.",
        required: true
      },
      {
        key: "ed_q2_single_biggest_problem_want",
        label: "What is the single biggest problem you want solved?",
        type: "textarea",
        required: true
      },
      {
        key: "ed_q2_approximate_annual_cost_this",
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
        key: "ed_q2_main_goals_next_1",
        label: "Main goals for the next 1–3 years",
        type: "checkbox",
        options: [
          "Increase enrolment",
          "Improve learning outcomes",
          "Improve retention",
          "Reduce manual work",
          "Improve resource utilisation",
          "Expand programmes / reach",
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
    description: "Systems, connectivity and record management.",
    questions: [
      {
        key: "ed_q3_systems_currently_use",
        label: "Systems currently in use (mention names if known)",
        type: "checkbox",
        options: [
          "Student information system / ERP",
          "Learning management system",
          "Admissions / CRM",
          "Examination platform",
          "Accounting / HR software",
          "Online classroom tools",
          "Excel / Paper",
          "Other"
        ]
      },
      {
        key: "ed_q3_departments_connected",
        label: "How are departments connected?",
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
        key: "ed_q3_house_it_team",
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
        key: "ed_q3_work_recorded",
        label: "How is work recorded?",
        type: "rating_grid",
        gridColumns: [
          "Paper",
          "Excel",
          "Software",
          "Mixed"
        ],
        gridRows: [
          "Admissions",
          "Teaching",
          "Examinations",
          "Scheduling",
          "Student support",
          "Finance / HR"
        ],
        helpText: "Select one per row. Skip rows that do not apply."
      },
      {
        key: "ed_q3_current_ai_automation_tools",
        label: "Current AI or automation tools and purpose",
        type: "textarea"
      }
    ]
  },
  {
    number: 4,
    key: "admissions_student_enrolment",
    title: "4. Admissions & Student Enrolment",
    defaultDepartment: "Admissions",
    description: "Application handling, verification and enrolment.",
    questions: [
      {
        key: "ed_q4_activities_performed",
        label: "Activities performed",
        type: "checkbox",
        options: [
          "Enquiry handling",
          "Application screening",
          "Document verification",
          "Entrance tests",
          "Interview scheduling",
          "Fee confirmation",
          "Other"
        ]
      },
      {
        key: "ed_q4_major_challenges",
        label: "Major challenges",
        type: "checkbox",
        options: [
          "Incomplete applications",
          "Manual data entry",
          "Slow verification",
          "Enquiry follow-up",
          "Duplicate records",
          "Admission delays",
          "Other"
        ]
      },
      {
        key: "ed_q4_applications_documents_enrolment_status",
        label: "How are applications, documents and enrolment status tracked?",
        type: "textarea"
      },
      {
        key: "ed_q4_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "Applications per admission cycle",
            options: [
              "Under 500",
              "500–2,000",
              "Over 2,000",
              "Not sure"
            ]
          },
          {
            label: "Average application processing time",
            options: [
              "Under 1 day",
              "1–3 days",
              "Over 3 days",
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
    key: "curriculum_teaching_learning",
    title: "5. Curriculum, Teaching & Learning",
    defaultDepartment: "Academic Department",
    description: "Teaching delivery and preparation effort.",
    questions: [
      {
        key: "ed_q5_activities_performed",
        label: "Activities performed",
        type: "checkbox",
        options: [
          "Lesson planning",
          "Content creation",
          "Classroom teaching",
          "Online teaching",
          "Learning material updates",
          "Personalised support",
          "Other"
        ]
      },
      {
        key: "ed_q5_major_challenges",
        label: "Major challenges",
        type: "checkbox",
        options: [
          "Preparation workload",
          "Mixed learning levels",
          "Content updates",
          "Language barriers",
          "Student engagement",
          "Limited feedback time",
          "Other"
        ]
      },
      {
        key: "ed_q5_teaching_materials_lesson_plans",
        label: "How are teaching materials, lesson plans and learning progress maintained?",
        type: "textarea"
      },
      {
        key: "ed_q5_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "Teacher hours per week preparing materials",
            options: [
              "Under 5",
              "5–10",
              "Over 10",
              "Not sure"
            ]
          },
          {
            label: "Time to prepare a new lesson / module",
            options: [
              "Under 2 hours",
              "2–5 hours",
              "Over 5 hours",
              "Not sure"
            ]
          },
          {
            label: "Learners needing additional academic support",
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
    number: 6,
    key: "examinations_assessment_student_performance",
    title: "6. Examinations, Assessment & Student Performance",
    defaultDepartment: "Examination Department",
    description: "Assessment workflows and learning outcome visibility.",
    questions: [
      {
        key: "ed_q6_assessment_methods",
        label: "Assessment methods",
        type: "checkbox",
        options: [
          "Written exams",
          "Online tests",
          "Assignments",
          "Practical assessments",
          "Projects",
          "Continuous assessment",
          "Other"
        ]
      },
      {
        key: "ed_q6_major_challenges",
        label: "Major challenges",
        type: "checkbox",
        options: [
          "Question preparation",
          "Manual grading",
          "Result compilation",
          "Data errors",
          "Delayed feedback",
          "Identifying learning gaps",
          "Other"
        ]
      },
      {
        key: "ed_q6_marks_assessment_rubrics_performance",
        label: "How are marks, assessment rubrics and performance reports recorded and reviewed?",
        type: "textarea"
      },
      {
        key: "ed_q6_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "Time from assessment to results",
            options: [
              "Under 3 days",
              "3–10 days",
              "Over 10 days",
              "Not sure"
            ]
          },
          {
            label: "Staff hours per assessment cycle on grading / compilation",
            options: [
              "Under 20",
              "20–60",
              "Over 60",
              "Not sure"
            ]
          },
          {
            label: "Results requiring correction",
            options: [
              "Under 1%",
              "1–5%",
              "Over 5%",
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
    key: "academic_planning_resource_management",
    title: "7. Academic Planning & Resource Management",
    defaultDepartment: "Academic Administration",
    description: "Scheduling, staffing and facility utilisation.",
    questions: [
      {
        key: "ed_q7_activities_performed",
        label: "Activities performed",
        type: "checkbox",
        options: [
          "Timetabling",
          "Faculty allocation",
          "Classroom allocation",
          "Lab scheduling",
          "Substitute planning",
          "Attendance tracking",
          "Other"
        ]
      },
      {
        key: "ed_q7_major_challenges",
        label: "Major challenges",
        type: "checkbox",
        options: [
          "Schedule conflicts",
          "Faculty shortages",
          "Uneven workloads",
          "Room availability",
          "Manual attendance",
          "Last-minute changes",
          "Other"
        ]
      },
      {
        key: "ed_q7_schedules_attendance_staff_availability",
        label: "How are schedules, attendance, staff availability and facilities tracked?",
        type: "textarea"
      },
      {
        key: "ed_q7_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "Hours to prepare a term timetable",
            options: [
              "Under 10",
              "10–40",
              "Over 40",
              "Not sure"
            ]
          },
          {
            label: "Schedule conflicts per month",
            options: [
              "None",
              "1–5",
              "Over 5",
              "Not sure"
            ]
          },
          {
            label: "Staff hours per week on attendance / scheduling",
            options: [
              "Under 10",
              "10–30",
              "Over 30",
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
    key: "student_support_engagement",
    title: "8. Student Support & Engagement",
    defaultDepartment: "Student Affairs",
    description: "Enquiries, retention and support services.",
    questions: [
      {
        key: "ed_q8_support_channels",
        label: "Support channels",
        type: "checkbox",
        options: [
          "Phone",
          "Email",
          "WhatsApp",
          "Helpdesk / Portal",
          "In-person",
          "LMS",
          "Other"
        ]
      },
      {
        key: "ed_q8_major_challenges",
        label: "Major challenges",
        type: "checkbox",
        options: [
          "Repeated enquiries",
          "Slow responses",
          "Attendance concerns",
          "Student disengagement",
          "Support follow-up",
          "Accessibility / Language",
          "Other"
        ]
      },
      {
        key: "ed_q8_support_requests_attendance_concerns",
        label: "How are support requests, attendance concerns and follow-ups recorded?",
        type: "textarea"
      },
      {
        key: "ed_q8_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "Support enquiries per month",
            options: [
              "Under 100",
              "100–500",
              "Over 500",
              "Not sure"
            ]
          },
          {
            label: "Average first response time",
            options: [
              "Under 4 hours",
              "4–24 hours",
              "Over 24 hours",
              "Not sure"
            ]
          },
          {
            label: "Annual withdrawal / dropout rate (if tracked)",
            options: [
              "Under 2%",
              "2–5%",
              "Over 5%",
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
    key: "marketing_outreach_stakeholder_relationships",
    title: "9. Marketing, Outreach & Stakeholder Relationships",
    defaultDepartment: "Marketing / Public Relations",
    description: "Outreach, communication and stakeholder engagement.",
    questions: [
      {
        key: "ed_q9_outreach_channels",
        label: "Outreach channels",
        type: "checkbox",
        options: [
          "Website",
          "Social media",
          "Education fairs",
          "Referrals",
          "Email / WhatsApp",
          "School / Industry partnerships",
          "Other"
        ]
      },
      {
        key: "ed_q9_major_challenges",
        label: "Major challenges",
        type: "checkbox",
        options: [
          "Lead generation",
          "Enquiry conversion",
          "Campaign measurement",
          "Content preparation",
          "Parent communication",
          "Alumni engagement",
          "Other"
        ]
      },
      {
        key: "ed_q9_leads_campaigns_parent_alumni",
        label: "How are leads, campaigns, parent / alumni communications and feedback managed?",
        type: "textarea"
      },
      {
        key: "ed_q9_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "Enquiry-to-enrolment conversion",
            options: [
              "Under 10%",
              "10–30%",
              "Over 30%",
              "Not sure"
            ]
          },
          {
            label: "Staff hours per week on outreach / communications",
            options: [
              "Under 10",
              "10–30",
              "Over 30",
              "Not sure"
            ]
          },
          {
            label: "Stakeholder enquiries per month",
            options: [
              "Under 100",
              "100–500",
              "Over 500",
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
    description: "Fees, workforce and repetitive paperwork.",
    questions: [
      {
        key: "ed_q10_major_finance_challenges",
        label: "Major finance challenges",
        type: "checkbox",
        options: [
          "Fee collection",
          "Payment reconciliation",
          "Budgeting",
          "Scholarship accounting",
          "Payroll costs",
          "Financial reporting",
          "Other"
        ]
      },
      {
        key: "ed_q10_major_hr_challenges",
        label: "Major HR challenges",
        type: "checkbox",
        options: [
          "Recruitment",
          "Attendance / Leave",
          "Payroll",
          "Faculty workload",
          "Training",
          "Employee records",
          "Other"
        ]
      },
      {
        key: "ed_q10_major_administrative_challenges",
        label: "Major administrative challenges",
        type: "checkbox",
        options: [
          "Certificates",
          "Accreditation records",
          "Approvals",
          "Student records",
          "Procurement",
          "Reports",
          "Other"
        ]
      },
      {
        key: "ed_q10_repetitive_activities_consume_most",
        label: "Which repetitive activities consume the most employee time?",
        type: "textarea"
      },
      {
        key: "ed_q10_approximate_performance_indicators",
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
        key: "ed_q11_years_digital_historical_data",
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
        key: "ed_q11_historical_data_viewed_programme",
        label: "Can historical data be viewed by programme, cohort or subject?",
        type: "radio",
        options: [
          "Yes, detailed level",
          "Programme / Cohort only",
          "Institution totals only",
          "Not sure"
        ]
      },
      {
        key: "ed_q11_available_data_assets",
        label: "Available data or assets",
        type: "checkbox",
        options: [
          "Admissions / Enrolment records",
          "Learning materials",
          "Assessment / Results data",
          "Attendance / Timetables",
          "LMS activity logs",
          "Support / Feedback records",
          "Finance / HR records",
          "Other"
        ]
      },
      {
        key: "ed_q11_data_completeness_top_three",
        label: "Data completeness for top three priorities",
        type: "radio",
        options: [
          "Mostly reliable",
          "Some missing / inconsistent",
          "Mostly manual / incomplete",
          "Not sure"
        ]
      },
      {
        key: "ed_q11_institutional_data_stored_cloud",
        label: "Can institutional data be stored on the cloud?",
        type: "radio",
        options: [
          "Yes",
          "No, on-premise only",
          "Needs approval",
          "Not sure"
        ]
      },
      {
        key: "ed_q11_there_restrictions_student_data",
        label: "Are there restrictions on student data, minors’ data or licensed content?",
        type: "radio",
        options: [
          "Yes",
          "No",
          "Not sure"
        ]
      },
      {
        key: "ed_q11_preferred_approach",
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
        key: "ed_q11_indicative_first_year_budget",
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
        key: "ed_q11_expected_timeline",
        label: "Expected timeline",
        type: "radio",
        options: [
          "Immediately",
          "Within 3 months",
          "Over 3–6 months",
          "Over 6–12 months",
          "Exploring only"
        ]
      },
      {
        key: "ed_q11_concerns_about_ai_adoption",
        label: "Concerns about AI adoption",
        type: "checkbox",
        options: [
          "Cost / ROI",
          "Student privacy",
          "Accuracy / Bias",
          "Academic integrity",
          "Staff adoption",
          "Integration / Data quality",
          "Human oversight",
          "Other"
        ]
      },
      {
        key: "ed_q11_would_evaluate_approve_ai",
        label: "Who would evaluate or approve an AI initiative? (name / role)",
        type: "textarea",
        required: true
      },
      {
        key: "ed_q11_measurable_result_should_improve",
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
        key: "ed_q12_other_important_institutional_information",
        label: "Any other important institutional information or challenges?",
        type: "textarea"
      },
      {
        key: "ed_q12_open_follow_up_discovery",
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
        key: "ed_q12_filled_designation_date",
        label: "Filled by, designation & date",
        type: "text",
        helpText: "I confirm that the information provided is accurate to the best of my knowledge and may be used by A2000 to prepare the AI Enablement discovery assessment.",
        required: true
      }
    ]
  }
];
