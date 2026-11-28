
export default function Card({ children, className = "" }) {
  return (
    <section className={`dashboard-card min-w-0 p-5 ${className}`}>
      {children}
    </section>
  );
}
