const paths = {
  globe:
    'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2c-5.5 5-5.5 15 0 20 5.5-5 5.5-15 0-20Z',
  expand: 'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
  previous: 'm15 6-6 6 6 6',
  next: 'm9 6 6 6-6 6',
  chevron: 'm6 9 6 6 6-6',
  arrow: 'M5 19 19 5M6 5h13v13',
  download: 'M12 3v12m-5-5 5 5 5-5M3 15v4q0 2 2 2h14q2 0 2-2v-4',
  work: 'M9 7V5q0-2 2-2h2q2 0 2 2v2M4 7h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V9q0-2 2-2ZM2 12q10 5 20 0M12 14v2',
  medal:
    'M19 9a7 7 0 1 1-14 0 7 7 0 1 1 14 0M7.7 14.6 6 22l6-3 6 3-1.7-7.4M9 9l2 2 4-4',
  star: 'm12 2 3 6.5 7 .9-5.1 4.9 1.3 7.2-6.2-3.4-6.2 3.4 1.3-7.2L2 9.4l7-.9Z',
  mail: 'M4 4h16q2 0 2 2v12q0 2-2 2H4q-2 0-2-2V6q0-2 2-2ZM3 6l9 7 9-7',
}
export function Icon({
  name,
  size = 20,
}: {
  name: keyof typeof paths
  size?: number
}) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  )
}
