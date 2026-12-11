export default function ContactIcon({ type, className = "size-5" }) {
  const paths = {
    arrow: ["M4 12h16m-6-6 6 6-6 6"],
    diagonal: ["M6 18 18 6M6 6h12v12"],
    mail: ["M3 5h18v14H3V5Zm0 1 9 7 9-7"],
    support: ["M4 14v-3a8 8 0 0 1 16 0v3M4 12H2v6h4v-6H4Zm16 0h2v6h-4v-6h2Zm0 6v3h-5"],
    phone: ["M8 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-4l-5-2-2 2a14 14 0 0 1-6-6l2-2-2-5Z"],
    pin: ["M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 0 1 14 0Z", "M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"],
    clock: ["M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM12 7v5l3 2"],
    check: ["m5 12 4 4L19 6"],
    question: ["M9 8a3 3 0 1 1 5 2c-2 1-2 2-2 3m0 4h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"],
    grid: ["M3 3h7v7H3V3Zm11 0h7v7h-7V3ZM3 14h7v7H3v-7Zm11 0h7v7h-7v-7Z"],
    people: ["M15 8a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm-9 12v-2a6 6 0 0 1 12 0v2M18 5a3 3 0 0 1 0 6m2 3a5 5 0 0 1 2 4v2M6 5a3 3 0 0 0 0 6M4 14a5 5 0 0 0-2 4v2"],
  };
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[type].map((d) => <path key={d} d={d} />)}</svg>;
}
