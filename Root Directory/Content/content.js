console.log("Content script loaded");
console.log(typeof window.pinyinPro);

// Create a tooltip div to display the pinyin result
const pinyinDiv = document.createElement('div');
pinyinDiv.classList.add("tooltip");
    
// Create a span to hold the pinyin result
const pinyinSpan = document.createElement('span');
pinyinSpan.classList.add("tooltiptext");

// Append the span to the div and then append the div to the body
pinyinDiv.appendChild(pinyinSpan);
document.body.appendChild(pinyinDiv);

// Extension can read mouse hover element
document.addEventListener('mouseover', (event) => {
    // Get only the visible text on screen and trim it
    const text = event.target.innerText?.trim();

    // Prevent tooltip from showing when hovering over the tooltip itself
    if (event.target.closest('.tooltip')) {
        console.log("Hovered over tooltip, ignoring.");
        return; 
    }

    // Guard clause if text is empty
    if (!text) return;

    // Use pinyin-pro library to convert text to pinyin
    const pinyinResult = window.pinyinPro.pinyin(text);
    pinyinSpan.innerText = pinyinResult;
    console.log(pinyinSpan.innerText);
    console.log("target tag:", event.target.tagName);
    console.log("target text:", text);
    console.log("text length:", text.length);
})