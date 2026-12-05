import { useFocusEffect } from 'expo-router';
import React from 'react';

// Custom hook: skip the first focus, refetch only when returning to the page
export function useRefreshOnFocus(refetch: () => any) {
  const firstTimeRef = React.useRef(true);

  useFocusEffect(
    React.useCallback(() => {
      if (firstTimeRef.current) {
        firstTimeRef.current = false;
        return;
      }
      refetch();
    }, [refetch])
  );
}