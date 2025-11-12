"use client";

import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Menu, X, UserCircle, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";
import ThemeToggle from "./ThemeToggle";
import { useSession } from "@/context/SessionContext";
import { supabase } from "@/integrations/supabase/client";
import { showSuccess, showError } from "@/utils/toast";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"; // Import Avatar components

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { session, user, isLoading: isSessionLoading } = useSession(); // Get user from session
  const isAuthenticated = !!session;
  const [userProfile, setUserProfile] = useState<{ username: string; avatar_url: string } | null>(null);
  const [isProfileLoading, setIsProfileLoading] = useState(true);

  useEffect(() => {
    const fetchUserProfile = async () => {
      if (user) {
        setIsProfileLoading(true);
        try {
          const { data, error } = await supabase
            .from("profiles")
            .select("username, avatar_url")
            .eq("id", user.id)
            .single();

          if (error && error.code !== 'PGRST116') { // PGRST116 means no rows found, which is fine for new users
            throw error;
          }

          setUserProfile({
            username: data?.username || user.email?.split('@')[0] || "User",
            avatar_url: data?.avatar_url || "",
          });
        } catch (error: any) {
          console.error("Error fetching user profile for navbar:", error.message);
          setUserProfile({
            username: user.email?.split('@')[0] || "User",
            avatar_url: "",
          });
        } finally {
          setIsProfileLoading(false);
        }
      } else {
        setUserProfile(null);
        setIsProfileLoading(false);
      }
    };

    if (!isSessionLoading) {
      fetchUserProfile();
    }
  }, [user, isSessionLoading]);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: "Store", path: "/store" },
    { name: "Our Games", path: "/our-games" },
    { name: "About Us", path: "/about-us" },
  ];

  const handleLogout = async () => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) {
        showError(error.message);
      } else {
        showSuccess("Logged out successfully!");
        // The SessionContext will handle navigation to /login on SIGNED_OUT event
      }
    } catch (error: any) {
      showError(error.message || "An unexpected error occurred during logout.");
    } finally {
      setIsOpen(false); // Close mobile menu after logout
    }
  };

  const displayUsername = userProfile?.username || user?.email?.split('@')[0] || "User";
  const displayAvatarUrl = userProfile?.avatar_url || `https://ui-avatars.com/api/?name=${displayUsername}&background=random&color=fff`;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm shadow-md">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2">
          <img src="/assets/images/ALONESHER_WEBSITE_LOGO.png" alt="Alonesher Productions Logo" className="h-12 w-auto" width="auto" height="48" /> {/* Changed h-8 to h-12 and height to 48 */}
          <span className="text-2xl font-bold text-foreground hidden sm:block">Alonesher Productions</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="text-foreground hover:text-brand-accent transition-colors duration-300 text-lg font-medium"
            >
              {link.name}
            </Link>
          ))}
          {!isSessionLoading && !isProfileLoading && (
            isAuthenticated ? (
              <>
                <Link to="/user-profile" className="flex items-center gap-2 text-foreground hover:text-brand-accent transition-colors duration-300 text-lg font-medium">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={displayAvatarUrl} alt={displayUsername} />
                    <AvatarFallback className="bg-brand-accent text-brand-accent-foreground text-sm">
                      {displayUsername.charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <span>{displayUsername}</span>
                </Link>
                <Button variant="ghost" onClick={handleLogout} className="text-foreground hover:text-brand-accent transition-colors duration-300 text-lg font-medium flex items-center gap-1">
                  <LogOut size={20} /> Logout
                </Button>
              </>
            ) : (
              <>
                <Link to="/signup" className="text-foreground hover:text-brand-accent transition-colors duration-300 text-lg font-medium">
                  SignUp
                </Link>
                <Link to="/login" className="text-foreground hover:text-brand-accent transition-colors duration-300 text-lg font-medium">
                  Login
                </Link>
              </>
            )
          )}
          <ThemeToggle />
        </div>

        {/* Mobile Menu Button and Theme Toggle */}
        <div className="md:hidden flex items-center gap-4">
          <ThemeToggle />
          <button onClick={() => setIsOpen(!isOpen)} className="text-foreground focus:outline-none">
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div
        className={cn(
          "md:hidden bg-background/95 backdrop-blur-md fixed inset-x-0 top-[72px] transition-all duration-300 ease-in-out overflow-hidden",
          isOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <div className="flex flex-col items-center py-4 space-y-4">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="text-foreground hover:text-brand-accent transition-colors duration-300 text-xl font-medium py-2 w-full text-center"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          {!isSessionLoading && !isProfileLoading && (
            isAuthenticated ? (
              <>
                <Link to="/user-profile" className="flex items-center gap-2 text-foreground hover:text-brand-accent transition-colors duration-300 text-xl font-medium py-2 w-full text-center" onClick={() => setIsOpen(false)}>
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={displayAvatarUrl} alt={displayUsername} />
                    <AvatarFallback className="bg-brand-accent text-brand-accent-foreground text-lg">
                      {displayUsername.charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <span>{displayUsername}</span>
                </Link>
                <Button variant="ghost" onClick={handleLogout} className="text-foreground hover:text-brand-accent transition-colors duration-300 text-xl font-medium py-2 w-full text-center">
                  <LogOut size={20} /> Logout
                </Button>
              </>
            ) : (
              <>
                <Link to="/signup" className="text-foreground hover:text-brand-accent transition-colors duration-300 text-xl font-medium py-2 w-full text-center" onClick={() => setIsOpen(false)}>
                  SignUp
                </Link>
                <Link to="/login" className="text-foreground hover:text-brand-accent transition-colors duration-300 text-xl font-medium py-2 w-full text-center" onClick={() => setIsOpen(false)}>
                  Login
                </Link>
              </>
            )
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;