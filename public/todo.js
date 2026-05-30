async function loadTodos() {

    try {

        const response = await axios.get(
            "/todo",
            {
                headers: {
                    authorization:
                    localStorage.getItem("token")
                }
            }
        );

        const todos = response.data;

        const div =
            document.getElementById("todos");

        div.innerHTML = "";

        todos.forEach(todo => {

            div.innerHTML += `
                <div>
                    ${todo.title}
                    <button onclick="deleteTodo('${todo._id}')">
                        Delete
                    </button>
                </div>
            `;
        });

    } catch (err) {

        console.log(err);

    }
}

async function addTodo() {

    const title =
        document.getElementById("title").value;

    await axios.post(
        "/todo",
        {
            title: title
        },
        {
            headers: {
                authorization:
                localStorage.getItem("token")
            }
        }
    );

    document.getElementById("title").value = "";

    loadTodos();
}

async function deleteTodo(id) {

    await axios.delete(
        `/todo/${id}`,
        {
            headers: {
                authorization:
                localStorage.getItem("token")
            }
        }
    );

    loadTodos();
}

loadTodos();