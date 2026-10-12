# pinyin-generator-extension
Personal Project on creating a chrome extension to display pinyin to Chinese characters on webpages

## Goals
- Get better at JavaScript
- Learn Chrome extension development
- Build a useful language-learning tool for beginners

## DAY 1
- Initial project setup with not much coding yet.
- Learned that the modern way to link JS files is to put into html head and use .defer
- Issue occured where when I try to input something in the first text area and it doesnt output in the second text area. Will fix it another day.

## DAY 2
- Fixed the error from the previous day but new error occured. Regarding, the second text area displaying the input of the first text area so fast and disappears or resetting.
- Fixed the error of text displaying quickly before disappearing. It was because of the page refreshing itself after pressing the submit button. Fix :- added event.preventDefault();
- Changed and learned function() to () => also named arrow functions which is the modern way of JS

## DAY 3
- Learned how to connect external libraries from the web using CDN with html script tag
- Learned to use window syntax in JS
- Learned to debug a little using console.log();
- Added pinyin library, conversion of chinese chracters from input to pinyin in output

## DAY 4
- Making code more readable by improving variable naming

## DAY 5
- Learned and added guard clause for empty string
- Created a copy button to copy output text area to clipboard
- Changed submit button to clear button to remove input text area
- Added a auto conversion to input so whatever typed in input text area will immediately show in output text area

## DAY 6
- Changed my website into chrome extension after many trials and error while slowly understand how chrome extension works
- Sorted out path files in order for chrome extension to work
- CDN has an issue because chrome extension does not allow outside scripts only local ones

## DAY 7
- CDN javascript has been changed to downloaded locally in order for it to work as a chrome extension

## DAY 8
- Took a long break because of a hackathon I joined
- Now trying to add a hover feature which connects external webpage from my current chrome extension
- Added activeTab which may allow access to the current tab depending on the website

## DAY 9
- Learned about how to inject my own javascript into other websites from the manifest file
- Learned about content script and test if my own content script can be loaded into other websites and it worked

## DAY 10
- content.js file is now working
- added hover function and testing it to make sure it runs
- Next gonna make sure the hover function can identify whats the chracters in it

## DAY 11
- added a constant where it enables hover to read text, after getting text it prints in console
- forgotten about guard clauses but used it again

## DAY 12
- Made the extension inject the pinyin-pro library into an external website using manifest.json file
- Added conversion of text to pinyin in console, so now extension can read text and translate them from chinese chracters to pinyin in console
- Learned the difference between trim and trim(), trim is a function and trim() is where the actual trimming happens
- Learned how to add to different javascript files correctly in manifest.json
- event.target.innertext?.trim() means get the hovered element inner text checks if exist if so then call trim() and get the cleanly trimmed string
- Added a tooltip for everytime user hovers it creates a new tooltip
- New issue to fix: Everytime create tooltip over each element, will need to make it so it runs once and after it changes elements it stay hidden or deleted and create a new tooltip.

## DAY 13
- Found a few bugs
- Tooltip duplicates itself
- Tooltip keeps getting longer after each hover

## DAY 14
- Fixed tooltip duplicating itself by adding a guard clause that blocks the tooltip from reading itself again

## DAY 15
- Changed the tooltip to follow mouse instead, then limit the text
- Made the tooltip disappear whenever it moved in out of an element

## DAY 16
- Found some bugs about the tooltip not displaying
- Realised javascript was attached to the wrong element so made the tooltip not appear
- Tooltip is working fine now but everytime i hover it constantly shows, so thinking of an idea today to change the way it works

## DAY 17
- Added a function to check if string has chinese words
- Added a guard clause to only allow chinese words to be shown in tooltip
- Learnt about unicode properties escapes, which means finding the property of the letter instead of the letter via computer language

## DAY 18
- Changed the mouseover function to selection, which means changing translating every word when the mouse go over the text to instead highlighting it with hold left mouse button
- Had to change a majority of the things as some logic dont work when highlighting the words

## DAY 19
- Removed tooltip from showing itself line because highlighting the words for translation cant be displayed
- Tested different websites and found that click addeventlistener doesnt work on certain websites. Issue might be iframes but am not sure so currently reading documentations on official chrome extension website about browser.scripting