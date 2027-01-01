// import -> means go to node_modules & pick the needed code of reaact & reactDOM from there.
import React from "react";
import ReactDOM from "react-dom/client";


const element = <h1>Helo Guys...</h1>
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(element);

// 🌟 vite -> bundling : optimise whole application, removing comments, covert big varable name into small one & compress into samller size so can execute fastly 
// 🌟 vite is a bundler: that has ESBuild (that convert jsx -> React.create() and is faster than babel & efficient)

// // "dependencies": {
//     "react": "^19.2.8",
//     "react-dom": "^19.2.8"
//   },

// ⭐️ in above dependencies: ^(carat symbol) which says i'm ready to adapt minor and patch update not the major one, to prevent blast of application (abnoraml behaviour)
// ⭐️ Symbol : ~(tilde) says i'll only take patch update

// package-lock.json -> keep current time, exact version of all dependencies like : reatDom, ESBuild, vite etc..
// & package.json -> tells now u can update these current version

// ⭐️ if someone deleted package-lock.json & node_modules:
// now if we install npm i.e; npm install
// now it first go to package.json as of now it don't have package-lock.json, which will be latest version of react and react-dom with carat(^) from package.json will take it n install, but
// if package-lock.json is present, will go to it & take EXACT version.




// 🌟 Note: 
// npm run dev → runs Vite from the directory containing the package.json used by npm.
// npx vite → runs Vite using the current directory (where you are after cd) as its root.

// npm build -> make code production ready