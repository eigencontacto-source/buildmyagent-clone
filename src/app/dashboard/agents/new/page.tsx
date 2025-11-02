"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function NewAgentPage() {
  const [name, setName] = useState("");
  const [industry, setIndustry] = useState("");
  const [language, setLanguage] = useState("en");
  const [systemPrompt, setSystemPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();
  const supabase = createClient();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        setError("You must be logged in");
        setLoading(false);
        return;
      }

      const { data, error: insertError } = await supabase
        .from("agents")
        .insert({
          user_id: user.id,
          name,
          industry,
          language,
          system_prompt: systemPrompt,
          model: "gpt-4",
          temperature: 0.7,
        })
        .select()
        .single();

      if (insertError) throw insertError;

      router.push(`/dashboard/agents/${data.id}`);
    } catch (err: any) {
      setError(err.message);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 border-b bg-white">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <Link href="/dashboard" className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <span className="text-white font-bold text-lg">B</span>
            </div>
            <span className="text-xl font-bold">BuildMyAgent</span>
          </Link>

          <Link href="/dashboard">
            <Button variant="outline">← Back to Dashboard</Button>
          </Link>
        </div>
      </nav>

      {/* Main Content */}
      <main className="container mx-auto max-w-3xl px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Create New Agent</h1>
          <p className="text-muted-foreground">
            Build your AI agent in minutes with our visual builder
          </p>
        </div>

        {error && (
          <div className="mb-6 rounded-lg bg-red-50 p-4 text-sm text-red-600">
            {error}
          </div>
        )}

        <Card className="p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Basic Info */}
            <div className="space-y-4">
              <h2 className="text-xl font-semibold">Basic Information</h2>

              <div>
                <Label htmlFor="name">Agent Name *</Label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Sales Assistant, Lead Qualifier"
                  required
                />
                <p className="mt-1 text-xs text-muted-foreground">
                  Give your agent a descriptive name
                </p>
              </div>

              <div>
                <Label htmlFor="industry">Industry</Label>
                <Input
                  id="industry"
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  placeholder="e.g., Real Estate, Solar, E-commerce"
                />
                <p className="mt-1 text-xs text-muted-foreground">
                  What industry is this agent for?
                </p>
              </div>

              <div>
                <Label htmlFor="language">Language</Label>
                <select
                  id="language"
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                >
                  <option value="en">English</option>
                  <option value="es">Spanish</option>
                  <option value="fr">French</option>
                  <option value="de">German</option>
                  <option value="pt">Portuguese</option>
                </select>
              </div>
            </div>

            {/* System Prompt */}
            <div className="space-y-4">
              <h2 className="text-xl font-semibold">AI Instructions</h2>

              <div>
                <Label htmlFor="systemPrompt">System Prompt *</Label>
                <Textarea
                  id="systemPrompt"
                  value={systemPrompt}
                  onChange={(e) => setSystemPrompt(e.target.value)}
                  placeholder="You are a helpful AI assistant for [Company Name]. Your role is to..."
                  rows={10}
                  required
                />
                <p className="mt-1 text-xs text-muted-foreground">
                  Describe how the AI should behave, its personality, and goals
                </p>
              </div>

              {/* Example Prompt */}
              <div className="rounded-lg bg-blue-50 p-4">
                <p className="text-sm font-medium text-blue-900 mb-2">
                  💡 Example Prompt:
                </p>
                <p className="text-xs text-blue-800">
                  "You are a friendly sales assistant for a solar company. Your
                  goal is to: 1) Understand if the customer owns their home 2)
                  Ask about their monthly electricity bill 3) Qualify their
                  interest in solar panels 4) Book a consultation call Be
                  conversational, helpful, and never pushy. Use emojis
                  sparingly."
                </p>
              </div>
            </div>

            {/* Advanced Settings */}
            <div className="space-y-4">
              <h2 className="text-xl font-semibold">Advanced Settings</h2>

              <div className="rounded-lg border p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>AI Model</Label>
                    <p className="text-xs text-muted-foreground">GPT-4</p>
                  </div>
                  <div className="text-sm font-medium text-green-600">
                    Included
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Temperature</Label>
                    <p className="text-xs text-muted-foreground">
                      0.7 (Balanced)
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4">
              <Link href="/dashboard" className="flex-1">
                <Button type="button" variant="outline" className="w-full">
                  Cancel
                </Button>
              </Link>
              <Button type="submit" className="flex-1" disabled={loading}>
                {loading ? "Creating..." : "Create Agent"}
              </Button>
            </div>
          </form>
        </Card>
      </main>
    </div>
  );
}
