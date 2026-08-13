import React from 'react';
import { useCountUp } from '../../hooks/useCountUp';

export function Counter({ value, suffix = '', decimals = 0 }: {value: number;suffix?: string;decimals?: number;}) {
  const { ref, value: current } = useCountUp(value, 1800, decimals);
  const formatted = decimals > 0 ? current.toFixed(decimals) : Math.round(current).toLocaleString();

  return (
    <span ref={ref}>
      {formatted}
      {suffix}
    </span>);

}