"use client";

import React, { useState, useEffect } from "react";
import { useSession } from "@/context/SessionContext";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { LogOut, Edit, Save, Loader2, Upload } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { showSuccess, showError, showLoading, dismissToast } from "@/utils/toast";
import { useNavigate } from "react-router-dom";
import { v4 as uuidv4 } from 'uuid'; // For unique file names

const UserProfile = () => {
  const { user, isLoading: isSessionLoading } = useSession();
  const navigate = useNavigate();

  const [profile, setProfile] = useState<{
    username: string;
    first_name: string;
    last_name: string;
    avatar_url: string;
  } | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploadingAvatar, setIsUploadingAvatar] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      if (user) {
        setLoadingProfile(true);
        try {
          const { data, error } = await supabase
            .from("profiles")
            .select("username, first_name, last_name, avatar_url")
            .eq("id", user.id)
            .single();

          if (error && error.code !== 'PGRST116') { // PGRST116 means no rows found, which is fine for new users
            throw error;
          }

          setProfile({
            username: data?.username || user.email?.split('@')[0] || "",
            first_name: data?.first_name || "",
            last_name: data?.last_name || "",
            avatar_url: data?.avatar_url || "",
          });
        } catch (error: any) {
          console.error("Error fetching profile:", error.message);
          showError("Failed to load profile data.");
          setProfile({
            username: user.email?.split('@')[0] || "",
            first_name: "",
            last_name: "",
            avatar_url: "",
          });
        } finally {
          setLoadingProfile(false);
        }
      } else {
        setLoadingProfile(false);
      }
    };

    if (!isSessionLoading) {
      fetchProfile();
    }
  }, [user, isSessionLoading]);

  const handleLogout = async () => {
    const logoutToastId = showLoading("Logging out...");
    try {
      const { error } = await supabase.auth.signOut();
      if (error) {
        showError(error.message);
      } else {
        showSuccess("Logged out successfully!");
        navigate("/login");
      }
    } catch (error: any) {
      showError(error.message || "An unexpected error occurred during logout.");
    } finally {
      dismissToast(logoutToastId);
    }
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !profile) return;

    setIsSaving(true);
    const saveToastId = showLoading("Saving profile...");

    try {
      const { error } = await supabase
        .from("profiles")
        .upsert(
          {
            id: user.id,
            username: profile.username,
            first_name: profile.first_name,
            last_name: profile.last_name,
            avatar_url: profile.avatar_url,
            updated_at: new Date().toISOString(),
          },
          { onConflict: 'id' } // Use upsert to insert if not exists, update if exists
        );

      if (error) {
        throw error;
      }
      showSuccess("Profile updated successfully!");
      setIsEditing(false);
    } catch (error: any) {
      console.error("Error updating profile:", error.message);
      showError(error.message || "Failed to update profile.");
    } finally {
      dismissToast(saveToastId);
      setIsSaving(false);
    }
  };

  const handleAvatarUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    if (!user || !event.target.files || event.target.files.length === 0) {
      showError("Please select an image to upload.");
      return;
    }

    setIsUploadingAvatar(true);
    const uploadToastId = showLoading("Uploading avatar...");
    const file = event.target.files[0];
    const fileExtension = file.name.split('.').pop();
    const fileName = `${user.id}/${uuidv4()}.${fileExtension}`; // Unique file name per user

    try {
      // Upload avatar to Supabase storage
      const { error: uploadError } = await supabase.storage
        .from('avatars')
        .upload(fileName, file, {
          cacheControl: '3600',
          upsert: true,
        });

      if (uploadError) {
        throw uploadError;
      }

      // Get public URL
      const { data: publicUrlData } = supabase.storage
        .from('avatars')
        .getPublicUrl(fileName);

      if (!publicUrlData?.publicUrl) {
        throw new Error("Could not get public URL for avatar.");
      }

      // Update profile with new avatar URL
      const { error: updateError } = await supabase
        .from('profiles')
        .upsert(
          {
            id: user.id,
            avatar_url: publicUrlData.publicUrl,
            updated_at: new Date().toISOString(),
          },
          { onConflict: 'id' }
        );

      if (updateError) {
        throw updateError;
      }

      setProfile((prev) => prev ? { ...prev, avatar_url: publicUrlData.publicUrl } : null);
      showSuccess("Avatar uploaded successfully!");
    } catch (error: any) {
      console.error("Error uploading avatar:", error.message);
      showError(error.message || "Failed to upload avatar.");
    } finally {
      dismissToast(uploadToastId);
      setIsUploadingAvatar(false);
      event.target.value = ''; // Clear the input
    }
  };

  if (isSessionLoading || loadingProfile) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background text-foreground">
        <Loader2 className="h-8 w-8 animate-spin text-brand-accent" />
        <span className="sr-only">Loading...</span>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background text-foreground">
        <p>Please log in to view your profile.</p>
      </div>
    );
  }

  const currentUsername = profile?.username || user.email?.split('@')[0] || "User";
  const currentAvatarUrl = profile?.avatar_url || `https://ui-avatars.com/api/?name=${currentUsername}&background=random&color=fff`;

  return (
    <section className="relative min-h-screen flex items-center justify-center py-16 bg-gradient-to-br from-neutral-dark to-primary text-neutral-light overflow-hidden p-4">
      <div className="absolute inset-0 z-0 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-accent/30 to-brand-secondary-accent/30 animate-gradient-shift"></div>
        <div className="absolute inset-0 bg-[url('/assets/images/hero-bg-d0123456.webp')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
      </div>
      <Card className="relative z-10 w-full max-w-md bg-card text-card-foreground border-border shadow-lg">
        <CardHeader className="text-center">
          <div className="relative w-24 h-24 mx-auto mb-4">
            <Avatar className="h-24 w-24">
              <AvatarImage src={currentAvatarUrl} alt={currentUsername} />
              <AvatarFallback className="bg-brand-accent text-brand-accent-foreground text-2xl">
                {currentUsername.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            {isEditing && (
              <Label htmlFor="avatar-upload" className="absolute bottom-0 right-0 bg-brand-accent text-brand-accent-foreground p-2 rounded-full cursor-pointer hover:bg-brand-accent/90 transition-colors">
                <Upload size={18} />
                <Input
                  id="avatar-upload"
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleAvatarUpload}
                  disabled={isUploadingAvatar}
                />
                <span className="sr-only">Upload Avatar</span>
              </Label>
            )}
          </div>
          <CardTitle className="text-3xl font-bold">{currentUsername}</CardTitle>
          <CardDescription className="text-muted-foreground">{user.email}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <form onSubmit={handleUpdateProfile} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                type="text"
                placeholder="Enter your username"
                className="bg-input text-foreground border-border focus:ring-brand-accent"
                value={profile?.username || ""}
                onChange={(e) => setProfile((prev) => prev ? { ...prev, username: e.target.value } : null)}
                required
                disabled={!isEditing || isSaving}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="first_name">First Name</Label>
              <Input
                id="first_name"
                type="text"
                placeholder="Enter your first name"
                className="bg-input text-foreground border-border focus:ring-brand-accent"
                value={profile?.first_name || ""}
                onChange={(e) => setProfile((prev) => prev ? { ...prev, first_name: e.target.value } : null)}
                disabled={!isEditing || isSaving}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="last_name">Last Name</Label>
              <Input
                id="last_name"
                type="text"
                placeholder="Enter your last name"
                className="bg-input text-foreground border-border focus:ring-brand-accent"
                value={profile?.last_name || ""}
                onChange={(e) => setProfile((prev) => prev ? { ...prev, last_name: e.target.value } : null)}
                disabled={!isEditing || isSaving}
              />
            </div>

            {isEditing ? (
              <Button type="submit" className="w-full bg-brand-accent hover:bg-brand-accent/90 text-brand-accent-foreground py-3 text-lg font-semibold transition-colors duration-300" disabled={isSaving}>
                {isSaving ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <Save className="mr-2 h-5 w-5" />} Save Changes
              </Button>
            ) : (
              <Button type="button" onClick={() => setIsEditing(true)} className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground py-3 text-lg font-semibold transition-colors duration-300">
                <Edit className="mr-2 h-5 w-5" /> Edit Profile
              </Button>
            )}
          </form>
          <Button onClick={handleLogout} className="w-full bg-destructive hover:bg-destructive/90 text-destructive-foreground py-3 text-lg font-semibold transition-colors duration-300">
            <LogOut className="mr-2 h-5 w-5" /> Logout
          </Button>
        </CardContent>
      </Card>
    </section>
  );
};

export default UserProfile;