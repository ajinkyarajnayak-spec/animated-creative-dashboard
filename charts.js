/* charts.js — All Chart.js chart definitions */

const B0_LABELS = [
  'Avast · Amazon',
  'Redbrick · Amazon',
  'Shift · Amazon',
  'Avast · Walmart',
  'Redbrick · Walmart',
  'Shift · Walmart'
];
const B0_DATA   = [5.53, 0.81, 2.26, 15.70, -2.51, 11.37];
const B0_COLORS = B0_DATA.map(v => v >= 0 ? '#1D9E75' : '#D85A30');

const B1_LABELS = ['OneNews · Amazon', 'Shift · Amazon', 'OneNews · Walmart', 'Shift · Walmart'];
const B1_PRE    = [0.2596, 0.1990, 0.0590, 0.0513];
const B1_POST   = [0.2559, 0.1979, 0.0594, 0.0513];
const IMPS_DATA = [-0.23, 4.64, -0.11, 9.03];
const IMPS_COL  = IMPS_DATA.map(v => v >= 0 ? '#1D9E75' : '#D85A30');

const CHART_DEFAULTS = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { display: false } },
  scales: {
    x: { grid: { display: false }, ticks: { font: { size: 11, family: "'DM Sans', sans-serif" }, color: '#888780', autoSkip: false, maxRotation: 30 } },
    y: { grid: { color: 'rgba(136,135,128,0.15)' }, ticks: { font: { size: 11, family: "'DM Sans', sans-serif" }, color: '#888780' } }
  }
};

function makeCTRChangeChart(canvasId) {
  const ctx = document.getElementById(canvasId);
  if (!ctx) return;
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: B0_LABELS,
      datasets: [{
        label: 'CTR change %',
        data: B0_DATA,
        backgroundColor: B0_COLORS,
        borderRadius: 4
      }]
    },
    options: {
      ...CHART_DEFAULTS,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: ctx => ` ${ctx.parsed.y >= 0 ? '+' : ''}${ctx.parsed.y.toFixed(2)}% CTR change`
          }
        }
      },
      scales: {
        ...CHART_DEFAULTS.scales,
        y: {
          ...CHART_DEFAULTS.scales.y,
          ticks: {
            ...CHART_DEFAULTS.scales.y.ticks,
            callback: v => (v >= 0 ? '+' : '') + v + '%'
          }
        }
      }
    }
  });
}

function makeB1CtrChart(canvasId) {
  const ctx = document.getElementById(canvasId);
  if (!ctx) return;
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: B1_LABELS,
      datasets: [
        { label: 'Pre-launch CTR', data: B1_PRE,  backgroundColor: '#185FA5', borderRadius: 4 },
        { label: 'Post-launch CTR', data: B1_POST, backgroundColor: '#85B7EB', borderRadius: 4 }
      ]
    },
    options: {
      ...CHART_DEFAULTS,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: ctx => ` ${ctx.dataset.label}: ${ctx.parsed.y.toFixed(4)}%`
          }
        }
      },
      scales: {
        ...CHART_DEFAULTS.scales,
        y: {
          ...CHART_DEFAULTS.scales.y,
          ticks: {
            ...CHART_DEFAULTS.scales.y.ticks,
            callback: v => v.toFixed(3) + '%'
          }
        }
      }
    }
  });
}

function makeImpsChart(canvasId) {
  const ctx = document.getElementById(canvasId);
  if (!ctx) return;
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: B1_LABELS,
      datasets: [{
        label: 'Impressions change %',
        data: IMPS_DATA,
        backgroundColor: IMPS_COL,
        borderRadius: 4
      }]
    },
    options: {
      ...CHART_DEFAULTS,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: ctx => ` ${ctx.parsed.y >= 0 ? '+' : ''}${ctx.parsed.y.toFixed(2)}% impressions`
          }
        }
      },
      scales: {
        ...CHART_DEFAULTS.scales,
        y: {
          ...CHART_DEFAULTS.scales.y,
          ticks: {
            ...CHART_DEFAULTS.scales.y.ticks,
            callback: v => (v >= 0 ? '+' : '') + v + '%'
          }
        }
      }
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  makeCTRChangeChart('b0chart');
  makeB1CtrChart('b1chart');
  makeImpsChart('impsChart');
  makeCTRChangeChart('b0chart2');
});
