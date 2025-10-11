"use client";

import type React from "react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/contexts/auth-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { AlertCircle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import FAShipIcon from "@/components/ui/fa-ship";
import { useTheme } from "next-themes";
import type { UserRole } from "@/types";

function ThemeLogo() {
  const { theme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);
  if (!mounted)
    return (
      <FAShipIcon
        className="w-12 h-12 rounded-full shadow-lg p-1 text-blue-500 dark:text-cyan-400 bg-white dark:bg-zinc-900"
        size="2x"
      />
    );
  const isDark = theme === "dark" || resolvedTheme === "dark";
  return (
    <FAShipIcon
      className={`w-12 h-12 rounded-full shadow-lg p-1 ${
        isDark ? "text-cyan-400 bg-zinc-900" : "text-blue-500 bg-white"
      }`}
      size="2x"
    />
  );
}

export default function SignUpPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState<UserRole>("voyager");
  const [voyagerId, setVoyagerId] = useState("");
  const [locale, setLocale] = useState("en");
  const [loading, setLoading] = useState(false);
  const { signUp, isFirebaseConfigured } = useAuth();
  const router = useRouter();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await signUp(email, password, name, role, voyagerId || undefined, locale);
      toast({
        title: "Success",
        description: "Account created successfully",
      });
      router.push("/dashboard");
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to create account",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-blue-50 via-white to-blue-100 dark:from-zinc-900 dark:via-zinc-950 dark:to-zinc-900 transition-colors p-4">
      <Card className="w-full max-w-md rounded-3xl shadow-2xl bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md">
        <CardHeader className="text-center">
          <div className="mb-4 flex justify-center">
            <ThemeLogo />
          </div>
          <CardTitle className="text-2xl font-extrabold text-zinc-900 dark:text-white">
            Sign Up
          </CardTitle>
          <CardDescription className="text-zinc-700 dark:text-zinc-200">
            Create your account to get started
          </CardDescription>
        </CardHeader>
        <CardContent>
          {!isFirebaseConfigured && (
            <Alert variant="destructive" className="mb-4">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Configuration Required</AlertTitle>
              <AlertDescription>
                Firebase is not configured. Please add Firebase environment
                variables to use authentication.
              </AlertDescription>
            </Alert>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label
                htmlFor="name"
                className="text-zinc-900 dark:text-zinc-100"
              >
                Full Name
              </Label>
              <Input
                id="name"
                type="text"
                placeholder="John Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                disabled={!isFirebaseConfigured}
              />
            </div>
            <div className="space-y-2">
              <Label
                htmlFor="voyagerId"
                className="text-zinc-900 dark:text-zinc-100"
              >
                Voyager ID
              </Label>
              <Input
                id="voyagerId"
                type="text"
                placeholder="VGR-123456"
                value={voyagerId}
                onChange={(e) => setVoyagerId(e.target.value)}
                disabled={!isFirebaseConfigured}
              />
            </div>
            <div className="space-y-2">
              <Label
                htmlFor="email"
                className="text-zinc-900 dark:text-zinc-100"
              >
                Email
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="voyager@cruise.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={!isFirebaseConfigured}
              />
            </div>
            <div className="space-y-2">
              <Label
                htmlFor="password"
                className="text-zinc-900 dark:text-zinc-100"
              >
                Password
              </Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
                disabled={!isFirebaseConfigured}
              />
            </div>
            <Button
              type="submit"
              className="w-full rounded-full font-bold shadow bg-gradient-to-r from-blue-500 to-cyan-500 text-white hover:from-blue-600 hover:to-cyan-600 transition"
              disabled={loading || !isFirebaseConfigured}
            >
              {loading ? "Signing up..." : "Sign Up"}
            </Button>
          </form>
          <div className="mt-4 text-center text-sm">
            <span className="text-zinc-700 dark:text-zinc-200">
              Already have an account?{" "}
            </span>
            <Link
              href="/auth/signin"
              className="text-blue-600 dark:text-cyan-400 hover:underline font-semibold"
            >
              Sign In
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
