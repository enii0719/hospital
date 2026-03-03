import "./Footer.css";

const Footer = () => {
    const year = new Date().getFullYear();
    return (
        <footer className="footer">
            <div className="footer_inner">
                <div className="footer_brand">
                    <div className="footer_logo">
                        <span>🏥</span>
                        <span className="footer_logo_name">Алтан Эмнэлэг</span>
                    </div>
                    <p className="footer_brand_desc">
                        Монголын тэргүүлэх хувийн эмнэлэг. Орчин үеийн оношилгоо,
                        мэргэжлийн эмчилгээ, халамжтай үйлчилгээ.
                    </p>
                    <div className="footer_socials">
                        <a href="#" title="Facebook" className="social_btn">📘</a>
                        <a href="#" title="Instagram" className="social_btn">📸</a>
                        <a href="#" title="YouTube" className="social_btn">📺</a>
                    </div>
                </div>

                <div className="footer_links_col">
                    <h4 className="footer_col_title">Үйлчилгээ</h4>
                    <ul>
                        <li><a href="#service">Эмчийн үзлэг</a></li>
                        <li><a href="#service">Оношилгоо & лаборатори</a></li>
                        <li><a href="#service">Мэс засал</a></li>
                        <li><a href="#service">Яаралтай тусламж</a></li>
                    </ul>
                </div>

                <div className="footer_links_col">
                    <h4 className="footer_col_title">Тасгууд</h4>
                    <ul>
                        <li><a href="#project">Эрчимт эмчилгээ</a></li>
                        <li><a href="#project">Мэс заслын тасаг</a></li>
                        <li><a href="#project">Лаборатори</a></li>
                        <li><a href="#project">Эх барих тасаг</a></li>
                    </ul>
                </div>

                <div className="footer_links_col">
                    <h4 className="footer_col_title">Холбоо барих</h4>
                    <ul className="footer_contact_list">
                        <li>📍 УБ хот, Чингэлтэй дүүрэг</li>
                        <li>📞 +976 7010-0000</li>
                        <li>✉️ info@altan-emnelg.mn</li>
                        <li>⏰ Да–Ба: 08:00–20:00</li>
                    </ul>
                </div>
            </div>

            <div className="footer_bottom">
                <p>© {year} Алтан Эмнэлэг. Бүх эрх хуулиар хамгаалагдсан.</p>
                <div className="footer_bottom_links">
                    <a href="#">Нууцлалын бодлого</a>
                    <a href="#">Үйлчилгээний нөхцөл</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;