'use client';

import NotificationList from '@/components/Notifications/NotificationList';
import { NOTIFICATIONS } from '@/utils/mockData';

export default function NotificationsPage() {
    return (
        <div className="max-w-3xl mx-auto py-8 px-4">
            <h1 className="text-2xl font-bold mb-6">Notifications</h1>
            <NotificationList notifications={NOTIFICATIONS} />
        </div>
    );
}
