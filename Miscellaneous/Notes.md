Get And Post Requests
Get ==> This is used to Get Some response.Data sent in query strings (limited,string data,visible in url)
post ==> Used to post something(for create/write/update in backend).Data sned via request body (any type of data)

In post request t oaccess the data we use the middle ware 
app.use(express.urlencoded({ extended : true}));