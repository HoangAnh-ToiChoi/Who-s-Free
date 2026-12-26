import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes, Navigate } from "react-router";
import { GuestOnly, RequireAuth, RequireLeadRole } from "~/components/AuthRouteGuard";

const DefaultLayout = lazy(() => import("~/layouts/DefaultLayout"));
const AuthLayout = lazy(() => import("~/layouts/AuthLayout"));

const Landing = lazy(() => import("~/pages/Landing"));
const Home = lazy(() => import("~/pages/Home"));
const Group = lazy(() => import("~/pages/Group"));
const MemberMatrix = lazy(() => import("~/pages/MemberMatrix"));
const LeadMatrix = lazy(() => import("~/pages/LeadMatrix"));
const Placeholder = lazy(() => import("~/pages/Placeholder"));
const Login = lazy(() => import("~/pages/Auth/Login"));
const Register = lazy(() => import("~/pages/Auth/Register"));
const ForgotPassword = lazy(() => import("~/pages/Auth/ForgotPassword"));
const ResetPassword = lazy(() => import("~/pages/Auth/ResetPassword"));
const VerifyEmail = lazy(() => import("~/pages/Auth/VerifyEmail"));
const Terms = lazy(() => import("~/pages/Legal/Terms"));
const Privacy = lazy(() => import("~/pages/Legal/Privacy"));
const AuthCallback = lazy(() => import("~/pages/Auth/AuthCallback"));
const Invite = lazy(() => import("~/pages/Invite"));
const Join = lazy(() => import("~/pages/Join"));

function RouteLoading() {
  return (
    <div
      className="flex min-h-screen items-center justify-center"
      role="status"
      aria-label="Loading page"
    >
      <span className="size-8 animate-spin rounded-full border-4 border-slate-200 border-t-indigo-600" />
    </div>
  );
}

function AppRoutes() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Suspense fallback={<RouteLoading />}>
        <Routes>
          {/* Public Invitation Acceptance Flow */}
          <Route path="/invite/:token" element={<Invite />} />
          {/* Public Group Join Link Flow */}
          <Route path="/join/:token" element={<Join />} />

          {/* Điều khoản dịch vụ / Chính sách bảo mật — ai cũng xem được, kể cả đã đăng nhập */}
          <Route element={<AuthLayout wide />}>
            <Route path="/terms" element={<Terms />} />
            <Route path="/privacy" element={<Privacy />} />
          </Route>

          {/* Auth Flow Routes — Giao diện Layout riêng biệt */}
          <Route element={<GuestOnly />}>
            <Route element={<AuthLayout />}>
              <Route path="/auth/login" element={<Login />} />
              <Route path="/auth/register" element={<Register />} />
              <Route path="/auth/forgot-password" element={<ForgotPassword />} />
              <Route path="/auth/reset-password" element={<ResetPassword />} />
              <Route path="/auth/verify-email" element={<VerifyEmail />} />
              <Route path="/auth/callback" element={<AuthCallback />} />
            </Route>
          </Route>

          {/* Shortcuts tiện lợi */}
          <Route
            path="/login"
            element={<Navigate to="/auth/login" replace />}
          />
          <Route
            path="/register"
            element={<Navigate to="/auth/register" replace />}
          />

          {/* Main Workspace Layout */}
          <Route element={<RequireAuth landing={<Landing />} />}>
            <Route element={<DefaultLayout />}>
              {/* Khách mở "/" thấy Landing (xem RequireAuth), đã đăng nhập thấy Home */}
              <Route index element={<Home />} />
              <Route path="/home" element={<Home />} />
              {/* Legacy /groups redirects to / (Home) */}
              <Route path="/groups" element={<Navigate to="/" replace />} />
              {/* Specific Group Workspace */}
              <Route path="/groups/:groupId" element={<Group />} />
              {/* More pages */}
              <Route
                path="/overview"
                element={<Placeholder pageName="Overview" />}
              />
              {/* Matrix pages — Gắn dưới /groups/:groupId để Topbar luôn biết group hiện tại */}
              <Route path="/groups/:groupId/matrix/:sessionSlug" element={<MemberMatrix />} />
              <Route path="/groups/:groupId/matrix" element={<MemberMatrix />} />
              <Route element={<RequireLeadRole />}>
                <Route path="/groups/:groupId/lead-matrix/:sessionSlug" element={<LeadMatrix />} />
                <Route path="/groups/:groupId/lead-matrix" element={<LeadMatrix />} />
              </Route>
              <Route
                path="/settings"
                element={<Placeholder pageName="Settings" />}
              />
              {/* Fallback route */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default AppRoutes;
