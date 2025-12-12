import { useLoaderData } from "react-router";
import TicketForm from "../components/TicketForm";
import { getTicketById, createTicket, updateTicket } from "../models/Tickets.server";
import { redirect } from "react-router";

// Loader: fetch ticket for editing
export async function loader({ params }) {
  const { ticketId } = params;
  if (ticketId === "new") return { ticket: null };
  const ticket = await getTicketById(ticketId);
  return { ticket };
}

// Action: handle form submit
export async function action({ request, params }) {
  const formData = await request.formData();
  const title = formData.get("title");
  const description = formData.get("description");

  if (params.ticketId === "new") {
    await createTicket({ title, description });
  } else {
    await updateTicket({ id: params.ticketId, title, description, status: "pending" });
  }

  return redirect("/app/tickets"); // redirect back to list
}

// Component
export default function TicketDetail() {
  const { ticket } = useLoaderData();
  return <TicketForm ticket={ticket} />;
}
