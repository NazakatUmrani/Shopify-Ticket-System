// app/models/Tickets.server.js
import db from "../db.server";

// get all tickets
export async function getTickets() {
  const tickets = await db.Ticket.findMany({ orderBy: { createdAt: "desc" } });
  return tickets;
}

// get ticket by ID
export async function getTicketById(id) {
  const ticket = await db.Ticket.findUnique({ where: { id: parseInt(id) } });
  return ticket;
}

// create ticket
export async function createTicket({ title, description }) {
  const ticket = await db.Ticket.create({
    data: { title, description, status: "pending" },
  });
  return ticket;
}

// update ticket
export async function updateTicket({ id, title, description, status }) {
  const ticket = db.Ticket.update({
    where: { id: parseInt(id) },
    data: { title, description, status },
  });
  return ticket;
}
