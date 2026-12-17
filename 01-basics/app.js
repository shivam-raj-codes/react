// ⭐️ React is a js Library.
// 🌟👉 Everything inside react are -> js Object & function.

// 👉 this way element will be created:

// atributes = {
//     className: "element", id: "first"
// }

// element = {
//     tag: "h1", 
//     textContent: "Hello Guyz",
//     className: "element",
//     id: "first"
// }


// const element1 = document.createElement('h1');
// element1.textContent = "Hello Coder Army";
// element1.className = 'element';
// element1.id = 'first';
// 🌟👉 create ele like above 4 comment - line with help of function



// 👉 creating a h1 element using js:
// const element1 = document.createElement('h1');
// element1.textContent = "Hello Coder Army";
// element1.className = 'element';
// element1.id = 'first';
// element1.style.fontSize="30px";
// element1.style.backgroundColor = "orange";
// element1.style.color = "white";


// const element2 = document.createElement('h2');
// element2.textContent = "Strike is Launched";
// element2.className = 'element';
// element2.id = 'second';
// element2.style.fontSize="20px";
// element2.style.backgroundColor = "pink";
// element2.style.color = "green";



// 🤩👉 Custom React: when we try to print element, created using custom way -> it will return us a element, we can see this on inspect console
// 🌟👉 makes an Object of name React, inside it there is a method name -> createElement
// const React = {
//     // 👉 function to create a new Element.
//     createElement: function (tag, attributes, content) {

//         const element = document.createElement(tag);
//         element.textContent = content;

//         for (const key in attributes) {
//             // all these property inside style can't be accessed directly so
//             if (key === 'style') {
//                 // 🌟🤯 Object.assign -> can copy one Object property into another Object.
//                 Object.assign(element.style, attributes.style);
//             }
//             else {
//                 element[key] = attributes[key]; // we'r putting attribute's key inside element's key as element is object. look like: {className: "element", id: "first"}
//             }
//         }
//         return element; // returned the created element
//     }
// }


// 👉 to append newly created element using React:
// const ReactDOM = {
//     render: function(child, parent) {
//         parent.append(child);
//     }
// }



// ----------------- 🌟 VVI -------------------

// ⭐️ React Library:
// React.createElement() creates a React Element,
// which is a lightweight JavaScript object containing
// information about what the UI should look like.

// ⭐️ React's Job - THE WHAT:
// React describes WHAT the UI should look like.
// It creates React Elements (JS objects), not actual DOM elements.
// These objects act as blueprints for the UI.

// ⭐️ ReactDOM's Job - THE HOW:
// ReactDOM takes the React Elements created by React
// and renders them into the actual browser DOM.

// ⭐️ IMPORTANT:
// React creates the React Element (JS object).
// ReactDOM renders that element into the browser DOM.

// ⭐️ React Ecosystem:
// React can be used for different platforms:
// 1. ReactDOM -> Web browser DOM
// 2. React Native -> Native mobile UI
// 3. React PDF -> PDF document generation
//
// Different renderers use React's element descriptions
// to produce UI for their respective platforms.



// ------ 🌟 Original React -------

// const React = {
//     createElement: function (type, props, children) {
//         return {
//             type: type,
//             props: {
//                 // spread - operator on Object -> props
//                 ...props,
//                 children: children
//             }
//         }
//     }
// }

// now reactElement look like: just for Demo
// const reactElement = {
//     type: 'h1',
//     props: {
//         className: "element", id: "first", style: { fontSize: "30px", backgroundColor: "#ef3030", color: "#fff" },
//         children: "One Million Two Million.."
//     },
// }

// ⭐️ custom rendring engine..
// const ReactDOM = {
//     render: function(reactElement, root) {

//         root.innerHTML = ''; // whenever reach to this fn delete the innerHtml

//         const element = document.createElement(reactElement.type);

//         // iterate on props
//         const {props} = reactElement;

//         for (const key in props) {
//             if(key === 'style') {
//                 Object.assign(element.style, props.style)
//             }

//             else if(key === 'children') {
//                 element.textContent = props[key];
//             }

//             else {
//                 element[key] = props[key];
//             }
//         }

//         // append created Elem with root:
//         root.append(element);
//     }
// }


// 🌟 calling createElement() function to Create Element:
const element1 = React.createElement("h1", { className: "element", id: "first", style: { fontSize: "30px", backgroundColor: "#ef3030", color: "#fff" } }, "One Million Two Million..");
const element2 = React.createElement("h2", { className: "element", id: "second", style: { fontSize: "20px", backgroundColor: "#f77a7a", color: "#fff" } }, "One Billion Two Billion..");


console.log(element1);


// const root = document.getElementById('root');
// ReactDOM.render(element1, root);
// ReactDOM.render(element2, root);

//------------🌟---------------
// 🥶 want both elem in o/p:
// creating with no property => null with 2 children element1 & element2
const div = React.createElement('div', null, element1, element2);

// ⭐️ Now for rendring: Modern way to render
// 🌟 Main container is this div to render react elems:
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(div); // now inside root render this elem


// const root = document.getElementById('root');
// ReactDOM.render(element1, root);
// ReactDOM.render(element2, root);






// 🥵👉 Note:
// Calling render() again on the same root replaces the previously
// rendered UI with the new element.
// React updates only the necessary DOM changes, not necessarily
// recreating everything from scratch.
