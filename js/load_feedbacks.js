import {renderRatingsChart} from "./ratingsChart.js";

const feedbacksList = document.querySelector(".feedback-list")
const feedbackTemplate = document.querySelector(".feedback-template")
const form = document.querySelector(".feedback");
const load = document.querySelector(".loading")

// Store.js используется как обертка над localStorage
// store.get(key, value) - достать данные из localStorage
// store.set(key, value) - положить данные в localStorage
let personalFeedbacks = store.get("feedback") || []
let serverFeedbacks = [];

form.addEventListener("submit", e => {
    const name = document.getElementById("name").value
    const email = document.getElementById("email").value
    const rating = Number(document.querySelector('input[name="rating"]:checked').value)
    const comment = document.getElementById("comment").value

    if (comment.length < 10) {
        alert("Отзыв должен быть не меньше 10 символов");
        return;
    }

    const data = {name, email, rating, comment};
    personalFeedbacks.push(data);
    store.set("feedback", personalFeedbacks)
    loadFeedbacks()
    form.reset();
});

async function loadFeedbacks() {
    load.style.display = "block"
    feedbacksList.innerHTML = ""

    try {
        const randID = Math.floor(Math.random() * 100) + 1
        const response = await fetch(`https://jsonplaceholder.typicode.com/comments?postId=${randID}`)

        if (response.status === 404) {
            throw new Error("Feedbacks not found")
        }
        if (response.status === 500) {
            throw new Error("Server error")
        }

        const JSONResponse = await response.json()

        JSONResponse.forEach(item => {
            const fb = feedbackTemplate.content.cloneNode(true)
            const rating = Math.floor(Math.random() * 5) + 1;
            fb.querySelector(".feedback-name").textContent = "Имя: " + item.name
            fb.querySelector(".feedback-phone").textContent = "Почта: " + item.email
            fb.querySelector(".feedback-rating").textContent = "Оценка: " + rating;
            fb.querySelector(".feedback-comment").textContent = "Отзыв: " + item.body
            fb.querySelector(".edit").remove()
            serverFeedbacks.push({rating})
            feedbacksList.append(fb)
        })

        personalFeedbacks.forEach((item, index) => {
            const fb = feedbackTemplate.content.cloneNode(true)
            fb.querySelector(".feedback-name").textContent = "Имя: " + item.name
            fb.querySelector(".feedback-phone").textContent = "Почта: " + item.email
            fb.querySelector(".feedback-rating").textContent = "Оценка: " + item.rating;
            fb.querySelector(".feedback-comment").textContent = "Отзыв: " + item.comment

            fb.querySelector(".edit").onclick = () => editItem(index)

            feedbacksList.append(fb)
        })

        renderRatingsChart([...personalFeedbacks, ...serverFeedbacks]);
    } catch (error) {
        feedbacksList.innerHTML = `<p class="error">${error.message}</p>`
    } finally {
        load.style.display = "none"
    }
}

function editItem(index) {
    const currItem = personalFeedbacks[index];
    const update = prompt("Изменить", currItem.comment);
    if (update.trim().length < 10) {
        alert("Минимум 10 символов");
        return;
    }
    personalFeedbacks[index].comment = update
    store.set("feedback", personalFeedbacks)
    loadFeedbacks();
}

loadFeedbacks()
