console.log("Content script loaded");

// Extension can read mouse hover element
document.addEventListener('mouseover', (event) => {
    
    // const element = event.target;

    // console.log("Tag:", element.tagName);
    // console.log("Class:", element.className);
    // console.log("ID:", element.id);
    // console.log("Text:", element.innerText);

    // Get only the visible text on screen and trim it
    const text = event.target.innerText?.trim

    if (!text) return;
    console.log(text);

})