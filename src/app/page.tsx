import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <span className="text-white font-bold text-lg">B</span>
            </div>
            <span className="text-xl font-bold">BuildMyAgent</span>
          </div>

          <div className="flex items-center gap-4">
            <Link href="/login">
              <Button variant="ghost">Login</Button>
            </Link>
            <Link href="/register">
              <Button>Sign Up</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <div className="mx-auto max-w-3xl space-y-8">
          <h1 className="text-5xl font-bold tracking-tight sm:text-6xl">
            Build AI Agents for Your
            <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
              {" "}
              Clients{" "}
            </span>
            in Minutes
          </h1>

          <p className="text-xl text-muted-foreground">
            No-code platform to create, deploy, and manage AI chatbots for your
            agency clients. Reactivate dead leads, book appointments, and close
            more deals.
          </p>

          <div className="flex justify-center gap-4">
            <Link href="/register">
              <Button size="lg" className="text-lg">
                Start Free Trial
              </Button>
            </Link>
            <Link href="/demo">
              <Button size="lg" variant="outline" className="text-lg">
                View Demo
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-lg border bg-card p-6 text-card-foreground shadow-sm">
            <div className="mb-4">
              <div className="h-12 w-12 rounded-lg bg-blue-500/10 flex items-center justify-center">
                <span className="text-2xl">⚡</span>
              </div>
            </div>
            <h3 className="mb-2 text-xl font-semibold">Visual Builder</h3>
            <p className="text-muted-foreground">
              Create AI agents with drag-and-drop. No coding required.
            </p>
          </div>

          <div className="rounded-lg border bg-card p-6 text-card-foreground shadow-sm">
            <div className="mb-4">
              <div className="h-12 w-12 rounded-lg bg-purple-500/10 flex items-center justify-center">
                <span className="text-2xl">💬</span>
              </div>
            </div>
            <h3 className="mb-2 text-xl font-semibold">Smart Conversations</h3>
            <p className="text-muted-foreground">
              AI that actually understands and qualifies your leads.
            </p>
          </div>

          <div className="rounded-lg border bg-card p-6 text-card-foreground shadow-sm">
            <div className="mb-4">
              <div className="h-12 w-12 rounded-lg bg-green-500/10 flex items-center justify-center">
                <span className="text-2xl">👥</span>
              </div>
            </div>
            <h3 className="mb-2 text-xl font-semibold">White-Label</h3>
            <p className="text-muted-foreground">
              Brand it as your own. Sub-accounts for all clients.
            </p>
          </div>

          <div className="rounded-lg border bg-card p-6 text-card-foreground shadow-sm">
            <div className="mb-4">
              <div className="h-12 w-12 rounded-lg bg-orange-500/10 flex items-center justify-center">
                <span className="text-2xl">✨</span>
              </div>
            </div>
            <h3 className="mb-2 text-xl font-semibold">Integrations</h3>
            <p className="text-muted-foreground">
              Connect to CRMs, calendars, and webhooks instantly.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t bg-muted/50">
        <div className="container mx-auto px-4 py-20 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to 10x Your Agency?</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Join 500+ agencies using BuildMyAgent to automate sales.
          </p>
          <Link href="/register">
            <Button size="lg" className="text-lg">
              Get Started - Free
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
