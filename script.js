document.getElementById('questionnaire-form').addEventListener('submit', function(event) {
    event.preventDefault(); // ページの再読み込みを防ぐ

    // 各グループのスコアを計算する関数
    const getScore = (qNumbers) => {
        let total = 0;
        let isComplete = true;
        qNumbers.forEach(num => {
            const radio = document.querySelector(`input[name="q${num}"]:checked`);
            if (radio) {
                const value = parseInt(radio.value, 10);
                total += (6 - value); // 1->5, 2->4, 3->3, 4->2, 5->1
            } else {
                isComplete = false;
            }
        });
        return { total, isComplete };
    };

    // ユーザーがすべての質問に回答したかチェック
    const liverResult = getScore([1, 2, 3]);
    const heartResult = getScore([4, 5, 6]);
    const spleenResult = getScore([7, 8, 9]);
    const lungResult = getScore([10, 11, 12]);
    const kidneyResult = getScore([13, 14, 15]);

    if (!liverResult.isComplete || !heartResult.isComplete || !spleenResult.isComplete || !lungResult.isComplete || !kidneyResult.isComplete) {
        alert('すべての質問に回答してください。');
        return;
    }

    const data = [
        liverResult.total,
        heartResult.total,
        spleenResult.total,
        lungResult.total,
        kidneyResult.total
    ];

    // レーダーチャートの描画
    const ctx = document.getElementById('myChart').getContext('2d');
    
    // 既存のチャートがあれば破棄して新しいものを作成
    if (window.myRadarChart) {
        window.myRadarChart.destroy();
    }

    window.myRadarChart = new Chart(ctx, {
        type: 'radar',
        data: {
            labels: ['肝', '心', '脾', '肺', '腎'],
            datasets: [{
                label: '五臓バランス',
                data: data,
                backgroundColor: 'rgba(26, 77, 149, 0.4)',
                borderColor: 'rgba(26, 77, 149, 1)',
                borderWidth: 2,
                pointBackgroundColor: 'rgba(26, 77, 149, 1)',
            }]
        },
        options: {
            scales: {
                r: {
                    angleLines: { display: true },
                    grid: { color: 'rgba(0,0,0,0.1)' },
                    pointLabels: {
                        font: { size: 16 }
                    },
                    ticks: {
                        display: false // スコアの数値を非表示
                    },
                    min: 0,
                    max: 15 // 1問5点 × 3問 = 最大15点
                }
            },
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: true,
                    position: 'top'
                }
            }
        }
    });

    document.getElementById('chart-container').style.display = 'block';
    
    // スムーズにチャートまでスクロール
    document.getElementById('chart-container').scrollIntoView({ behavior: 'smooth' });
});