const oneToMany = [1,true, "3"];

// oneToMany.push('bốn');
// oneToMany.pop();
// oneToMany.shift();
// oneToMany.unshift(1.2);

// console.log(oneToMany[0]);
// console.log(oneToMany[1]);
// console.log(oneToMany[2]);
// console.log(oneToMany[3]);

// const lengthOfArray = oneToMany.length;
// console.log(lengthOfArray);
// const indexOfArray = oneToMany.indexOf(false);
// console.log(indexOfArray);

// for(let i = 0; i < oneToMany.length; i++)
// {
//     console.log(oneToMany[i]);
// }

// for(let i = oneToMany.length-1; i >= 0; i--)
// {
//     console.log(oneToMany[i]);
// }

// oneToMany.sort().reverse();

// for(let one of oneToMany)
// {
//     console.log(one);
// }

//bài tập

// Tạo mảng fruits = ["apple", "banana", "orange"].
// Thêm "mango" vào cuối mảng.
// Xóa phần tử đầu tiên của mảng.
// In ra độ dài mảng.
const fruits = ["apple",'banana', 'orange'];
fruits.push('mango');
fruits.shift();
console.log(fruits);
console.log(fruits.length);

// Tạo mảng số [1, 2, 3, 4, 5].
// In ra tổng các số trong mảng (dùng for).
const numbers = [1,2,3,4,5];
let sum = 0;
for(let number of numbers)
{
    sum+=number;    
}
console.log(sum);
// Tạo một mảng mới chứa bình phương của từng số (chưa dùng function, chỉ dùng vòng lặp).
const newArray = [];
for(let num of numbers)
{
    newArray.push(num**2);
}
console.log(newArray);