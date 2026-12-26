import { cn } from "~/lib/utils";

function MemberDot({ member, className }) {
  return (
    <span
      aria-hidden="true"
      className={cn("flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-bold", member.color, className)}
    >
      {member.name[0]}
    </span>
  );
}

export default MemberDot;
