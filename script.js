// link for external library used
//https://pinyin-pro.cn/en/guide/start.html

console.log(typeof window.pinyinPro);

// functions available in external library
console.log(Object.keys(window.pinyinPro));

document.getElementById('submit').addEventListener('click', (event) => {

    // Get chinese chracters from 1st text area
    const chineseText = document.getElementById('inputText');

    // Conversion of chinese chracters to pinyin
    const pinyinResult = window.pinyinPro.pinyin(chineseText.value);

    // Put pinyin into output text area
    outputText.value = pinyinResult;

    // Prevent page from refreshing after clicking submit so that output will be visible the whole time and not quickly disappearing
    event.preventDefault();
});