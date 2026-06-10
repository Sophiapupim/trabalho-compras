let itens = []

const buttonAdicionarItem = document.querySelector(".adicionar-item button")
buttonAdicionarItem.addEventListener("click", adicionarNovoItem)

function adicionarNovoItem() {
    const descricao = document.querySelector("#novo-item").value

    if (descricao === "") {
        alert("Digite um item válido!")
        return
    }

    const item = {
        descricao,
        marcado: false
    }

    itens.push(item)

    document.querySelector("#novo-item").value = ""

    mostrarListaAtual()
}

function mostrarListaAtual() {
    const sectionItens = document.querySelector(".itens")

    sectionItens.innerHTML = ""

    for(let i = 0; i < itens.length; i++) {
        sectionItens.innerHTML = sectionItens.innerHTML + `
            <div class="item">
                <div>
                    <input type="checkbox" id="item-${i}">

                    <div class="checkbox-customizada">
                        <img src="./imagens/checked.svg" alt="checked">
                    </div>

                    <label for="item-${i}">${itens[i].descricao}</label>
                </div>

                <button>
                    <img src="./imagens/trash-icon.svg" alt="ícone do lixo">
                </button>
            </div>
        `
    }
}  
