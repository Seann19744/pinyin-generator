 document.getElementById('submit').addEventListener('click', function() {

     // Get chinese chracters from 1st text area
    const inputText = document.getElementById('inputText');

    // Output of input chinese chracters with pinyin added 
    const outputText = document.getElementById('outputText');

    // Set output of 2nd textarea to 1st textarea
    outputText.value = inputText.value;

    // Message at console log to confirm that input/output works
    console.log("Processed Input:" + outputText);

    // Prevent page from refreshing after clicking submit so that output will be visible the whole time and not quickly disappearing
    event.preventDefault();
});