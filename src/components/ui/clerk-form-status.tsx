import { ClerkFailed, ClerkLoading } from "@clerk/nextjs";

type ClerkFormStatusProps = {
  form: "sign-in" | "sign-up";
};

export default function ClerkFormStatus({ form }: ClerkFormStatusProps) {
  return (
    <>
      <ClerkLoading>
        <p className="relative z-[1] grid min-h-[300px] place-items-center text-[13px] text-slate-300" role="status">
          Loading {form} form...
        </p>
      </ClerkLoading>
      <ClerkFailed>
        <div className="relative z-[1] max-w-[420px] rounded-xl border border-white/10 bg-[#090d0f] p-6 text-center text-sm leading-6 text-slate-300" role="alert">
          The {form} form could not be loaded. Please check your connection and refresh the page, or try again later.
        </div>
      </ClerkFailed>
    </>
  );
}
