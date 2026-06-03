export default function GiftList({ gifts, onSelect }) {
  if (!gifts.length) {
    return <p className="empty">No gifts match this search yet.</p>;
  }

  return (
    <div className="gift-grid">
      {gifts.map((gift) => (
        <article className="gift-card" key={gift._id || gift.title}>
          <div className="gift-image" aria-hidden="true">{gift.category.slice(0, 1)}</div>
          <div>
            <p className="category">{gift.category}</p>
            <h2>{gift.title}</h2>
            <p>{gift.description}</p>
            <dl>
              <div><dt>Condition</dt><dd>{gift.condition}</dd></div>
              <div><dt>Location</dt><dd>{gift.location}</dd></div>
            </dl>
            <button onClick={() => onSelect(gift)}>View Details</button>
          </div>
        </article>
      ))}
    </div>
  );
}
