// link for external library used
//https://pinyin-pro.cn/en/guide/start.html

console.log(typeof window.pinyinPro);

// Functions available in external library
console.log(Object.keys(window.pinyinPro));

// Getting input and output and storing them in variables
const inputTextarea = document.getElementById('inputTextarea');
const outputTextarea = document.getElementById('outputTextarea');

// Copy to clipboard button
 document.getElementById('copy').addEventListener('click', (event) => {
     // Select everything in output text area
     outputTextarea.select();
            
    // Copy output to clipboard
    navigator.clipboard.writeText(outputTextarea.value);
});


// Real time conversion of input to output
inputTextarea.addEventListener('input', (event) => {
    // Get chinese chracters from 1st text area
    const chineseText = inputTextarea.value;

    // Trim string to remove white spaces
    const trimmedText = chineseText.trim();
    // Guard clause for empty input
    if(!trimmedText) {
        outputTextarea.value="";
        console.log("Guard clause activated for empty input.");
        return;
    }

    // Conversion of chinese chracters to pinyin
    const pinyinResult = window.pinyinPro.pinyin(trimmedText);

    // Put pinyin into output text area
    outputTextarea.value = pinyinResult;
});

// Extension can read mouse hover element
// Not working as its only on my extension popup
// Will take a break now but will soon fix this to get it to work on a webpage
document.addEventListener('mouseover', (event) => {
    console.log("Hovered");
    console.log(document);
})