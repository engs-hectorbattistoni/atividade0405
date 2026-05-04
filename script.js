
let lista_nomes  = ["Hector", "Vinicius", "Carlos"]

const nome =document.getElementById ("nome")
const Botaoadicionarinicio = document.getElementById ("adicionarcom")
const Botaoadicionarfim = document.getElementById ("adicionarfim")
const Botaoremoverfinal = document.getElementById ("removerfinal")
const Botaoremoverinicio = document.getElementById ("removerinicio")
const Botaolistarnomes = document.getElementById ("mostranomes")


function render () {
    for(let item of lista_nomes){
        let elemento = document.createElement('li')
    const lista_pagina = document.getElementById ("Lista")
    elemento.innerText = item
    lista_pagina.appendChild(elemento)
    }
}

function contarletras (){
for(let item of lista_nomes){
    lista_nomes.filter((item) => item.length > 5)
   let paragrafo = document.createElement ('p')
        innerText = `existem ${item} com mais de 5 letras`
    }
}
}

document.addEventListener("DOMContentLoaded", () =>{
    render()
})

Botaoadicionarinicio.addEventListener("click", () =>{
    lista_nomes.unshift(nome.value)
    const lista_pagina = document.getElementById("Lista")
        lista_pagina.innerHTML = ""
        render()
  }  )

  Botaoadicionarfim.addEventListener("click", () =>{
    lista_nomes.push(nome.value)
    const lista_pagina = document.getElementById("Lista")
        lista_pagina.innerHTML = ""
        render()
  }  )

  Botaoremoverfinal.addEventListener("click", () =>{
    lista_nomes.pop()
    const lista_pagina = document.getElementById("Lista")
        lista_pagina.innerHTML = ""
        render()
  })

  Botaoremoverinicio.addEventListener("click", () =>{
    lista_nomes.shift()
    const lista_pagina = document.getElementById("Lista")
        lista_pagina.innerHTML = ""
        render()
  })

