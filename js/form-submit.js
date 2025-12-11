// YOUR SUPABASE DETAILS
const SUPABASE_URL = "https://xomiuemqityhjszumjtc.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImljaWl0Z2Fram9xcmF4eXJpdHFtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjUxODg0NzksImV4cCI6MjA4MDc2NDQ3OX0.UhbWmktJRqgELl4OJxkn30pxezpxcbZam2JR6BnjFoo";

const client = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// When form submitted
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("admissionForm");

  if (!form) {
    console.error("Form not found!");
    return;
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const formData = new FormData(form);

    const name = formData.get("name");
    const email = formData.get("email");
    const age = formData.get("age");
    const message = formData.get("message");

    // 1️⃣ Save to Supabase DB
    const { data, error } = await client
      .from("users") // your table name
      .insert([{ name, email, age, message }]);

    if (error) {
      alert("Database error: " + error.message);
      return;
    }

    // 2️⃣ Trigger email function
    await fetch(
      "https://xomiuemqityhjszumjtc.supabase.co/functions/v1/send-email",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, age, message }),
      }
    );

    alert("Form submitted & email sent!");
    form.reset();
  });
});
