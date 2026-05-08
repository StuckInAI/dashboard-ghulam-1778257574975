import clsx from 'clsx';
import styles from '@/components/ui/ActivityFeed.module.css';
import type { ActivityItem } from '@/types';

type ActivityFeedProps = {
  items: ActivityItem[];
};

export default function ActivityFeed({ items }: ActivityFeedProps) {
  return (
    <div className={styles.feed}>
      {items.map((item) => (
        <div key={item.id} className={styles.item}>
          <div className={clsx(styles.dot, styles[item.type])} />
          <div className={styles.avatar}>{item.avatar}</div>
          <div className={styles.info}>
            <p className={styles.text}>
              <span className={styles.user}>{item.user}</span>{' '}
              {item.action}
            </p>
            <p className={styles.time}>{item.time}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
