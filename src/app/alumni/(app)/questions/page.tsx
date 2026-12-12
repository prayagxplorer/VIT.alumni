import { createCaller } from "@/server/api/caller";
import { createTRPCContext } from "@/server/api/trpc";
import { QuestionBoard } from "@/features/questions";
import { PageHeader } from "@/components/shared";

export default async function AlumniQuestionsPage() {
  const ctx = await createTRPCContext();
  const caller = createCaller(ctx);
  const profile = await caller.profiles.getAlumniProfile();

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <PageHeader
        title="Answer questions"
        description="Approved questions from students. Share what you've learned — your name, role and expertise appear with your answer."
      />
      <QuestionBoard currentAlumniId={profile?.id} />
    </div>
  );
}
