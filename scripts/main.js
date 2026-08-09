const myImage = document.querySelector("img");

myImage.addEventListener("click", () => {
  const mySrc = myImage.getAttribute("src");
  if (mySrc === "images/eevee-cute.jpg") {
    myImage.setAttribute("src", "images/eevee-tired.jpg");
  } else {
    myImage.setAttribute("src", "images/eevee-cute.jpg");
  }
});

let myButton = document.querySelector("button");
let myHeading = document.querySelector("h1");

function setUserName() {
    const myName = prompt("Please enter your name.");
    if (!myName) {
        setUserName();
    } else {
        localStorage.setItem("name", myName);
        myHeading.textContent = `Eevee says hi, ${myName}`;
    }
}

if (!localStorage.getItem("name")) {
    setUserName();
} else {
    const storedName = localStorage.getItem("name");
    myHeading.textContent = `Eevee says hi, ${storedName}`;
}

myButton.addEventListener("click", () => {
    setUserName();
})