export default function Card({ title, children }: any) {
    return (
      <div className="card">
        <div className="card-title">{title}</div>
        {children}
      </div>
    );
  }