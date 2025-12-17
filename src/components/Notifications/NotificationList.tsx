'use client';

import { Notification } from '@/utils/mockData';
import NotificationItem from './NotificationItem';

interface NotificationListProps {
    notifications: Notification[];
}

export default function NotificationList({ notifications }: NotificationListProps) {
    return (
        <div className="flex flex-col">
            <div className="mb-4">
                <h3 className="font-bold text-base mb-3 ml-2">Today</h3>
                {notifications.filter(n => n.time.includes('h')).map(n => (
                    <NotificationItem key={n.id} notification={n} />
                ))}
            </div>
            <div className="pt-2 border-t border-gray-100">
                <h3 className="font-bold text-base mb-3 ml-2 mt-4">This Week</h3>
                {notifications.filter(n => n.time.includes('d')).map(n => (
                    <NotificationItem key={n.id} notification={n} />
                ))}
            </div>
        </div>
    );
}
