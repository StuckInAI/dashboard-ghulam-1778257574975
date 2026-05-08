import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import clsx from 'clsx';
import styles from '@/components/ui/StatCard.module.css';
import type { StatCard as StatCardType } from '@/types';

type StatCardProps = {
  stat: StatCardType;
  icon: React.ReactNode;
};

export default function StatCard({ stat, icon }: StatCardProps) {
  const changeIcon =
    stat.changeType === 'up' ? (
      <TrendingUp size={13} />
    ) : stat.changeType === 'down' ? (
      <TrendingDown size={13} />
    ) : (
      <Minus size={13} />
    );

  return (
    <div className={styles.card}>
      <div className={styles.top}>
        <p className={styles.title}>{stat.title}</p>
        <div className={clsx(styles.iconWrap, styles[stat.color])}>{icon}</div>
      </div>
      <p className={styles.value}>{stat.value}</p>
      <div
        className={clsx(
          styles.change,
          stat.changeType === 'up' && styles.changeUp,
          stat.changeType === 'down' && styles.changeDown,
          stat.changeType === 'neutral' && styles.changeNeutral
        )}
      >
        {changeIcon}
        <span>{stat.change}</span>
      </div>
    </div>
  );
}
