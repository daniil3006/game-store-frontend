const form = document.querySelector(".feedback");
const template = document.getElementById("feedback-template");
const list = document.getElementById("feedback-list");
let feedback = JSON.parse(localStorage.getItem("feedback")) || [];

function render() {
    list.innerHTML = "";
    feedback.forEach((item, index) => {
        const copy = template.content.cloneNode(true);
        copy.querySelector(".feedback-name").textContent = "Имя: " + item.name;
        copy.querySelector(".feedback-phone").textContent = "Почта: " + item.email;
        copy.querySelector(".feedback-comment").textContent = "Отзыв: " + item.comment;
        copy.querySelector(".edit").onclick = () => editItem(index);
        list.appendChild(copy);
    });
}

form.addEventListener("submit", e => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const comment = document.getElementById("comment").value.trim();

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

function editItem(index) {
    const current = feedback[index];
    const update = prompt("Изменить", current.comment);
    if (update.trim().length < 10) {
        alert("Минимум 10 символов");
        return;
    }
    feedback[index].comment = update.trim();
    localStorage.setItem("feedback", JSON.stringify(feedback));
    render();
}

render();