import styles from '@/components/ui/BarChart.module.css';

type BarChartProps = {
  data: { label: string; value: number }[];
  color?: string;
};

export default function BarChart({ data, color = 'var(--color-primary)' }: BarChartProps) {
  const max = Math.max(...data.map((d) => d.value));

  return (
    <div className={styles.chart}>
      {data.map((item) => (
        <div key={item.label} className={styles.bar}>
          <div className={styles.barTrack}>
            <div
              className={styles.barFill}
              style={{
                height: `${(item.value / max) * 100}%`,
                background: color,
              }}
            />
          </div>
          <span className={styles.barLabel}>{item.label}</span>
          <span className={styles.barValue}>{item.value}</span>
        </div>
      ))}
    </div>
  );
}
