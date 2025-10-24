"use client"

import * as React from "react"
import { cn } from "./utils" // or just use a basic joiner

const Command = ({ className, ...props }) => (
  <div className={cn("flex flex-col space-y-1", className)} {...props} />
)

const CommandInput = ({ className, ...props }) => (
  <input
    className={cn("px-3 py-2 border rounded-md w-full text-sm", className)}
    {...props}
  />
)

const CommandItem = ({ className, ...props }) => (
  <div className={cn("cursor-pointer px-3 py-2 hover:bg-gray-100", className)} {...props} />
)

const CommandGroup = ({ className, ...props }) => (
  <div className={cn("pt-2 border-t", className)} {...props} />
)

const CommandEmpty = ({ className, ...props }) => (
  <div className={cn("text-center text-sm text-gray-400", className)} {...props} />
)

export {
  Command,
  CommandInput,
  CommandItem,
  CommandGroup,
  CommandEmpty
}
