document.getElementById('submit').addEventListener('Click', function() {

    // Get chinese chracters from 1st text area
    const inputchineseCharacter = document.getElementById('input-chinese-characters');

    // Set output of 2nd textarea to 1st textarea
    document.getElementById('output-chinese-chracter') = inputchineseCharacter;

    console.log("Processed Input:" + inputchineseCharacter);
});