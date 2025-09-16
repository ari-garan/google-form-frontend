import { useEffect, useRef } from "react";
import { Modal } from "bootstrap";
import type { PopupProps } from "../../common/interfaces";

const Popup: React.FC<PopupProps> = ({ change, data }) => {
  const modalRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!modalRef.current) return;
    
    const modal = new Modal(modalRef.current, {
      backdrop: "static",
      keyboard: false,
    });

    if (change) {
      modal.show();
    } else {
      modal.hide();
    }
  }, [change]);

  return (
    <div
      className="modal fade"
      id="staticBackdrop"
      ref={modalRef}
      tabIndex={-1}
      aria-labelledby="staticBackdropLabel"
      aria-hidden="true"
    >
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title" id="staticBackdropLabel">
              Modal title
            </h5>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
              aria-label="Close"
            ></button>
          </div>
          <div className="modal-body">{data ?? "..."}</div>
          <div className="modal-footer">
            <button
              type="button"
              className="btn btn-secondary"
              data-bs-dismiss="modal"
            >
              Close
            </button>
            <button type="button" className="btn btn-primary">
              Understood
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Popup;
