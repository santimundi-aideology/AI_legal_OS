"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { ArrowLeft, Save, Send, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { RichEditor } from "@/components/editor/rich-editor"
import type { ContractType } from "@/lib/types"

const contractTypes: ContractType[] = ["nda", "msa", "sow", "dpa", "vendor", "employment", "license"]

const defaultContent = `
<h2>Master Services Agreement</h2>
<p>This Agreement is entered into as of [Effective Date] by and between [Company Name] and [Counterparty].</p>
<h3>1. Services</h3>
<p>Provider will perform the services described in each Statement of Work ("SOW"). Each SOW will include scope, deliverables, timeline, and fees.</p>
<h3>2. Term</h3>
<p>The initial term is [Term Length]. This Agreement may renew automatically unless either party provides notice.</p>
<h3>3. Fees and Payment</h3>
<p>Fees are as described in each SOW. Payment terms are Net 30 from invoice date.</p>
<h3>4. Confidentiality</h3>
<p>Each party will protect Confidential Information using reasonable care and use it only for the purposes of this Agreement.</p>
<h3>5. Limitation of Liability</h3>
<p>Neither party will be liable for indirect or consequential damages. Aggregate liability is capped as agreed in the Key Terms.</p>
<h3>6. Termination</h3>
<p>Either party may terminate with [Notice Period] prior written notice, or immediately for material breach.</p>
<h3>7. Governing Law</h3>
<p>This Agreement is governed by the laws of [Governing Law].</p>
`

export default function ContractEditorPage() {
  const [title, setTitle] = useState("Master Services Agreement")
  const [counterparty, setCounterparty] = useState("TechCorp Solutions Inc.")
  const [contractType, setContractType] = useState<ContractType>("msa")
  const [effectiveDate, setEffectiveDate] = useState("2026-02-01")
  const [expirationDate, setExpirationDate] = useState("2029-01-31")
  const [governingLaw, setGoverningLaw] = useState("State of Delaware")
  const [contractValue, setContractValue] = useState("$2,400,000")
  const [summary, setSummary] = useState(
    "Three-year master services agreement for enterprise software development and maintenance services.",
  )
  const [autoNumber, setAutoNumber] = useState(true)
  const [trackChanges, setTrackChanges] = useState(true)
  const [content, setContent] = useState(defaultContent)

  const wordCount = useMemo(() => {
    const plainText = content.replace(/<[^>]*>/g, " ")
    return plainText.split(/\s+/).filter(Boolean).length
  }, [content])

  return (
    <div className="flex flex-col gap-6 p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/contracts">
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-semibold tracking-tight">Contract Editor</h1>
              <Badge variant="outline">Draft</Badge>
            </div>
            <p className="text-sm text-muted-foreground">Draft and finalize a new contract in one workspace.</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <Save className="mr-2 h-4 w-4" />
            Save Draft
          </Button>
          <Button>
            <Send className="mr-2 h-4 w-4" />
            Send for Review
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
        <Card className="flex flex-col min-h-[70vh]">
          <CardHeader className="border-b">
            <CardTitle>Document</CardTitle>
            <CardDescription>Use the editor to update clauses, structure, and redlines.</CardDescription>
          </CardHeader>
          <CardContent className="flex-1 min-h-0 px-0 pb-0">
            <RichEditor content={content} onChange={setContent} />
          </CardContent>
        </Card>

        <div className="flex flex-col gap-6">
          <Card>
            <CardHeader className="border-b">
              <CardTitle>Contract Metadata</CardTitle>
              <CardDescription>Keep key terms aligned with the document.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Title</Label>
                <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="counterparty">Counterparty</Label>
                <Input id="counterparty" value={counterparty} onChange={(e) => setCounterparty(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label>Contract Type</Label>
                <Select value={contractType} onValueChange={(value) => setContractType(value as ContractType)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    {contractTypes.map((type) => (
                      <SelectItem key={type} value={type}>
                        {type.toUpperCase()}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="effective-date">Effective Date</Label>
                  <Input
                    id="effective-date"
                    type="date"
                    value={effectiveDate}
                    onChange={(e) => setEffectiveDate(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="expiration-date">Expiration Date</Label>
                  <Input
                    id="expiration-date"
                    type="date"
                    value={expirationDate}
                    onChange={(e) => setExpirationDate(e.target.value)}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="governing-law">Governing Law</Label>
                <Input id="governing-law" value={governingLaw} onChange={(e) => setGoverningLaw(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contract-value">Contract Value</Label>
                <Input
                  id="contract-value"
                  value={contractValue}
                  onChange={(e) => setContractValue(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="summary">Summary</Label>
                <Textarea
                  id="summary"
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  rows={4}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="border-b">
              <CardTitle>Editing Preferences</CardTitle>
              <CardDescription>Configure defaults for drafting and review.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label htmlFor="auto-number">Auto-number sections</Label>
                  <p className="text-xs text-muted-foreground">Keep clause numbering consistent while editing.</p>
                </div>
                <Switch id="auto-number" checked={autoNumber} onCheckedChange={setAutoNumber} />
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label htmlFor="track-changes">Track changes</Label>
                  <p className="text-xs text-muted-foreground">Highlight insertions and deletions automatically.</p>
                </div>
                <Switch id="track-changes" checked={trackChanges} onCheckedChange={setTrackChanges} />
              </div>
              <Separator />
              <Button variant="outline" className="w-full">
                <Sparkles className="mr-2 h-4 w-4" />
                Generate Clause Outline
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="border-b">
              <CardTitle>Document Stats</CardTitle>
              <CardDescription>Quick signals for readiness.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Words</span>
                <span className="font-medium text-foreground">{wordCount}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Last saved</span>
                <span className="font-medium text-foreground">Just now</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Review status</span>
                <Badge variant="secondary">Not sent</Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

