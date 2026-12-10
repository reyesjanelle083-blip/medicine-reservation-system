const medicines = [
    { name: "Paracetamol", stock: 50, reserved: 10 },
    { name: "Cetirizine", stock: 30, reserved: 5 },
    { name: "Amoxicillin", stock: 20, reserved: 15 },
    { name: "Ibuprofen", stock: 40, reserved: 20 },
    { name: "Loperamide", stock: 15, reserved: 15 },
];

// Question 1: What medicines are listed in the system?
const names = medicines.map((m) => m.name);

// Question 2: Which medicines are available for reservation?
const available = medicines.filter((m) => m.stock > m.reserved);

// Question 3: How many medicine units are reserved in total?
const total = medicines.reduce((sum, m) => sum + m.reserved, 0);

console.log("Medicine names:", names);
console.log("Available medicines:", available);
console.log("Total reserved units:", total);

