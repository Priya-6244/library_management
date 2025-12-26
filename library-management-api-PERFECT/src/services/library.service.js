const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();
const dayjs = require("dayjs");
const { canTransition } = require("../utils/stateMachine");

const MAX_BOOKS = 3;
const LOAN_DAYS = 14;
const FINE_PER_DAY = 0.5;

async function borrowBook(memberId, bookId) {
  const member = await prisma.member.findUnique({ where: { id: memberId } });
  if (!member || member.status === "suspended") throw new Error("Member blocked");

  const unpaid = await prisma.fine.findFirst({ where: { memberId, paid_at: null }});
  if (unpaid) throw new Error("Unpaid fines");

  const count = await prisma.transaction.count({
    where: { memberId, status: "active" }
  });
  if (count >= MAX_BOOKS) throw new Error("Borrow limit exceeded");

  const book = await prisma.book.findUnique({ where: { id: bookId }});
  if (book.available_copies <= 0 || !canTransition(book.status, "borrowed"))
    throw new Error("Book unavailable");

  await prisma.book.update({
    where: { id: bookId },
    data: { status: "borrowed", available_copies: { decrement: 1 } }
  });

  return prisma.transaction.create({
    data: {
      memberId,
      bookId,
      borrowed_at: new Date(),
      due_date: dayjs().add(LOAN_DAYS, "day").toDate(),
      status: "active"
    }
  });
}

async function returnBook(id) {
  const tx = await prisma.transaction.findUnique({ where: { id } });
  if (!tx || tx.status !== "active") throw new Error("Invalid transaction");

  let fine = 0;
  if (dayjs().isAfter(tx.due_date)) {
    const days = dayjs().diff(dayjs(tx.due_date), "day");
    fine = days * FINE_PER_DAY;
    await prisma.fine.create({
      data: { memberId: tx.memberId, transactionId: id, amount: fine }
    });

    const overdueCount = await prisma.transaction.count({
      where: { memberId: tx.memberId, status: "overdue" }
    });
    if (overdueCount + 1 >= 3) {
      await prisma.member.update({
        where: { id: tx.memberId },
        data: { status: "suspended" }
      });
    }
  }

  await prisma.book.update({
    where: { id: tx.bookId },
    data: { status: "available", available_copies: { increment: 1 } }
  });

  return prisma.transaction.update({
    where: { id },
    data: {
      status: fine > 0 ? "overdue" : "returned",
      returned_at: new Date()
    }
  });
}

async function payFine(id) {
  return prisma.fine.update({
    where: { id },
    data: { paid_at: new Date() }
  });
}

module.exports = { borrowBook, returnBook, payFine };