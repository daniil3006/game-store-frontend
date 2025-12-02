const feedbacksList = document.querySelector(".feedback-list")
const feedbackTemplate = document.querySelector(".feedback-template")
const load = document.querySelector(".loading")

async function loadFeedbacks() {
    load.style.display = "block"

    try {
        randID = Math.floor(Math.random() * 10)
        const response = await fetch(`https://jsonplaceholder.typicode.com/comments?postId=${randID}`)

        if (!response.ok) {
            throw new Error(`Ошибка: ${response.status}`)
        }

        const JSONResponse = await response.json()
        data.forEach(item => {
            const fb = feedbackTemplate.content.cloneNode(true)
            fb.querySelector(".feedback-name").textContent = "Имя " + item.name
            fb.querySelector(".feedback-phone").textContent = "Почта " + item.email
            fb.querySelector(".feedback-comment").textContent = "Отзыв " + item.body

            listFeedbacks.append(fb)
        })
    }
    catch (error) {
        feedbacksList.innerHTML = `<p class="error">${error.message}</p>`
    }

    load.style.display = "none"
    loadFeedbacks()
}