import "./Hero.css";

const Hero = () => {
	return (
		<section className="hero" id="home">
			<div className="hero_overlay"></div>
			<div className="hero_content">
				<p className="hero_badge">🏥 Монголын тэргүүлэх хувийн эмнэлэг</p>
				<h1 className="hero_title">
					Таны эрүүл мэнд —<br />
					<span className="hero_title_accent">Манай тэргүүлэх ажил</span>
				</h1>
				<p className="hero_subtitle">
					Алтан Эмнэлэг нь орчин үеийн тоног төхөөрөмж, мэргэжлийн эмч нарын баг,
					халамжтай хандлагаар таны эрүүл мэндийг хамгаалдаг.
				</p>
				<div className="hero_actions">
					<a href="#contact" className="btn_primary">Цаг захиалах</a>
					<a href="#service" className="btn_outline">Үйлчилгээ үзэх</a>
				</div>
				<div className="hero_stats">
					<div className="stat_item">
						<span className="stat_number">20+</span>
						<span className="stat_label">Жилийн туршлага</span>
					</div>
					<div className="stat_divider"></div>
					<div className="stat_item">
						<span className="stat_number">150+</span>
						<span className="stat_label">Мэргэжилтэн эмч</span>
					</div>
					<div className="stat_divider"></div>
					<div className="stat_item">
						<span className="stat_number">50K+</span>
						<span className="stat_label">Үйлчлүүлэгч</span>
					</div>
					<div className="stat_divider"></div>
					<div className="stat_item">
						<span className="stat_number">24/7</span>
						<span className="stat_label">Тасралтгүй үйлчилгээ</span>
					</div>
				</div>
			</div>
			<div className="hero_scroll">
				<span>Доош гүйлгэх</span>
				<div className="scroll_arrow">↓</div>
			</div>
		</section>
	);
};

export default Hero;
