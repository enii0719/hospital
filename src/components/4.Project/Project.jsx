import "./Project.css";

const departments = [
    {
        title: "Эрчимт эмчилгээний тасаг",
        desc: "Яаралтай, хүнд өвчтөнд чиглэсэн 24/7 эрчимт эмчилгээний тасаг. Мэргэжлийн сувилагч, эмч нар байнга хариуцлага хүлээнэ.",
        icon: "❤️‍🔥",
        color: "#e53e3e",
    },
    {
        title: "Мэс заслын тасаг",
        desc: "Нэгдсэн мэс заслын тасаг, сувилалын дараах иж бүрэн үйлчилгээ. Орчин үеийн операцийн өрөөтэй.",
        icon: "🔪",
        color: "#3182ce",
    },
    {
        title: "Оношилгоо ба лаборатори",
        desc: "Оношлогооны өргөн хүрээтэй шинжилгээ, дэвшилтэт тоног төхөөрөмж. Хурдан, нарийвчлалтай хариу.",
        icon: "🔬",
        color: "#38a169",
    },
    {
        title: "Эх барих, эмэгтэйчүүдийн тасаг",
        desc: "Жирэмсэн эхчүүд, ээж болох боломжийг дэмжих иж бүрэн тасаг. Аюулгүй, тав тухтай орчин.",
        icon: "🤱",
        color: "#805ad5",
    },
];

const Project = () => {
    return (
        <section className="project" id="project">
            <div className="project_header">
                <p className="section_badge">Манай тасгууд</p>
                <h2 className="section_title">Мэргэшсэн эмчилгээний<br />тасгуудтай танилц</h2>
                <p className="section_subtitle">
                    Бид өвчний шинж, хэрэгцээнд тань тохирсон мэргэшсэн тасгуудaar үйлчилнэ
                </p>
            </div>
            <div className="project_grid">
                {departments.map((dept, i) => (
                    <div className="project_card" key={i}>
                        <div className="project_card_top" style={{ background: `linear-gradient(135deg, ${dept.color}22, ${dept.color}11)` }}>
                            <div className="project_card_icon" style={{ color: dept.color }}>{dept.icon}</div>
                            <div className="project_card_badge" style={{ background: dept.color }}>Тасаг</div>
                        </div>
                        <div className="project_card_body">
                            <h3 className="project_card_title">{dept.title}</h3>
                            <p className="project_card_desc">{dept.desc}</p>
                            <a href="#contact" className="project_card_link" style={{ color: dept.color }}>
                                Дэлгэрэнгүй →
                            </a>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Project;