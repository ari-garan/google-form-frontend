import type { ButtonProps } from "../../common/interfaces";

const Button: React.FC<ButtonProps> = ({ onClick, disabled, type = "button", loading = false, children, style, className,...props}) => {

  return (
    <button
        type = {type}
        onClick={onClick}
        disabled={disabled || loading}
        className = {`btn btn-primary px-4 ${className}`}
        style={{...style}}
        {...props}
    >
        {loading ? (
          <>
              <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
              Loading...
          </>
        ) : (
            children
        )}
    </button>
  );
};

export default Button;