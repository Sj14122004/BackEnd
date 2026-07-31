Template==> It is a layout.If We Have the template of the resume then we also can create the resume.
EJS(Embedded JavaScript Templates) ==> it is the tool that is used for templating

EJS is a simple templating language that lets you generate HTML markup with plain javascript

With the help of EJS we do not send the response like res.send
we  render the response like res.render("home.ejs");
we can not send the long html css code to render so render the file.to render the  file the EJS is used.we send the EJS file in this.
File should be stored in the views folder because EJS by default seach for views folder 

app.set("views", path.join(__dirname,"/views"));==> dirname refers to the current index.js file thatis running

InterPolation Syntax.
Interpolation refers to embedding expressions into marked up text. in EJS template we can embedd javascript code in that.for that we sue Interpolation syntax

static files are those files that donot change  based on the user or request
app.use(express.static("public)) ==> this is the code to send static file with html page. we have to put all our static files in the public because express by default search for public folder to add static files

Includes ==> it is the method to create the Subtemplate