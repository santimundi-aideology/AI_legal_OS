"use client"

import { useState, useCallback } from "react"
import { use } from "react"
import Link from "next/link"
import { ArrowLeft, Download, MessageSquare, MoreHorizontal, Share2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { getContractById, getVersionsByContractId } from "@/lib/mock-data"
import { ContractWorkspace } from "@/components/contract/contract-workspace"

const statusLabels: Record<string, string> = {
  draft: "Draft",
  "in-review": "In Review",
  "waiting-approval": "Waiting Approval",
  approved: "Approved",
  signed: "Signed",
}

export default function ContractWorkspacePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const [selectedClauseId, setSelectedClauseId] = useState<string | null>(null)

  const contract = getContractById(id)
  const versions = getVersionsByContractId(id)
  const currentVersion = versions.find((v) => v.id === contract?.currentVersionId)

  const handleClauseSelect = useCallback((clauseId: string | null) => {
    setSelectedClauseId(clauseId)
    if (clauseId) {
      // Scroll to the clause in the document viewer
      const element = document.getElementById(clauseId)
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "center" })
      }
    }
  }, [])

  if (!contract) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="text-center">
          <h2 className="text-lg font-semibold">Contract not found</h2>
          <p className="text-muted-foreground">The contract you&apos;re looking for doesn&apos;t exist.</p>
          <Button asChild className="mt-4">
            <Link href="/contracts">Back to Contracts</Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-full min-h-0 flex-col overflow-hidden">
      {/* Header */}
      <header className="flex items-center justify-between border-b px-4 py-3 shrink-0">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/contracts">
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-semibold">{contract.title}</h1>
              <Badge
                variant={
                  contract.status === "signed"
                    ? "default"
                    : contract.status === "approved"
                      ? "secondary"
                      : contract.status === "waiting-approval"
                        ? "default"
                        : "outline"
                }
              >
                {statusLabels[contract.status]}
              </Badge>
              <Badge
                variant={
                  contract.riskRating === "high"
                    ? "destructive"
                    : contract.riskRating === "medium"
                      ? "default"
                      : "secondary"
                }
                className="capitalize"
              >
                {contract.riskRating} risk
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground">
              {contract.counterparty} &bull; v{currentVersion?.versionNumber || 1}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" asChild>
            <Link href={`/contracts/${contract.id}/chat`}>
              <MessageSquare className="mr-2 h-4 w-4" />
              Chat
            </Link>
          </Button>
          <Button variant="outline" size="sm">
            <Share2 className="mr-2 h-4 w-4" />
            Share
          </Button>
          <Button variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>View History</DropdownMenuItem>
              <DropdownMenuItem>Compare Versions</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Archive Contract</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>

      {/* 3-Panel Workspace */}
      <ContractWorkspace
        contract={contract}
        version={currentVersion}
        selectedClauseId={selectedClauseId}
        onClauseSelect={handleClauseSelect}
      />
    </div>
  )
}
