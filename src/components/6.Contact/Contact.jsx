import "./Contact.css";

const Contact = () => {
    return (
        <section className="contact" id="contact">
            <div className="contact_inner">
                <div className="contact_info">
                    <p className="section_badge">Холбоо барих</p>
                    <h2 className="section_title">Бидэнтэй холбогдоорой</h2>
                    <p className="contact_desc">
                        Цаг захиалах, асуулт тавих, эсвэл дэлгэрэнгүй мэдээлэл авахыг хүсвэл
                        бидэнтэй холбогдоорой. Манай ажилтнууд таны туслалцаанд бэлэн байна.
                    </p>
                    <div className="contact_details">
                        <div className="contact_detail_item">
                            <div className="contact_detail_icon">📍</div>
                            <div>
                                <strong>Хаяг</strong>
                                <p>Улаанбаатар хот, Чингэлтэй дүүрэг,<br />Алтан Элс гудамж-7</p>
                            </div>
                        </div>
                        <div className="contact_detail_item">
                            <div className="contact_detail_icon">📞</div>
                            <div>
                                <strong>Утас</strong>
                                <p>+976 7010-0000<br />+976 9900-0000</p>
                            </div>
                        </div>
                        <div className="contact_detail_item">
                            <div className="contact_detail_icon">⏰</div>
                            <div>
                                <strong>Ажлын цаг</strong>
                                <p>Даваа–Бямба: 08:00–20:00<br />Яаралтай: 24/7</p>
                            </div>
                        </div>
                        <div className="contact_detail_item">
                            <div className="contact_detail_icon">✉️</div>
                            <div>
                                <strong>Цахим шуудан</strong>
                                <p>info@altan-emnelg.mn</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="contact_form_wrap">
                    <h3 className="form_title">Цаг захиалах</h3>
                    <form className="contact_form">
                        <div className="form_group">
                            <label htmlFor="name">Овог нэр</label>
                            <input type="text" id="name" name="name" placeholder="Таны бүрэн нэр" required />
                        </div>
                        <div className="form_group">
                            <label htmlFor="phone">Утасны дугаар</label>
                            <input type="tel" id="phone" name="phone" placeholder="+976 9xx-xxxx" required />
                        </div>
                        <div className="form_group">
                            <label htmlFor="email">Цахим шуудан</label>
                            <input type="email" id="email" name="email" placeholder="name@example.com" required />
                        </div>
                        <div className="form_group">
                            <label htmlFor="service">Үйлчилгээний төрөл</label>
                            <select id="service" name="service">
                                <option value="">— Сонгоно уу —</option>
                                <option value="checkup">Эмчийн үзлэг</option>
                                <option value="lab">Лаборатори шинжилгээ</option>
                                <option value="surgery">Мэс засал</option>
                                <option value="emergency">Яаралтай тусламж</option>
                            </select>
                        </div>
                        <div className="form_group">
                            <label htmlFor="message">Нэмэлт мэдэгдэл</label>
                            <textarea id="message" name="message" rows="4" placeholder="Таны асуулт, хүсэлт..."></textarea>
                        </div>
                        <button type="submit" className="submit_btn">
                            Захиалга илгээх →
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
