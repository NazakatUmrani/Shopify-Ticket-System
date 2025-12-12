import { Link } from "react-router";

export default function TicketTable({ tickets }) {
  return (
    <s-section padding="none">
      <s-table>
        <s-table-header-row>
          <s-table-header>No#</s-table-header>
          <s-table-header>Inquiry</s-table-header>
          <s-table-header>Status</s-table-header>
          <s-table-header>Date</s-table-header>
          <s-table-header>Action</s-table-header>
        </s-table-header-row>

        <s-table-body>
          {tickets.map((t, i) => (
            <s-table-row key={t.id}>
              <s-table-cell>{i + 1}</s-table-cell>
              <s-table-cell>{t.title}</s-table-cell>
              <s-table-cell>{t.status}</s-table-cell>
              <s-table-cell>
                {new Date(t.createdAt).toLocaleDateString()}
              </s-table-cell>
              <s-table-cell>
                <Link
                  to={`${t.id}`}
                  style={{ color: "#006fbb", textDecoration: "underline" }}
                >
                  View
                </Link>
              </s-table-cell>
            </s-table-row>
          ))}
        </s-table-body>
      </s-table>
    </s-section>
  );
}
