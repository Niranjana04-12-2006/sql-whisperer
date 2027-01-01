import { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';

function BarChart({ rows }) {
  const canvas = useRef(null);
  const keys = Object.keys(rows[0]);
  const textKey = keys.find(k => typeof rows[0][k] === 'string');
  const numberKey = keys.find(k => typeof rows[0][k] === 'number');
  const fits = keys.length === 2 && Boolean(textKey && numberKey);

  useEffect(() => {
    if (!fits) return;
    const chart = new Chart(canvas.current, {
      type: 'bar',
      data: {
        labels: rows.map(r => r[textKey]),
        datasets: [{ label: numberKey, data: rows.map(r => r[numberKey]) }]
      }
    });
    return () => chart.destroy();
  }, [rows]);

  return fits ? <canvas ref={canvas}></canvas> : null;
}

export default BarChart;