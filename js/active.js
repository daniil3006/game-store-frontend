document.addEventListener("DOMContentLoaded", function() {
    const path = window.location.href.split('/').pop();
    const navigation = document.querySelectorAll(".navigation a");
    navigation.forEach((element) => {
        const link = element.getAttribute("href").split("/").pop();
        if (link === path) {
            element.classList.add("active");
        }
    })
})