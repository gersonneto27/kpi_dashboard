// Função para inicializar o gráfico de ganhos
function initEarningChart(chartId, data) {
    const earningChartCtx = document.getElementById(chartId);
    if (earningChartCtx) {
        return new Chart(earningChartCtx, {
            type: 'line',
            data: {
                labels: data.labels,
                datasets: [{
                    data: data.values,
                    borderColor: 'rgba(255, 255, 255, 0.8)',
                    borderWidth: 2,
                    pointRadius: 0,
                    tension: 0.4,
                    fill: false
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
                        enabled: false
                    }
                },
                scales: {
                    x: {
                        display: false
                    },
                    y: {
                        display: false
                    }
                }
            }
        });
    }
    return null;
}

// Função para inicializar o gráfico de crescimento
function initGrowthChart(chartId, data) {
    const growthChartCtx = document.getElementById(chartId);
    const isDarkMode = !document.body.classList.contains('light');
    
    if (growthChartCtx) {
        return new Chart(growthChartCtx, {
            type: 'bar',
            data: {
                labels: data.labels,
                datasets: data.datasets
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: isDarkMode ? '#a5a5a5' : '#666666',
                            boxWidth: 12,
                            padding: 20
                        }
                    },
                    tooltip: {
                        mode: 'index',
                        intersect: false
                    }
                },
                scales: {
                    x: {
                        grid: {
                            display: false,
                            drawBorder: false
                        },
                        ticks: {
                            color: isDarkMode ? '#a5a5a5' : '#666666'
                        }
                    },
                    y: {
                        grid: {
                            color: isDarkMode ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.05)',
                            drawBorder: false
                        },
                        ticks: {
                            color: isDarkMode ? '#a5a5a5' : '#666666',
                            callback: function(value) {
                                return value + 'k';
                            }
                        }
                    }
                }
            }
        });
    }
    return null;
}

// Função para inicializar os gráficos de ações
function initStockChart(id, data, color, fill = false) {
    const ctx = document.getElementById(id);
    if (ctx) {
        return new Chart(ctx, {
            type: 'line',
            data: {
                labels: Array(data.length).fill(''),
                datasets: [{
                    data: data,
                    borderColor: color,
                    backgroundColor: fill ? `${color}20` : 'transparent',
                    borderWidth: 2,
                    pointRadius: 0,
                    tension: 0.4,
                    fill: fill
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
                        enabled: false
                    }
                },
                scales: {
                    x: {
                        display: false
                    },
                    y: {
                        display: false
                    }
                }
            }
        });
    }
    return null;
}

// Função para atualizar os gráficos com base no tema atual
function updateChartsForTheme() {
    const isDarkMode = !document.body.classList.contains('light');
    
    // Atualizar cores dos gráficos para melhor visibilidade no tema atual
    const charts = Chart.instances;
    
    for (let i = 0; i < charts.length; i++) {
        const chart = charts[i];
        
        if (chart.options.scales && chart.options.scales.x && chart.options.scales.y) {
            // Atualizar cores dos eixos
            if (chart.options.scales.x.ticks) {
                chart.options.scales.x.ticks.color = isDarkMode ? '#a5a5a5' : '#666666';
            }
            
            if (chart.options.scales.y.ticks) {
                chart.options.scales.y.ticks.color = isDarkMode ? '#a5a5a5' : '#666666';
            }
            
            if (chart.options.scales.y.grid) {
                chart.options.scales.y.grid.color = isDarkMode ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.05)';
            }
        }
        
        // Atualizar cores da legenda
        if (chart.options.plugins && chart.options.plugins.legend && chart.options.plugins.legend.labels) {
            chart.options.plugins.legend.labels.color = isDarkMode ? '#a5a5a5' : '#666666';
        }
        
        chart.update();
    }
}