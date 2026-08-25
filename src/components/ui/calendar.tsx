"use client"

import * as React from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { DayPicker } from "react-day-picker"

import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"

export type CalendarProps = React.ComponentProps<typeof DayPicker>

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  ...props
}: CalendarProps) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn("p-4 border-2 border-black rounded-2xl bg-white shadow-[4px_4px_0px_0px_#000000]", className)}
      classNames={{
        months: "flex flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0",
        month: "space-y-4",
        caption: "flex justify-center pt-1 relative items-center",
        caption_label: "text-sm font-bold text-black",
        nav: "space-x-1 flex items-center",
        nav_button: cn(
          buttonVariants({ variant: "outline" }),
          "h-7 w-7 bg-white p-0 border-2 border-black shadow-[2px_2px_0px_0px_#000000] hover:bg-[#F5F3FF]"
        ),
        nav_button_previous: "absolute left-1",
        nav_button_next: "absolute right-1",
        table: "w-full border-collapse space-y-1",
        head_row: "flex",
        head_cell:
          "text-black rounded-md w-9 font-bold text-[0.8rem]",
        row: "flex w-full mt-2",
        cell: "h-9 w-9 text-center text-sm p-0 relative [&:has([aria-selected].day-range-end)]:rounded-r-md [&:has([aria-selected].day-outside)]:bg-accent/50 [&:has([aria-selected])]:bg-accent first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md focus-within:relative focus-within:z-20",
        day: cn(
          buttonVariants({ variant: "ghost" }),
          "h-9 w-9 p-0 font-bold aria-selected:opacity-100 border border-transparent hover:border-black rounded-lg"
        ),
        day_range_end: "day-range-end",
        day_selected:
          "bg-[#06B6D4] text-black border-2 border-black shadow-[2px_2px_0px_0px_#000000] hover:bg-[#22d3ee]",
        day_today: "bg-[#10B981] text-white border-2 border-black font-bold",
        day_outside:
          "day-outside text-gray-400 aria-selected:bg-accent/50 aria-selected:text-muted-foreground",
        day_disabled: "text-gray-300 opacity-50",
        day_range_middle:
          "aria-selected:bg-accent aria-selected:text-accent-foreground",
        day_hidden: "invisible",
        ...classNames,
      }}
      components={{
        Chevron: ({ orientation, className }: { orientation?: string; className?: string }) => 
          orientation === "left" ? (
            <ChevronLeft className={cn("h-4 w-4 stroke-[3]", className)} />
          ) : (
            <ChevronRight className={cn("h-4 w-4 stroke-[3]", className)} />
          ),
      }}
      {...props}
    />
  )
}
Calendar.displayName = "Calendar"

export { Calendar }
