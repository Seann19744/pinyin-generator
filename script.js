// link for external library used
//https://pinyin-pro.cn/en/guide/start.html

console.log(typeof window.pinyinPro);

// functions available in external library
console.log(Object.keys(window.pinyinPro));

const inputText = document.getElementById('inputText');
const outputText = document.getElementById('outputText');

document.getElementById('submit').addEventListener('click', (event) => {
    // Prevent page from refreshing after clicking submit so that output will be visible the whole time and not quickly disappearing
    event.preventDefault();

    // Get chinese chracters from 1st text area
    const chineseText = inputText.value;

    // Conversion of chinese chracters to pinyin
    const pinyinResult = window.pinyinPro.pinyin(chineseText);

    // Put pinyin into output text area
    outputText.value = pinyinResult;
});