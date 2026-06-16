import type { MonitoringEvent } from "../../types/interview";
import { ActivityFeed } from "../../components/shared/ActivityFeed";
import { formatTimestamp } from "../../utils/format";

interface LiveFeedProps {
  events: MonitoringEvent[];
  maxHeight?: string;
}

export function LiveFeed({ events, maxHeight }: LiveFeedProps) {
  const feedItems = events.map((event, i) => ({
    id: `event-${i}`,
    timestamp: event.timestamp || formatTimestamp(new Date()),
    message: event.message,
    type: event.type,
  }));

  return (
    <ActivityFeed
      items={feedItems}
      maxHeight={maxHeight}
    />
  );
}
