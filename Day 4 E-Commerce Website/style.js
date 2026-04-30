// body
let body = document.getElementById("body");
body.style.margin = "0";
body.style.padding = "0";
body.style.boxSizing = "border-box";
body.style.fontFamily = "Arial";
body.style.background = "#f4f4f4";

// Nav
let navbar = document.getElementsByClassName("navbar")[0];
navbar.style.background = "#333";
navbar.style.color = "white";
navbar.style.display = "flex";
navbar.style.justifyContent = "space-between";
navbar.style.alignItems = "center";
navbar.style.padding = "15px 40px";

// Logo
let logo = document.getElementsByClassName("logo")[0];
logo.style.fontSize = "24px";
logo.style.fontWeight = "bold";

// Links
let navLinks = document.getElementsByClassName("nav-links")[0];
navLinks.style.listStyle = "none";
navLinks.style.display = "flex";

let li = navLinks.getElementsByTagName("li");
for (let i = 0; i < li.length; i++) {
    li[i].style.marginLeft = "20px";
}

// Links
let links = navLinks.getElementsByTagName("a");
for (let i = 0; i < links.length; i++) {
    links[i].style.color = "white";
    links[i].style.textDecoration = "none";
    links[i].style.fontSize = "16px";
}

// Hero
let hero = document.getElementsByClassName("hero")[0];
hero.style.background = "#555";
hero.style.color = "white";
hero.style.textAlign = "center";
hero.style.padding = "60px 20px";

// Buttons
let button = document.getElementsByClassName("button")[0];
button.style.background = "black";
button.style.color = "white";
button.style.padding = "10px 20px";
button.style.border = "none";
button.style.cursor = "pointer";

// Sections
let section = document.getElementsByClassName("section");
for (let i = 0; i < section.length; i++) {
    section[i].style.padding = "40px";
    section[i].style.textAlign = "center";
}

// Grid
let grid = document.getElementsByClassName("grid");
for (let i = 0; i < grid.length; i++) {
    grid[i].style.display = "flex";
    grid[i].style.justifyContent = "center";
    grid[i].style.flexWrap = "wrap";
    grid[i].style.gap = "20px";
}

// Cards
let card = document.getElementsByClassName("card");
for (let i = 0; i < card.length; i++) {
    card[i].style.background = "white";
    card[i].style.width = "250px";
    card[i].style.border = "1px solid #ccc";
    card[i].style.padding = "15px";
    card[i].style.textAlign = "center";
}

// Images
let img = document.getElementsByTagName("img");
for (let i = 0; i < img.length; i++) {
    img[i].style.width = "100%";
    img[i].style.height = "180px";
    img[i].style.objectFit = "cover";
}

// Prices
let price = document.getElementsByClassName("price");
for (let i = 0; i < price.length; i++) {
    price[i].style.color = "green";
    price[i].style.fontWeight = "bold";
    price[i].style.margin = "10px 0";
}

// Buttons
let btn = document.getElementsByClassName("btn");
for (let i = 0; i < btn.length; i++) {
    btn[i].style.background = "black";
    btn[i].style.color = "white";
    btn[i].style.padding = "8px 15px";
    btn[i].style.border = "none";
    btn[i].style.cursor = "pointer";
}

// Footer sectn 
let footer = document.getElementsByClassName("footer")[0];
footer.style.background = "#333";
footer.style.color = "white";
footer.style.textAlign = "center";
footer.style.padding = "20px";
footer.style.marginTop = "30px";