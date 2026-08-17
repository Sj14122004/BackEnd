MiddleWare in express are functions that come into play after the server receives the request and before the response is sent to the client
Common middle functions are :-
MethodOveride
bodyParse
express.static
express.urlencoded

Middle ware can access to the req and res object any time 
MiddleWare support the chaining
Middle can stop the chaining by sending the response

What can middle ware do?
=> Middle Ware functions can perform the following tasks.
Execute any code
make change to the request and the response objects
end the request-response cycle
call the next middleware functions in the stack

Next
==> the next middleware function is commonly denoted by a variable named text

if the current middleware function does not end the request-response cycle, it must call next() to pass control to the next middleware function

MiddleWare will always run if the routes exist or not 