# 🌟 React – Lecture 1: Quick Overview

### 1. React Element
- `React.createElement(type, attributes, children)` creates a React Element (JS object).
- React Elements are lightweight descriptions of what the UI should look like.

### 2. JSX & Babel
- JSX = JavaScript XML (HTML-like syntax).
- Babel converts JSX into `React.createElement()`.
- `className` is used instead of HTML's `class`.

**Conversion flow:**

`JSX → Babel → React.createElement() → React Element (JS Object) → ReactDOM → Real DOM → UI`

### 3. JSX Rules
- Wrap multiple lines of JSX inside `()`.
- A component must return a single parent element.
- Use `<div>` or React Fragments `<>...</>` to wrap multiple elements.
- Fragments avoid adding an unnecessary DOM element.

### 4. React Components
- A component is a JavaScript function that returns JSX.
- Component names must start with a capital letter.
- Components can be rendered using `<App />`.
- `App()` directly calls the function, but `<App />` uses React's component rendering mechanism.

### 5. JavaScript Expressions in JSX
- Use `{}` to write JavaScript expressions inside JSX.
- Can render strings, numbers, React Elements and arrays.
- `true`, `false`, `null`, `undefined` render nothing.
- Plain objects cannot be rendered directly as children.

### 6. Conditional Rendering
- Use the ternary operator `condition ? value1 : value2`.
- Useful for displaying UI based on conditions.

### 7. Array Rendering – map()
- `map()` creates a new array using callback return values.
- Use `map()` to render lists dynamically.
- Always provide a unique `key` prop to list elements.

### 8. Props (Properties)
- Props are used to pass data from parent components to child components.
- React passes props as a single object.
- Access using `props.name` or destructuring `{name}`.
- Strings can be passed directly; numbers and JavaScript expressions use `{}`.

### 9. Inline Styling
- Pass CSS styles as a JavaScript object.
- Use camelCase property names.

Example: `style={{backgroundColor: "red", color: "white"}}`

### 10. Rendering
- `ReactDOM.createRoot(document.getElementById('root'))` creates a React root.
- `root.render(element)` displays the React Element/component inside the root DOM node.

---

**⭐ Most Important Concepts to Remember:**

1. React creates UI descriptions; ReactDOM manages actual DOM updates.
2. JSX is converted into JavaScript by Babel.
3. Components must start with a capital letter.
4. `{}` allows JavaScript expressions inside JSX.
5. Props pass data between components.
6. `map()` is used for dynamic list rendering.
7. React Fragments allow multiple elements without an extra DOM node.