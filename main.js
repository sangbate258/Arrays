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

oneToMany.sort().reverse();

for(let one of oneToMany)
{
    console.log(one);
}