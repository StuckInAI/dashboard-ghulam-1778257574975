import { useState } from 'react';
import { Search, UserPlus } from 'lucide-react';
import clsx from 'clsx';
import Card from '@/components/ui/Card';
import styles from '@/pages/UsersPage.module.css';
import type { User } from '@/types';

const USERS: User[] = [
  { id: '1', name: 'Alice Johnson', email: 'alice@example.com', role: 'Admin', status: 'active', joined: 'Jan 12, 2024', avatar: 'AJ' },
  { id: '2', name: 'Bob Smith', email: 'bob@example.com', role: 'Editor', status: 'active', joined: 'Feb 3, 2024', avatar: 'BS' },
  { id: '3', name: 'Carol White', email: 'carol@example.com', role: 'Viewer', status: 'pending', joined: 'Mar 18, 2024', avatar: 'CW' },
  { id: '4', name: 'David Lee', email: 'david@example.com', role: 'Editor', status: 'inactive', joined: 'Apr 5, 2024', avatar: 'DL' },
  { id: '5', name: 'Eva Martinez', email: 'eva@example.com', role: 'Viewer', status: 'active', joined: 'Apr 22, 2024', avatar: 'EM' },
  { id: '6', name: 'Frank Brown', email: 'frank@example.com', role: 'Admin', status: 'active', joined: 'May 1, 2024', avatar: 'FB' },
  { id: '7', name: 'Grace Kim', email: 'grace@example.com', role: 'Viewer', status: 'pending', joined: 'May 14, 2024', avatar: 'GK' },
  { id: '8', name: 'Henry Davis', email: 'henry@example.com', role: 'Editor', status: 'inactive', joined: 'Jun 2, 2024', avatar: 'HD' },
];

export default function UsersPage() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'all' | 'active' | 'inactive' | 'pending'>('all');

  const filtered = USERS.filter((u) => {
    const matchSearch =
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'all' || u.status === filter;
    return matchSearch && matchFilter;
  });

  return (
    <div className={styles.page}>
      <div className={styles.toolbar}>
        <div className={styles.searchBox}>
          <Search size={14} className={styles.searchIcon} />
          <input
            type="text"
            placeholder="Search users..."
            className={styles.searchInput}
            value={search}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearch(e.target.value)}
          />
        </div>
        <div className={styles.filters}>
          {(['all', 'active', 'inactive', 'pending'] as const).map((f) => (
            <button
              key={f}
              className={clsx(styles.filterBtn, filter === f && styles.filterActive)}
              onClick={() => setFilter(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
        <button className={styles.addBtn}>
          <UserPlus size={15} />
          Add User
        </button>
      </div>

      <Card>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>User</th>
                <th>Role</th>
                <th>Status</th>
                <th>Joined</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((user) => (
                <tr key={user.id}>
                  <td>
                    <div className={styles.userCell}>
                      <div className={styles.avatar}>{user.avatar}</div>
                      <div>
                        <p className={styles.userName}>{user.name}</p>
                        <p className={styles.userEmail}>{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className={styles.role}>{user.role}</span>
                  </td>
                  <td>
                    <span className={clsx(styles.badge, styles[user.status])}>
                      {user.status}
                    </span>
                  </td>
                  <td className={styles.muted}>{user.joined}</td>
                  <td>
                    <div className={styles.actions}>
                      <button className={styles.actionBtn}>Edit</button>
                      <button className={clsx(styles.actionBtn, styles.danger)}>Remove</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className={styles.empty}>No users found.</div>
          )}
        </div>
      </Card>
    </div>
  );
}
