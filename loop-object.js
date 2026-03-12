const mouse = {
    brand: "Razer",
    color: "Black",
    price: 2000,
    dpi: "14k",
    switches: 7,
    speed: "Superfast"
}
// Method 1 (best method)
for(const key in mouse){
    console.log(key);
    console.log(key, mouse[key]);
    console.log(mouse[key]);
}

// Method 2 (optional method)
const keys = Object.keys(mouse);
console.log(keys);

for(const key of keys){
    console.log(key);
    console.log(mouse[key]);
    console.log(key, mouse[key]);
}

