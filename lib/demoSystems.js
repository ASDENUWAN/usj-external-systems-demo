export const demoSystems = {
  sims: {
    code: "sims",
    name: "Student Information Management System",
    tokenEnvironmentKey: "SIMS_API_KEY",

    users: [
      {
        external_user_id: "SIMS-001",
        username: "demo_student",
        student_id: "STU1001",
        employee_id: null,
        display_name: "Demo Student",
        active: true,
        role: "member",
      },
      {
        external_user_id: "SIMS-002",
        username: "demo_sims_head",
        student_id: null,
        employee_id: "EMP1001",
        display_name: "Demo SIMS System Head",
        active: true,
        role: "system_head",
      },
      {
        external_user_id: "SIMS-003",
        username: "demo_inactive_student",
        student_id: "STU1002",
        employee_id: null,
        display_name: "Inactive Demo Student",
        active: false,
        role: "member",
      },
    ],
  },

  hrms: {
    code: "hrms",
    name: "Human Resource Management System",
    tokenEnvironmentKey: "HRMS_API_KEY",

    users: [
      {
        external_user_id: "HRMS-001",
        username: "demo_hr_employee",
        student_id: null,
        employee_id: "EMP2001",
        display_name: "Demo HR Employee",
        active: true,
        role: "member",
      },
      {
        external_user_id: "HRMS-002",
        username: "demo_hr_head",
        student_id: null,
        employee_id: "EMP2002",
        display_name: "Demo HR System Head",
        active: true,
        role: "system_head",
      },
      {
        external_user_id: "HRMS-003",
        username: "demo_shared_user",
        student_id: null,
        employee_id: "EMP3001",
        display_name: "Demo Shared Employee",
        active: true,
        role: "member",
      },
    ],
  },

  library: {
    code: "library",
    name: "Library Management System",
    tokenEnvironmentKey: "LIBRARY_API_KEY",

    users: [
      {
        external_user_id: "LIB-001",
        username: "demo_library_head",
        student_id: null,
        employee_id: "EMP4001",
        display_name: "Demo Library System Head",
        active: true,
        role: "system_head",
      },
      {
        external_user_id: "LIB-002",
        username: "demo_shared_user",
        student_id: null,
        employee_id: "EMP3001",
        display_name: "Demo Shared Employee",
        active: true,
        role: "member",
      },
      {
        external_user_id: "LIB-003",
        username: "demo_library_student",
        student_id: "STU2001",
        employee_id: null,
        display_name: "Demo Library Student",
        active: true,
        role: "member",
      },
    ],
  },
};
