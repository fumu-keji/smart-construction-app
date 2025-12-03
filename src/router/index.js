import { createRouter, createWebHashHistory } from "vue-router";
// 引入模块路由

const routes = [
  {
    path: "/",
    component: () => import("@/components/singleComponent/AppSkeleton.vue"),
    redirect: { name: "ProgressManagement" },
    children: [
      {
        path: "ProgressManagement",
        name: "ProgressManagement",
        meta: { activeMenuIndex: "ProgressManagement"},
        component: () => import("@/views/business/ProgressManagement/ProgressManagement.vue"),
      },
      {
        path: "QualityMonitoring",
        name: "QualityMonitoring",
        meta: { activeMenuIndex: "QualityMonitoring"},
        component: () => import("@/views/business/QualityMonitoring/QualityMonitoring.vue"),
      },
      {
        path: "SafetyManagement",
        name: "SafetyManagement",
        meta: { activeMenuIndex: "SafetyManagement"},
        component: () => import("@/views/business/SafetyManagement/SafetyManagement.vue"),
      },
      {
        path: "CostManagement",
        name: "CostManagement",
        meta: { activeMenuIndex: "CostManagement"},
        component: () => import("@/views/business/CostManagement/CostManagement.vue"),
      },

    ],
  },

];
export const router = createRouter({
    history: createWebHashHistory(),
    routes: routes
});
