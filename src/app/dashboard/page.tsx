import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Link from "next/link";

export default async function DashboardPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  // Obtener agentes del usuario
  const { data: agents } = await supabase
    .from("agents")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  // Obtener perfil
  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 border-b bg-white">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-8">
            <Link href="/dashboard" className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                <span className="text-white font-bold text-lg">B</span>
              </div>
              <span className="text-xl font-bold">BuildMyAgent</span>
            </Link>

            <div className="hidden md:flex items-center gap-6">
              <Link href="/dashboard" className="text-sm font-medium">
                Dashboard
              </Link>
              <Link
                href="/dashboard/agents"
                className="text-sm font-medium text-muted-foreground hover:text-foreground"
              >
                Agents
              </Link>
              <Link
                href="/dashboard/demos"
                className="text-sm font-medium text-muted-foreground hover:text-foreground"
              >
                Demos
              </Link>
              <Link
                href="/dashboard/conversations"
                className="text-sm font-medium text-muted-foreground hover:text-foreground"
              >
                Conversations
              </Link>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-sm">
              <span className="text-muted-foreground">Tier: </span>
              <span className="font-medium capitalize">
                {profile?.subscription_tier || "free"}
              </span>
            </div>
            <form action="/auth/signout" method="post">
              <Button type="submit" variant="outline" size="sm">
                Sign Out
              </Button>
            </form>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">
            Welcome back, {profile?.full_name || "User"}! 👋
          </h1>
          <p className="text-muted-foreground">
            Here's what's happening with your AI agents today.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-6 md:grid-cols-4 mb-8">
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Total Agents
                </p>
                <p className="text-3xl font-bold">{agents?.length || 0}</p>
              </div>
              <div className="h-12 w-12 rounded-lg bg-blue-500/10 flex items-center justify-center">
                <span className="text-2xl">🤖</span>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Conversations
                </p>
                <p className="text-3xl font-bold">0</p>
              </div>
              <div className="h-12 w-12 rounded-lg bg-purple-500/10 flex items-center justify-center">
                <span className="text-2xl">💬</span>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Demos
                </p>
                <p className="text-3xl font-bold">0</p>
              </div>
              <div className="h-12 w-12 rounded-lg bg-green-500/10 flex items-center justify-center">
                <span className="text-2xl">🎨</span>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Sub-accounts
                </p>
                <p className="text-3xl font-bold">0</p>
              </div>
              <div className="h-12 w-12 rounded-lg bg-orange-500/10 flex items-center justify-center">
                <span className="text-2xl">👥</span>
              </div>
            </div>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-8">
          <Card className="p-6">
            <h3 className="font-semibold mb-2">Create New Agent</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Build a new AI agent with our visual builder
            </p>
            <Link href="/dashboard/agents/new">
              <Button className="w-full">Create Agent</Button>
            </Link>
          </Card>

          <Card className="p-6">
            <h3 className="font-semibold mb-2">View Conversations</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Monitor all your AI conversations
            </p>
            <Link href="/dashboard/conversations">
              <Button variant="outline" className="w-full">
                View All
              </Button>
            </Link>
          </Card>

          <Card className="p-6">
            <h3 className="font-semibold mb-2">Create Demo</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Share interactive demos with clients
            </p>
            <Link href="/dashboard/demos/new">
              <Button variant="outline" className="w-full">
                Create Demo
              </Button>
            </Link>
          </Card>
        </div>

        {/* Recent Agents */}
        <Card className="p-6">
          <h2 className="text-xl font-bold mb-4">Your Agents</h2>

          {agents && agents.length > 0 ? (
            <div className="space-y-4">
              {agents.map((agent) => (
                <div
                  key={agent.id}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50"
                >
                  <div>
                    <h3 className="font-medium">{agent.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {agent.industry || "No industry"} •{" "}
                      {agent.language || "en"}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Link href={`/dashboard/agents/${agent.id}`}>
                      <Button variant="outline" size="sm">
                        View
                      </Button>
                    </Link>
                    <Link href={`/dashboard/agents/${agent.id}/test`}>
                      <Button size="sm">Test</Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="mb-4 text-6xl">🤖</div>
              <h3 className="text-lg font-medium mb-2">No agents yet</h3>
              <p className="text-muted-foreground mb-4">
                Create your first AI agent to get started
              </p>
              <Link href="/dashboard/agents/new">
                <Button>Create Your First Agent</Button>
              </Link>
            </div>
          )}
        </Card>
      </main>
    </div>
  );
}
