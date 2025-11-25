
const about=document.querySelector(".about")
const button=document.querySelectorAll(".tab-btn")
const content=document.querySelectorAll(".content")


about.addEventListener("click",function (e){
    const element=e.target.dataset.id;

    if (element){
        button.forEach((btn)=>{
            btn.classList.remove("active")
        });
        e.target.classList.add("active");

        content.forEach((text)=>{
            text.classList.remove("active")
        })
        const con =document.getElementById(element)
        con.classList.add("active");
    }
})

