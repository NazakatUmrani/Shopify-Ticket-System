// app/routes/tickets/index.jsx
import { useLoaderData, Link } from "react-router";
import { getTickets } from "../models/Tickets.server";
import TicketTable from "../components/TicketTable";

// Loader: fetch all tickets from DB
export async function loader() {
  const tickets = await getTickets();
  return { tickets };
}

// Component
export default function TicketsList() {
  const { tickets } = useLoaderData();

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1>Tickets</h1>
        <Link to="new">
          <s-button variant="primary" >Create Ticket</s-button>
        </Link>
      </div>
      <TicketTable tickets={tickets} />
    </div>
  );
}
