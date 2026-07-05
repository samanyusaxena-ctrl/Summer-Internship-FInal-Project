import HotelCard from "./HotelCard";

export default function HotelGrid({ hotels, onOpenHotel }) {
  return (
    <div className="hotelGrid">
      {hotels.map((hotel) => (
        <HotelCard key={hotel.id} hotel={hotel} onOpen={onOpenHotel} />
      ))}
    </div>
  );
}
