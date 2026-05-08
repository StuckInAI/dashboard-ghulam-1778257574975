import styles from '@/components/ui/DonutChart.module.css';

type DonutSlice = {
  label: string;
  value: number;
  color: string;
};

type DonutChartProps = {
  slices: DonutSlice[];
  total: number;
};

export default function DonutChart({ slices, total }: DonutChartProps) {
  const size = 140;
  const radius = 52;
  const cx = size / 2;
  const cy = size / 2;
  const circumference = 2 * Math.PI * radius;

  let cumulativePercent = 0;

  const paths = slices.map((slice) => {
    const percent = slice.value / total;
    const offset = circumference * (1 - cumulativePercent);
    const dashArray = `${circumference * percent} ${circumference * (1 - percent)}`;
    cumulativePercent += percent;
    return { ...slice, dashArray, offset };
  });

  return (
    <div className={styles.wrap}>
      <div className={styles.chartWrap}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
          {paths.map((p, i) => (
            <circle
              key={i}
              cx={cx}
              cy={cy}
              r={radius}
              fill="none"
              stroke={p.color}
              strokeWidth="18"
              strokeDasharray={p.dashArray}
              strokeDashoffset={p.offset}
              transform={`rotate(-90 ${cx} ${cy})`}
              style={{ transition: 'stroke-dasharray 0.4s ease' }}
            />
          ))}
          <text x={cx} y={cy - 6} textAnchor="middle" className={styles.totalText}>
            {total.toLocaleString()}
          </text>
          <text x={cx} y={cy + 12} textAnchor="middle" className={styles.totalLabel}>
            Total
          </text>
        </svg>
      </div>
      <div className={styles.legend}>
        {slices.map((s) => (
          <div key={s.label} className={styles.legendItem}>
            <span className={styles.legendDot} style={{ background: s.color }} />
            <span className={styles.legendLabel}>{s.label}</span>
            <span className={styles.legendValue}>{s.value.toLocaleString()}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
