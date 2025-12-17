import {
    Chart,
    BarController,
    BarElement,
    CategoryScale,
    LinearScale,
} from "https://esm.sh/chart.js";


// Chart.js используется для визуализации рейтинга отзывов покупателей
// Конфигурация библиотеки:
// Тип диаграммы: bar
// Метки: рейтинг от 1 до 5
// Ориентация: горизонтальная
// Цвет: #de231e
// Скругление: 5
Chart.register(
    BarController,
    BarElement,
    CategoryScale,
    LinearScale,
);

export function renderRatingsChart(feedbacks) {
    const canvas = document.getElementById("ratingChart");

    const ratings = {1: 0, 2: 0, 3: 0, 4: 0, 5: 0};

    feedbacks.forEach(fb => {
        ratings[fb.rating]++;
    });

    const chart = new Chart(canvas, {
        type: "bar",
        data: {
            datasets: [{
                data: [ratings[5], ratings[4], ratings[3], ratings[2], ratings[1]],
                backgroundColor: "#de231e",
                borderRadius: 5
            }],
            labels: ["5 звёзд", "4 звезды", "3 звезды", "2 звезды", "1 звезда"]
        },
        options: {
            indexAxis: 'y',
            scales: {
                x: {
                    ticks: {
                        precision: 0
                    },
                }
            }
        }

    });
}
