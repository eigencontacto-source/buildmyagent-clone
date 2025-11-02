import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Link from "next/link";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function AgentDetailPage({ params }: PageProps) {
  const { id } = await params;
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  // Obtener el agente
  const { data: agent, error } = await supabase
    .from("agents")
    .select("*")
    .eq("id", id)
    .eq("user_id", user.id)
    .single();

  // DEBUG: Ver qué pasa
  console.log("Agent ID:", id);
  console.log("User ID:", user.id);
  console.log("Agent data:", agent);
  console.log("Error:", error);

  if (error || !agent) {
    // En vez de redirect, mostrar el error
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="p-8 max-w-md">
          <h1 className="text-2xl font-bold mb-4 text-red-600">
            Error Loading Agent
          </h1>
          <p className="text-sm mb-2">
            <strong>Agent ID:</strong> {id}
          </p>
          <p className="text-sm mb-2">
            <strong>User ID:</strong> {user.id}
          </p>
          <p className="text-sm mb-4">
            <strong>Error:</strong> {error?.message || "Agent not found"}
          </p>
          <Link href="/dashboard">
            <Button>Back to Dashboard</Button>
          </Link>
        </Card>
      </div>
    );
  }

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
      <main className="container mx-auto max-w-5xl px-4 py-8">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">{agent.name}</h1>
            <div className="flex gap-4 text-sm text-muted-foreground">
              <span>Industry: {agent.industry || "Not specified"}</span>
              <span>•</span>
              <span>Language: {agent.language || "en"}</span>
              <span>•</span>
              <span>Model: {agent.model || "gpt-4"}</span>
            </div>
          </div>

          <div className="flex gap-2">
            <Button variant="outline">Edit Agent</Button>
            <Link href={`/dashboard/agents/${agent.id}/test`}>
              <Button>Test Agent</Button>
            </Link>
          </div>
        </div>

        {/* Tabs/Sections */}
        <div className="grid gap-6">
          {/* System Prompt */}
          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-4">System Prompt</h2>
            <div className="rounded-lg bg-gray-50 p-4">
              <pre className="whitespace-pre-wrap text-sm">
                {agent.system_prompt || "No system prompt configured"}
              </pre>
            </div>
          </Card>

          {/* Configuration */}
          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-4">Configuration</h2>
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Model
                </p>
                <p className="text-lg font-medium">{agent.model}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Temperature
                </p>
                <p className="text-lg font-medium">{agent.temperature}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Language
                </p>
                <p className="text-lg font-medium">{agent.language}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Industry
                </p>
                <p className="text-lg font-medium">
                  {agent.industry || "Not specified"}
                </p>
              </div>
            </div>
          </Card>

          {/* Knowledge Base */}
          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-4">Knowledge Base</h2>
            {agent.knowledge_base ? (
              <div className="rounded-lg bg-gray-50 p-4">
                <p className="text-sm">{agent.knowledge_base}</p>
              </div>
            ) : (
              <div className="text-center py-8">
                <div className="mb-4 text-4xl">📚</div>
                <p className="text-muted-foreground mb-4">
                  No knowledge base added yet
                </p>
                <Button variant="outline">Add Knowledge Base</Button>
              </div>
            )}
          </Card>

          {/* Quick Actions */}
          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
            <div className="grid gap-4 md:grid-cols-3">
              <Link href={`/dashboard/agents/${agent.id}/test`}>
                <Button variant="outline" className="w-full">
                  🧪 Test Agent
                </Button>
              </Link>
              <Button variant="outline" className="w-full">
                🎨 Create Demo
              </Button>
              <Button variant="outline" className="w-full">
                📊 View Analytics
              </Button>
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
}
