(function () {
    window.addEventListener('load', () => {
        const loadTime = performance.now()
        const element = document.querySelector('.loading')
        if (element) {
            element.textContent = `Loading time: ${loadTime.toFixed(2)} ms`
        }
    })
})()