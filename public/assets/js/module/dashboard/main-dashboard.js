import { registerNavbar } from "../../module/utils/Navbar.js" 

registerNavbar();

const [ctx1, ctx2, ctx3] = [document.getElementById('large-chart'),
                                        document.getElementById('mid-chart'),
                                        document.getElementById('small-chart')];
            
new Chart(ctx1, {
    type: 'doughnut',
    data: {
        labels: ['Por incendio', 'Ergonómico', 'Químico'],
        datasets: [{
            label: '# de casos',
            data: [30, 46, 68]
        }]
    }
}
);
            
new Chart(ctx2, {
    type: 'bar',
    data: {
        labels: ['Red', 'Blue', 'Yellow', 'Green', 'Purple', 'Orange'],
        datasets: [{
            label: '# of Votes',
            data: [12, 19, 3, 5, 2, 3],
            borderWidth: 1
        }]
    },
    options: {
        scales: {
            y: {
                beginAtZero: true
            }
        }
    }
});


new Chart(ctx3, {
    type: 'bar',
    data: {
        labels: ['Red', 'Blue', 'Yellow', 'Green', 'Purple', 'Orange'],
        datasets: [{
            label: '# of Votes',
            data: [12, 19, 3, 5, 2, 3],
            borderWidth: 1
        }]
    },
    options: {
        scales: {
            y: {
                beginAtZero: true
            }
        }
    }
});