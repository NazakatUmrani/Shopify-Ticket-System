import { Link } from "react-router";

export default function TicketTable({ tickets }) {
  return (
    <table>
      <thead>
        <tr>
          <th>No#</th>
          <th>Inquiry</th>
          <th>Status</th>
          <th>Date</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {tickets.map((t, i) => (
          <tr key={t.id}>
            <td>{i + 1}</td>
            <td>{t.title}</td>
            <td>{t.status}</td>
            <td>{new Date(t.createdAt).toLocaleDateString()}</td>
            <td>
              <Link to={`${t.id}`}>View</Link>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
