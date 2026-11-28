import { AnimatePresence, motion } from "motion/react";
import { DEMO_ACCOUNTS } from "@/constants";
import type { AccountId } from "@/types";

type AccountAvatarProps = {
  account: AccountId;
};

export function AccountAvatar({ account }: AccountAvatarProps) {
  const details = DEMO_ACCOUNTS[account];
  return (
    <div className="flex min-w-0 items-center gap-2">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={account}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.25 }}
          className="hidden truncate font-medium text-[11px] text-slate-500 sm:inline"
        >
          {details.email}
        </motion.span>
      </AnimatePresence>
      <motion.span
        key={`avatar-${account}`}
        initial={{ scale: 0.6, rotate: -20 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 380, damping: 18 }}
        className="flex size-7 shrink-0 items-center justify-center rounded-full font-bold text-white text-xs ring-2 ring-white"
        style={{
          backgroundColor: details.color,
          boxShadow: `0 0 0 4px ${details.color}33`,
        }}
        aria-label={details.email}
      >
        A
      </motion.span>
    </div>
  );
}
