let list = document.querySelector(".list");
let items = list.children;

for (let i = 0; i < items.length; i++) {
  console.log(items[i].textContent);
}

for(let i=0; i < items.length; i++){
    items[i].textContent = "Новый элемент";
    console.log(items[i].textContent)
}

let block = document.querySelector(".block")

function addstyle() {

    block.style.backgroundColor = "red"
    block.style.margin = "100px"
    
}




block.addEventListener("click", addstyle)

