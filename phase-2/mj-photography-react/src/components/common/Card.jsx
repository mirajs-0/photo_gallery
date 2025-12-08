import '../../styles/Card.css';

const Card = ({
  title,
  image,
  content,
  footer,
  children,
  variant = 'default',
  onClick,
  className = ''
}) => {
  return (
    <div
      className={`card card-${variant} ${className}`}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      {image && (
        <div className="card-image">
          <img src={image} alt={title || 'Card'} />
        </div>
      )}

      <div className="card-body">
        {title && <h3 className="card-title">{title}</h3>}

        {content && <p className="card-content">{content}</p>}

        {children && <div className="card-children">{children}</div>}
      </div>

      {footer && <div className="card-footer">{footer}</div>}
    </div>
  );
};

export default Card;
