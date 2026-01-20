"use client"

import { useState } from "react"
import { Download, Mail } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"

interface ExportDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onExportPdf: () => Promise<void>
  onShareEmail: (emails: string[]) => Promise<void>
}

export function ExportDialog({ open, onOpenChange, onExportPdf, onShareEmail }: ExportDialogProps) {
  const [emailInput, setEmailInput] = useState("")

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Export & Share</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <Button className="w-full" onClick={onExportPdf}>
            <Download className="mr-2 h-4 w-4" />
            Download PDF
          </Button>
          <div className="space-y-2">
            <input
              className="w-full rounded-md border px-3 py-2 text-sm"
              placeholder="Emails (comma separated)"
              value={emailInput}
              onChange={(event) => setEmailInput(event.target.value)}
            />
            <Button
              variant="outline"
              className="w-full"
              onClick={() => onShareEmail(emailInput.split(",").map((email) => email.trim()).filter(Boolean))}
            >
              <Mail className="mr-2 h-4 w-4" />
              Share via Email
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

