"use client";

import { useState, useEffect } from "react";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, LogOut, User as UserIcon, Mail, Calendar } from "lucide-react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { toast } from "sonner";

export default function Dashboard() {
  const router = useRouter();
  const { data: session, isPending, error } = authClient.useSession();
  
  const [isEditing, setIsEditing] = useState(false);
  const [image, setImage] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  // Derive values from session instead of storing in state
  const name = session?.user?.name || "";
  const email = session?.user?.email || "";
  const imagePreview = session?.user?.image || null;

  const [editName, setEditName] = useState("");
  const [editEmail, setEditEmail] = useState("");
  const [editImagePreview, setEditImagePreview] = useState<string | null>(null);

  useEffect(() => {
    if (!isPending && !session) {
      router.push("/login");
    }
  }, [session, isPending, router]);

  useEffect(() => {
    if (session?.user) {
      setEditName(session.user.name || "");
      setEditEmail(session.user.email || "");
      setEditImagePreview(session.user.image || null);
    }
  }, [session]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleLogout = async () => {
    setLoading(true);
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          router.push("/login");
        },
      },
    });
    setLoading(false);
  };

  const handleUpdateProfile = async () => {
    setLoading(true);
    try {
      let imageUrl = editImagePreview;
      
      // Convert image to base64 if a new image was selected
      if (image) {
        imageUrl = await convertImageToBase64(image);
      }

      await authClient.updateUser({
        name: editName,
        image: imageUrl || undefined,
      });

      toast.success("Profile updated successfully!");
      setIsEditing(false);
      setImage(null);
    } catch (error: any) {
      toast.error(error.message || "Failed to update profile");
    }
    setLoading(false);
  };

  const convertImageToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  if (isPending) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
        <Loader2 className="h-8 w-8 animate-spin text-slate-600" />
      </div>
    );
  }

  if (!session) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 p-4 md:p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-slate-100">
              Dashboard
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Welcome back, {session.user.name}!
            </p>
          </div>
          <Button
            onClick={handleLogout}
            disabled={loading}
            variant="destructive"
            className="w-full sm:w-auto"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin mr-2" />
            ) : (
              <LogOut className="h-4 w-4 mr-2" />
            )}
            Logout
          </Button>
        </div>

        {/* Profile Card */}
        <Card>
          <CardHeader>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <CardTitle className="text-lg md:text-xl">Profile Information</CardTitle>
                <CardDescription className="text-xs md:text-sm">
                  View and manage your account details
                </CardDescription>
              </div>
              {!isEditing && (
                <Button
                  onClick={() => setIsEditing(true)}
                  variant="outline"
                  size="sm"
                  className="w-full sm:w-auto"
                >
                  Edit Profile
                </Button>
              )}
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Profile Picture */}
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <div className="relative">
                {(isEditing ? editImagePreview : imagePreview) ? (
                  <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-slate-200 dark:border-slate-700">
                    <Image
                      src={(isEditing ? editImagePreview : imagePreview) || ""}
                      alt="Profile"
                      width={96}
                      height={96}
                      className="object-cover w-full h-full"
                    />
                  </div>
                ) : (
                  <div className="w-24 h-24 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center border-4 border-slate-200 dark:border-slate-700">
                    <UserIcon className="h-12 w-12 text-slate-400" />
                  </div>
                )}
              </div>
              {isEditing && (
                <div className="flex-1 w-full">
                  <Label htmlFor="profile-image" className="text-sm font-medium">
                    Update Profile Picture
                  </Label>
                  <Input
                    id="profile-image"
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="mt-2"
                  />
                </div>
              )}
            </div>

            {/* User Information */}
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name" className="flex items-center gap-2">
                  <UserIcon className="h-4 w-4" />
                  Name
                </Label>
                <Input
                  id="name"
                  value={isEditing ? editName : name}
                  onChange={(e) => setEditName(e.target.value)}
                  disabled={!isEditing}
                  className="w-full"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={isEditing ? editEmail : email}
                  onChange={(e) => setEditEmail(e.target.value)}
                  disabled={!isEditing}
                  className="w-full"
                />
              </div>
            </div>

            {/* Account Details */}
            <div className="pt-4 border-t border-slate-200 dark:border-slate-700">
              <h3 className="text-sm font-semibold mb-3 text-slate-700 dark:text-slate-300">
                Account Details
              </h3>
              <div className="grid gap-3 md:grid-cols-2 text-sm">
                <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                  <Calendar className="h-4 w-4" />
                  <span>
                    Member since:{" "}
                    {new Date(session.user.createdAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                  <Mail className="h-4 w-4" />
                  <span>User ID: {session.user.id.slice(0, 8)}...</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            {isEditing && (
              <div className="flex flex-col sm:flex-row gap-3 pt-4">
                <Button
                  onClick={handleUpdateProfile}
                  disabled={loading}
                  className="w-full sm:flex-1"
                >
                  {loading ? (
                    <Loader2 className="h-4 w-4 animate-spin mr-2" />
                  ) : null}
                  Save Changes
                </Button>
                <Button
                  onClick={() => {
                    setIsEditing(false);
                    setEditName(session?.user?.name || "");
                    setEditEmail(session?.user?.email || "");
                    setEditImagePreview(session?.user?.image || null);
                    setImage(null);
                  }}
                  variant="outline"
                  className="w-full sm:flex-1"
                >
                  Cancel
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Additional Info Card */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg md:text-xl">Session Information</CardTitle>
            <CardDescription className="text-xs md:text-sm">
              Your current session details
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 text-sm">
              <div className="flex flex-col sm:flex-row sm:justify-between py-2 border-b border-slate-200 dark:border-slate-700">
                <span className="font-medium text-slate-700 dark:text-slate-300">Session ID:</span>
                <span className="text-slate-600 dark:text-slate-400 break-all">
                  {session.session.id.slice(0, 16)}...
                </span>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between py-2 border-b border-slate-200 dark:border-slate-700">
                <span className="font-medium text-slate-700 dark:text-slate-300">Expires At:</span>
                <span className="text-slate-600 dark:text-slate-400">
                  {new Date(session.session.expiresAt).toLocaleString()}
                </span>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between py-2">
                <span className="font-medium text-slate-700 dark:text-slate-300">Status:</span>
                <span className="text-green-600 dark:text-green-400 font-medium">Active</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}