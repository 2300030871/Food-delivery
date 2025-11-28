import fetch from "node-fetch"; // Node 18+ has fetch built-in

async function testBackend() {
  try {
    // 1️⃣ Test API root
    let res = await fetch("http://localhost:5000/"); // Updated port
    let data = await res.text();
    console.log("API Root:", data);

    // 2️⃣ Register a new user
    res = await fetch("http://localhost:5000/api/user/register", { // Updated port
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Mahesh",
        email: "mahesh@example.com",
        password: "123456"
      }),
    });
    data = await res.json();
    console.log("User Registered:", data);

    // 3️⃣ Get all users
    res = await fetch("http://localhost:5000/api/user/"); // Updated port
    data = await res.json();
    console.log("All Users:", data);

    // 4️⃣ Add a food item
    res = await fetch("http://localhost:5000/api/food/", { // Updated port
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Pizza",
        price: 250,
        description: "Cheesy Pizza"
      }),
    });
    data = await res.json();
    console.log("Food Added:", data);

    // 5️⃣ Get all food items
    res = await fetch("http://localhost:5000/api/food/"); // Updated port
    data = await res.json();
    console.log("All Food Items:", data);

  } catch (err) {
    console.error("Error:", err.message);
  }
}

testBackend();
