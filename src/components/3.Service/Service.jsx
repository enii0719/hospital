import "./Service.css";

const services = [
    {
        icon: "🩺",
        title: "Эмчийн үзлэг",
        description: "Мэргэжлийн эмч нар оношилгоо, эмчилгээний иж бүрэн үйлчилгээ үзүүлдэг. Цаг захиалах боломжтой.",
    },
    {
        icon: "🔬",
        title: "Оношилгоо ба лаборатори",
        description: "Орчин үеийн лаборатори, дэвшилтэт шинжилгээний тоног төхөөрөмжөөр хурдан, нарийвчлалтай хариу өгнө.",
    },
    {
        icon: "🏥",
        title: "Мэс заслын тусламж",
        description: "Туршлагатай мэс засалчдын баг олон төрлийн мэс заслыг орчин үеийн стандартаар гүйцэтгэдэг.",
    },
    {
        icon: "💊",
        title: "Зөвлөгөө ба эмчилгээ",
        description: "Ухаалаг эмчилгээний төлөвлөгөө, урьдчилан сэргийлэх зөвлөгөө, дагалдах хяналтын үйлчилгээ.",
    },
    {
        icon: "🧬",
        title: "Эрүүл мэндийн дэмжлэг",
        description: "Архаг өвчний удирдлага, сэргийлэлтийн хөтөлбөр, эрүүл мэндийн боловсролын үйлчилгээ.",
    },
    {
        icon: "🚑",
        title: "Яаралтай тусламж 24/7",
        description: "Өдөр шөнөгүй ажиллах яаралтай тусламжийн тасаг, эрчимт эмчилгээний мэргэжилтнүүд бэлэн.",
    },
];

const Service = () => {
    return (
        <section className="service" id="service">
            <div className="service_header">
                <p className="section_badge">Манай үйлчилгээ</p>
                <h2 className="section_title">Таны эрүүл мэндэд зориулсан<br />иж бүрэн үйлчилгээ</h2>
                <p className="section_subtitle">
                    Бид орчин үеийн анагаах ухааны стандартаар тасралтгүй үйлчилгээ үзүүлдэг
                </p>
            </div>
            <div className="service_grid">
                {services.map((s, i) => (
                    <div className="service_card" key={i}>
                        <div className="service_icon">{s.icon}</div>
                        <h3 className="service_card_title">{s.title}</h3>
                        <p className="service_card_desc">{s.description}</p>
                        <div className="service_card_arrow">→</div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Service;
