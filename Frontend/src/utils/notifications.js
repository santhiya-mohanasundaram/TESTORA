export function getUnreadCount(notifications = []) {
  return notifications.filter((item) => !item.read).length;
}

export function markAllAsRead(notifications = []) {
  return notifications.map((item) => ({ ...item, read: true }));
}

export function createNotification({ title, message }) {
  return {
    id: `notif-${Date.now()}`,
    title,
    message,
    time: 'Just now',
    read: false,
  };
}
