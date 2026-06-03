import { useEffect, useState } from "react";
import { apiFetch } from "../api";

export default function GiftDetail({ giftId, onBack }) {
  const [gift, setGift] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    apiFetch(`/gifts/${giftId}`).then(setGift).catch((err) => setError(err.message));
  }, [giftId]);

  if (error) {
    return <main className="content"><p className="error">{error}</p><button onClick={onBack}>Back</button></main>;
  }

  if (!gift) {
    return <main className="content"><p>Loading item details...</p></main>;
  }

  return (
    <main className="content detail">
      <button onClick={onBack}>Back to Listings</button>
      <div className="detail-layout">
        <div className="detail-image" aria-hidden="true">{gift.category.slice(0, 1)}</div>
        <section>
          <p className="category">{gift.category}</p>
          <h1>{gift.title}</h1>
          <p>{gift.description}</p>
          <dl>
            <div><dt>Condition</dt><dd>{gift.condition}</dd></div>
            <div><dt>Pickup Area</dt><dd>{gift.location}</dd></div>
          </dl>
          <h2>Comments</h2>
          {gift.comments?.length ? (
            gift.comments.map((comment) => (
              <p key={comment._id}><strong>{comment.author}:</strong> {comment.text}</p>
            ))
          ) : (
            <p>No comments yet.</p>
          )}
        </section>
      </div>
    </main>
  );
}
