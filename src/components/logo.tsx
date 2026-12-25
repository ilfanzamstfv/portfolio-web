import { cn } from "@/lib/utils";

// Inline so the letters follow the theme while the square stays yellow. `small` has heavier strokes for tiny sizes.
export function Logo({
  small,
  className,
}: {
  small?: boolean;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 256 256"
      aria-hidden
      className={cn("text-[#17171F] dark:text-ink", className)}
    >
      <path
        fill="currentColor"
        d={
          small
            ? "M28 36H76V220H28ZM100 36H228V84H148V108H184V152H148V220H100Z"
            : "M36 48H76V208H36ZM100 48H220V88H140V110H184V146H140V208H100Z"
        }
      />
      <path
        fill="#FFD94A"
        stroke="currentColor"
        strokeWidth="8"
        d={small ? "M176 174H224V216H176Z" : "M164 168H216V204H164Z"}
      />
    </svg>
  );
}
