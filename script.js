// Create a Map
let myMap = new Map();

// 1. Add key-value pairs to the Map
myMap.set("name", "Sachin");
myMap.set("age", 22);
myMap.set("country", "India");

console.log("Map after adding key-value pairs:", myMap);

// 2. Check if a specific key exists
let hasAge = myMap.has("age");
console.log("Does key 'age' exist?", hasAge);

// 3. Retrieve the value associated with a given key
let nameValue = myMap.get("name");
console.log("Value of key 'name':", nameValue);

// 4. Iterate through all key-value pairs
console.log("Iterating through Map entries:");
for (let [key, value] of myMap) {
  console.log(`${key} → ${value}`);
}
