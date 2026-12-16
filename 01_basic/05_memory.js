//stack(primitive memo) and heap(non premitive momo)
let artID = "artsy_ridhi" // variable decleare 
let changename = artID;
changename ="painthingbyridhi" // can chamge the value diresctly means its a primitive datatype
//console.log(artID);
//console.log(changename);

let user ={
    Email : "xhjgsdh@gmail,com",
    class : 778,
    upiID : "hjjshksfjhfs"

}
let user2 = user
user2.Email ="hshdsjjashd"

//console.log(user2.Email);
//console.log(user.Email);


// string

function sum(a, b) {
    return a + b;
}

//console.log(`1 + 2 = ${sum(1, 2)}`);

let  str = "sahadk"

console.log(str[0]);
console.log(str.at(-2));
console.log(str.toUpperCase());
console.log(str.includes('hdhdshds'));//Checks whether substring exists
console.log(str.lastIndexOf('a'));


const gameName2 ="sshjajajajk-sanasj"
//const gameName = new String('hitesh-hc-com')
const newString = gameName2.substring(0, 6)
console.log(newString);

const newStringOne = "   hitesh    "
console.log(newStringOne);
console.log(newStringOne.trim());

const url = "https://hitesh.com/hitesh%20choudhary"

console.log(url.replace('%20', '-'))

console.log(url.includes('sundar'))

console.log(gameName2.split('-'));



// Strings can’t be changed in JavaScript. It is impossible to change a character.


//The usual workaround is to create a whole new string and assign it to str instead of the old one.
let strr = 'Hi';

strr = 'h' + strr[1]; // replace the string

console.log( strr); // hi