const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
export async function apiPost(path, body) {
    const res = await fetch(`${API_BASE}${path}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
    });
    if (!res.ok) {
        const text = await res.text();
        throw new Error(`API ${path} failed (${res.status}): ${text}`);
    }
    return res.json();
}
export async function apiGet(path) {
    const res = await fetch(`${API_BASE}${path}`);
    if (!res.ok) {
        const text = await res.text();
        throw new Error(`API ${path} failed (${res.status}): ${text}`);
    }
    return res.json();
}
