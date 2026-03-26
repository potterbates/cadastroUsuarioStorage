//criar uma aplicação de cadastro de usuários que utilize fetch api para preencher automatticamente o endereço a partir do cep (usando api do via cep) e que salve os dados do formulario no web storage api
//preenchimento automatico apos digitar o cep
//salvar os dados preenchidos no web storage api para evitar que o usuario perca as informações ao carregar a pagina

//vou criar uma função que vai ser o alvo do elemento que vai pegar o valor desse alvo que e o cep

document.getElementById("cep").addEventListener("blur", (evento) => {
    const elemento = evento.target
    const cepInformado = elemento.value

    if (cepInformado.length !== 8) {
        return
    }

    fetch(`https://viacep.com.br/ws/${cepInformado}/json/`)
        .then(Response => Response.json())
        .then(data => {
            console.log(data)
            if (!data.erro) {
                document.getElementById("estado").value = data.uf
                document.getElementById("cidade").value = data.localidade
                document.getElementById("bairro").value = data.bairro
                document.getElementById("rua").value = data.logradouro
            } else {
                alert("Endereço não encontrado.")
            }
        })

        .catch((erro) => {
            console.error("Erro ao buscar CEP:", erro)
        })

    document.querySelector("form").addEventListener("submit", (e) => {
        e.preventDefault()
    })
})

function pesquisar() {
    const cep = document.getElementById("cep").value
    const estado = document.getElementById("estado").value
    const cidade = document.getElementById("cidade").value
    const bairro = document.getElementById("bairro").value
    const rua = document.getElementById("rua").value

    localStorage.setItem("cep", cep)
    localStorage.setItem("estado", estado)
    localStorage.setItem("cidade", cidade)
    localStorage.setItem("bairro", bairro)
    localStorage.setItem("rua", rua)
}

window.addEventListener("load", () => {
    document.getElementById("cep").value = localStorage.getItem("cep") || ""
    document.getElementById("estado").value = localStorage.getItem("estado") || ""
    document.getElementById("cidade").value = localStorage.getItem("cidade") || ""
    document.getElementById("bairro").value = localStorage.getItem("bairro") || ""
    document.getElementById("rua").value = localStorage.getItem("rua") || ""
})