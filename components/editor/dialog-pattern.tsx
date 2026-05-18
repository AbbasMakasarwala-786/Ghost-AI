"use client"

import React from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"

interface DialogPatternProps {
  open?: boolean
  onOpenChange?: (open: boolean) => void
}

export function DialogPattern({ open, onOpenChange }: DialogPatternProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-bg-surface border-border-default">
        <DialogHeader>
          <DialogTitle className="text-text-primary">Dialog Title</DialogTitle>
          <DialogDescription className="text-text-secondary">
            This is the dialog description. Use color tokens from globals.css:
            bg-surface for content, border-default for borders,
            text-primary/secondary/muted for typography.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="outline">Cancel</Button>
          <Button>Confirm</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle }