const form = document.querySelector(".feedback");
const template = document.querySelector(".feedback-template");
const list = document.querySelector(".feedback-list");
let feedback = JSON.parse(localStorage.getItem("feedback")) || [];

form.addEventListener("submit", e => {
    const name = document.getElementById("name").value
    const email = document.getElementById("email").value
    const comment = document.getElementById("comment").value

    if (comment.length < 10) {
        alert("Отзыв должен быть не меньше 10 символов");
        return;
    }

    const data = {name, email, comment};
    feedback.push(data);
    localStorage.setItem("feedback", JSON.stringify(feedback));
    render();
    form.reset();
});

function render() {
    list.innerHTML = "";
    feedback.forEach((item, index) => {
        const copy = template.content.cloneNode(true);
        copy.querySelector(".feedback-name").textContent = "Имя: " + item.name;
        copy.querySelector(".feedback-phone").textContent = "Почта: " + item.email;
        copy.querySelector(".feedback-comment").textContent = "Отзыв: " + item.comment;
        copy.querySelector(".edit").onclick = () => editItem(index);
        list.append(copy);
    });
}

function editItem(index) {
    const currItem = feedback[index];
    const update = prompt("Изменить", currItem.comment);
    if (update.trim().length < 10) {
        alert("Минимум 10 символов");
        return;
    }
    feedback[index].comment = update
    localStorage.setItem("feedback", JSON.stringify(feedback));
    render();
}

render();