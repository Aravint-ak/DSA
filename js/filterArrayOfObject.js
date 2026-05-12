const order = [
  { name: "aravint", value: [20, 30], status: "completed" },
  { name: "thiri", value: [40, 70], status: "pending" },
  { name: "ramya", value: [80, 30], status: "completed" }
]

const result = order
  .filter(o => o.status === "completed" && o.value.reduce((a, b) => a + b, 0) > 100)
  .map(o => o.name);

console.log(result);