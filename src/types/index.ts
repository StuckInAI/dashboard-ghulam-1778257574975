export type NavItem = {
  label: string;
  path: string;
  icon: string;
};

export type StatCard = {
  title: string;
  value: string;
  change: string;
  changeType: 'up' | 'down' | 'neutral';
  color: 'primary' | 'success' | 'warning' | 'danger' | 'info';
};

export type ActivityItem = {
  id: string;
  user: string;
  avatar: string;
  action: string;
  time: string;
  type: 'success' | 'info' | 'warning' | 'danger';
};

export type User = {
  id: string;
  name: string;
  email: string;
  role: string;
  status: 'active' | 'inactive' | 'pending';
  joined: string;
  avatar: string;
};
