import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import "./Contact.css";

// ⬇️ EmailJS тохиргоо — өөрийн Dashboard-аас авна
const EMAILJS_PUBLIC_KEY = "Re0NGvCAtNk4oN_a4";
const EMAILJS_SERVICE_ID = "service_vwaxk43";
const EMAILJS_TEMPLATE_ID = "template_slaad89";

const Contact = () => {
    const formRef = useRef();
    const [status, setStatus] = useState("idle"); // idle | sending | success | error

    const handleSubmit = (e) => {
        e.preventDefault();
        setStatus("sending");

        const form = formRef.current;
        const now = new Date();
        const time = now.toLocaleString("mn-MN", {
            year: "numeric", month: "long", day: "numeric",
            hour: "2-digit", minute: "2-digit",
        });

        emailjs
            .send(
                EMAILJS_SERVICE_ID,
                EMAILJS_TEMPLATE_ID,
                {
                    name: form.name.value,
                    phone: form.phone.value,
                    email: form.email.value,
                    service: form.service.value,
                    message: form.message.value,
                    time,
                },
                { publicKey: EMAILJS_PUBLIC_KEY }
            )
            .then(() => {
                setStatus("success");
                formRef.current.reset();
            })
            .catch(() => {
                setStatus("error");
            });
    };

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

                    {status === "success" && (
                        <div className="form_alert form_alert--success">
                            ✅ Таны захиалга амжилттай илгээгдлээ! Удахгүй холбогдоно.
                        </div>
                    )}
                    {status === "error" && (
                        <div className="form_alert form_alert--error">
                            ❌ Алдаа гарлаа. Дахин оролдоно уу эсвэл утсаар холбогдоно уу.
                        </div>
                    )}

                    <form className="contact_form" ref={formRef} onSubmit={handleSubmit}>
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
                                <option value="Эмчийн үзлэг">Эмчийн үзлэг</option>
                                <option value="Лаборатори шинжилгээ">Лаборатори шинжилгээ</option>
                                <option value="Мэс засал">Мэс засал</option>
                                <option value="Яаралтай тусламж">Яаралтай тусламж</option>
                            </select>
                        </div>
                        <div className="form_group">
                            <label htmlFor="message">Нэмэлт мэдэгдэл</label>
                            <textarea id="message" name="message" rows="4" placeholder="Таны асуулт, хүсэлт..."></textarea>
                        </div>
                        <button
                            type="submit"
                            className="submit_btn"
                            disabled={status === "sending"}
                        >
                            {status === "sending" ? "Илгээж байна..." : "Захиалга илгээх →"}
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
