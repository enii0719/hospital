import "./CeoMessage.css";

const CeoMessage = () => {
    return (
        <section className="ceo-message" id="ceo-message">
            <div className="ceo_inner">
                <div className="ceo_text">
                    <p className="section_badge">Захирлын мэндчилгээ</p>
                    <h2 className="section_title">Эрүүл мэнддээ найдвартай<br />хандах боломж</h2>
                    <div className="ceo_quote">
                        <span className="quote_mark">"</span>
                        <p className="ceo_message_text">
                            Манай эмнэлэг нь хамгийн сүүлийн үеийн оношилгоо, эмчилгээний стандарттай нийцсэн
                            үйлчилгээ үзүүлдэг бөгөөд өвчтөн болон тэдний гэр бүлийнхэнд анхаарал халамж,
                            хүндэтгэлтэй хандахыг эрхэмлэдэг. Бид зөвхөн эмчилгээ хийгээд зогсохгүй,
                            таны ирээдүйн эрүүл мэндийн итгэмжлэгч байхыг хичээдэг.
                        </p>
                    </div>
                    <div className="ceo_signature">
                        <div className="ceo_signature_line">
                            <strong>Д. Баярсайхан</strong>
                            <span>Ерөнхий захирал · Алтан Эмнэлэг</span>
                        </div>
                    </div>
                    <div className="ceo_highlights">
                        <div className="ceo_highlight_item">
                            <span className="highlight_icon">🎓</span>
                            <span>МУИС Анагаax Ухааны доктор</span>
                        </div>
                        <div className="ceo_highlight_item">
                            <span className="highlight_icon">🏆</span>
                            <span>Монголын шилдэг эмнэлгийн төв 2024</span>
                        </div>
                        <div className="ceo_highlight_item">
                            <span className="highlight_icon">🤝</span>
                            <span>Олон улсын эмнэлгийн нэгдэлд гишүүн</span>
                        </div>
                    </div>
                </div>
                <div className="ceo_image_wrap">
                    <div className="ceo_image_card">
                        <div className="ceo_image_placeholder">
                            <span className="ceo_avatar">👨‍⚕️</span>
                        </div>
                        <div className="ceo_info_card">
                            <p className="ceo_info_title">Д. Баярсайхан</p>
                            <p className="ceo_info_role">Ерөнхий захирал</p>
                            <div className="ceo_info_exp">
                                <span>20+</span> жилийн туршлага
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CeoMessage;