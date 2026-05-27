// link for external library used
//https://pinyin-pro.cn/en/guide/start.html

console.log(typeof window.pinyinPro);

// functions available in external library
console.log(Object.keys(window.pinyinPro));

// testing if library working
console.log(window.pinyinPro.pinyin("你好"));
console.log(window.pinyinPro.pinyin("你在做什么"));

document.getElementById('submit').addEventListener('click', (event) => {

    // Get chinese chracters from 1st text area
    // Text area already converts input to text so no need to change it to string again to use pinyin() function
    const inputText = document.getElementById('inputText');
    console.log(typeof inputText.value);

    // Output of input chinese chracters with pinyin added 
    const outputText = document.getElementById('outputText');

    // Set output of 2nd textarea to 1st textarea
    outputText.value = window.pinyinPro.pinyin(inputText.value);

    // Message at console log to confirm that input/output works
    console.log("Processed Input: " + outputText.value);

    // Prevent page from refreshing after clicking submit so that output will be visible the whole time and not quickly disappearing
    event.preventDefault();
});