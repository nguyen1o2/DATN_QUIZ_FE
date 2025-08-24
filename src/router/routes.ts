import Constant from 'src/common/constant/Constant';
import { RouteConfig } from 'vue-router'

const routes: RouteConfig[] = [
  {
    path: "/admin",
    component: () => import("src/layouts/MainLayout/MainLayout.vue"),
    children: [
      {
        name: Constant.router.admin.name,
        path: Constant.router.admin.path,
        component: () => import("pages/DashBoard.vue")
      },
      {
        name: Constant.router.adminRole.name,
        path: Constant.router.adminRole.path,
        component: () => import("pages/teacher/Role.vue")
      },
      {
        name: Constant.router.adminDepartment.name,
        path: Constant.router.adminDepartment.path,
        component: () => import("pages/teacher/Department.vue")
      },
      {
        name: Constant.router.adminSubject.name,
        path: Constant.router.adminSubject.path,
        component: () => import("pages/teacher/Subject.vue")
      },
      {
        name: Constant.router.adminStudent.name,
        path: Constant.router.adminStudent.path,
        component: () => import("pages/teacher/Student.vue")
      },
      {
        name: Constant.router.adminQuestion.name,
        path: Constant.router.adminQuestion.path,
        component: () => import("pages/teacher/Question.vue")
      },
      {
        name: Constant.router.adminStructure.name,
        path: Constant.router.adminStructure.path,
        component: () => import("pages/teacher/Structure.vue")
      },
      {
        name: Constant.router.adminExam.name,
        path: Constant.router.adminExam.path,
        component: () => import("pages/teacher/Exam.vue")
      },
      {
        name: Constant.router.adminSession.name,
        path: Constant.router.adminSession.path,
        component: () => import("pages/teacher/Session.vue")
      },
      {
        name: Constant.router.adminSession.name,
        path: Constant.router.adminSession.path,
        component: () => import("pages/teacher/Session.vue")
      },
      {
        name: Constant.router.adminAccount.name,
        path: Constant.router.adminAccount.path,
        component: () => import("pages/teacher/Account.vue")
      }
    ]
  },
  {
    path: "/admin",
    component: () => import("src/layouts/BlankLayout/BlankLayout.vue"),
    children: [
      {
        name: Constant.router.adminLogin.name,
        path: Constant.router.adminLogin.path,
        component: () => import("pages/teacher/Login.vue")
      }
    ]
  },
  {
    path: "/",
    component: () => import("src/layouts/BlankLayout/BlankLayout.vue"),
    children: [
      {
        name: Constant.router.studentLogin.name,
        path: Constant.router.studentLogin.path,
        component: () => import("pages/student/Login.vue")
      },
      {
        name: Constant.router.studentDoing.name,
        path: Constant.router.studentDoing.path,
        component: () => import("pages/student/Doing.vue")
      }
    ]
  },
  {
    path: "/student",
    component: () => import("src/layouts/BlankLayout/BlankLayout.vue"),
    children: [
      {
        name: Constant.router.studentDoing.name,
        path: Constant.router.studentDoing.path,
        component: () => import("pages/student/Doing.vue")
      }
    ]
  },
  {
    path: "*",
    component: () => import("pages/Error404.vue")
  }
];

export default routes
