"use client";

import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { supabase } from "@/lib/supabase";
import { showSuccess, showError, showLoading, dismissToast } from "@/utils/toast";

const SignUp = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    if (password !== confirmPassword) {
      showError("Passwords do not match.");
      setIsLoading(false);
      return;
    }

    const loadingToastId = showLoading("Creating your account...");

    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            username,
          },
        },
      });

      if (error) {
        showError(error.message);
      } else if (data.user) {
        showSuccess("Account created successfully! Please check your email to verify your account.");
        // Optionally navigate to a verification message page or login
        navigate("/login");
      } else {
        // This case might happen if email verification is required but no user data is returned immediately
        showSuccess("Registration successful! Please check your email to verify your account.");
        navigate("/login");
      }
    } catch (error: any) {
      showError(error.message || "An unexpected error occurred during signup.");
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
          <CardTitle className="text-3xl font-bold">Sign Up</CardTitle>
          <CardDescription className="text-muted-foreground">
            Create your account to explore our games.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                type="text"
                placeholder="Enter your username"
                className="bg-input text-foreground border-border focus:ring-brand-accent"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                disabled={isLoading}
              />
            </div>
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
            <div className="space-y-2">
              <Label htmlFor="confirm-password">Confirm Password</Label>
              <Input
                id="confirm-password"
                type="password"
                placeholder="Confirm your password"
                className="bg-input text-foreground border-border focus:ring-brand-accent"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                disabled={isLoading}
              />
            </div>
            <Button type="submit" className="w-full bg-brand-accent hover:bg-brand-accent/90 text-brand-accent-foreground py-3 text-lg font-semibold transition-colors duration-300" disabled={isLoading}>
              {isLoading ? "Signing Up..." : "Sign Up"}
            </Button>
          </form>
          <p className="text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link to="/login" className="text-brand-accent hover:underline font-medium">
              Log In
            </Link>
          </p>
        </CardContent>
      </Card>
    </section>
  );
};

export default SignUp;