import { Trans } from '@lingui/react/macro';
import { Button, Flex, Progress, Text } from '@mantine/core';
import { type ReactNode, useEffect, useRef, useState } from 'react';

interface NotificationActionProps {
  onUndo: () => void;
  autoClose: number;
  message: ReactNode;
}

export const NotificationAction = ({
  onUndo,
  autoClose,
  message,
}: NotificationActionProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    // Mantine pauses autoClose while the notification is hovered and restarts
    // the full timer on leave, so the bar mirrors that behaviour.
    const root = ref.current?.closest('.mantine-Notification-root');
    let frame = 0;
    const start = () => {
      frame = requestAnimationFrame(() => setRunning(true));
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      setRunning(false);
    };

    start();
    root?.addEventListener('mouseenter', stop);
    root?.addEventListener('mouseleave', start);
    return () => {
      cancelAnimationFrame(frame);
      root?.removeEventListener('mouseenter', stop);
      root?.removeEventListener('mouseleave', start);
    };
  }, []);

  return (
    <div ref={ref}>
      <Flex
        w="100%"
        wrap="nowrap"
        gap="lg"
        align="center"
        justify="space-between"
        flex={1}
      >
        <Text
          size="sm"
          style={{ textWrap: 'wrap', overflow: 'hidden', flexShrink: 2 }}
        >
          {message}
        </Text>
        <Button
          onClick={onUndo}
          variant="outline"
          style={{ whiteSpace: 'nowrap' }}
          miw="90px"
        >
          <Trans>Cancel</Trans>
        </Button>
      </Flex>
      <Progress
        value={running ? 0 : 100}
        size="sm"
        mt="sm"
        radius="sm"
        styles={{
          section: {
            transition: running ? `width ${autoClose}ms linear` : 'none',
          },
        }}
      />
    </div>
  );
};
