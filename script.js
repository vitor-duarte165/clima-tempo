
        // 1. Pegando os elementos do seu HTML usando os IDs que você criou
        const taskInput = document.getElementById("task-input");
        const addTaskBtn = document.getElementById("add-task-btn");
        const taskList = document.getElementById("task-list");

        // 2. Função que cria e adiciona a tarefa na tela
        function adicionarTarefa() {
            // Se o campo estiver vazio, não faz nada
            if (taskInput.value.trim() === "") return;

            // Cria um novo item de lista (li)
            const novaLinha = document.createElement("li");
            novaLinha.innerText = taskInput.value;

            // Adiciona a função de riscar a tarefa quando você clicar nela
            novaLinha.onclick = () => {
                novaLinha.classList.toggle("completed");
            };

            // Coloca a nova tarefa dentro da sua lista (ul)
            taskList.appendChild(novaLinha);

            // Limpa o campo de texto para a próxima tarefa
            taskInput.value = "";
        }

        // 3. Escutador de eventos: Dispara a função quando clica no botão
        addTaskBtn.addEventListener("click", adicionarTarefa);

        // Dispara a função também se você apertar a tecla "Enter" no teclado
        taskInput.addEventListener("keypress", (evento) => {
            if (evento.key === "Enter") {
                adicionarTarefa();
            }
        });