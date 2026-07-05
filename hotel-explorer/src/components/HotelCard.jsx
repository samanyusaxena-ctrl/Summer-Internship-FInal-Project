import { formatHotelCode, formatPrice } from "../utils/format";

export default function HotelCard({ hotel, onOpen }) {
  return (
    <article className="hotelCard">
      <button
        type="button"
        className="hotelCard__imageButton"
        onClick={() => onOpen(hotel)}
        aria-label={`View details for ${hotel.name}`}
      >
        <img src={hotel.thumbnail} alt="" loading="lazy" className="hotelCard__image" />
        <span className="hotelCard__rating">★ {hotel.rating.toFixed(1)}</span>
      </button>

      <div className="hotelCard__perforation" aria-hidden="true">
        <span className="hotelCard__notch hotelCard__notch--left" />
        {Array.from({ length: 14 }).map((_, i) => (
          <span key={i} className="hotelCard__dash" />
        ))}
        <span className="hotelCard__notch hotelCard__notch--right" />
      </div>

      <div className="hotelCard__body">
        <div className="hotelCard__row">
          <span className="hotelCard__code">{formatHotelCode(hotel.id)}</span>
          <span className="hotelCard__location">{hotel.location}</span>
        </div>
        <h3 className="hotelCard__name">{hotel.name}</h3>
        <p className="hotelCard__desc">{hotel.description}</p>

        <div className="hotelCard__footer">
          <div className="hotelCard__price">
            <span className="hotelCard__priceLabel">Per night</span>
            <span className="hotelCard__priceValue">{formatPrice(hotel.price)}</span>
          </div>
          <button type="button" className="hotelCard__cta" onClick={() => onOpen(hotel)}>
            View stay
          </button>
        </div>
      </div>
    </article>
  );
}
