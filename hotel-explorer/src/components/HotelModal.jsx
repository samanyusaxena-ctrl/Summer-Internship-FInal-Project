import { useEffect, useState } from "react";
import { formatHotelCode, formatPrice } from "../utils/format";

export default function HotelModal({ hotel, onClose }) {
  const [activePhoto, setActivePhoto] = useState(0);
  const [booked, setBooked] = useState(false);

  useEffect(() => {
    setActivePhoto(0);
    setBooked(false);
  }, [hotel]);

  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  if (!hotel) return null;

  const gallery = hotel.photos.length ? hotel.photos : [hotel.thumbnail];

  return (
    <div className="modalOverlay" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="hotel-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="modal__close" onClick={onClose} aria-label="Close details">
          ×
        </button>

        <div className="modal__gallery">
          <img src={gallery[activePhoto]} alt={`${hotel.name} view ${activePhoto + 1}`} className="modal__heroImage" />
          {gallery.length > 1 && (
            <div className="modal__thumbs">
              {gallery.slice(0, 8).map((photo, i) => (
                <button
                  type="button"
                  key={photo + i}
                  className={`modal__thumb ${i === activePhoto ? "modal__thumb--active" : ""}`}
                  onClick={() => setActivePhoto(i)}
                  aria-label={`Show photo ${i + 1}`}
                >
                  <img src={photo} alt="" loading="lazy" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="modal__content">
          <div className="modal__topRow">
            <span className="modal__code">{formatHotelCode(hotel.id)}</span>
            <span className="modal__rating">★ {hotel.rating.toFixed(1)}</span>
          </div>

          <h2 id="hotel-modal-title" className="modal__title">
            {hotel.name}
          </h2>
          <p className="modal__location">📍 {hotel.location}</p>

          <p className="modal__description">{hotel.description}</p>

          <div className="modal__ticketStub">
            <div className="modal__stubDash" aria-hidden="true">
              {Array.from({ length: 20 }).map((_, i) => (
                <span key={i} />
              ))}
            </div>
            <div className="modal__stubRow">
              <div>
                <span className="modal__stubLabel">Price per night</span>
                <span className="modal__stubValue">{formatPrice(hotel.price)}</span>
              </div>
              <button
                type="button"
                className="modal__bookBtn"
                onClick={() => setBooked(true)}
                disabled={booked}
              >
                {booked ? "Request sent ✓" : "Book this stay"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
