let cart = [];
let total = 0;

/* ROASTS */
const roastMessages = {
  "Air (Premium)": [
    "You’re already breathing this 😭",
    "Premium air??? Bold choice.",
    "Lungs updated successfully."
  ],
  "Attitude": [
    "Attitude added. Friends removed.",
    "Hope you ordered apology too.",
    "Ego storage almost full."
  ],
  "Confidence": [
    "Works only in mirror.",
    "Expires in public.",
    "Now talk to a stranger. Oh wait—"
  ],
  "Laziness": [
    "Already installed by default.",
    "You didn’t even need to click.",
    "Nap mode activated."
  ],
  "Motivation": [
    "Will vanish by morning.",
    "This won’t survive 9 AM.",
    "Nice try."
  ]
};

/* FOOTER RANDOM */
const footerLines = [
  "This website will not fix your life.",
  "We tried. You didn’t.",
  "Built instead of doing assignments.",
  "Emotionally available. Technically useless."
];
document.getElementById("selfAwareFooter").innerText =
  footerLines[Math.floor(Math.random()*footerLines.length)];

/* CART MOOD */
function updateCartMood(){
  const box = document.getElementById("cartMoodBox");
  if(cart.length === 0){
    box.innerText = "Cart is empty. Like your motivation.";
  } else if(cart.length <= 2){
    box.innerText = "Okay… mild emotional damage.";
  } else {
    box.innerText = "You’re shopping feelings now?? Therapy is cheaper.";
  }
}

function toggleCart(){
  document.getElementById("cartPanel").classList.toggle("active");
}

function addToCart(item, price){
  cart.push(item);
  total += price;

  document.getElementById("cartCount").innerText = cart.length;
  document.getElementById("totalAmount").innerText = total;
  document.getElementById("cartItems").innerHTML +=
    `<div>🧠 ${item} — ₹${price}</div>`;

  updateCartMood();

  const msg = roastMessages[item][Math.floor(Math.random()*roastMessages[item].length)];
  showPopup("🛒 Added to Cart", msg);
}

function checkout(){
  showPopup(
    "BRUHHH SERIOUSLYYY? 😭💸",
    `Total: ₹${total}\nDo you really think you have that much?\nTouch grass 🌱`
  );
}

function showPopup(t, m){
  document.getElementById("popupTitle").innerText = t;
  document.getElementById("popupText").innerText = m;
  document.getElementById("popup").style.display = "flex";
}

function closePopup(){
  document.getElementById("popup").style.display = "none";
}

function scrollToProducts(){
  document.getElementById("products").scrollIntoView({behavior:"smooth"});
}

function toggleReviews(){
  const r = document.getElementById("reviewsSection");
  r.style.display = r.style.display === "block" ? "none" : "block";
  r.scrollIntoView({behavior:"smooth"});
}

/* 1% RARE EVENT */
let rareTriggered = false;
document.addEventListener("click",()=>{
  if(Math.random()<0.01 && !rareTriggered){
    rareTriggered = true;
    alert("Okay jokes aside… you’re actually doing fine 🙂");
    setTimeout(()=>alert("LOL just kidding."),1500);
  }
});