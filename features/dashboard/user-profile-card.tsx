"use client";

import { User } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Profile } from "@/types";

export function UserProfileCard({ profile }: { profile: Profile | undefined }) {
  return (
    <Card className="border-[#d9e5eb] bg-[#ffffff] shadow-sm">
      <CardHeader>
        <CardTitle className="text-lg text-[#062364]">User Profile</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-start gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#0099b3]/10 text-[#0099b3]">
            <User className="h-7 w-7" />
          </div>
          <div className="space-y-1 text-sm">
            <p className="text-base font-semibold text-[#062364]">
              {profile?.full_name || "Complete your profile"}
            </p>
            <p className="text-[#36516d]">{profile?.email || "—"}</p>
            <p className="text-[#36516d]">{profile?.phone_number || "No phone"}</p>
            <p className="text-[#36516d]">
              {profile?.age ? `${profile.age} yrs` : "Age —"} · {profile?.gender || "Gender —"}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
