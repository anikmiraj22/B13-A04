1. The difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll:

getElementById() is used to select a single element by its unique id. An id should use once in a page, it will return one element.

getElementsByClassName() is used to select elements by their class name. Multiple elements could be the same class, so it returns a collection of elements.

querySelector() selects the first element that matches a CSS selector like id,class or tag.

querySelectorAll() selects all elements that match a CSS selector and returns a NodeList.

2. To create a new element, we use document.createElement():

let newDiv = document.createElement("div");
newDiv.innerText = "Hello World";
document.body.appendChild(newDiv);

3. When an event starts from the target element and moves upward to its parent elements in the DOM we call it event babbling.For example, if the button is inside a div and we click the button at First the button event runs,then the div event runs,then the body event runsThis happens because the event "bubbles up" through the DOM hierarchy.

4. Event delegation is a technique where we add an event listener to a parent element instead of adding separate event listeners to each child element.this is useful because it improves performance,it reduces repeated code and works for dynamically added elements

5. preventDefault() stops the default behavior of an element and stopPropagation() stops the event from bubbling up to parent elements.So the difference is:
preventDefault() → stops default browser action
stopPropagation() → stops event from moving to parent elements