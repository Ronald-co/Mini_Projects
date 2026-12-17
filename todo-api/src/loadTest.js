// load-test.js
const BASE = "http://localhost:4545/todo";
const COUNT = 10;
const tag = `load-${Date.now()}`;

const requests = Array.from({ length: COUNT }, (_, i) =>
  fetch(BASE, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ subject: `${tag}-${i}`, description: "load test" }),
  })
);

const responses = await Promise.all(requests);
const statuses = responses.map((r) => r.status);
console.log("Statuses:", statuses.join(", "));

const res = await fetch(`${BASE}?subject=${tag}`);
const data = await res.json();
const todos = data.todos ?? data;

console.log(`Sent: ${COUNT}, saved: ${todos.length}`);
console.log(todos.length === COUNT ? "PASS: nothing lost" : "FAIL: updates were lost");