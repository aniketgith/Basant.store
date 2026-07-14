// Basant Store Website Script

// Mobile menu (for future expansion)
const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        console.log("Navigated to: " + link.textContent);
    });
});

// Smooth fade-in animation
const cards = document.querySelectorAll(".card");

const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
        if(entry.isIntersecting){
            entry.target.style.opacity="1";
            entry.target.style.transform="translateY(0)";
        }
    });
},{
    threshold:0.2
});

cards.forEach(card=>{
    card.style.opacity="0";
    card.style.transform="translateY(40px)";
    card.style.transition="0.6s ease";
    observer.observe(card);
});

// Product Search
const searchInput = document.getElementById("search");

if(searchInput){
    searchInput.addEventListener("keyup",function(){

        let filter=this.value.toLowerCase();

        document.querySelectorAll(".card").forEach(card=>{

            let text=card.innerText.toLowerCase();

            if(text.indexOf(filter)>-1){
                card.style.display="block";
            }else{
                card.style.display="none";
            }

        });

    });
}