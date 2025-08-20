let count = 0;

let para = document.getElementById("counter");

let incrementButton = document.getElementById("increment");
incrementButton.addEventListener("click", function(){
    increment();
})

let decrementButton = document.getElementById("decrement");
decrementButton.addEventListener("click", function(){
    decrement();
})

function increment(){
    count++;
    para.textContent = count;
}
function decrement(){
    if(count==0)
    {
        count = 0;
        para.textContent = count; 
    }
    else{
    count--;
    para.textContent = count;
    }
}

let themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", ()=>{
    document.body.classList.toggle("light");
})