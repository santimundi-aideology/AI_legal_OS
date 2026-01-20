"use client"

import { useState } from "react"
import Link from "next/link"
import { Plus, Filter, Search, ArrowUpDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { contracts, getUserById } from "@/lib/mock-data"
import { formatDistanceToNow } from "@/lib/date-utils"
import type { ContractStatus, ContractType, RiskLevel } from "@/lib/types"

const statusOptions: ContractStatus[] = ["draft", "in-review", "waiting-approval", "approved", "signed"]
const typeOptions: ContractType[] = ["nda", "msa", "sow", "dpa", "vendor", "employment", "license"]
const riskOptions: RiskLevel[] = ["low", "medium", "high"]

const statusLabels: Record<ContractStatus, string> = {
  draft: "Draft",
  "in-review": "In Review",
  "waiting-approval": "Waiting Approval",
  approved: "Approved",
  signed: "Signed",
}

const typeLabels: Record<ContractType, string> = {
  nda: "NDA",
  msa: "MSA",
  sow: "SOW",
  dpa: "DPA",
  vendor: "Vendor",
  employment: "Employment",
  license: "License",
}

export default function ContractsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<ContractStatus | "all">("all")
  const [typeFilter, setTypeFilter] = useState<ContractType | "all">("all")
  const [riskFilter, setRiskFilter] = useState<RiskLevel | "all">("all")
  const [sortBy, setSortBy] = useState<"updatedAt" | "title" | "counterparty">("updatedAt")
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc")

  const filteredContracts = contracts
    .filter((contract) => {
      const matchesSearch =
        contract.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        contract.counterparty.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesStatus = statusFilter === "all" || contract.status === statusFilter
      const matchesType = typeFilter === "all" || contract.type === typeFilter
      const matchesRisk = riskFilter === "all" || contract.riskRating === riskFilter
      return matchesSearch && matchesStatus && matchesType && matchesRisk
    })
    .sort((a, b) => {
      let comparison = 0
      switch (sortBy) {
        case "title":
          comparison = a.title.localeCompare(b.title)
          break
        case "counterparty":
          comparison = a.counterparty.localeCompare(b.counterparty)
          break
        case "updatedAt":
        default:
          comparison = new Date(a.updatedAt).getTime() - new Date(b.updatedAt).getTime()
      }
      return sortOrder === "asc" ? comparison : -comparison
    })

  const toggleSort = (field: typeof sortBy) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc")
    } else {
      setSortBy(field)
      setSortOrder("desc")
    }
  }

  return (
    <div className="flex flex-col gap-6 p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Contracts</h1>
          <p className="text-muted-foreground">{contracts.length} total contracts</p>
        </div>
        <Button asChild>
          <Link href="/contracts/new">
            <Plus className="mr-2 h-4 w-4" />
            Upload Contract
          </Link>
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-4">
        <div className="relative flex-1 min-w-[200px] max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search contracts..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>

        <Select value={statusFilter} onValueChange={(v) => setStatusFilter(v as ContractStatus | "all")}>
          <SelectTrigger className="w-[160px]">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            {statusOptions.map((status) => (
              <SelectItem key={status} value={status}>
                {statusLabels[status]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={typeFilter} onValueChange={(v) => setTypeFilter(v as ContractType | "all")}>
          <SelectTrigger className="w-[160px]">
            <SelectValue placeholder="Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            {typeOptions.map((type) => (
              <SelectItem key={type} value={type}>
                {typeLabels[type]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={riskFilter} onValueChange={(v) => setRiskFilter(v as RiskLevel | "all")}>
          <SelectTrigger className="w-[140px]">
            <SelectValue placeholder="Risk" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Risk</SelectItem>
            {riskOptions.map((risk) => (
              <SelectItem key={risk} value={risk} className="capitalize">
                {risk}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="icon">
              <Filter className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuLabel>Quick Filters</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuCheckboxItem
              checked={statusFilter === "in-review"}
              onCheckedChange={(checked) => setStatusFilter(checked ? "in-review" : "all")}
            >
              In Review
            </DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem
              checked={riskFilter === "high"}
              onCheckedChange={(checked) => setRiskFilter(checked ? "high" : "all")}
            >
              High Risk
            </DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem
              checked={statusFilter === "waiting-approval"}
              onCheckedChange={(checked) => setStatusFilter(checked ? "waiting-approval" : "all")}
            >
              Needs Approval
            </DropdownMenuCheckboxItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Table */}
      <div className="rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[300px]">
                <Button variant="ghost" className="-ml-4 h-8 font-medium" onClick={() => toggleSort("title")}>
                  Contract
                  <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
              </TableHead>
              <TableHead>
                <Button variant="ghost" className="-ml-4 h-8 font-medium" onClick={() => toggleSort("counterparty")}>
                  Counterparty
                  <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
              </TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Risk</TableHead>
              <TableHead>Owner</TableHead>
              <TableHead>
                <Button variant="ghost" className="-ml-4 h-8 font-medium" onClick={() => toggleSort("updatedAt")}>
                  Updated
                  <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredContracts.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="h-24 text-center">
                  No contracts found matching your filters.
                </TableCell>
              </TableRow>
            ) : (
              filteredContracts.map((contract) => {
                const owner = getUserById(contract.owner)
                return (
                  <TableRow key={contract.id} className="cursor-pointer hover:bg-accent">
                    <TableCell>
                      <Link href={`/contracts/${contract.id}`} className="block">
                        <span className="font-medium hover:underline">{contract.title}</span>
                      </Link>
                    </TableCell>
                    <TableCell>
                      <Link href={`/contracts/${contract.id}`} className="block text-muted-foreground">
                        {contract.counterparty}
                      </Link>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="uppercase text-xs">
                        {contract.type}
                      </Badge>
                    </TableCell>
                    <TableCell>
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
                        className="text-xs"
                      >
                        {statusLabels[contract.status]}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          contract.riskRating === "high"
                            ? "destructive"
                            : contract.riskRating === "medium"
                              ? "default"
                              : "secondary"
                        }
                        className="capitalize text-xs"
                      >
                        {contract.riskRating}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{owner?.name || "Unassigned"}</TableCell>
                    <TableCell className="text-muted-foreground">{formatDistanceToNow(contract.updatedAt)}</TableCell>
                  </TableRow>
                )
              })
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
