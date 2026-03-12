const tripod = {
   brand: "Syvo",
   color: "Black",
   Height: "4 feet",
   warranty: "1 year",
   "fav food": ['ice cream', 'biriyani', 'mangsho-vaat']
}
console.log(tripod);
// Dot . Notation Access
// Method 1
console.log(tripod.color);
// Method 2
const gayerRong = tripod.color;
console.log(gayerRong);

// [] Bracket Notation Access
// Method 1
console.log(tripod["Height"]);
// Method 2
const lomba = tripod["Height"];
console.log(lomba);

// complex access Method with [] Notation
console.log(tripod["fav food"]);
const pachonderKhabar = tripod["fav food"];
console.log(pachonderKhabar);

// Dot . Notation Update Method
tripod.color = "blue";
console.log(tripod)

// [] Notation Update Method 1
tripod["Height"] = "10 Feet";
console.log(tripod)

// [] Notation Update Method 2
const heightName = "Height";
tripod[heightName] = "10 Feet";
console.log(tripod);