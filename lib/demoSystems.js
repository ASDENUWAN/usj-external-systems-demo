const createEmployee = (systemCode, externalId, number, role = "member") => ({
  external_user_id: `${systemCode}-${externalId}`,
  username: `emp${number}`,
  student_id: null,
  employee_id: `EMP${5000 + number}`,
  display_name: `Employee ${number}`,
  active: true,
  role,
});

const createStudent = (systemCode, externalId, number, role = "member") => ({
  external_user_id: `${systemCode}-${externalId}`,
  username: `std${number}`,
  student_id: `STU${5000 + number}`,
  employee_id: null,
  display_name: `Student ${number}`,
  active: true,
  role,
});

export const demoSystems = {
  sims: {
    code: "sims",
    name: "Student Information Management System",
    tokenEnvironmentKey: "SIMS_API_KEY",

    users: [
      // System head
      createEmployee("SIMS", "001", 1, "system_head"),

      // All student members
      createStudent("SIMS", "002", 1),
      createStudent("SIMS", "003", 2),
      createStudent("SIMS", "004", 3),
      createStudent("SIMS", "005", 4),
      createStudent("SIMS", "006", 5),
      createStudent("SIMS", "007", 6),
      createStudent("SIMS", "008", 7),
      createStudent("SIMS", "009", 8),
      createStudent("SIMS", "010", 9),
      createStudent("SIMS", "011", 10),
    ],
  },

  hrms: {
    code: "hrms",
    name: "Human Resource Management System",
    tokenEnvironmentKey: "HRMS_API_KEY",

    users: [
      // All employee members
      createEmployee("HRMS", "001", 1),
      createEmployee("HRMS", "002", 2, "system_head"),
      createEmployee("HRMS", "003", 3),
      createEmployee("HRMS", "004", 4),
      createEmployee("HRMS", "005", 5),
      createEmployee("HRMS", "006", 6),
      createEmployee("HRMS", "007", 7),
      createEmployee("HRMS", "008", 8),
      createEmployee("HRMS", "009", 9),
      createEmployee("HRMS", "010", 10),
    ],
  },

  library: {
    code: "library",
    name: "Library Management System",
    tokenEnvironmentKey: "LIBRARY_API_KEY",

    users: [
      // System head
      createEmployee("LIB", "001", 3, "system_head"),

      // Employee members
      createEmployee("LIB", "002", 4),
      createEmployee("LIB", "003", 5),

      // Student members
      createStudent("LIB", "004", 1),
      createStudent("LIB", "005", 2),
      createStudent("LIB", "006", 3),
      createStudent("LIB", "007", 4),
      createStudent("LIB", "008", 5),
    ],
  },
};
