import './ServiceCard.css';

const ICONS = {
  'Коррекция бровей': '✏️',
  'Ламинирование': '✨',
  'Восстановление': '💫',
  'Окрашивание': '🎨',
};

export default function ServiceCard({ category }) {
  const icon = ICONS[category.name] || '🫶';

  return (
    <div className="service-card">
      <div className="service-card__icon">{icon}</div>
      <h3 className="service-card__title">{category.name}</h3>
      {category.description && (
        <p className="service-card__desc">{category.description}</p>
      )}
      {category.services && category.services.length > 0 && (
        <ul className="service-card__list">
          {category.services.slice(0, 3).map((svc) => (
            <li key={svc.id}>
              <span className="service-card__name">{svc.name}</span>
              <span className="service-card__price">{svc.price} ₽</span>
            </li>
          ))}
        </ul>
      )}
      <button className="btn btn-outline service-card__btn">Подробнее</button>
    </div>
  );
}
