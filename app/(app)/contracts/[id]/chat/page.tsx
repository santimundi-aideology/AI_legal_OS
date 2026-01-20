"use client"

import { use } from "react"
import Link from "next/link"
import { ArrowLeft, MessageSquare } from "lucide-react"
import { Button } from "@/components/ui/button"
import { getContractById } from "@/lib/mock-data"
import { ContractCollaboration } from "@/components/contract/contract-collaboration"

export default function ContractChatPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const contract = getContractById(id)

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
      <header className="flex items-center justify-between border-b px-4 py-3 shrink-0">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href={`/contracts/${contract.id}`}>
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-semibold">{contract.title}</h1>
              <span className="text-xs text-muted-foreground">Chat</span>
            </div>
            <p className="text-sm text-muted-foreground">{contract.counterparty}</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <MessageSquare className="h-4 w-4" />
          Comment threads
        </div>
      </header>

      <div className="flex-1 overflow-hidden min-h-0">
        <ContractCollaboration contractId={contract.id} />
      </div>
    </div>
  )
}

