const fs = require('fs');
const path = require('path');

async function test() {
  try {
    const res = await fetch('http://localhost:8005/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'jeevanshetwe000@gmail.com', password: 'password' })
    });
    const data = await res.json();
    console.log("Login user:", data.user);
    if (data.user && data.user.avatar) {
      const imgRes = await fetch(`http://localhost:8005${data.user.avatar}`);
      console.log("Image fetched successfully, status:", imgRes.status);
    }
  } catch (e) {
    console.error("Test failed:", e.message);
  }
}
test();
