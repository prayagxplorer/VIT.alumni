"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Check, LoaderCircle, Plus, X } from "lucide-react";
import { api } from "@/lib/trpc/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export function AlumniProfileForm() {
  const router = useRouter();
  const { data: existingTags } = api.profiles.getAllTags.useQuery();
  const [displayName, setDisplayName] = useState("");
  const [company, setCompany] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [graduationYear, setGraduationYear] = useState(new Date().getFullYear());
  const [bio, setBio] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [newTag, setNewTag] = useState("");

  const createProfile = api.profiles.createAlumniProfile.useMutation({
    onSuccess: () => {
      toast.success("Profile saved");
      router.push("/alumni/dashboard");
      router.refresh();
    },
    onError: (err) => toast.error(err.message),
  });

  function toggleTag(name: string) {
    setSelectedTags((prev) =>
      prev.includes(name) ? prev.filter((t) => t !== name) : [...prev, name],
    );
  }

  function addNewTag() {
    const trimmed = newTag.trim().toLowerCase();
    if (!trimmed || selectedTags.includes(trimmed)) return;
    setSelectedTags((prev) => [...prev, trimmed]);
    setNewTag("");
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (selectedTags.length === 0) {
      toast.error("Select at least one profession tag");
      return;
    }
    createProfile.mutate({
      displayName,
      company,
      jobTitle,
      graduationYear,
      bio: bio || undefined,
      tagNames: selectedTags,
    });
  }

  const existingNames = new Set(existingTags?.map((t) => t.name));
  const customTags = selectedTags.filter((t) => !existingNames.has(t));

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="space-y-2">
        <Label htmlFor="displayName">Display name</Label>
        <Input id="displayName" autoComplete="name" value={displayName} onChange={(e) => setDisplayName(e.target.value)} required />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="jobTitle">Job title</Label>
          <Input id="jobTitle" autoComplete="organization-title" placeholder="e.g. Product Manager" value={jobTitle} onChange={(e) => setJobTitle(e.target.value)} required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="company">Company</Label>
          <Input id="company" autoComplete="organization" value={company} onChange={(e) => setCompany(e.target.value)} required />
        </div>
      </div>
      <div className="space-y-2 sm:max-w-[200px]">
        <Label htmlFor="gradYear">Graduation year</Label>
        <Input id="gradYear" type="number" inputMode="numeric" value={graduationYear} onChange={(e) => setGraduationYear(Number(e.target.value))} required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="bio">
          Short bio <span className="font-normal text-muted-foreground">(optional)</span>
        </Label>
        <Textarea id="bio" value={bio} onChange={(e) => setBio(e.target.value)} rows={3} placeholder="What you work on and what you're happy to help with." />
      </div>

      <fieldset className="space-y-3">
        <legend className="text-sm font-medium text-foreground">Areas of expertise</legend>
        <p className="text-xs text-muted-foreground">
          Pick at least one. These appear on your answers.
        </p>
        {existingTags && existingTags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {existingTags.map((tag) => {
              const selected = selectedTags.includes(tag.name);
              return (
                <button
                  key={tag.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => toggleTag(tag.name)}
                  className={cn(
                    "inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border px-3.5 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    selected
                      ? "border-primary bg-primary text-primary-foreground"
                      : "bg-card text-muted-foreground hover:border-muted-foreground/40 hover:text-foreground",
                  )}
                >
                  {selected && <Check className="h-3.5 w-3.5" aria-hidden />}
                  {tag.name}
                </button>
              );
            })}
          </div>
        )}
        <div className="flex gap-2">
          <Input
            aria-label="Add a new expertise tag"
            placeholder="Add your own, e.g. data science"
            value={newTag}
            onChange={(e) => setNewTag(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addNewTag())}
          />
          <Button type="button" variant="outline" onClick={addNewTag} disabled={!newTag.trim()}>
            <Plus aria-hidden /> Add
          </Button>
        </div>
        {customTags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {customTags.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => toggleTag(t)}
                className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-primary bg-primary px-3.5 text-sm font-medium text-primary-foreground transition-colors duration-200 hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                aria-label={`Remove ${t}`}
              >
                {t}
                <X className="h-3.5 w-3.5" aria-hidden />
              </button>
            ))}
          </div>
        )}
      </fieldset>

      <div className="flex justify-end border-t pt-5">
        <Button type="submit" disabled={createProfile.isPending} className="w-full sm:w-auto">
          {createProfile.isPending && <LoaderCircle className="animate-spin" aria-hidden />}
          Save profile
        </Button>
      </div>
    </form>
  );
}
