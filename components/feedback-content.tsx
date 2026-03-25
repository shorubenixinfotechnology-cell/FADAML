"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { AlertCircle, CheckCircle2, Send } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

type FeedbackType = "bug" | "feature" | "improvement" | "other"
type SubmissionStatus = "idle" | "loading" | "success" | "error"

export function FeedbackContent() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [feedbackType, setFeedbackType] = useState<FeedbackType>("improvement")
  const [subject, setSubject] = useState("")
  const [message, setMessage] = useState("")
  const [status, setStatus] = useState<SubmissionStatus>("idle")
  const [errorMessage, setErrorMessage] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus("loading")
    setErrorMessage("")

    // Validate form
    if (!name || !email || !subject || !message) {
      setErrorMessage("Please fill in all fields")
      setStatus("error")
      return
    }

    try {
      // Simulate API call to submit feedback
      await new Promise((resolve) => setTimeout(resolve, 1500))

      // In production, this would send data to your backend
      console.log("[v0] Feedback submitted:", {
        name,
        email,
        feedbackType,
        subject,
        message,
      })

      setStatus("success")
      // Reset form after success
      setTimeout(() => {
        setName("")
        setEmail("")
        setFeedbackType("improvement")
        setSubject("")
        setMessage("")
        setStatus("idle")
      }, 3000)
    } catch (error) {
      setErrorMessage("Failed to submit feedback. Please try again.")
      setStatus("error")
    }
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-bold tracking-tight">Send Us Your Feedback</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          We value your input! Help us improve FADAML by sharing your thoughts, reporting bugs, or suggesting new
          features.
        </p>
      </div>

      {/* Main Feedback Form */}
      <Card className="mb-8 border border-border">
        <CardHeader>
          <CardTitle>Feedback Form</CardTitle>
          <CardDescription>Tell us what you think about FADAML and how we can make it better</CardDescription>
        </CardHeader>
        <CardContent>
          {status === "success" && (
            <Alert className="mb-6 border-green-200 bg-green-50 text-green-900">
              <CheckCircle2 className="h-4 w-4" />
              <AlertDescription>
                Thank you for your feedback! We appreciate your input and will review it shortly.
              </AlertDescription>
            </Alert>
          )}

          {status === "error" && (
            <Alert className="mb-6 border-destructive/50 bg-destructive/10">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{errorMessage}</AlertDescription>
            </Alert>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name and Email */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium">
                  Name
                </label>
                <Input
                  id="name"
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  disabled={status === "loading"}
                  required
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium">
                  Email
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={status === "loading"}
                  required
                />
              </div>
            </div>

            {/* Feedback Type */}
            <div className="space-y-2">
              <label htmlFor="type" className="text-sm font-medium">
                Feedback Type
              </label>
              <Select value={feedbackType} onValueChange={(value) => setFeedbackType(value as FeedbackType)}>
                <SelectTrigger id="type" disabled={status === "loading"}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="bug">Bug Report</SelectItem>
                  <SelectItem value="feature">Feature Request</SelectItem>
                  <SelectItem value="improvement">Improvement Suggestion</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Subject */}
            <div className="space-y-2">
              <label htmlFor="subject" className="text-sm font-medium">
                Subject
              </label>
              <Input
                id="subject"
                placeholder={`${feedbackType.charAt(0).toUpperCase() + feedbackType.slice(1)}: Brief description...`}
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                disabled={status === "loading"}
                required
              />
            </div>

            {/* Message */}
            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-medium">
                Message
              </label>
              <Textarea
                id="message"
                placeholder="Please provide detailed feedback... (minimum 10 characters)"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                disabled={status === "loading"}
                rows={6}
                required
                minLength={10}
              />
              <p className="text-xs text-muted-foreground">
                {message.length} characters ({Math.max(0, 10 - message.length)} minimum)
              </p>
            </div>

            {/* Submit Button */}
            <Button type="submit" disabled={status === "loading" || status === "success"} className="w-full sm:w-auto">
              {status === "loading" ? (
                <>
                  <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-background border-t-foreground" />
                  Sending...
                </>
              ) : (
                <>
                  <Send className="mr-2 h-4 w-4" />
                  Send Feedback
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* FAQ Section */}
      <Card className="border border-border">
        <CardHeader>
          <CardTitle className="text-lg">Frequently Asked Questions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h3 className="font-semibold text-foreground">What happens to my feedback?</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              All feedback is reviewed by our team and helps shape the future of FADAML. We take every suggestion
              seriously and use it to improve our service.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-foreground">How quickly will you respond?</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              We aim to review and respond to all feedback within 48-72 hours. For urgent issues, please include
              "URGENT" in your subject line.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Can I track my feedback?</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              We'll send you an email confirmation with a reference number. You can use this to follow up or check the
              status of your feedback.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-foreground">What should I include in a bug report?</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Please include: what you were doing, what happened, what you expected to happen, your browser/device info,
              and any error messages you saw.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
