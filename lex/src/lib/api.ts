export async function sendMessage(message: string) {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/chat`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-User-Id": "test-user", // later replace with Supabase JWT
      },
      body: JSON.stringify({ message }),
    });
  
    if (!res.ok) throw new Error("Network error");
    const data = await res.json();
    return data.reply;
  }
  