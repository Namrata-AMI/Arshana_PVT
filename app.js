
require("dotenv").config();

const express = require("express");

const helmet = require("helmet");

const app = express();
const path = require("path");
const ejsMate = require("ejs-mate");
const nodemailer = require("nodemailer");

const session = require("express-session");
const flash = require("connect-flash");

const contactRouter = require("./routes/contact");




app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.engine("ejs", ejsMate);

// security header//////////////
app.use(helmet({
    contentSecurityPolicy: false
}));


app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());



app.use((req, res, next) => {
    res.locals.currentPath = req.path;
    next();
});




app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false
}));

app.use(flash());





app.use((req, res, next) => {
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  next();
});






app.get("/", (req, res) => {
  res.render("lists/home.ejs", {
    isHome: false,
    pageTitle: "Arshana Pvt. Ltd. | Industrial Solutions",
    pageDescription: "Explore Arshana Pvt. Ltd. and its industrial engineering and infrastructure solutions.",
    canonicalUrl: "https://arshanaproject.in/"
  });
});

app.get("/about", (req, res) => {
  res.render("lists/about.ejs", {
    pageTitle: "About Us | Arshana Pvt. Ltd.",
    pageDescription: "Learn more about Arshana Pvt. Ltd., our company, experience and industrial solutions.",
    canonicalUrl: "https://arshanaproject.in/about"
  });
});

app.get("/services", (req, res) => {
  res.render("lists/service.ejs", {
    pageTitle: "Our Services | Arshana Pvt. Ltd.",
    pageDescription: "Explore the industrial engineering and infrastructure services offered by Arshana Pvt. Ltd.",
    canonicalUrl: "https://arshanaproject.in/services"
  });
});

app.get("/projects", (req, res) => {
  res.render("lists/project.ejs", {
    pageTitle: "Our Projects | Arshana Pvt. Ltd.",
    pageDescription: "Explore projects and work completed by Arshana Pvt. Ltd.",
    canonicalUrl: "https://arshanaproject.in/projects"
  });
});

app.get("/gallery", (req, res) => {
  res.render("lists/gallery.ejs", {
    pageTitle: "Gallery | Arshana Pvt. Ltd.",
    pageDescription: "View images and highlights of Arshana Pvt. Ltd.'s projects and activities.",
    canonicalUrl: "https://arshanaproject.in/gallery"
  });
});

app.get("/blogs", (req, res) => {
  res.render("lists/blogs.ejs", {
    pageTitle: "Blogs | Arshana Pvt. Ltd.",
    pageDescription: "Read articles, updates and insights from Arshana Pvt. Ltd.",
    canonicalUrl: "https://arshanaproject.in/blogs"
  });
});

app.get("/contact", (req, res) => {
  res.render("lists/contact.ejs", {
    pageTitle: "Contact Us | Arshana Pvt. Ltd.",
    pageDescription: "Get in touch with Arshana Pvt. Ltd. for business enquiries and information.",
    canonicalUrl: "https://arshanaproject.in/contact"
  });
});



app.get("/terms", (req, res) => {
  res.render("lists/terms.ejs", {
    pageTitle: "Terms & Conditions | Arshana Pvt. Ltd.",
    pageDescription: "Read the Terms and Conditions for using the Arshana Pvt. Ltd. website.",
    canonicalUrl: "https://arshanaproject.in/terms"
  });
});




app.use("/contact", contactRouter);









app.listen(8080, () => {
  console.log("Server is listening on port 8080");
});
