"use client"

import {
  CircleCheckIcon,
  InfoIcon,
  Loader2Icon,
  OctagonXIcon,
  TriangleAlertIcon,
} from "lucide-react"
import { useTheme } from "next-themes"
import { Toaster as Sonner, type ToasterProps } from "sonner"

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = "system" } = useTheme()

  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      className="toaster group"
      icons={{
        success: <CircleCheckIcon className="size-4" />,
        info: <InfoIcon className="size-4" />,
        warning: <TriangleAlertIcon className="size-4" />,
        error: <OctagonXIcon className="size-4" />,
        loading: <Loader2Icon className="size-4 animate-spin" />,
      }}
      style={
        {
          "--normal-bg": "var(--popover)",
          "--normal-text": "var(--popover-foreground)",
          "--normal-border": "var(--border)",
          "--border-radius": "var(--radius)",
        } as React.CSSProperties
      }
      toastOptions={{
        classNames: {
          toast:
            "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
          description: "group-[.toast]:text-muted-foreground",
          actionButton:
            "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
          cancelButton:
            "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground",
          success:
            "!bg-success-50 !border-success-200 !text-success-900 dark:!bg-success-950 dark:!border-success-800 dark:!text-success-50",
          error:
            "!bg-error-50 !border-error-200 !text-error-900 dark:!bg-error-950 dark:!border-error-800 dark:!text-error-50",
          warning:
            "!bg-warning-50 !border-warning-200 !text-warning-900 dark:!bg-warning-950 dark:!border-warning-800 dark:!text-warning-50",
          info:
            "!bg-info-50 !border-info-200 !text-info-900 dark:!bg-info-950 dark:!border-info-800 dark:!text-info-50",
        },
      }}
      {...props}
    />
  )
}

export { Toaster }
