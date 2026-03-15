import {
  Navigate,
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import Layout from "./components/Layout";
import { useInternetIdentity } from "./hooks/useInternetIdentity";
import Analytics from "./pages/Analytics";
import Counseling from "./pages/Counseling";
import Dashboard from "./pages/Dashboard";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Prediction from "./pages/Prediction";
import Settings from "./pages/Settings";
import Students from "./pages/Students";
import Training from "./pages/Training";

function ProtectedLayout() {
  const { identity, isInitializing } = useInternetIdentity();
  if (isInitializing)
    return (
      <div className="flex items-center justify-center h-screen bg-gray-950 text-white text-sm">
        Loading...
      </div>
    );
  if (!identity) return <Navigate to="/login" />;
  return (
    <Layout>
      <Outlet />
    </Layout>
  );
}

const rootRoute = createRootRoute();
const landingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: Landing,
});
const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/login",
  component: Login,
});
const protectedRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: "protected",
  component: ProtectedLayout,
});
const dashboardRoute = createRoute({
  getParentRoute: () => protectedRoute,
  path: "/dashboard",
  component: Dashboard,
});
const studentsRoute = createRoute({
  getParentRoute: () => protectedRoute,
  path: "/students",
  component: Students,
});
const predictionRoute = createRoute({
  getParentRoute: () => protectedRoute,
  path: "/prediction",
  component: Prediction,
});
const counselingRoute = createRoute({
  getParentRoute: () => protectedRoute,
  path: "/counseling",
  component: Counseling,
});
const analyticsRoute = createRoute({
  getParentRoute: () => protectedRoute,
  path: "/analytics",
  component: Analytics,
});
const trainingRoute = createRoute({
  getParentRoute: () => protectedRoute,
  path: "/training",
  component: Training,
});
const settingsRoute = createRoute({
  getParentRoute: () => protectedRoute,
  path: "/settings",
  component: Settings,
});

const routeTree = rootRoute.addChildren([
  landingRoute,
  loginRoute,
  protectedRoute.addChildren([
    dashboardRoute,
    studentsRoute,
    predictionRoute,
    counselingRoute,
    analyticsRoute,
    trainingRoute,
    settingsRoute,
  ]),
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
