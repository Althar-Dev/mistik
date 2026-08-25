import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-full border-2 border-black px-3 py-0.5 text-xs font-bold text-black shadow-[2px_2px_0px_0px_#000000] transition-transform hover:-translate-y-0.5 focus:outline-none",
  {
    variants: {
      variant: {
        default: "bg-[#06B6D4] text-black",
        secondary: "bg-[#8B5CF6] text-white",
        accent: "bg-[#10B981] text-white",
        destructive: "bg-[#7C3AED] text-white",
        outline: "bg-white text-black",
        coral: "bg-[#7C3AED] text-white",
        yellow: "bg-[#06B6D4] text-black",
        mint: "bg-[#10B981] text-white",
        purple: "bg-[#8B5CF6] text-white",
        pink: "bg-[#EC4899] text-white",
        success: "bg-[#10B981] text-white",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }
