import { Link } from 'react-router-dom';
import '../../styles/Button.css';

const Button = ({
  text,
  variant = 'primary',
  size = 'medium',
  onClick,
  href,
  disabled = false,
  loading = false,
  icon,
  type = 'button',
  className = ''
}) => {
  const buttonClass = `btn btn-${variant} btn-${size} ${loading ? 'loading' : ''} ${className}`;

  const content = (
    <>
      {loading ? <span className="spinner"></span> : icon}
      {text}
    </>
  );

  if (href) {
    return (
      <Link to={href} className={buttonClass}>
        {content}
      </Link>
    );
  }

  return (
    <button
      className={buttonClass}
      onClick={onClick}
      disabled={disabled || loading}
      type={type}
    >
      {content}
    </button>
  );
};

export default Button;
