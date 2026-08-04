Rest ==> Representational state Transfer

Rest is an architectural style that defines a set of constraints(rules) to be used for creating the web services

Restful APIs ==> Those API that are made using the rules of the REST called Restful API

Restful API are used to perform CRUD(create read update delete) operation

CRUD operation 
GET => retrieves resources with the help of (Read)
POST => submits new data to the server with the help of (create)
PUT => updates existing data with the the help of (update)
PATCH ==> update existing data particularly
DELETE ==> removes data with the help of (DELETE)

Resources ==> on  which we perform the CRUD Operation

Creating RESTful APIs

GET     /posts          to get data for all posts            

POST    /posts          to add a new post                    

GET     /posts/:id      to get one post

PATCH   /posts/:id      to update specific post

DELETE  /posts/:id      to delete specific post

Redirect ==> in response we send user or redirect user to another url