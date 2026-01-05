let inp = document.querySelector("input");
let btn = document.querySelector("button");
let ul = document.querySelector("ul");

function addBtn() {
  let list = document.createElement("li");
  list.innerText = inp.value;

  let delBtn = document.createElement("button");
  delBtn.innerText = "Delete";
  delBtn.classList.add("delete");

  ul.appendChild(list);
  list.append(delBtn);
  inp.value = "";
}

btn.addEventListener("click", function () {
  addBtn();
});

ul.addEventListener("click", function (event) {
  console.log(event);
  if (event.target.nodeName == "BUTTON") {
    let par = event.target.parentElement;
    par.remove();
  }
});
