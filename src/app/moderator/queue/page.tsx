import { ModerationQueue } from "@/features/moderation";
import { PageHeader } from "@/components/shared";

export default function ModeratorQueuePage() {
  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <PageHeader
        eyebrow="Moderation"
        title="Review queue"
        description="Approve questions to publish them to alumni, or send them back to the student with a note. Oldest first."
      />
      <ModerationQueue />
    </div>
  );
}
