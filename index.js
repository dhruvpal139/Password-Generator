const inputslider=document.querySelector("[data-lengthSlider]"); //using custom attribute
const lengthDisplay=document.querySelector("[data-lengthNumber]");
const passwordDisplay=document.querySelector("[data-passwordDisplay]");
const copyBtn=document.querySelector("[data-copy]");
const copyMsg=document.querySelector("[data-copyMsg]");
const uppercaseCheck=document.querySelector("#uppercase");
const lowercaseCheck=document.querySelector("#lowercase");
const numbersCheck=document.querySelector("#numbers");
const symbolsCheck=document.querySelector("#symbols");
const indicator=document.querySelector("[data-indicator]");
const generateBtn=document.querySelector(".generator");
const allCheckbox=document.querySelectorAll("input[type=checkbox]");
const symbols = '~`!@#$%^&*()_-+={[}]|:;"<,>.?/';


let password="";
let passwordLength=10;
let checkCount=0;
handlesSlider();
//ste strength circle color to gray
setIndicator("#ccc");

function handlesSlider(){
    inputslider.value=passwordLength;
    lengthDisplay.innerText=passwordLength;
}

function setIndicator(color){
    indicator.style.backgroundColor=color;
    indicator.style.boxShadow = `0px 0px 12px 1px ${color} `;

}

function getRndInteger(min,max){
   return Math.floor(Math.random()*(max-min))+min;
}

function generateRandomNumber(){
    return getRndInteger(0,9);
}

function generateLowerCase(){
    return String.fromCharCode(getRndInteger(97,123))
}

function generateUpperCase(){
    return String.fromCharCode(getRndInteger(65,91))
}

function generateSymbols(){
    const randomNum=getRndInteger(0,symbols.length);
    return symbols.charAt(randomNum);
}

function calcStrength(){
     let hasUpper = false;
    let hasLower = false;
    let hasNum = false;
    let hasSym = false;
    if (uppercaseCheck.checked) hasUpper = true;
    if (lowercaseCheck.checked) hasLower = true;
    if (numbersCheck.checked) hasNum = true;
    if (symbolsCheck.checked) hasSym = true;
  
    if (hasUpper && hasLower && (hasNum || hasSym) && passwordLength >= 8) {
      setIndicator("#0f0");
    } else if (
      (hasLower || hasUpper) &&
      (hasNum || hasSym) &&
      passwordLength >= 6
    ) {
      setIndicator("#ff0");
    } else {
      setIndicator("#f00");
    }
}

async function copyContent(){
    try{
        await navigator.clipboard.writeText(passwordDisplay.value);
        copyMsg.innerText="copied";
    } 
    catch(e){
        copyMsg.innerText="Failed"
    }
    //to make copy wala span visible
    copyMsg.classList.add("active");

    setTimeout(()=>{
        copyMsg.classList.remove("active");
},2000);
}

function shufflePassword(array){
     for (let i = array.length - 1; i > 0; i--) {
        //random J, find out using random function
        const j = Math.floor(Math.random() * (i + 1));
        //swap number at i index and j index
        const temp = array[i];
        array[i] = array[j];
        array[j] = temp;
      }
    let str = "";
    array.forEach((el) => (str += el));
    return str;
}

function handleCheckBoxChange(){
    checkCount=0;
    allCheckbox.forEach((checkbox)=>{
        if(checkbox.checked){
            checkCount++;
        }
    });
    if(passwordLength<checkCount){
        passwordLength=checkCount;
        handlesSlider();
    }
}

allCheckbox.forEach((checkbox)=>{
    checkbox.addEventListener('change',handleCheckBoxChange);
})

inputslider.addEventListener('input',(e)=>{
    passwordLength=e.target.value;
    handlesSlider();
})

copyBtn.addEventListener('click',()=>{
    if(passwordDisplay.value)
        copyContent();
})


generateBtn.addEventListener('click',()=>{
    //none of the checkbox is checked
    if(checkCount==0) return;
    if(passwordLength<checkCount){
        passwordLength=checkCount;
        handlesSlider();
    }

    //remove old password
    console.log("Starting the Journey");
    password="";

    //put stuff which are checked
    // if(uppercaseCheck.checked){
    //     password+=generateUpperCase();
    // }
    // if(lowercaseCheck.checked){
    //     password+=generateLowerCase();
    // }
    // if(numbersCheck.checked){
    //     password+=generateRandomNumber();
    // }
    // if(uppercaseCheck.checked){
    //     password+=generateSymbols();
    // }


    let funcArr=[];
    if(uppercaseCheck.checked){
        
        funcArr.push(generateUpperCase);
    }
    if(lowercaseCheck.checked){
        
        funcArr.push(generateLowerCase);
    }
    if(numbersCheck.checked){
        
        funcArr.push(generateRandomNumber);
    }
    if(symbolsCheck.checked){
        
        funcArr.push(generateSymbols);;
    }

    //compulsory addition
    for(let i=0;i<funcArr.length;i++){
        password+=funcArr[i]();
    }
    console.log("compuslory addition done")

    //remaining addition
    for(let i=0;i<passwordLength-funcArr.length;i++){
        let randIndex=getRndInteger(0,funcArr.length);
        password+=funcArr[randIndex]();
    }

    console.log("remaining additon done")


    password=shufflePassword(Array.from(password));
    console.log("password shuffling is done")

    passwordDisplay.value=password;
    console.log("ui addition done")

    calcStrength();
});

console.log("script loaded");

