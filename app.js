let tituloTarefa = document.querySelector("#new-task");
let novaTarefa = document.querySelector("#addTask");
let lista = document.querySelector("#lista");
let tarefasTerminadas = document.querySelector("#feitas");

novaTarefa.addEventListener("click", function(){
    const tarefa = document.createElement("li");
    const botao = document.createElement("input");
    let texto = document.createTextNode(tituloTarefa.value);
    botao.type = "checkbox";
    botao.className = "completa";

    botao.addEventListener("change", function(){
        if(this.checked){
            this.disabled = true;
            tarefasTerminadas.append(tarefa);

            const apagar = document.createElement("button");
            apagar.className = "Deletar";
            apagar.textContent = "Apagar";
            apagar.addEventListener("click", function(){
                tarefasTerminadas.removeChild(tarefa);
            });

            if(!tarefa.querySelector("button.Deletar")){
                tarefa.appendChild(apagar);
            }
        }
    });
    tarefa.appendChild(botao);
    tarefa.appendChild(texto);
    lista.appendChild(tarefa);
    tituloTarefa.value = "";
    
})

