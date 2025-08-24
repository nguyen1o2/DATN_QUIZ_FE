const Constant = {
  fixToken:
    "eyJhbGciOiJIUzUxMiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2MDUzNjYxMzljYzZhMzYzZmM3OGZjMjYiLCJpYXQiOjE2MTcyOTU1NzgsImV4cCI6MTYxNzI5OTE3OH0.alVEeA72tJy09e1m2Y38vs5biKYN-6oGIHcgDrim9iJAFnzzpuSXrQjHmZfM_1y9Qt2RQSRkSHP3WOTgsJkTFQ",
  prefix: "STTeam_",
  suffixEmail: "@gmail.com",
  listSemester: [1, 2, 3],
  errorMessage: "Đã có lỗi xảy ra!",
  // Router quyền
  router: {
    admin: {
      path: "/",
      name: "admin"
    },
    adminRole: {
      name: "admin-role",
      path: "roles"
    },
    adminDepartment: {
      name: "admin-department",
      path: "department"
    },
    adminLogin: {
      name: "admin-login",
      path: "login"
    },
    adminSubject: {
      name: "admin-subject",
      path: "subject"
    },
    adminStudent: {
      name: "admin-student",
      path: "student"
    },
    adminQuestion: {
      name: "admin-question",
      path: "question"
    },
    adminStructure: {
      name: "admin-structure",
      path: "structure"
    },
    adminAccount: {
      name: "admin-account",
      path: "account"
    },
    adminSession: {
      name: "admin-session",
      path: "session"
    },
    adminExam: {
      name: "admin-exam",
      path: "exam"
    },
    studentLogin: {
      name: "student-login",
      path: "/"
    },
    studentDoing: {
      name: "student-doing",
      path: "doing"
    }
  },
  ROLES: {
    ANONYMOUS: "ANONYMOUS",
    VIEW_STATISTIC: "VIEW_STATISTIC",

    VIEW_ROLE: "VIEW_ROLE",
    VIEW_ALL_ROLE: "VIEW_ALL_ROLE",
    EDIT_ROLE: "EDIT_ROLE",
    DEL_ROLE: "DEL_ROLE",

    VIEW_ACCOUNT: "VIEW_ACCOUNT",
    VIEW_ALL_ACCOUNT: "VIEW_ALL_ACCOUNT",
    EDIT_ACCOUNT: "EDIT_ACCOUNT",
    DEL_ACCOUNT: "DEL_ACCOUNT",
    ACTIVE_ACCOUNT: "ACTIVE_ACCOUNT",
    CHANGE_ACCOUNT_PASSWORD: "CHANGE_ACCOUNT_PASSWORD",

    VIEW_DEPARTMENT: "VIEW_DEPARTMENT",
    VIEW_ALL_DEPARTMENT: "VIEW_ALL_DEPARTMENT",
    EDIT_DEPARTMENT: "EDIT_DEPARTMENT",
    DEL_DEPARTMENT: "DEL_DEPARTMENT",

    VIEW_SUBJECT: "VIEW_SUBJECT",
    VIEW_ALL_SUBJECT: "VIEW_ALL_SUBJECT",
    EDIT_SUBJECT: "EDIT_SUBJECT",
    DEL_SUBJECT: "DEL_SUBJECT",

    VIEW_QUESTION: "VIEW_QUESTION",
    VIEW_ALL_QUESTION: "VIEW_ALL_QUESTION",
    EDIT_QUESTION: "EDIT_QUESTION",
    DEL_QUESTION: "DEL_QUESTION",
    APPROVE_QUESTION: "APPROVE_QUESTION",

    VIEW_STRUCTURE: "VIEW_STRUCTURE",
    VIEW_ALL_STRUCTURE: "VIEW_ALL_STRUCTURE",
    EDIT_STRUCTURE: "EDIT_STRUCTURE",
    DEL_STRUCTURE: "DEL_STRUCTURE",
    APPROVE_STRUCTURE: "APPROVE_STRUCTURE",

    VIEW_EXAM: "VIEW_EXAM",
    VIEW_ALL_EXAM: "VIEW_ALL_EXAM",
    EDIT_EXAM: "EDIT_EXAM",
    DEL_EXAM: "DEL_EXAM",

    VIEW_SESSION: "VIEW_SESSION",
    VIEW_ALL_SESSION: "VIEW_ALL_SESSION",
    MANAGE_SESSION: "MANAGE_SESSION",
    EDIT_SESSION: "EDIT_SESSION",
    DEL_SESSION: "DEL_SESSION",

    VIEW_STUDENT: "VIEW_STUDENT",
    VIEW_ALL_STUDENT: "VIEW_ALL_STUDENT",
    EDIT_STUDENT: "EDIT_STUDENT",
    REGIST_FINGER: "REGIST_FINGER",
    DEL_STUDENT: "DEL_STUDENT",

    SYSTEM_CONFIG: "SYSTEM_CONFIG"
  },
  // Số tiết học
  creditSubject: [1, 2, 3, 4, 5, 6, 9],
  eventEmitSocket: {
    joinRoom: "room.join",
    startSession: "teacher.start.session",
    endSession: "teacher.end.session"
  },
  eventOnSocket: {
    joinRoom: "room.join.accept",
    joinRoomStudent: "room.join.student.accept",
    disconnectRoomStudent: "room.student.disconnect",
    teacherConfirmStartSession: "teacher.start.session.confirm",
    teacherEndSession: "teacher.end.session.confirm"
  }
};

export default Constant;
