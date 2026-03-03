import "./Header.css";

const Header = () => {
  return (
    <header className="header">
      <div className="header_left">
        <a href="#home" className="logo">
          <span className="logo_icon">🏥</span>
          <div className="logo_text">
            <span className="logo_name">Алтан Эмнэлэг</span>
            <span className="logo_sub">Хувийн Эмнэлэг</span>
          </div>
        </a>
      </div>
      <nav className="header_nav">
        <ul>
          <li><a href="#home">Нүүр</a></li>
          <li><a href="#service">Үйлчилгээ</a></li>
          <li><a href="#project">Тасгууд</a></li>
          <li><a href="#ceo-message">Захирал</a></li>
          <li><a href="#contact">Холбоо барих</a></li>
        </ul>
      </nav>
      <a href="#contact" className="header_cta">Цаг захиалах</a>
    </header>
  );
};

export default Header;
