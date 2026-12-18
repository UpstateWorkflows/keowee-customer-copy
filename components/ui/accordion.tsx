"use client"

/*
 * Source: 21st.dev @hexui-sh/faq-1 (MCP id 31986): only its shadcn accordion primitive, on Radix. MIT.
 * Security-reviewed 2026-10-09 (scan clean).
 * Deps: @radix-ui/react-accordion@1.2.20 (radix-ui/WorkOS), lucide-react@1.50.0 (lucide-icons). Pinned exact.
 * Local changes:
 *   1. Dropped the FAQ section wrapper: it loaded an avatar from cdn.21st.dev and embedded two base64 SVG avatars,
 *      plus a support card with SaaS copy. None of it ships.
 *   2. Swapped ChevronDown for a thin Plus that turns into an x, styled like the logo's hairline rules.
 *   3. Trigger uses the display serif; removed hover underline; hairline borders follow currentColor.
 */

import * as React from "react"
import * as AccordionPrimitive from "@radix-ui/react-accordion"
import { Plus } from "lucide-react"

import { cn } from "@/lib/utils"

const Accordion = AccordionPrimitive.Root

const AccordionItem = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Item>
>(({ className, ...props }, ref) => (
  <AccordionPrimitive.Item ref={ref} className={cn("border-b border-current/20", className)} {...props} />
))
AccordionItem.displayName = "AccordionItem"

const AccordionTrigger = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Trigger>
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Header className="flex">
    <AccordionPrimitive.Trigger
      ref={ref}
      className={cn(
        "flex flex-1 items-center justify-between gap-6 py-5 text-left font-[family-name:var(--font-display)] text-xl transition-colors [&[data-state=open]>svg]:rotate-45",
        className,
      )}
      {...props}
    >
      {children}
      <Plus className="h-5 w-5 shrink-0 transition-transform duration-300" strokeWidth={1.25} aria-hidden />
    </AccordionPrimitive.Trigger>
  </AccordionPrimitive.Header>
))
AccordionTrigger.displayName = AccordionPrimitive.Trigger.displayName

const AccordionContent = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Content>
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Content
    ref={ref}
    className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down"
    {...props}
  >
    <div className={cn("pb-6 pr-10 t-body", className)}>{children}</div>
  </AccordionPrimitive.Content>
))
AccordionContent.displayName = AccordionPrimitive.Content.displayName

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }
