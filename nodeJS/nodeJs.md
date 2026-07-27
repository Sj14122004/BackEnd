Node js is java script runtime environment.it is used for server side programming.it is not language not a framework or not a library

Runtime Environment means ==> previosuly we can only use javascript for the frontend only. the runtime environment means the place where javascript run called javascript runtime environment and means like where there is environment where js can run

Node REPL ==> IT full form is Read Evaluate Print Loop.in this there is global which is same like window in the javascript 

Node has a special object called process ==> this object provide the information about and control over the current node js process.we do this beacuse this process has many properties and method to send the input and output  

process.argv ==> it returns the array containing the commands line arguments passed when node.js process was launched

module.exports ==> a built in function to include external modules that exist in separate files

we type modeule.exports in the file from where i want the content

require() => this keyword is used to get the external modules

by default module.exports send the empty object 

this is used in directory 

to export in two different directory first we export all the modules in single file in index.js from the another file we just import and that require only find the index.js whatever is in index.js it takes 

NPM ==> Node package Manager.npm is the standard package manager for node.js.npm is the library of the packages.package is the code written by someone but we can use.so npm help to use the packages.the packages are express.js react.js and the another use of npm is it is the command line tool means we can install packages using the command line 

node-modules ==> the node modules folder contains every installed dependency for your project

package-lock-json ==> records the exact version of every installed dependency, including its sub dependency and their versions

package.json ==> package.json file contains descriptive and function metadata about a project such as a name version and depencies.if package.josn file is present we do not need depenecy install during the sharing the project we can install that dependencies by npm install ==> this line installed all dependencies that are present in the package.json

npm init ==> it is used to create out own package.json file

to install package globally use ==> npm install -g packageName
to use it npm link packagename

modern way to use module.exports is import. we use import nowdays

we have to create package.json and add "type":"module" to use import

the biggest difference between require and import is in require we have to chose entire file but in the import we can select what we need we do not need to chose entire file