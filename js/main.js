let input = document.querySelector("#input")
let btn = document.querySelector("#btn")
let ul = document.querySelector("ul")

btn.addEventListener("click", () => {
    if (!input.value) return

    let li = document.createElement("li")
    let span = document.createElement('span')
    let button = document.createElement("button")

    span.textContent = input.value
    button.textContent = "X"






    li.append(span, button)
    ul.append(li)


    input.value = null
    input.focus


    button.addEventListener("click", () => {
        li.remove()
    })


})







