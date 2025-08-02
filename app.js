// Heart Disease Dashboard Charts
document.addEventListener('DOMContentLoaded', function() {
    // Chart colors from design system
    const chartColors = ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F', '#DB4545', '#D2BA4C', '#964325', '#944454', '#13343B'];
    
    // Data from the analysis
    const data = {
        ageDistribution: [5, 12, 25, 38, 42, 45, 48, 35, 28, 15, 4],
        ageLabels: ["29-32", "33-36", "37-40", "41-44", "45-48", "49-52", "53-56", "57-60", "61-64", "65-68", "69-77"],
        genderData: {male: 206, female: 91},
        heartDiseaseByAge: {
            ageGroups: ["30-39", "40-49", "50-59", "60-69", "70+"],
            withDisease: [15, 45, 65, 30, 5],
            withoutDisease: [25, 40, 35, 25, 12]
        }
    };

    // Age Distribution Chart
    const ageCtx = document.getElementById('ageChart').getContext('2d');
    new Chart(ageCtx, {
        type: 'bar',
        data: {
            labels: data.ageLabels,
            datasets: [{
                label: 'Number of Patients',
                data: data.ageDistribution,
                backgroundColor: chartColors[0],
                borderColor: chartColors[0],
                borderWidth: 1,
                borderRadius: 4,
                borderSkipped: false
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    titleColor: '#fff',
                    bodyColor: '#fff',
                    borderColor: chartColors[0],
                    borderWidth: 1,
                    callbacks: {
                        label: function(context) {
                            return 'Patients: ' + context.parsed.y;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(0, 0, 0, 0.1)'
                    },
                    ticks: {
                        stepSize: 10
                    },
                    title: {
                        display: true,
                        text: 'Number of Patients'
                    }
                },
                x: {
                    grid: {
                        display: false
                    },
                    title: {
                        display: true,
                        text: 'Age Range'
                    }
                }
            }
        }
    });

    // Gender Distribution Chart
    const genderCtx = document.getElementById('genderChart').getContext('2d');
    new Chart(genderCtx, {
        type: 'pie',
        data: {
            labels: ['Male', 'Female'],
            datasets: [{
                data: [data.genderData.male, data.genderData.female],
                backgroundColor: [chartColors[0], chartColors[1]],
                borderColor: [chartColors[0], chartColors[1]],
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 20,
                        usePointStyle: true
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    titleColor: '#fff',
                    bodyColor: '#fff',
                    callbacks: {
                        label: function(context) {
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = ((context.parsed / total) * 100).toFixed(1);
                            return context.label + ': ' + context.parsed + ' (' + percentage + '%)';
                        }
                    }
                }
            }
        }
    });

    // Heart Disease by Age Group Chart
    const ageGroupCtx = document.getElementById('ageGroupChart').getContext('2d');
    new Chart(ageGroupCtx, {
        type: 'bar',
        data: {
            labels: data.heartDiseaseByAge.ageGroups,
            datasets: [
                {
                    label: 'With Heart Disease',
                    data: data.heartDiseaseByAge.withDisease,
                    backgroundColor: chartColors[2],
                    borderColor: chartColors[2],
                    borderWidth: 1,
                    borderRadius: 4,
                    borderSkipped: false
                },
                {
                    label: 'Without Heart Disease',
                    data: data.heartDiseaseByAge.withoutDisease,
                    backgroundColor: chartColors[0],
                    borderColor: chartColors[0],
                    borderWidth: 1,
                    borderRadius: 4,
                    borderSkipped: false
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        padding: 20,
                        usePointStyle: true
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    titleColor: '#fff',
                    bodyColor: '#fff',
                    mode: 'index',
                    intersect: false,
                    callbacks: {
                        label: function(context) {
                            return context.dataset.label + ': ' + context.parsed.y + ' patients';
                        },
                        afterBody: function(tooltipItems) {
                            const total = tooltipItems.reduce((sum, item) => sum + item.parsed.y, 0);
                            const withDisease = tooltipItems.find(item => item.dataset.label === 'With Heart Disease');
                            if (withDisease && total > 0) {
                                const percentage = ((withDisease.parsed.y / total) * 100).toFixed(1);
                                return 'Heart Disease Rate: ' + percentage + '%';
                            }
                            return '';
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(0, 0, 0, 0.1)'
                    },
                    title: {
                        display: true,
                        text: 'Number of Patients'
                    }
                },
                x: {
                    grid: {
                        display: false
                    },
                    title: {
                        display: true,
                        text: 'Age Groups'
                    }
                }
            },
            interaction: {
                mode: 'index',
                intersect: false
            }
        }
    });
});