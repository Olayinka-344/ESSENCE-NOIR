document.addEventListener("DOMContentLoaded", ()=>{
console.log("JavaScript loaded");

emailjs.init("yq1HHA-yD76JD8QKD");

const SHEET_ID = "1ArkDYVX9G9xXIrgDKTEb3CVFE-4LyzU6mb9xAnIyS-4";
const SHEET_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:json`;

fetch(SHEET_URL)
    .then(res => res.text())
    .then(text => {
        const json = JSON.parse(text.substring(47, text.length - 2));
        const rows = json.table.rows.filter(row => row.c && row.c.length > 4);
        console.log("Loaded rows:", rows.length);
        renderProducts(rows);
    })
    .catch(err => {
        console.error("Sheet fetch error:", err);
    });
function renderProducts(rows) {
  rows.forEach((row, index) => {
    const id       = row.c[0]?.v;
    const category = row.c[1]?.v?.toString().trim().toLowerCase();
    const name     = row.c[2]?.v;
    const price    = row.c[3]?.v;
    const image    = row.c[4]?.v?.toString().trim();
    const status   = row.c[5]?.v?.toString().trim().toLowerCase();

    console.log("ROW", index, { category, name, price, image, status });

    if (!name || status !== "available") return;

    const card = createProductCard(name, price, image);

    if (category === "men") {
      document.getElementById("menCarousel")?.appendChild(card);
    } 
    else if (category === "women") {
      document.getElementById("womenCarousel")?.appendChild(card);
    } 
    else if (category === "oils") {
      document.getElementById("oilCarousel")?.appendChild(card);
    }
  });
}
function createProductCard(name, price, image) {
  const article = document.createElement("article");
  article.className = "product-card";

  article.innerHTML = `
    <img 
      src="${image}" 
      alt="${name}" 
      loading="lazy"
      onerror="this.src='placeholder.jpg'"
    >
    <h3>${name}</h3>
    <p>₦${price}</p>
    <button 
      class="order-btn" 
      type="button"
      data-product="${name}"
      data-price="${price}">
      Order Now
    </button>
  `;

  return article;
}

document.addEventListener("click", function (e) {
  if (e.target.classList.contains("order-btn")) {
    document.getElementById("productName").value = e.target.dataset.product;
    document.getElementById("productPrice").value = e.target.dataset.price;
    document.getElementById("orderForm").scrollIntoView({ behavior: "smooth" });
  }
});

/*carousels code*/

const carousels = document.querySelectorAll(".carousel");
carousels.forEach(carousel => {
    let scrollAmount = 0;
    const card = carousel.querySelector(".product-card");
    const gap = parseInt(getComputedStyle(carousel).gap) || 0;
    const step = card ? card.offsetWidth + gap : 300;

    setInterval(() => {
        const maxScroll = carousel.scrollWidth - carousel.clientWidth;
        if(scrollAmount + step >= maxScroll){
            scrollAmount = 0
        } else{
            scrollAmount += step;
        }
        carousel.scrollTo({
            left: scrollAmount,
            behavior: "smooth"
        });
    }, 3000);

    let startX = 0;

    carousel.addEventListener("touchstart", e =>{
        startX = e.touches[0].clientX;
    });
    carousel.addEventListener("touchmove", e =>{
        const moveX = e.touches[0].clientX;
        carousel.scrollLeft += startX - moveX;
        startX = moveX;
    });
});


/* email form code */

const orderForm = document.getElementById("orderForm");
orderForm.addEventListener("submit", function(e){
    e.preventDefault();
    console.log("sending order...");
    emailjs.sendForm(
        "service_ypcqh9m",
        "template_m6eduwx",
        this
    )
    .then(()=>{
        alert("order sent successfully!");
        orderForm.reset();
        console.log("order sent!")
    })
    .catch((error)=>{
        console.error("Email sending error:", error);
        alert("failed to send order. Check your internet connection")
    });
});

/*rating code*/
/*
const form = document.getElementById("reviewForm");
const reviewsContainer = document.querySelector("#reviewContainer");

let reviews = [];

function createStars(rating){
    let stars = "";
    for (let i = 1; i <= 5; i++){
        if(i <= rating){
            stars += `<span class="filled-star">💛</span>`
        } else{
            stars += `<span class="empty-star">🤍</span>`
        }
    }
    return stars;
}

function renderReviews(){
    reviewsContainer.innerHTML = "";
    reviews.forEach(review => {
        const reviewCard = document.createElement("div");
        reviewCard.classList.add("review-card");
        reviewCard.innerHTML = `
        <h4>${review.name}</h4>
        <div class="stars">${createStars(review.rating)}</div>
        <p>${review.text}</p>
        <small>${review.date}</small>`;
        reviewsContainer.appendChild(reviewCard);
    });
}
form.addEventListener("submit", function(event){
    event.preventDefault();
    const name = document.getElementById("reviewerName").value.trim();
    const text = document.getElementById("reviewerText").value.trim();
    const rating = Number(document.getElementById("reviewRating").value);
    if(!name || !text || !rating){
        alert("please fill all fields")
        return;
    }
    const newReview = {
        name: name,
        text: text,
        rating: rating,
        date: new Date().toLocaleDateString()
    };
    reviews.unshift(newReview);
    renderReviews();
    form.reset();
    console.log("form submitted successfully!");
});
*/

document.addEventListener("click", function(e){
    if(e.target.classList.contains("see-all")){
        const category = e.target.dataset.category;
        window.location.href=`products.html#${category}`;
    }
});
window.addEventListener("load", ()=>{
    const hash = window.location.hash;
    if(hash){
        const section = document.querySelector(hash);
        if(section){
            section.scrollIntoView({behavior:"smooth"});
        }
    }
})
});

const hiddenElements = document.querySelectorAll(".hidden");
function checkVisibility(){
    hiddenElements.forEach(element => {
        const Rect = element.getBoundingClientRect();
        const height = window.innerHeight;

        if(Rect.top < height - 20){
            if(element.classList.contains("hidden")){
                element.classList.add('slideup');
            }
        }else{
            element.classList.remove('slideup');
        }
    });
}
window.addEventListener("scroll", checkVisibility);
checkVisibility;