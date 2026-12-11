import { QuestionBoard } from "@/features/questions";

export default function AlumniQuestionsPage() {
  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl font-bold">Questions board</h1>
        <p className="text-muted-foreground">
          Approved questions from students. Share your experience.
        </p>
      </div>
      <QuestionBoard />
    </div>
  );
}
