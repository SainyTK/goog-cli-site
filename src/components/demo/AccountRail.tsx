import { Check, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import {
  ACTIVE_ACCOUNT,
  DEMO_ACCOUNT_ORDER,
  DEMO_ACCOUNTS,
  PROBE_REASON_LABELS,
} from "@/constants";
import { cn } from "@/lib/utils";
import type { AccountProbe } from "@/types";

const ATTEMPT_STAGGER_S = 0.45;

type AccountRailProps = {
  probe: AccountProbe | null;
  probeKey: string;
};

export function AccountRail({ probe, probeKey }: AccountRailProps) {
  return (
    <div className="grid grid-cols-3 gap-2" key={probeKey}>
      {DEMO_ACCOUNT_ORDER.map((accountId) => {
        const account = DEMO_ACCOUNTS[accountId];
        const attemptIndex =
          probe?.attempts.findIndex(
            (attempt) => attempt.account === accountId,
          ) ?? -1;
        const attempt =
          attemptIndex >= 0 ? probe?.attempts[attemptIndex] : undefined;
        const delay = attemptIndex * ATTEMPT_STAGGER_S;
        return (
          <motion.div
            key={accountId}
            initial={false}
            animate={{
              opacity: probe && !attempt ? 0.5 : 1,
              scale: attempt?.granted ? 1.03 : 1,
            }}
            transition={{
              delay: attempt ? delay : 0,
              type: "spring",
              stiffness: 300,
              damping: 20,
            }}
            className={cn(
              "relative min-w-0 rounded-xl border bg-white/90 px-2.5 py-2 shadow-clay-sm backdrop-blur",
              attempt?.granted ? "border-transparent" : "border-white",
            )}
            style={
              attempt?.granted
                ? {
                    boxShadow: `0 0 0 2px ${account.color}, 0 10px 24px -12px ${account.color}`,
                  }
                : undefined
            }
          >
            <div className="flex items-center gap-1.5">
              <span
                className="size-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: account.color }}
              />
              <span className="font-bold text-[11px] text-slate-800">
                {account.label}
              </span>
              {accountId === ACTIVE_ACCOUNT && (
                <span className="ml-auto rounded-full bg-slate-100 px-1.5 font-semibold text-[9px] text-slate-500">
                  active
                </span>
              )}
            </div>
            <div className="mt-0.5 truncate text-[10px] text-slate-500">
              {account.email}
            </div>
            <AnimatePresence>
              {attempt && (
                <motion.div
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay }}
                  className={cn(
                    "mt-1.5 flex items-center gap-1 font-bold text-[10px]",
                    attempt.granted ? "text-[#188038]" : "text-[#d93025]",
                  )}
                >
                  {attempt.granted ? (
                    <Check className="size-3" />
                  ) : (
                    <X className="size-3" />
                  )}
                  {PROBE_REASON_LABELS[attempt.reason]}
                  <span className="hidden font-semibold text-slate-500 sm:inline">
                    {attempt.granted ? "opened" : "no access"}
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </div>
  );
}
