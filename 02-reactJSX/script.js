// 👉 we've created a html elem
// const element = React.createElement('h1', {id: 'titile'}, "Heyyy Guyzz.."); // 🌟 first para is -> tag, second -> attributes, rest all is -> children

// // 🌟 now to attach it with html - file
// // 🌟 select div with id = root & we will do rendering process inside it



// ---------- 🌟JSX : javascript XML: Look like HTML 🌟 -------------
// 🌟 Babel -> is js Compiler : will Convert JSX into -> React.createElement('h1', {id: 'titile'}, "I'm Billionaire") -> React.creEle() behind scene gives us (js Object) & this js Object caught by ReactDOM n covert into-> Real DOM /html element 


// ⭐️ conversion flow: jsx {<h1 id="title">I'm Billionaire</h1>;} -> ReactElement {React.createElement('h1', {id: 'titile'}, "I'm Billionaire")} -> jsObject {type:"h1", props: {id: "title", children: "One Billion.."}} --> into HTML ele {<h1 id="title">I'm Billionaire</h1>}
//                                                              babel does                                                                      React does                                                               ReactDOM convert -> into realDOM / present on UI.      

// 🌟👉 here to give class : we use attribute -> ' className=" ' , different from HTML.
const element1 = <h1 id="title" className="element1">I am Billionaire</h1>;
console.log(element1);


// ----------- 🌟😍 The Best Practice: ----------------

// 👉 1. in jsx to if we write code in multiple like, Wrap-up those into this bracket().

// const element2 = (<div>
//     <h1>One Billion..</h1>
//     <h2>Two Billion..</h2>
// </div>)


// 👉 A React component must return ONE root element.
// 🤔 We cannot return two sibling elements directly.
// ✅ Wrap them inside a single parent element (<div>) or React Fragment (<> </>).
// 🌟 Fragment groups elements without adding an extra DOM element.

// 😍 When we do wrap-up into a single ele
// Look like: & this will go indise element2

// React.createElement('div', null,
//     React.createElement("'h1', null, "One Billion.."),
//     React.createElement("'h1', null, "Two Billion..")
// )


// ❌ below one is not correct
// const element3 = (
//     <h1>Hey Guzzz...</h1>
//     <h2>Gazaaaa..</h2>
// )


// 👇 is Correct way to ⭐️ React Element ⭐️ with help of JSX:
// const element3 = ( <div>
//     <h1>Hey Guzzz...</h1>
//     <h2>Gazaaaa..</h2>
//     </div>
// )



// const root = ReactDOM.createRoot(document.getElementById('root'));

// root.render(element1); // attach elem with root




// -------------------- 🌟 React - Component: --------------------
// its just a function that will return JSX, 🥵 but this fn-Name must starts with Capital - letter.

function App(name) {

    return (
        // 🤩 {name} -> to write any js - Expression(which produce the single value) inside JSX.
        <h1>Hi I am {"CR" + 7 + " "} {name}</h1>
    )
}


// const root = ReactDOM.createRoot(document.getElementById('root'));

// 👉 calling the fn or Component with argument, which will return JSX.
// root.render(App("Cristiano Ronaldo"));

// ⭐️🥶 various way to call Component: 
// App() -> Direct function invocation
// <App /> -> React component rendering (preferred)




// {} -> inside it can write : text/Element, Number, string, array
// ❌ (true, false, null, undefined) -> will render without Error, but not display on UI,
//  ❌ object -> it won't render on UI, also throw Error

// const age = 10; 
// const element0 = <h1>Hello {age > 10 ? "Adult" : "Kid"}</h1>


// 🌟 use of true/false: 
// const isLoggedIn = true;
// const element0 = <h1>Hello {isLoggedIn? <h2>Logged In</h2>: alert("Kindly SignIn")}</h1>




// -------------- 🌟 use of Array: -------------

// Allow Array so that in .createElement () -> we can display array elements as its children
const courses = ["HTML", "CSS", "Javascript", "React"]
// 👉 using ⭐️ map ⭐️ we will get new Array like: [<li>HTML</li>, <li>CSS</li>, <li>Javascript</li>, <li>React</li>]

const element9 = (
    <ul>
        {courses.map((elements, index) => {
            return <li key={index}>{elements}</li>
        })}
    </ul>
)


const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(element9);


// ------------ 🌟 passing attribute as Argument : calling with angular brackets -------------


// -----> ⭐️ To pass inline styling in JSX, we use a JavaScript Object (camelCase properties).
// React converts these styles into the appropriate CSS styles in the DOM.

const ab = { backgroundColor: "#c1c1c1", color: "#fff" }

// 🌟 React element:
const element = (
    <h1 id="title" className="first" style={ab}>
        Hellooo
    </h1>
)

// const element0 = <h1 id="title" className="first">Heloo</h1>
// 👉 id="title" className="first" -> are attributes


function Fun1(props) {
    return (
        <h1>Hello {props.name} {props.age}</h1>
    )
}


// 🌟😍 passes argument will be wrap into Object & we'll receive access of this Object in parameter -> called as 🌟 props -> to receive multiple Argument 🌟. Like:
// {
//     name="CR7",
//     age=30
// }


// -----> 🌟 to pass Number we use Curly - braces.

// will convert this component call into : 🌟 React.createElement("Fun1"); -> 🌟 at place of tag name Function-name will be passed & they'll know we'll call "Fun1". 
// const elementf1 = <Fun1 name="CR7" age={41}> </Fun1>

// const root = ReactDOM.createRoot(document.getElementById('root'));

// root.render(elementf1); // calling the fn or Component which will return JSX.



// ⁉️ Why the fn - name in react starts with Capital Letter:
// so that .createElement() -> can differentiate b/w html tag and Components - tag & can call the component 🌟 
// (while creating element, tag name will given same as Component/function-name name that start with Capital Letter).


// 🌟 Note: This avoids adding an unnecessary DOM element. 
// using React Fragments: 

// // const element = (
//     <>
//         <h1>Hello</h1>
//         <h2>World</h2>
//     </>
// );



// -----------

// 🌟 Destructuring props -> {}
function Header({ name }) {

    return (
        <h1>{name} Welcome to Premier League</h1>
    )
}


function Main({ user }) {

    return (
        <>
            <h2>Hi sir {user.name} </h2>
            <h3>{user.age > 50 ? "Your Are Greatest of All Time" : "You are the Greatest"}</h3>
            <p>Belongs to {user.city}</p>
        </>
    )
}


function Footer() {

    return (
        <h3>Thanks for your time.</h3>
    )
}


function App1() {

    return (
        // calling Header(), Main() & Footer() inside App

        <>
            <Header name="Sir Alex"></Header>

            {/* passing user info. as an Object, we passed inside {}, as passing jsObject as expression */}
            <Main user={{ name: "Alex Ferguson", age: 64, city: "United Kingdom" }}></Main>

            <Footer />
        </>
    )

}

// const root = ReactDOM.createRoot(document.getElementById('root'));

// root.render(<App1 />); // calling the fn or Component which will return JSX.





// ---------------- 🌟 Component Argument vs Props ----------------

/*
🌟 Component Argument vs Props in React

1. Direct function call:
   App("CR7") -> name receives "CR7" directly.

2. React component call:
   <App name="CR7" />
   React passes a props object: { name: "CR7" }

   function App(props) {
       return <h1>{props.name}</h1>;
   }

🌟 Two ways to receive props:

1. Using props:
   function App(props) {
       return <h1>{props.name}</h1>;
   }

2. Using destructuring:
   function App({ name }) {
       return <h1>{name}</h1>;
   }

Remember:
React component receives props as its first argument (one object).
Destructuring is simply a shorter way to access its properties.
*/


/*
🌟 Props.children in React

- children is a special prop.
- It receives content passed between opening and closing component tags.
- It can receive text, one element, multiple elements, or a combination.

Example:

function Card(props) {
    // 🌟 It renders all passed children in that <div>.
    return <div>{props.children}</div>;
}

<Card>
    <h1>Hello</h1>
    <p>Welcome to React</p>
</Card>

Here, props.children receives both elements.
*/