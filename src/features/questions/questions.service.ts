import type { PrismaClient } from "@prisma/client";
import { QuestionStatus } from "@prisma/client";

export async function submitQuestion(
  studentId: string,
  content: string,
  prisma: PrismaClient,
) {
  return prisma.question.create({
    data: {
      content,
      studentId,
      status: QuestionStatus.PENDING,
    },
  });
}

export async function getApprovedQuestions(prisma: PrismaClient) {
  return prisma.question.findMany({
    where: { status: QuestionStatus.APPROVED },
    orderBy: { createdAt: "desc" },
    include: {
      student: {
        select: { anonymousName: true },
      },
      answers: {
        orderBy: { createdAt: "asc" },
        include: {
          alumni: {
            include: { tags: true },
          },
        },
      },
    },
  });
}

export async function searchApprovedQuestions(
  {
    q,
    cursor,
    limit = 20,
  }: { q?: string; cursor?: string | null; limit?: number },
  prisma: PrismaClient,
) {
  const take = Math.min(limit, 50);
  const search = q?.trim();

  // One extra row tells us whether another page exists.
  const rows = await prisma.question.findMany({
    where: {
      status: QuestionStatus.APPROVED,
      ...(search && {
        content: { contains: search, mode: "insensitive" as const },
      }),
    },
    orderBy: [{ createdAt: "desc" }, { id: "desc" }],
    take: take + 1,
    ...(cursor && { cursor: { id: cursor }, skip: 1 }),
    include: {
      student: {
        select: { anonymousName: true },
      },
      answers: {
        orderBy: { createdAt: "asc" },
        include: {
          alumni: {
            include: { tags: true },
          },
        },
      },
    },
  });

  const items = rows.slice(0, take);
  const nextCursor = rows.length > take ? items[items.length - 1].id : undefined;

  return { items, nextCursor };
}

export async function getAnswersForQuestion(
  questionId: string,
  prisma: PrismaClient,
) {
  return prisma.answer.findMany({
    where: { questionId },
    orderBy: { createdAt: "asc" },
    include: {
      alumni: {
        include: { tags: true },
      },
    },
  });
}

export async function postAnswer(
  alumniId: string,
  questionId: string,
  content: string,
  prisma: PrismaClient,
) {
  return prisma.answer.create({
    data: {
      content,
      questionId,
      alumniId,
    },
    include: {
      alumni: {
        include: { tags: true },
      },
    },
  });
}

export async function getStudentQuestions(
  studentId: string,
  prisma: PrismaClient,
) {
  return prisma.question.findMany({
    where: { studentId },
    orderBy: { createdAt: "desc" },
    include: {
      answers: true,
    },
  });
}
