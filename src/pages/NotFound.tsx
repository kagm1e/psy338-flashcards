import { Link } from "react-router-dom";
import { IconArrowLeft, IconSearch } from "../components/Icons";

export default function NotFound() {
  return (
    <div className="page">
      <div className="empty-panel">
        <span className="empty-panel__icon">
          <IconSearch width={26} height={26} />
        </span>
        <p className="kicker">404 · Not found</p>
        <h1>Trang bạn tìm không tồn tại</h1>
        <p>
          Đường dẫn có thể đã thay đổi hoặc bị nhập sai. Hãy quay về trang Tổng quan hoặc mở bộ chọn
          chương Flashcard.
        </p>
        <div className="empty-panel__actions">
          <Link to="/" className="btn btn--primary">
            <IconArrowLeft width={17} height={17} /> Về Tổng quan
          </Link>
          <Link to="/flashcards" className="btn btn--ghost">
            Mở Flashcard
          </Link>
        </div>
      </div>
    </div>
  );
}
