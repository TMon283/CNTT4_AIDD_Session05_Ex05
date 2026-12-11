import {useEffect, useState} from 'react';

export default function Rooms({onBookRoom}) {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    fetch('/api/rooms')
      .then((response) => {
        if (!response.ok) throw new Error('Không tải được danh sách phòng');
        return response.json();
      })
      .then((data) => {
        if (active) {
          setRooms(data);
          setLoading(false);
        }
      })
      .catch(() => {
        if (active) {
          setError('Không tải được danh sách phòng');
          setLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, []);

  if (loading) return <p className="status-text">Đang tải danh sách phòng...</p>;
  if (error) return <p className="error-text">{error}</p>;

  return (
    <section aria-label="Danh sách phòng họp" className="room-grid">
      {rooms.map((room) => (
        <article key={room.id} className="room-card">
          <div>
            <h2 className="room-name">{room.name}</h2>
            <p className="room-capacity">Sức chứa: {room.capacity} người</p>
          </div>
          <button type="button" className="btn-primary room-book-btn" onClick={() => onBookRoom(room.id)}>
            Đặt phòng này
          </button>
        </article>
      ))}
    </section>
  );
}
