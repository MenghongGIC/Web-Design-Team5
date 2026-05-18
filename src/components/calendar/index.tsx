import { createSignal, onMount, Show } from "solid-js";
import styles from "./index.module.css";

export default function Calendar({
  onRangeChange,
}: {
  onRangeChange?: (start: string, end: string) => void;
}) {
  const [mounted, setMounted] = createSignal(false);
  onMount(() => setMounted(true));

  return (
    <Show when={mounted()}>
      <div class={styles.calendarWrapper}>
        <calendar-range
          class={styles.calendarRange}
          onChange={(e: any) => {
            const start = e.target?.value?.start;
            const end = e.target?.value?.end;
            if (start && end) onRangeChange?.(start, end);
          }}
        >
          <svg aria-label="Previous" class={styles.navIcon} slot="previous"
            xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
          </svg>
          <svg aria-label="Next" class={styles.navIcon} slot="next"
            xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
          </svg>
          <calendar-month />
        </calendar-range>
      </div>
    </Show>
  );
}