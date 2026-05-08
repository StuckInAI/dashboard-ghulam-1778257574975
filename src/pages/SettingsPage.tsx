import { useState } from 'react';
import Card from '@/components/ui/Card';
import styles from '@/pages/SettingsPage.module.css';

export default function SettingsPage() {
  const [name, setName] = useState('John Doe');
  const [email, setEmail] = useState('john@example.com');
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(true);
  const [twoFactor, setTwoFactor] = useState(false);

  return (
    <div className={styles.page}>
      <Card title="Profile Settings">
        <div className={styles.form}>
          <div className={styles.formRow}>
            <div className={styles.field}>
              <label className={styles.label}>Full Name</label>
              <input
                type="text"
                className={styles.input}
                value={name}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setName(e.target.value)}
              />
            </div>
            <div className={styles.field}>
              <label className={styles.label}>Email Address</label>
              <input
                type="email"
                className={styles.input}
                value={email}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
              />
            </div>
          </div>
          <div className={styles.formRow}>
            <div className={styles.field}>
              <label className={styles.label}>Role</label>
              <select className={styles.input}>
                <option>Administrator</option>
                <option>Editor</option>
                <option>Viewer</option>
              </select>
            </div>
            <div className={styles.field}>
              <label className={styles.label}>Timezone</label>
              <select className={styles.input}>
                <option>UTC-5 (Eastern)</option>
                <option>UTC-8 (Pacific)</option>
                <option>UTC+0 (London)</option>
                <option>UTC+1 (Paris)</option>
              </select>
            </div>
          </div>
          <button className={styles.saveBtn}>Save Changes</button>
        </div>
      </Card>

      <Card title="Preferences">
        <div className={styles.toggleList}>
          <ToggleRow
            label="Email Notifications"
            description="Receive email updates about activity"
            checked={notifications}
            onChange={setNotifications}
          />
          <ToggleRow
            label="Dark Mode"
            description="Use dark theme across the dashboard"
            checked={darkMode}
            onChange={setDarkMode}
          />
          <ToggleRow
            label="Two-Factor Authentication"
            description="Add an extra layer of security"
            checked={twoFactor}
            onChange={setTwoFactor}
          />
        </div>
      </Card>

      <Card title="Danger Zone">
        <div className={styles.dangerZone}>
          <div>
            <p className={styles.dangerTitle}>Delete Account</p>
            <p className={styles.dangerDesc}>Permanently delete your account and all data. This action cannot be undone.</p>
          </div>
          <button className={styles.dangerBtn}>Delete Account</button>
        </div>
      </Card>
    </div>
  );
}

type ToggleRowProps = {
  label: string;
  description: string;
  checked: boolean;
  onChange: (val: boolean) => void;
};

function ToggleRow({ label, description, checked, onChange }: ToggleRowProps) {
  return (
    <div className={styles.toggleRow}>
      <div>
        <p className={styles.toggleLabel}>{label}</p>
        <p className={styles.toggleDesc}>{description}</p>
      </div>
      <button
        role="switch"
        aria-checked={checked}
        className={styles.toggle}
        onClick={() => onChange(!checked)}
        style={{
          background: checked ? 'var(--color-primary)' : 'var(--color-surface-hover)',
        }}
      >
        <span
          className={styles.toggleThumb}
          style={{ transform: checked ? 'translateX(20px)' : 'translateX(2px)' }}
        />
      </button>
    </div>
  );
}
