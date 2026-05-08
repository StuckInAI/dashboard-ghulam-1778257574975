import {
  DollarSign,
  Users,
  ShoppingCart,
  TrendingUp,
} from 'lucide-react';
import StatCard from '@/components/ui/StatCard';
import Card from '@/components/ui/Card';
import ActivityFeed from '@/components/ui/ActivityFeed';
import BarChart from '@/components/ui/BarChart';
import DonutChart from '@/components/ui/DonutChart';
import styles from '@/pages/DashboardPage.module.css';
import type { StatCard as StatCardType, ActivityItem } from '@/types';

const stats: StatCardType[] = [
  {
    title: 'Total Revenue',
    value: '$84,250',
    change: '+12.5% from last month',
    changeType: 'up',
    color: 'primary',
  },
  {
    title: 'Active Users',
    value: '12,430',
    change: '+8.1% from last month',
    changeType: 'up',
    color: 'success',
  },
  {
    title: 'Total Orders',
    value: '3,842',
    change: '-2.4% from last month',
    changeType: 'down',
    color: 'warning',
  },
  {
    title: 'Growth Rate',
    value: '24.6%',
    change: '+4.3% from last month',
    changeType: 'up',
    color: 'info',
  },
];

const statIcons = [
  <DollarSign size={18} />,
  <Users size={18} />,
  <ShoppingCart size={18} />,
  <TrendingUp size={18} />,
];

const activities: ActivityItem[] = [
  {
    id: '1',
    user: 'Alice Johnson',
    avatar: 'AJ',
    action: 'placed a new order worth $1,240',
    time: '2 min ago',
    type: 'success',
  },
  {
    id: '2',
    user: 'Bob Smith',
    avatar: 'BS',
    action: 'updated their profile settings',
    time: '15 min ago',
    type: 'info',
  },
  {
    id: '3',
    user: 'Carol White',
    avatar: 'CW',
    action: 'reported an issue with checkout',
    time: '1 hr ago',
    type: 'warning',
  },
  {
    id: '4',
    user: 'David Lee',
    avatar: 'DL',
    action: 'account was suspended',
    time: '3 hr ago',
    type: 'danger',
  },
  {
    id: '5',
    user: 'Eva Martinez',
    avatar: 'EM',
    action: 'completed onboarding',
    time: '5 hr ago',
    type: 'success',
  },
];

const weeklyData = [
  { label: 'Mon', value: 42 },
  { label: 'Tue', value: 68 },
  { label: 'Wed', value: 55 },
  { label: 'Thu', value: 80 },
  { label: 'Fri', value: 73 },
  { label: 'Sat', value: 38 },
  { label: 'Sun', value: 29 },
];

const donutSlices = [
  { label: 'Direct', value: 4200, color: '#6366f1' },
  { label: 'Organic', value: 3100, color: '#22c55e' },
  { label: 'Referral', value: 2050, color: '#f59e0b' },
  { label: 'Social', value: 1650, color: '#3b82f6' },
];

export default function DashboardPage() {
  return (
    <div className={styles.page}>
      <div className={styles.statsGrid}>
        {stats.map((stat, i) => (
          <StatCard key={stat.title} stat={stat} icon={statIcons[i]} />
        ))}
      </div>

      <div className={styles.chartsRow}>
        <Card title="Weekly Orders" className={styles.barCard}>
          <BarChart data={weeklyData} />
        </Card>
        <Card title="Traffic Sources" className={styles.donutCard}>
          <DonutChart slices={donutSlices} total={11000} />
        </Card>
      </div>

      <div className={styles.bottomRow}>
        <Card title="Recent Activity" className={styles.activityCard}>
          <ActivityFeed items={activities} />
        </Card>
        <Card title="Quick Stats" className={styles.quickCard}>
          <QuickStats />
        </Card>
      </div>
    </div>
  );
}

function QuickStats() {
  const items = [
    { label: 'Conversion Rate', value: '3.8%', bar: 38, color: 'var(--color-primary)' },
    { label: 'Avg. Session', value: '4m 32s', bar: 55, color: 'var(--color-success)' },
    { label: 'Bounce Rate', value: '28.4%', bar: 28, color: 'var(--color-warning)' },
    { label: 'Customer Sat.', value: '94%', bar: 94, color: 'var(--color-info)' },
  ];

  return (
    <div className={styles.quickStats}>
      {items.map((item) => (
        <div key={item.label} className={styles.quickItem}>
          <div className={styles.quickTop}>
            <span className={styles.quickLabel}>{item.label}</span>
            <span className={styles.quickValue}>{item.value}</span>
          </div>
          <div className={styles.quickTrack}>
            <div
              className={styles.quickBar}
              style={{ width: `${item.bar}%`, background: item.color }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
