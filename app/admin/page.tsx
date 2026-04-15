"use client";

import dynamic from "next/dynamic";
import { signOut, useSession } from "next-auth/react";
import AdminLoginForm from "./AdminLoginForm";
import { getAuthRedirectUrl } from "@/lib/auth-redirect-url";

const AdminPanelClient = dynamic(
  () => import("./AdminPanelClient").then((m) => ({ default: m.AdminPanelClient })),
  {
    loading: () => (
      <div className="flex min-h-screen items-center justify-center bg-transparent text-foreground">
        <div className="text-sm text-subtext">Loading admin…</div>
      </div>
    ),
    ssr: false,
  },
);

export default function AdminPage() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-transparent text-foreground">
        <div className="text-sm text-subtext">Loading…</div>
      </div>
    );
  }

  if (status !== "authenticated" || !session?.user?.id || session.user.status !== "admin") {
    return <AdminLoginForm />;
  }

  if (!session.user.adminFullAccess && (session.user.adminAllowedSections?.length ?? 0) === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-transparent p-6">
        <div className="ui-card w-full max-w-md rounded-3xl p-8 text-center">
          <div className="flex justify-center">
            <img
              src="/earn-while-sleeping-logo.png"
              alt="Earn While Sleeping"
              className="h-12 w-auto max-w-[min(100%,240px)] object-contain"
            />
          </div>
          <div className="mt-4 text-lg font-semibold text-foreground">No admin panel access</div>
          <p className="mt-2 text-sm text-subtext">
            This account has no sections assigned. Ask a super admin to set a role for you.
          </p>
          <button
            type="button"
            onClick={() => signOut({ callbackUrl: getAuthRedirectUrl("/") })}
            className="mt-6 w-full rounded-full bg-primary py-3 text-sm font-medium text-on-primary shadow-[0_1px_3px_rgba(252,72,28,0.08)] ring-1 ring-primary/30 transition hover:bg-primary-hover"
          >
            Logout
          </button>
        </div>
      </div>
    );
  }

  return <AdminPanelClient />;
}
