"use client";

import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { supabase } from "@/lib/supabase";
import { showSuccess, showError, showLoading, dismissToast } from "@/utils/toast";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    const loadingToastId = showLoading("Logging in...");

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        showError(error.message);
      } else {
        showSuccess("Logged in successfully!");
        navigate("/"); // Navigate to home page after successful login
      }
    } catch (error: any) {
      showError(error.message || "An unexpected error occurred during login.");
    } finally {
      dismissToast(loadingToastId);
      setIsLoading(false);
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center py-16 bg-gradient-to-br from-neutral-dark to-primary text-neutral-light overflow-hidden p-4">
      <div className="absolute inset-0 z-0 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-accent/30 to-brand-secondary-accent/30 animate-gradient-shift"></div>
        <div className="absolute inset-0 bg-[url('/assets/images/hero-bg-d0123456.webp')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
      </div>
      <Card className="relative z-10 w-full max-w-md bg-card text-card-foreground border-border shadow-lg">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold">Log In</CardTitle>
          <CardDescription className="text-muted-foreground">
            Welcome back! Log in to your account.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="Enter your email"
                className="bg-input text-foreground border-border focus:ring-brand-accent"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={isLoading}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                className="bg-input text-foreground border-border focus:ring-brand-accent"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={isLoading}
              />
            </div>
            <Button type="submit" className="w-full bg-brand-accent hover:bg-brand-accent/90 text-brand-accent-foreground py-3 text-lg font-semibold transition-colors duration-300" disabled={isLoading}>
              {isLoading ? "Logging In..." : "Log In"}
            </Button>
          </form>
          <p className="text-center text-sm text-muted-foreground">
            Don't have an account?{" "}
            <Link to="/signup" className="text-brand-accent hover:underline font-medium">
              Sign Up
            </Link>
          </p>
        </CardContent>
      </Card>
    </section>
  );
};

export default Login;