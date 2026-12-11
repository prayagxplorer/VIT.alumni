import { QuestionStatus } from "@prisma/client";
import { createCaller } from "@/server/api/caller";
import { createTRPCContext } from "@/server/api/trpc";

function statusVariant(status: QuestionStatus): { tagClass: string; dotClass: string; textClass: string; text: string } {
  switch (status) {
    case QuestionStatus.PENDING:
      return { tagClass: "bg-outline-variant/30 border-outline-variant/50", dotClass: "bg-outline", textClass: "text-on-surface-variant", text: "Pending Review" };
    case QuestionStatus.APPROVED:
      return { tagClass: "bg-[#3B82F6]/10 border-[#3B82F6]/30", dotClass: "bg-[#3B82F6]", textClass: "text-[#3B82F6]", text: "Live" };
    case QuestionStatus.REJECTED:
      return { tagClass: "bg-error/10 border-error/30", dotClass: "bg-error", textClass: "text-error", text: "Rejected" };
    default:
      return { tagClass: "bg-outline-variant/30 border-outline-variant/50", dotClass: "bg-outline", textClass: "text-on-surface-variant", text: "Pending" };
  }
}

export default async function StudentDashboardPage() {
  const ctx = await createTRPCContext();
  const caller = createCaller(ctx);
  const myQuestions = await caller.questions.getMyQuestions();
  const feedQuestions = await caller.questions.getApprovedQuestions();

  return (
    <>
      <section className="flex-1 flex flex-col gap-xl">
        <header className="mb-4">
          <h1 className="font-headline-xl text-headline-lg-mobile md:text-headline-xl text-on-surface mb-2">Knowledge Exchange</h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant">Top answered questions from the community this week.</p>
        </header>

        <div className="flex gap-4 border-b border-white/5 pb-4 overflow-x-auto hide-scrollbar">
          <button className="font-label-md text-label-md text-primary border-b-2 border-primary pb-1 whitespace-nowrap">Trending Now</button>
        </div>

        <div className="flex flex-col gap-md mt-4">
          {feedQuestions.length === 0 ? (
            <p className="text-muted-foreground font-body-md">No questions on the board yet.</p>
          ) : (
            feedQuestions.map((q) => (
              <article key={q.id} className="bg-surface-container-low border border-white/5 rounded-xl p-6 hover:bg-surface-container hover:border-white/15 transition-all duration-200 group relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-[#A855F7] to-transparent opacity-50 group-hover:opacity-100 transition-opacity"></div>
                <div className="flex items-start justify-between gap-4 mb-3">
                  <h2 className="font-headline-md text-headline-md text-on-surface leading-tight">{q.content}</h2>
                </div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-tertiary/10 text-tertiary font-label-sm text-label-sm border border-tertiary/20">
                    <span className="material-symbols-outlined text-[14px]">sell</span> General
                  </span>
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    Asked by {q.student.anonymousName} • {new Date(q.createdAt).toLocaleDateString()}
                  </span>
                </div>
                {q.answers.length > 0 && (
                  <div className="pl-lg border-l-2 border-electric-blue/20 relative mt-4">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="material-symbols-outlined text-tertiary text-[16px]">check_circle</span>
                      <span className="font-label-sm text-label-sm text-tertiary">Top Answer by {q.answers[0].alumni.displayName}</span>
                    </div>
                    <p className="font-body-md text-body-md text-on-surface-variant line-clamp-3">{q.answers[0].content}</p>
                  </div>
                )}
              </article>
            ))
          )}
        </div>
      </section>

      <aside className="w-full xl:w-80 flex flex-col gap-6">
        <div className="grid grid-cols-1 gap-4">
          <div className="glass-panel p-4 rounded-xl flex flex-col items-center justify-center text-center">
            <span className="font-headline-lg text-headline-lg text-primary mb-1">{myQuestions.length}</span>
            <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Questions Asked</span>
          </div>
        </div>

        <div className="bg-surface-container-low border border-white/5 rounded-xl flex flex-col overflow-hidden">
          <div className="px-5 py-4 border-b border-white/5 flex items-center justify-between bg-surface-container/50">
            <h3 className="font-headline-md text-[18px] text-on-surface">My Questions Status</h3>
            <span className="material-symbols-outlined text-on-surface-variant">history</span>
          </div>
          <div className="flex flex-col p-2">
            {myQuestions.length === 0 ? (
              <p className="p-3 text-sm text-muted-foreground font-body-md">You have not asked any questions yet.</p>
            ) : (
              myQuestions.map((q) => {
                const sv = statusVariant(q.status);
                return (
                  <div key={q.id} className="p-3 hover:bg-white/5 rounded-lg transition-colors cursor-pointer group border-t border-white/5 first:border-0">
                    <div className="flex items-center justify-between mb-1">
                      <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full border ${sv.tagClass}`}>
                        <span className={`w-2 h-2 rounded-full ${sv.dotClass}`}></span>
                        <span className={`font-label-sm text-[10px] uppercase tracking-wide ${sv.textClass}`}>{sv.text}</span>
                      </span>
                      <span className="font-label-sm text-[10px] text-on-surface-variant">{new Date(q.createdAt).toLocaleDateString()}</span>
                    </div>
                    <p className="font-label-md text-label-md text-on-surface line-clamp-2 mt-1 group-hover:text-primary transition-colors">{q.content}</p>
                    {q.status === QuestionStatus.REJECTED && q.rejectionReason && (
                      <p className="text-xs text-error mt-1">{q.rejectionReason}</p>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      </aside>
    </>
  );
}
