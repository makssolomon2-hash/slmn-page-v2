"use client";

import { Show, UserButton, useUser } from "@clerk/nextjs";
import Link from "next/link";
import posthog from "posthog-js";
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
  const { isLoaded, user } = useUser();
  const previousUserId = useRef<string | null>(null);
  const isPostHogConfigured = Boolean(
    process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN &&
      process.env.NEXT_PUBLIC_POSTHOG_HOST,
  );

  useEffect(() => {
    if (mobile || !isPostHogConfigured || !isLoaded) return;

    if (user) {
      if (previousUserId.current === user.id) return;

      if (previousUserId.current) {
        posthog.reset();
      }

      posthog.identify(user.id, {
        email: user.primaryEmailAddress?.emailAddress,
        name: user.fullName ?? undefined,
      });
      previousUserId.current = user.id;
      return;
    }

    if (previousUserId.current) {
      posthog.reset();
      previousUserId.current = null;
    }
  }, [isLoaded, isPostHogConfigured, mobile, user]);

  function captureAuthStarted(event: "sign_in_started" | "sign_up_started") {
    if (!isPostHogConfigured) return;

    posthog.capture(event, {
      surface: mobile ? "mobile_navigation" : "desktop_navigation",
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
      <Show when="signed-out">
        {mobile ? (
          <>
            <DropdownMenuItem asChild><Link href="/sign-in" onClick={() => captureAuthStarted("sign_in_started")}>Sign in</Link></DropdownMenuItem>
            <DropdownMenuItem asChild><Link className="bg-cyan-400 !text-slate-950 focus:bg-cyan-300 focus:!text-slate-950" href="/sign-up" onClick={() => captureAuthStarted("sign_up_started")}>Create account</Link></DropdownMenuItem>
          </>
        ) : (
          <>
            <Link className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "text-[11px]")} href="/sign-in" onClick={() => captureAuthStarted("sign_in_started")}>Sign in</Link>
            <Link className={cn(buttonVariants({ variant: "default", size: "sm" }), "text-[11px]")} href="/sign-up" onClick={() => captureAuthStarted("sign_up_started")}>Create account</Link>
          </>
        )}
      </Show>
      <Show when="signed-in">
        <div className={`flex items-center ${mobile ? "min-h-[46px] justify-between px-3 text-[13px] text-slate-200" : ""}`}>
          {mobile && <span>Your account</span>}
          <UserButton appearance={clerkUserButtonAppearance} />
        </div>
      </Show>
    </div>
  );
}
