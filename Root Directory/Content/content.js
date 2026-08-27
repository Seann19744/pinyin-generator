console.log("Content script loaded");
console.log(typeof window.pinyinPro);

// Function to check if a string contains Chinese characters
function hasChinese(str) {
    return /\p{Script=Han}/u.test(str);
}
// Create a tooltip div to display the pinyin result
const pinyinDiv = document.createElement('div');
pinyinDiv.classList.add("tooltip");
    
// Create a span to hold the pinyin result
const pinyinSpan = document.createElement('span');
pinyinSpan.classList.add("tooltiptext");

// Append the span to the div and then append the div to the body
pinyinDiv.appendChild(pinyinSpan);
document.body.appendChild(pinyinDiv);

const tooltip = document.querySelector('.tooltip');

// Extension can read selected text on the page via holding left mouse button and dragging over the text
document.addEventListener('selectionchange', (event) => {
    // Get the highlighted text and trim it
    const selectiontext = window.getSelection().toString().trim();

    // Guard clause if text has chinese words
    if (!hasChinese(selectiontext)) {
        return;
    }

    // Use pinyin-pro library to convert text to pinyin
    const pinyinResult = window.pinyinPro.pinyin(selectiontext);
    pinyinSpan.innerText = pinyinResult;

    // Guard clause if text is empty
    if (!selectiontext) return;

    // Ignore if text is too long for tooltip display
    if (selectiontext.length > 30) {
        return;
    }

    // // Prevent tooltip from showing when hovering over the tooltip itself
    // if (event.target.closest('.tooltip')) {
    //     console.log("Hovered over tooltip, ignoring.");
    //     return; 
    // }

    // Display the tooltip div when hovering over any element
    tooltip.style.display = 'block';
})

// Hide the tooltip div when the mouse unclicks after holding the mouse or clicking the mouse
document.addEventListener('click', (event) => {
    tooltip.style.display = 'none';
});

// Display tooltip near the mouse cursor when highlighting the text of any element
document.addEventListener('mousemove', (e) => {
  // Add a small offset so the tooltip doesn't sit directly under the cursor
  const offset = 15; 
  
  tooltip.style.left = (e.clientX + offset) + 'px';
  tooltip.style.top = (e.clientY + offset) + 'px';
});