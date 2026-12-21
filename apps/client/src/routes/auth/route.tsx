import { createFileRoute, redirect, Outlet } from "@tanstack/react-router"

export const Route = createFileRoute("/auth")({
  component: AuthLayout,
  // Redirect /auth to sign-in
  beforeLoad: ({ location: { pathname } }): void => {
    if (pathname === "/auth") throw redirect({ to: "/auth/sign-in" })
  },
})

function AuthLayout() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <Outlet />
    </div>
  )
}
