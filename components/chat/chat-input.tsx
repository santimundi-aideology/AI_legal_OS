"use client"

import { useState, useRef, KeyboardEvent } from "react"
import { cn } from "@/lib/utils"
import type { Contract, User, Team } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { ScrollArea } from "@/components/ui/scroll-area"
import { 
  Send, 
  Paperclip, 
  AtSign, 
  FileText, 
  Smile,
  Hash
} from "lucide-react"

interface ChatInputProps {
  team: Team
  teamMembers: User[]
  contracts: Contract[]
  onSendMessage: (content: string, references?: any[]) => void
}

export function ChatInput({
  team,
  teamMembers,
  contracts,
  onSendMessage,
}: ChatInputProps) {
  const [message, setMessage] = useState("")
  const [showMentions, setShowMentions] = useState(false)
  const [showContracts, setShowContracts] = useState(false)
  const [mentionFilter, setMentionFilter] = useState("")
  const [contractFilter, setContractFilter] = useState("")
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const filteredMembers = teamMembers.filter((m) =>
    m.name.toLowerCase().includes(mentionFilter.toLowerCase())
  )

  const filteredContracts = contracts.filter((c) =>
    c.title.toLowerCase().includes(contractFilter.toLowerCase()) ||
    c.counterparty.toLowerCase().includes(contractFilter.toLowerCase())
  )

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
    
    // Detect @ for mentions
    if (e.key === "@") {
      setShowMentions(true)
      setMentionFilter("")
    }
    
    // Detect # for contracts
    if (e.key === "#") {
      setShowContracts(true)
      setContractFilter("")
    }
  }

  const handleSend = () => {
    if (!message.trim()) return
    onSendMessage(message)
    setMessage("")
  }

  const insertMention = (user: User) => {
    setMessage((prev) => prev + `@${user.name} `)
    setShowMentions(false)
    textareaRef.current?.focus()
  }

  const insertContract = (contract: Contract) => {
    setMessage((prev) => prev + `#${contract.title} `)
    setShowContracts(false)
    textareaRef.current?.focus()
  }

  return (
    <div className="p-4 border-t border-border bg-background">
      <div className="relative">
        {/* Input Container */}
        <div className="flex flex-col gap-3 rounded-xl border border-border bg-card p-3 shadow-sm focus-within:border-primary/50 focus-within:ring-1 focus-within:ring-primary/20 transition-all">
          <Textarea
            ref={textareaRef}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={`Message #${team.name}...`}
            className="min-h-[60px] max-h-[200px] resize-none border-0 bg-transparent p-0 focus-visible:ring-0 placeholder:text-muted-foreground/50 text-sm"
            rows={2}
          />
          
          {/* Actions Bar */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              {/* Mention Button */}
              <Popover open={showMentions} onOpenChange={setShowMentions}>
                <PopoverTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 rounded-lg text-muted-foreground hover:text-foreground"
                  >
                    <AtSign className="h-4 w-4" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent align="start" className="w-64 p-0">
                  <div className="p-2 border-b border-border">
                    <p className="text-xs font-medium text-muted-foreground">Mention a team member</p>
                  </div>
                  <ScrollArea className="max-h-48">
                    <div className="p-1">
                      {filteredMembers.map((member) => (
                        <button
                          key={member.id}
                          onClick={() => insertMention(member)}
                          className="flex items-center gap-2 w-full rounded-md px-2 py-1.5 text-sm hover:bg-accent transition-colors"
                        >
                          <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center text-[10px] font-medium text-primary">
                            {member.name.split(" ").map((n) => n[0]).join("")}
                          </div>
                          <div className="flex-1 text-left">
                            <div className="font-medium">{member.name}</div>
                            <div className="text-xs text-muted-foreground">{member.role}</div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </ScrollArea>
                </PopoverContent>
              </Popover>

              {/* Contract Reference Button */}
              <Popover open={showContracts} onOpenChange={setShowContracts}>
                <PopoverTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 rounded-lg text-muted-foreground hover:text-foreground"
                  >
                    <FileText className="h-4 w-4" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent align="start" className="w-80 p-0">
                  <div className="p-2 border-b border-border">
                    <p className="text-xs font-medium text-muted-foreground">Reference a contract</p>
                  </div>
                  <ScrollArea className="max-h-64">
                    <div className="p-1">
                      {filteredContracts.slice(0, 8).map((contract) => (
                        <button
                          key={contract.id}
                          onClick={() => insertContract(contract)}
                          className="flex items-center gap-2 w-full rounded-md px-2 py-1.5 text-sm hover:bg-accent transition-colors"
                        >
                          <div className="h-8 w-8 rounded-md bg-blue-500/10 flex items-center justify-center">
                            <FileText className="h-4 w-4 text-blue-500" />
                          </div>
                          <div className="flex-1 text-left min-w-0">
                            <div className="font-medium truncate">{contract.title}</div>
                            <div className="text-xs text-muted-foreground truncate">
                              {contract.counterparty} · {contract.status}
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </ScrollArea>
                </PopoverContent>
              </Popover>

              {/* Attach File */}
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 rounded-lg text-muted-foreground hover:text-foreground"
              >
                <Paperclip className="h-4 w-4" />
              </Button>

              {/* Emoji */}
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 rounded-lg text-muted-foreground hover:text-foreground"
              >
                <Smile className="h-4 w-4" />
              </Button>
            </div>

            {/* Send Button */}
            <Button
              onClick={handleSend}
              disabled={!message.trim()}
              size="sm"
              className="h-8 px-3 gap-1.5 rounded-lg"
              style={{ 
                backgroundColor: message.trim() ? team.color : undefined,
              }}
            >
              <Send className="h-3.5 w-3.5" />
              <span className="text-xs font-medium">Send</span>
            </Button>
          </div>
        </div>

        {/* Quick Tips */}
        <div className="flex items-center gap-4 mt-2 px-1">
          <span className="text-[10px] text-muted-foreground">
            <kbd className="px-1 py-0.5 rounded bg-muted text-[9px] font-mono">@</kbd> to mention
          </span>
          <span className="text-[10px] text-muted-foreground">
            <kbd className="px-1 py-0.5 rounded bg-muted text-[9px] font-mono">#</kbd> to reference
          </span>
          <span className="text-[10px] text-muted-foreground">
            <kbd className="px-1 py-0.5 rounded bg-muted text-[9px] font-mono">Enter</kbd> to send
          </span>
        </div>
      </div>
    </div>
  )
}

