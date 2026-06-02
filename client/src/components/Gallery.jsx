import './Gallery.css';

const PLACEHOLDER_COUNT = 6;

export default function Gallery() {
  return (
    <section className="section section-light gallery" id="gallery">
      <div className="container">
        <div className="section-title">
          <h2>Наши работы</h2>
          <p>Результаты процедур — до и после. Нажмите на фото, чтобы увеличить.</p>
        </div>
        <div className="gallery__grid">
          {Array.from({ length: PLACEHOLDER_COUNT }, (_, i) => (
            <div key={i} className="gallery__item">
              <div className="gallery__placeholder">
                <span>Фото работы {i + 1}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
