"use client"

import type React from "react"
import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Send, MessageCircle, Loader2 } from "lucide-react"

interface Message {
  id: string
  type: "user" | "bot"
  content: string
  timestamp: Date
}

interface ChatState {
  messages: Message[]
  isLoading: boolean
  topic?: "bug" | "feature" | "improvement" | "general" | "billing"
}

export function FeedbackChatbot() {
  const [state, setState] = useState<ChatState>({
    messages: [],
    isLoading: false,
  })
  const [input, setInput] = useState("")
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [state.messages])

  useEffect(() => {
    // Initialize chatbot with greeting
    if (state.messages.length === 0) {
      addBotMessage(
        "👋 Hello! I'm FADAML Assistant. I'm here to help with your feedback, questions, or issues. What can I help you with today?",
      )
    }
  }, [])

  const addMessage = (content: string, type: "user" | "bot") => {
    const newMessage: Message = {
      id: Date.now().toString(),
      type,
      content,
      timestamp: new Date(),
    }
    setState((prev) => ({
      ...prev,
      messages: [...prev.messages, newMessage],
    }))
  }

  const addBotMessage = (content: string) => {
    addMessage(content, "bot")
  }

  const handleChatInput = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return

    // Add user message
    addMessage(input, "user")
    setInput("")
    setState((prev) => ({ ...prev, isLoading: true }))

    // Simulate bot response
    await new Promise((resolve) => setTimeout(resolve, 800))

    const lowerInput = input.toLowerCase()

    // Intelligent bot responses
    let response = ""

    if (lowerInput.includes("bug") || lowerInput.includes("error") || lowerInput.includes("crash")) {
      setState((prev) => ({ ...prev, topic: "bug" }))
      response =
        "I see you're reporting a bug. Can you please tell me:\n\n1. What were you doing when the error occurred?\n2. What did you expect to happen?\n3. What actually happened?\n4. Any error messages you saw?"
    } else if (lowerInput.includes("feature") || lowerInput.includes("suggest") || lowerInput.includes("add")) {
      setState((prev) => ({ ...prev, topic: "feature" }))
      response =
        "Great! I'd love to hear about your feature idea. Please describe:\n\n1. What feature would you like?\n2. What problem does it solve?\n3. How would you use it?"
    } else if (lowerInput.includes("improve") || lowerInput.includes("better") || lowerInput.includes("performance")) {
      setState((prev) => ({ ...prev, topic: "improvement" }))
      response =
        "Thank you for wanting to help improve FADAML! Tell me:\n\n1. What area needs improvement?\n2. How would you improve it?\n3. What's the impact?"
    } else if (lowerInput.includes("billing") || lowerInput.includes("price")) {
      setState((prev) => ({ ...prev, topic: "billing" }))
      response =
        "For billing inquiries, we recommend visiting our pricing page or contacting our support team at support@fadaml.com. Is there something specific I can help with?"
    } else if (lowerInput.includes("how") || lowerInput.includes("help") || lowerInput.includes("tutorial")) {
      response =
        "I can help with that! FADAML uses advanced machine learning to detect fake ads. Our system analyzes text, images, and patterns to identify suspicious advertisements. Would you like to know more about specific features?"
    } else if (lowerInput.includes("thank") || lowerInput.includes("great")) {
      response =
        "Thank you! We really appreciate your feedback. Your input helps us make FADAML better. Is there anything else I can help you with?"
    } else {
      response =
        "Thank you for your feedback! Could you tell me more about what you'd like to discuss? Are you reporting a bug, suggesting a feature, or have general feedback?"
    }

    addBotMessage(response)
    setState((prev) => ({ ...prev, isLoading: false }))
  }

  const handleSubmitFeedback = async () => {
    setState((prev) => ({ ...prev, isLoading: true }))

    // Simulate submission
    await new Promise((resolve) => setTimeout(resolve, 1500))

    addBotMessage(
      "✅ Thank you for your feedback! We've received your message and our team will review it shortly. Your feedback is invaluable in helping us improve FADAML.",
    )
    setFeedbackSubmitted(true)
    setState((prev) => ({ ...prev, isLoading: false }))

    // Log feedback (in production, send to backend)
    console.log("[v0] Feedback submitted:", {
      topic: state.topic,
      messages: state.messages.filter((m) => m.type === "user").map((m) => m.content),
      timestamp: new Date(),
    })
  }

  const handleQuickReply = (topic: "bug" | "feature" | "improvement") => {
    const topicMessages = {
      bug: "I found a bug in FADAML",
      feature: "I have a feature request for FADAML",
      improvement: "I have an improvement suggestion",
    }
    const textarea = document.querySelector("input[type='text']") as HTMLInputElement
    if (textarea) {
      textarea.value = topicMessages[topic]
      textarea.focus()
    }
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8 text-center">
        <div className="flex justify-center mb-4">
          <MessageCircle className="h-12 w-12 text-primary" />
        </div>
        <h1 className="text-4xl font-bold tracking-tight">Chat with FADAML</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Have feedback or questions? Chat with our AI assistant to share your thoughts and get instant responses.
        </p>
      </div>

      {/* Chat Container */}
      <Card className="mb-6 flex flex-col border border-border bg-card h-[600px]">
        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {state.messages.map((message) => (
            <div key={message.id} className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-xs lg:max-w-md xl:max-w-lg px-4 py-2 rounded-lg ${
                  message.type === "user"
                    ? "bg-primary text-primary-foreground rounded-br-none"
                    : "bg-muted text-muted-foreground rounded-bl-none border border-border"
                }`}
              >
                <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                <span className="text-xs opacity-70 mt-1 block">
                  {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                </span>
              </div>
            </div>
          ))}
          {state.isLoading && (
            <div className="flex justify-start">
              <div className="bg-muted text-muted-foreground px-4 py-3 rounded-lg rounded-bl-none border border-border">
                <div className="flex gap-2 items-center">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span className="text-sm">FADAML is thinking...</span>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Actions */}
        {state.messages.length <= 1 && !feedbackSubmitted && (
          <div className="border-t border-border px-6 py-4">
            <p className="text-xs text-muted-foreground mb-3">Quick actions:</p>
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" size="sm" onClick={() => handleQuickReply("bug")} className="text-xs">
                Report Bug
              </Button>
              <Button variant="outline" size="sm" onClick={() => handleQuickReply("feature")} className="text-xs">
                Request Feature
              </Button>
              <Button variant="outline" size="sm" onClick={() => handleQuickReply("improvement")} className="text-xs">
                Suggest Improvement
              </Button>
            </div>
          </div>
        )}

        {/* Input Area */}
        <form onSubmit={handleChatInput} className="border-t border-border p-6">
          <div className="flex gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your message..."
              disabled={state.isLoading || feedbackSubmitted}
              className="flex-1"
            />
            <Button type="submit" disabled={state.isLoading || !input.trim() || feedbackSubmitted} size="icon">
              {state.isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            </Button>
          </div>
        </form>
      </Card>

      {/* Submit Feedback Button */}
      {state.messages.length > 1 && !feedbackSubmitted && state.topic && (
        <div className="flex justify-center gap-4">
          <Button onClick={handleSubmitFeedback} disabled={state.isLoading} size="lg" className="w-full sm:w-auto">
            Submit Feedback
          </Button>
          <Button
            variant="outline"
            onClick={() => {
              setState({ messages: [], isLoading: false })
              setFeedbackSubmitted(false)
            }}
            size="lg"
            className="w-full sm:w-auto"
          >
            Start Over
          </Button>
        </div>
      )}

      {/* Feedback Submitted Message */}
      {feedbackSubmitted && (
        <div className="text-center py-8">
          <div className="text-4xl mb-4">✨</div>
          <h2 className="text-2xl font-bold mb-2">Thank You!</h2>
          <p className="text-muted-foreground mb-6">
            Your feedback has been successfully submitted. We'll review it and get back to you soon.
          </p>
          <Button
            onClick={() => {
              setState({ messages: [], isLoading: false })
              setFeedbackSubmitted(false)
            }}
          >
            Send More Feedback
          </Button>
        </div>
      )}
    </div>
  )
}
