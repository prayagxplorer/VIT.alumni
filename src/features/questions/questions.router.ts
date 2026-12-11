import { TRPCError } from "@trpc/server";
import { z } from "zod";
import {
  createTRPCRouter,
  baseProcedure,
  studentProcedure,
  alumniProcedure,
} from "@/server/api/trpc";
import { submitQuestionSchema, postAnswerSchema } from "./questions.schema";
import {
  submitQuestion,
  getApprovedQuestions,
  searchApprovedQuestions,
  postAnswer,
  getStudentQuestions,
} from "./questions.service";

export const questionsRouter = createTRPCRouter({
  submitQuestion: studentProcedure()
    .input(submitQuestionSchema)
    .mutation(async ({ ctx, input }) => {
      const profile = await ctx.db.studentProfile.findUnique({
        where: { userId: ctx.user.id },
      });
      if (!profile) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Student profile required",
        });
      }
      return submitQuestion(profile.id, input.content, ctx.db);
    }),

  getApprovedQuestions: baseProcedure.query(async ({ ctx }) => {
    return getApprovedQuestions(ctx.db);
  }),

  searchApproved: baseProcedure
    .input(
      z.object({
        q: z.string().max(200).optional(),
        cursor: z.string().nullish(),
        limit: z.number().int().min(1).max(50).optional(),
      }),
    )
    .query(async ({ ctx, input }) => {
      return searchApprovedQuestions(input, ctx.db);
    }),

  postAnswer: alumniProcedure()
    .input(postAnswerSchema)
    .mutation(async ({ ctx, input }) => {
      const profile = await ctx.db.alumniProfile.findUnique({
        where: { userId: ctx.user.id },
      });
      if (!profile) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Alumni profile required",
        });
      }
      return postAnswer(profile.id, input.questionId, input.content, ctx.db);
    }),

  getMyQuestions: studentProcedure().query(async ({ ctx }) => {
    const profile = await ctx.db.studentProfile.findUnique({
      where: { userId: ctx.user.id },
    });
    if (!profile) {
      return [];
    }
    return getStudentQuestions(profile.id, ctx.db);
  }),
});
