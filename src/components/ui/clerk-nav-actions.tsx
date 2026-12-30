"use client";

import { UserButton, useUser } from "@clerk/nextjs";
import Link from "next/link";
import { withPostHog } from "@/lib/posthog";
import { useEffect, useRef } from "react";
import { buttonVariants } from "@/components/ui/button";
import { DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { clerkUserButtonAppearance } from "@/lib/clerk-appearance";
import { cn } from "@/lib/utils";

type ClerkNavActionsProps = {
  mobile?: boolean;
};

export default function ClerkNavActions({
  mobile = false,
}: ClerkNavActionsProps) {
  const { isLoaded, isSignedIn, user } = useUser();
  const previousUserId = useRef<string | null>(null);

  useEffect(() => {
    if (mobile || !isLoaded) return;

    const previousId = previousUserId.current;
    const userId = user?.id ?? null;
    if (previousId === userId) return;
    previousUserId.current = userId;

    withPostHog((posthog) => {
      if (previousId) posthog.reset();
      if (user) {
        posthog.identify(user.id, {
          email: user.primaryEmailAddress?.emailAddress,
          name: user.fullName ?? undefined,
        });
      }
    });
  }, [isLoaded, mobile, user]);

  function captureAuthStarted(event: "sign_in_started" | "sign_up_started") {
    withPostHog((posthog) => {
      posthog.capture(event, {
        surface: mobile ? "mobile_navigation" : "desktop_navigation",
      });
    });
  }

  return (
    <div
      className={
        mobile
          ? "mt-1 grid gap-1 border-t border-white/10 pt-2"
          : "flex items-center gap-2"
      }
    >
      {!isLoaded || !isSignedIn ? (
        mobile ? (
          <>
            <DropdownMenuItem asChild><Link href="/sign-in" onClick={() => captureAuthStarted("sign_in_started")}>Sign in</Link></DropdownMenuItem>
            <DropdownMenuItem asChild><Link className="bg-cyan-400 !text-slate-950 focus:bg-cyan-300 focus:!text-slate-950" href="/sign-up" onClick={() => captureAuthStarted("sign_up_started")}>Create account</Link></DropdownMenuItem>
          </>
        ) : (
          <>
            <Link className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "text-[11px]")} href="/sign-in" onClick={() => captureAuthStarted("sign_in_started")}>Sign in</Link>
            <Link className={cn(buttonVariants({ variant: "default", size: "sm" }), "text-[11px]")} href="/sign-up" onClick={() => captureAuthStarted("sign_up_started")}>Create account</Link>
          </>
        )
      ) : (
        <div className={`flex items-center ${mobile ? "min-h-[46px] justify-between px-3 text-[13px] text-slate-200" : ""}`}>
          {mobile && <span>Your account</span>}
          <UserButton appearance={clerkUserButtonAppearance} />
        </div>
      )}
    </div>
  );
}
