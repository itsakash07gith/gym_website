// Mobile Menu

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});


// Testimonials Slider

const testimonials = [
  {
    text: '"Best gym in the city with amazing trainers!"',
    name: "- Akash"
  },

  {
    text: '"Excellent equipment and positive environment."',
    name: "- Rahul"
  },

  {
    text: '"I transformed my body in just 3 months!"',
    name: "- Priya"
  }
];

let index = 0;

const text = document.getElementById("testimonial-text");
const name = document.getElementById("testimonial-name");

function changeTestimonial() {

  index++;

  if(index >= testimonials.length){
    index = 0;
  }

  text.innerText = testimonials[index].text;
  name.innerText = testimonials[index].name;
}

setInterval(changeTestimonial, 3000);


// Form Submit

const form = document.querySelector("form");

form.addEventListener("submit", (e) => {

  e.preventDefault();

  alert("Message Sent Successfully!");

  form.reset();
});