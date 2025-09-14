const seedColorInput = document.getElementById("seed-color")
const scheme = document.getElementById("scheme")
const btn = document.getElementById("btn")
const select = document.getElementById("select")
const colorOne = document.getElementById("one")
const footer = document.getElementById("footer")

let paramColor = 'f45a5a';
const selectMode = select.value
console.log(selectMode)



seedColorInput.addEventListener("input", (e) => {
    const value =  e.target.value
       paramColor = value.slice(1)
    
       console.log("inside " + paramColor)
       return paramColor
})




btn.addEventListener("click", () => {
    const selectMode = select.value
    console.log(selectMode)
    scheme.innerHTML = ''
    fetch(`https://www.thecolorapi.com/scheme?hex=${paramColor}&mode=${selectMode}&count=5`)
    .then(res => res.json())
    .then((data) => {
        console.log(data)
        data.colors.forEach((color) => {
            const col = document.createElement('div');
            col.style.backgroundColor = color.hex.value
            col.className = "colors";
            const hexLabel = document.createElement('div');
            hexLabel.className = "hexLabel"
            hexLabel.textContent = color.hex.value
            col.append(hexLabel)
            scheme.append(col)
            
            
        
    })
    })
})




