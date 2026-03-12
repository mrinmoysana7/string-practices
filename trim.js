const fruit = '   watermelon  ';
const juice = '       watermelon  ';
console.log(fruit.trim());
console.log(juice.trim());
if(fruit.trim() === juice.trim()){
    console.log('you win');
}
else{
    console.log('you lose');
}
