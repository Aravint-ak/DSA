order = [
  { name: "aravint", value: [20, 30], status: "completed" },
  { name: "thiri", value: [40, 70], status: "pending" },
  { name: "ramya", value: [80, 30], status: "completed" }
]


def filter_order(order)
        result = order.select {
            |o| o[:status] =="completed" && o[:value].sum > 100 }.
            map { |n| n[:name] }
end

p filter_order(order)