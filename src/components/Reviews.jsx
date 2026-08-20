import { useState } from "react";
import { REVIEWS } from "../data";

export const Reviews = ({ showToast }) => {
  const [reviewsList, setReviewsList] = useState(REVIEWS);
  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const getInitials = (fullName) => {
    return fullName
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const getRandomColor = (nameStr) => {
    const colors = [
      "#ef4444",
      "#f97316",
      "#f59e0b",
      "#10b981",
      "#06b6d4",
      "#3b82f6",
      "#6366f1",
      "#8b5cf6",
      "#d946ef",
      "#ec4899",
    ];
    let sum = 0;
    for (let i = 0; i < nameStr.length; i++) {
      sum += nameStr.charCodeAt(i);
    }
    return colors[sum % colors.length];
  };

  const handleRatingClick = (num) => {
    setRating(num);
  };

  const handleRatingHover = (num) => {
    setHoverRating(num);
  };

  const handleRatingLeave = () => {
    setHoverRating(0);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) return;

    const today = new Date();
    const formattedDate = `${String(today.getDate()).padStart(2, "0")}.${String(today.getMonth() + 1).padStart(2, "0")}.${today.getFullYear()}`;

    const newReview = {
      id: `r-new-${Date.now()}`,
      name: name.trim(),
      rating,
      date: formattedDate,
      comment: comment.trim(),
    };

    setReviewsList([newReview, ...reviewsList]);
    setName("");
    setComment("");
    setRating(5);
    if (showToast) {
      showToast("Sharhingiz muvaffaqiyatli qo'shildi. Rahmat!", "success");
    } else {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
      }, 4000);
    }
  };

  const renderStars = (num) => {
    return Array.from({ length: 5 }, (_, i) => (
      <svg
        key={i}
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill={i < num ? "#fbbf24" : "var(--border, #e5e4e7)"}
        stroke={i < num ? "#fbbf24" : "var(--border, #e5e4e7)"}
        strokeWidth="1"
        style={{ marginRight: "2px" }}
      >
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
      </svg>
    ));
  };

  return (
    <section id="sharhlar" className="reviews-section">
      <div className="section-header">
        <span className="section-subtitle">Mijozlar fikri</span>
        <h2 className="section-title">Mijozlarimiz Biz Haqimizda</h2>
        <div className="section-divider"></div>
        <p className="section-description">
          Bajarilgan ishlarimiz va mahsulotlarimiz sifati haqida mijozlarimiz
          qoldirgan samimiy fikrlar.
        </p>
      </div>

      <div className="reviews-container">
        {/* Left column: reviews list */}
        <div className="reviews-list-wrapper">
          <div className="reviews-list">
            {reviewsList.map((review) => (
              <div key={review.id} className="review-card">
                <div className="review-card-header">
                  <div
                    className="review-avatar"
                    style={{ backgroundColor: getRandomColor(review.name) }}
                  >
                    {getInitials(review.name)}
                  </div>
                  <div className="review-meta">
                    <h4 className="review-author">{review.name}</h4>
                    <span className="review-date">{review.date}</span>
                  </div>
                  <div className="review-stars-display">
                    {renderStars(review.rating)}
                  </div>
                </div>
                <p className="review-comment">"{review.comment}"</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right column: add review form */}
        <div className="add-review-box">
          <h3>Fikringizni qoldiring</h3>
          <p className="add-review-intro">
            Sizning fikringiz biz uchun muhim. Xizmat yoki mahsulotlarimiz
            haqidagi fikr-mulohazalaringizni yozib qoldiring.
          </p>

          {submitted && (
            <div className="success-toast">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                style={{ marginRight: "8px" }}
              >
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
              Sharhingiz muvaffaqiyatli qo'shildi. Rahmat!
            </div>
          )}

          <form onSubmit={handleSubmit} className="add-review-form">
            <div className="form-group">
              <label htmlFor="rev-name">Ismingiz va Familiyangiz</label>
              <input
                type="text"
                id="rev-name"
                placeholder="Masalan: Anvar Aliyev"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Baholang</label>
              <div
                className="interactive-stars"
                onMouseLeave={handleRatingLeave}
              >
                {Array.from({ length: 5 }, (_, i) => {
                  const starVal = i + 1;
                  const isActive = (hoverRating || rating) >= starVal;
                  return (
                    <button
                      type="button"
                      key={i}
                      className="star-btn"
                      onClick={() => handleRatingClick(starVal)}
                      onMouseEnter={() => handleRatingHover(starVal)}
                      aria-label={`${starVal} yulduzcha`}
                    >
                      <svg
                        width="28"
                        height="28"
                        viewBox="0 0 24 24"
                        fill={isActive ? "#fbbf24" : "none"}
                        stroke={isActive ? "#fbbf24" : "var(--text)"}
                        strokeWidth="1.5"
                      >
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                      </svg>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="rev-comment">Izohingiz</label>
              <textarea
                id="rev-comment"
                rows="4"
                placeholder="Xizmat ko'rsatish sifati yoki mahsulot haqida yozing..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                required
              ></textarea>
            </div>

            <button type="submit" className="btn btn-primary btn-block">
              Sharhni yuborish
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
