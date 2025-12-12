import { useState } from "react";
import { Form } from "react-router";

export default function TicketForm({ ticket }) {
  const [title, setTitle] = useState(ticket?.title || "");
  const [description, setDescription] = useState(ticket?.description || "");

  return (
    <Form
      method="post"
      style={{
        maxWidth: "500px",
        margin: "0 auto",
        padding: "1rem",
        display: "flex",
        flexDirection: "column",
        gap: "1.5rem",
      }}
    >
      {/* Title */}
      <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
        <s-text>Title</s-text>
        <s-text-field
          name="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          placeholder="Enter ticket title"
        />
      </div>

      {/* Description */}
      <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
        <s-text>Description</s-text>
        <s-text-area
          name="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
          placeholder="Enter ticket description"
          rows="4"
        />
      </div>

      {/* Submit */}
      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        <button
          type="submit"
          style={{
            padding: "8px 16px",
            backgroundColor: "#006fbb",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontSize: "14px",
          }}
        >
          Save
        </button>
      </div>
    </Form>
  );
}
