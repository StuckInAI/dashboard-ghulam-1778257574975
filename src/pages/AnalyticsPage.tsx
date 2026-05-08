import Card from '@/components/ui/Card';
import BarChart from '@/components/ui/BarChart';
import styles from '@/pages/AnalyticsPage.module.css';

const monthlyRevenue = [
  { label: 'Jan', value: 42000 },
  { label: 'Feb', value: 51000 },
  { label: 'Mar', value: 47000 },
  { label: 'Apr', value: 63000 },
  { label: 'May', value: 58000 },
  { label: 'Jun', value: 72000 },
  { label: 'Jul', value: 69000 },
  { label: 'Aug', value: 84000 },
  { label: 'Sep', value: 78000 },
  { label: 'Oct', value: 91000 },
  { label: 'Nov', value: 87000 },
  { label: 'Dec', value: 96000 },
];

const pageViews = [
  { label: 'Mon', value: 1240 },
  { label: 'Tue', value: 1860 },
  { label: 'Wed', value: 1540 },
  { label: 'Thu', value: 2100 },
  { label: 'Fri', value: 1980 },
  { label: 'Sat', value: 920 },
  { label: 'Sun', value: 760 },
];

const topPages = [
  { page: '/home', views: 12400, bounce: '28%', duration: '3m 12s' },
  { page: '/products', views: 8910, bounce: '34%', duration: '4m 5s' },
  { page: '/pricing', views: 6520, bounce: '41%', duration: '2m 48s' },
  { page: '/blog', views: 4300, bounce: '52%', duration: '5m 30s' },
  { page: '/contact', views: 2150, bounce: '60%', duration: '1m 20s' },
];

export default function AnalyticsPage() {
  return (
    <div className={styles.page}>
      <div className={styles.kpiRow}>
        {[
          { label: 'Page Views', value: '248,310', sub: '+14.2% this month' },
          { label: 'Unique Visitors', value: '84,120', sub: '+9.6% this month' },
          { label: 'Avg. Session', value: '3m 48s', sub: '+0.5s this month' },
          { label: 'Conversion', value: '4.1%', sub: '+0.3% this month' },
        ].map((k) => (
          <div key={k.label} className={styles.kpi}>
            <p className={styles.kpiLabel}>{k.label}</p>
            <p className={styles.kpiValue}>{k.value}</p>
            <p className={styles.kpiSub}>{k.sub}</p>
          </div>
        ))}
      </div>

      <div className={styles.chartRow}>
        <Card title="Monthly Revenue" className={styles.bigChart}>
          <BarChart data={monthlyRevenue} color="var(--color-success)" />
        </Card>
        <Card title="Daily Page Views" className={styles.smallChart}>
          <BarChart data={pageViews} color="var(--color-info)" />
        </Card>
      </div>

      <Card title="Top Pages">
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Page</th>
                <th>Views</th>
                <th>Bounce Rate</th>
                <th>Avg. Duration</th>
              </tr>
            </thead>
            <tbody>
              {topPages.map((row) => (
                <tr key={row.page}>
                  <td className={styles.pageCell}>{row.page}</td>
                  <td>{row.views.toLocaleString()}</td>
                  <td>{row.bounce}</td>
                  <td>{row.duration}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
