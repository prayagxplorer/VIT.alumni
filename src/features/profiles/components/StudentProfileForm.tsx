"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowRight, LoaderCircle } from "lucide-react";
import { api } from "@/lib/trpc/client";
import { Button } from "@/components/ui/button";
import { Input, fieldClasses } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export function StudentProfileForm() {
  const router = useRouter();
  const [displayName, setDisplayName] = useState("");
  const [degree, setDegree] = useState("");
  const [yearOfStudy, setYearOfStudy] = useState(1);

  const createProfile = api.profiles.createStudentProfile.useMutation({
    onSuccess: () => {
      toast.success("Profile saved");
      router.push("/student/choose-name");
      router.refresh();
    },
    onError: (err) => toast.error(err.message),
  });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    createProfile.mutate({ displayName, degree, yearOfStudy });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="space-y-2">
        <Label htmlFor="displayName">Full name</Label>
        <Input
          id="displayName"
          autoComplete="name"
          value={displayName}
          onChange={(e) => setDisplayName(e.target.value)}
          required
        />
        <p className="text-xs text-muted-foreground">Kept private. Never shown on the board.</p>
      </div>
      <div className="grid gap-5 sm:grid-cols-[1fr_160px]">
        <div className="space-y-2">
          <Label htmlFor="degree">Degree / programme</Label>
          <Input
            id="degree"
            placeholder="e.g. B.Tech CSE"
            value={degree}
            onChange={(e) => setDegree(e.target.value)}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="year">Year of study</Label>
          <select
            id="year"
            className={cn(fieldClasses, "h-11 cursor-pointer py-2")}
            value={yearOfStudy}
            onChange={(e) => setYearOfStudy(Number(e.target.value))}
          >
            {[1, 2, 3, 4, 5, 6].map((y) => (
              <option key={y} value={y}>
                Year {y}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="flex justify-end border-t pt-5">
        <Button type="submit" disabled={createProfile.isPending} className="w-full sm:w-auto">
          {createProfile.isPending ? (
            <LoaderCircle className="animate-spin" aria-hidden />
          ) : null}
          Continue
          {!createProfile.isPending && <ArrowRight aria-hidden />}
        </Button>
      </div>
    </form>
  );
}
