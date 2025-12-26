const service = require("../services/library.service");
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

exports.borrow = async (req, res) => {
  try {
    res.status(201).json(await service.borrowBook(req.body.memberId, req.body.bookId));
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};

exports.returnBook = async (req, res) => {
  try {
    res.json(await service.returnBook(Number(req.params.id)));
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};

exports.overdue = async (_, res) => {
  res.json(await prisma.transaction.findMany({ where: { status: "overdue" }}));
};

exports.payFine = async (req, res) => {
  res.json(await service.payFine(Number(req.params.id)));
};