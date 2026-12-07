const paths: Record<string, string> = {
  blueprint: 'M3 5h18v14H3z M3 9h18 M8 9v10 M12 13h6 M12 16h4',
  helmet: 'M4 16a8 8 0 0 1 16 0 M2 16h20v3H2z M12 8V5 M9 9l-1-3 M15 9l1-3',
  chart: 'M4 20V4 M4 20h16 M8 16v-4 M12 16V8 M16 16v-6',
  silo: 'M5 21V9l4-4 4 4v12 M13 21V11l3-3 3 3v10 M3 21h18 M5 13h8 M13 15h6',
  document: 'M6 3h9l4 4v14H6z M14 3v5h5 M9 12h7 M9 16h7',
  chat: 'M4 5h16v11H9l-5 4z M8 10h8 M8 13h5',
  phone: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2',
  mail: 'M3 6h18v12H3z M3 7l9 6 9-6',
  pin: 'M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z M12 11.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 7v5l3 2',
  arrow: 'M5 12h14 M13 6l6 6-6 6',
  menu: 'M4 7h16 M4 12h16 M4 17h16',
  close: 'M6 6l12 12 M18 6L6 18',
  check: 'M5 12l4 4 10-10',
  whatsapp:
    'M4 20l1.3-3.9A8 8 0 1 1 8 19.3z M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a4 4 0 0 1-1.8-1.8l.8-1-1-2z',
}

interface Props {
  name: keyof typeof paths | string
  className?: string
}

export default function Icon({ name, className = 'size-6' }: Props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d={paths[name] ?? paths.blueprint} />
    </svg>
  )
}
