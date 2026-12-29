import { notifications } from '@mantine/notifications';
import type { ReactNode } from 'react';

import { NotificationAction } from '@/components/undo-notification/undo-notification.tsx';

interface ShowNotificationWithUndoOptions {
  /** Runs when the notification closes, unless the user pressed undo. */
  onConfirm: () => void;
  title: string;
  message: ReactNode;
  /** Runs on every close, whether confirmed or undone. */
  onClose?: () => void;
  autoClose?: number;
}

export function showNotificationWithUndo({
  onConfirm,
  title,
  message,
  onClose,
  autoClose = 3000,
}: ShowNotificationWithUndoOptions) {
  let undone = false;

  const notificationId = notifications.show({
    title,
    autoClose,
    onClose: () => {
      if (!undone) {
        onConfirm();
      }
      onClose?.();
    },
    message: (
      <NotificationAction
        onUndo={() => {
          undone = true;
          notifications.hide(notificationId);
        }}
        autoClose={autoClose}
        message={message}
      />
    ),
  });

  return notificationId;
}
