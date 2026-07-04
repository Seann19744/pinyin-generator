console.log("Content script loaded");
console.log(typeof window.pinyinPro);

// Extension can read mouse hover element
document.addEventListener('mouseover', (event) => {
    // Get only the visible text on screen and trim it
    const text = event.target.innerText?.trim();

    // Guard clause if text is empty
    if (!text) return;

    const pinyinResult = window.pinyinPro.pinyin(text);
    console.log(pinyinResult);

})