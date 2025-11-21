const links = document.querySelectorAll(".menu a");
const underline = document.querySelector(".underline");
const menu = document.querySelector(".menu");

// 1. Detect current page
const currentPage = location.pathname.split("/").pop();

links.forEach(a => {
    if(a.getAttribute("href") === currentPage){
        a.classList.add("active");

        // Move underline under the active link
        const rect = a.getBoundingClientRect();
        const menuRect = menu.getBoundingClientRect();

        underline.style.width = rect.width + "px";
        underline.style.left = (rect.left - menuRect.left) + "px";
        underline.style.top = (rect.bottom - menuRect.top + 6) + "px";
    }
});

// 2. Enable click underline (optional)
links.forEach(link => {
    link.addEventListener("click", () => {
        links.forEach(a => a.classList.remove("active"));
        link.classList.add("active");
    });
});

const high = document.getElementById("picture");
    const low = document.getElementById("drops");
    high.addEventListener("click",function(){
        if(low.style.display === "block"){
            low.style.display = "none";
        }else{
            low.style.display = "block";
        }
    })

    const day = document.getElementById("holiday")
const bag = document.getElementById("luggage");
day.addEventListener("click",function(){
   if(bag.style.display === "block"){
        bag.style.display = "none";
   }else{
        bag.style.display = "block";
   }
})


