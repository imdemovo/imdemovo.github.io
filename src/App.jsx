import { useCallback, useEffect, useRef, useState } from "react";

const projects = [
  {
    key: "mahjong-god", number: "01", title: "我在古代当麻神", type: "AI SHORT DRAMA", fullType: "AI SHORT DRAMA · 全60集",
    image: "/assets/project-mahjong-god-original.png", alt: "《我在古代当麻神》作品封面",
    description: "现代麻将高手高权意外穿越到以麻将为修行大道的古风世界，从人人鄙夷的麻将废柴一路破局逆袭，以顶尖牌技闯出属于自己的“麻神”传奇。",
    format: "AI 短剧", episodes: "全60集", status: "已上线", metricLabel: "PLATFORM HEAT", metric: "1531万热度", contain: true,
    url: "https://hongguoduanju.com/detail?series_id=7653152161232063513"
  },
  {
    key: "girl-talisman", number: "02", title: "少女符师", type: "AI SHORT DRAMA", fullType: "AI SHORT DRAMA · 全60集",
    image: "/assets/project-girl-talisman-hd.webp", alt: "《少女符师》作品封面",
    description: "天才符师云兮月前世遭养妹盗走成果并含冤而死。重生后，她斩断虚伪亲情，拆穿阴谋，以符术破局逆袭，最终承袭老祖衣钵，登顶符道巅峰。",
    format: "AI 短剧", episodes: "全60集", status: "已上线", metricLabel: "PLATFORM HEAT", metric: "1473万热度", contain: true,
    url: "https://hongguoduanju.com/detail?series_id=7657161435708918808"
  },
  {
    key: "falling-catkins", number: "03", title: "絮落执手间", type: "AI SHORT DRAMA", fullType: "AI SHORT DRAMA · 全63集",
    image: "/assets/project-falling-catkins-hd.webp", alt: "《絮落执手间》作品封面",
    description: "前朝公主温絮与当今帝王萧执在梦境与现实中纠缠。她借死脱身，三年后再度重逢，爱恨之间，前朝覆灭的惊天秘闻也逐渐揭开。",
    format: "AI 短剧", episodes: "全63集", status: "已上线", metricLabel: "PLATFORM HEAT", metric: "1672万热度", contain: true,
    url: "https://hongguoduanju.com/detail?series_id=7651567325010725912"
  },
  {
    key: "bedmate-game-island", number: "04", title: "The Bedmate Game: Island", type: "AI SHORT DRAMA", fullType: "AI SHORT DRAMA · 60 EPISODES",
    image: "/assets/project-bedmate-game-island.png", alt: "《The Bedmate Game: Island》作品封面",
    description: "杂志工作丢失后，Elle 选择参加一档孤岛真人游戏。六名男女每晚共享床位，在九天的情感与欲望博弈中争夺50万美元，而她也逐渐看见真实的自己。",
    format: "AI 短剧", episodes: "全60集", status: "已上线", metricLabel: "PLAYS", metric: "563.2万播放", contain: true,
    url: "https://www.vigloo.com/en/video/15002542?episode=1"
  },
  {
    key: "emotionless-dao", number: "05", title: "我修无情道你哭什么", type: "AI SHORT DRAMA", fullType: "AI SHORT DRAMA · 全70集",
    image: "/assets/project-emotionless-dao-hd.webp", alt: "《我修无情道你哭什么》作品封面",
    description: "林瑶前世身负五行有情灵根，却被兄长与养女夺走灵根、榨干血脉。重生后，她绑定孤家寡人系统改修无情道，以斩断亲情换取修为，在一次次反击中觉醒先天道种，挣脱林家的血缘羁绊。",
    format: "AI 短剧", episodes: "全70集", status: "已上线", metricLabel: "PLATFORM HEAT", metric: "3310万热度", contain: true,
    url: "https://hongguoduanju.com/detail?series_id=7662359723475225625"
  },
  {
    key: "real-heiress", number: "06", title: "爽爆真千金", type: "AI SHORT DRAMA", fullType: "AI SHORT DRAMA · 全81集",
    image: "/assets/project-real-heiress-hd.webp", alt: "《爽爆真千金》作品封面",
    description: "顾家真千金楚依依被迫参加荒岛综艺，沦为养女顾明珠的陪衬。隐藏直播却完整记录了顾家的算计与针对。楚依依凭超强野外生存能力揭开身世真相，挣脱原生家庭束缚，以实力圈粉完成逆风翻盘。",
    format: "AI 短剧", episodes: "全81集", status: "已上线", metricLabel: "PLATFORM HEAT", metric: "4497万热度", contain: true,
    url: "https://hongguoduanju.com/detail?series_id=7701948304946367550"
  },
  {
    key: "liangshan-forgiveness", number: "07", title: "刚被押上刑场，全梁山都求我原谅", type: "AI SHORT DRAMA", fullType: "AI SHORT DRAMA · 全68集",
    image: "/assets/project-liangshan-forgiveness-hd.webp", alt: "《刚被押上刑场，全梁山都求我原谅》作品封面",
    description: "武安锄奸灭贪后被朝廷擒获，又被高俅押上梁山逼供。随着他的身世与过往逐层揭开，众人才发现他既是武松的亲侄、武大郎之子，更是多位梁山头领的恩人。群雄幡然醒悟，决意举旗反抗腐朽大宋。",
    format: "AI 短剧", episodes: "全68集", status: "已上线", metricLabel: "PLATFORM HEAT", metric: "4311万热度", contain: true,
    url: "https://hongguoduanju.com/detail?series_id=7704281502145596478"
  },
  {
    key: "strongest-child-protection-system", number: "08", title: "最强护子系统", type: "AI SHORT DRAMA", fullType: "AI SHORT DRAMA · 全68集",
    image: "/assets/project-strongest-child-protection-system-hd.webp", alt: "《最强护子系统》作品封面",
    description: "大萧帝王萧瑾瑜得知太子遭婚约对象背叛，火速赶往驿站。危难之际，他觉醒最强护子系统，敌人越强，自身修为越高。面对仙门强者接连降临，父子二人被迫迎战，开启护子逆袭之路。",
    format: "AI 短剧", episodes: "全68集", status: "已上线", metricLabel: "PLATFORM HEAT", metric: "2977万热度", contain: true,
    url: "https://hongguoduanju.com/detail?series_id=7704640216581016601"
  },
  {
    key: "mutant-mating-shelter", number: "09", title: "The Mutant Mating Shelter", type: "AI SHORT DRAMA", fullType: "AI SHORT DRAMA · 50 EPISODES",
    image: "/assets/project-mutant-mating-shelter-hd.png", alt: "The Mutant Mating Shelter poster",
    description: "In a sealed shelter after a nuclear war, the last surviving man shares his world with a vampire, a zombie nurse and a lamia. As he comes of age, their isolated lives take an unexpected turn.",
    format: "AI Short Drama", episodes: "50 Episodes", status: "Completed", metricLabel: "PLAYS", metric: "1.03M views", contain: true,
    url: "https://www.vigloo.com/en/video/15003747"
  },
  {
    key: "only-exception", number: "10", title: "I Can Touch You : My Only Exception", type: "AI SHORT DRAMA", fullType: "AI SHORT DRAMA · 61 EPISODES",
    image: "/assets/project-only-exception-original.png", alt: "I Can Touch You : My Only Exception official poster",
    description: "Ella escapes her abusive adoptive family and crosses paths with Sebastian Locke, a billionaire who cannot bear a woman's touch—except hers. A one-year marriage agreement offers her a fresh start, but family jealousy threatens their growing bond.",
    format: "AI Short Drama", episodes: "61 Episodes", status: "Completed", metricLabel: "PLAYS", metric: "242.5K views", contain: true,
    url: "https://www.vigloo.com/en/video/15004149?episode=0"
  }
];

const mailLink = "mailto:imdemovo@163.com?subject=%E9%A1%B9%E7%9B%AE%E5%90%88%E4%BD%9C%E5%92%A8%E8%AF%A2";

function SoundIcon() {
  return <svg className="sound-icon" viewBox="0 0 20 20" aria-hidden="true"><path className="sound-speaker" d="M3.5 8.2h3L10.2 5v10l-3.7-3.2h-3Z" /><path className="sound-wave" d="M12.45 7.35c.65.7.98 1.58.98 2.65s-.33 1.95-.98 2.65M14.4 5.5c1.08 1.2 1.62 2.7 1.62 4.5s-.54 3.3-1.62 4.5" /><path className="sound-slash" d="M4 4 16 16" /></svg>;
}

function CarouselArrowIcon({ direction }) {
  const path = direction === "previous" ? "M13 5 7 11l6 6" : "m7 5 6 6-6 6";
  return <svg viewBox="0 0 20 22" aria-hidden="true"><path d={path} /></svg>;
}

function App() {
  const [scrolled, setScrolled] = useState(false);
  const [muted, setMuted] = useState(true);
  const [heroVisible, setHeroVisible] = useState(true);
  const [carouselCanScroll, setCarouselCanScroll] = useState(false);
  const [selected, setSelected] = useState(null);
  const heroRef = useRef(null);
  const heroVideoRef = useRef(null);
  const carouselRef = useRef(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.66);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setHeroVisible(entry.isIntersecting), { threshold: 0.05 });
    if (heroRef.current) observer.observe(heroRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = heroVideoRef.current;
    if (!video) return;
    if (heroVisible) video.play().catch(() => {});
    else video.pause();
  }, [heroVisible]);

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return undefined;
    const updateCarouselLayout = () => {
      const canScroll = carousel.scrollWidth - carousel.clientWidth > 4;
      setCarouselCanScroll(canScroll);
    };
    updateCarouselLayout();
    const observer = new ResizeObserver(updateCarouselLayout);
    observer.observe(carousel);
    window.addEventListener("resize", updateCarouselLayout);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateCarouselLayout);
    };
  }, []);

  const moveCarousel = useCallback((direction) => {
    const carousel = carouselRef.current;
    const firstCard = carousel?.querySelector(".project");
    if (!carousel || !firstCard) return;
    const gap = Number.parseFloat(getComputedStyle(carousel).columnGap) || 16;
    const step = firstCard.getBoundingClientRect().width + gap;
    const max = Math.max(0, carousel.scrollWidth - carousel.clientWidth);
    if (max <= 4) return;
    let target = carousel.scrollLeft + direction * step;
    if (direction < 0 && carousel.scrollLeft <= 4) target = max;
    if (direction > 0 && carousel.scrollLeft >= max - 4) target = 0;
    carousel.scrollTo({ left: Math.min(max, Math.max(0, target)), behavior: "smooth" });
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => entry.target.classList.toggle("visible", entry.isIntersecting)), { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (selected && dialog && !dialog.open) {
      document.body.classList.add("dialog-open");
      dialog.showModal();
    }
  }, [selected]);

  const closeDialog = () => {
    if (dialogRef.current?.open) dialogRef.current.close();
    document.body.classList.remove("dialog-open");
    setSelected(null);
  };

  return <>
    <header className={`site-header${scrolled ? " scrolled" : ""}`}>
      <a className="brand" href="#top" aria-label="imdemo 首页">imdemo<span className="brand-dot">.</span></a>
      <nav className="nav" aria-label="主要导航"><a href="#works">作品</a><a href="#contact">联系</a></nav>
    </header>

    <main>
      <section className="hero" id="top" aria-labelledby="hero-title" ref={heroRef}>
        <div className="hero-media"><video ref={heroVideoRef} className="is-active" autoPlay loop muted={muted} playsInline poster="/assets/hero-poster.webp" preload="auto" aria-label="imdemo 首页作品视频"><source src="/videos/hero-01.mp4" type="video/mp4" /></video></div>
        <div className="hero-shade" aria-hidden="true" />
        <button className="sound-toggle" type="button" aria-pressed={!muted} aria-label={muted ? "开启首页视频声音" : "关闭首页视频声音"} onClick={() => setMuted((value) => !value)}><SoundIcon /></button>
        <div className="hero-content"><div className="hero-content-inner">
          <p className="eyebrow">AI FILMMAKER · VISUAL ARTIST</p>
          <h1 id="hero-title" className="hero-wordmark">imdemo</h1>
          <div className="hero-bottomline"><p className="hero-intro">把想象，变成影像。</p></div>
        </div></div>
        <div className="hero-index" aria-hidden="true"><span>REEL 001</span><span>2026</span></div>
      </section>

      <section className="works-section" id="works" aria-labelledby="works-title">
        <div className="section-heading reveal"><div><p className="eyebrow dark">SELECTED WORKS · 2026</p><h2 id="works-title">镜头之外，<br />故事发生。</h2></div><p className="section-note">AI 影像实验、概念短片与视觉叙事。<br />选择一个作品，查看完整概念。</p></div>
        <div className="carousel-toolbar" aria-label="作品轮播控制" hidden={!carouselCanScroll}><div className="carousel-actions"><button type="button" aria-label="查看上一个作品" onClick={() => moveCarousel(-1)}><CarouselArrowIcon direction="previous" /></button><button type="button" aria-label="查看下一个作品" onClick={() => moveCarousel(1)}><CarouselArrowIcon direction="next" /></button></div></div>
        <div className="works-grid" ref={carouselRef}>
          {projects.map((project) => <button className={`project${project.contain ? " project-published" : ""}`} type="button" key={project.key} onClick={() => setSelected(project)} aria-label={`查看项目 ${project.title}`}><span className="project-media"><img src={project.image} alt={project.alt} loading="lazy" decoding="async" /></span><span className="project-meta"><span><small>{project.number} / {project.type}</small><strong>{project.title}</strong></span><span className="project-stats"><em>{project.episodes}</em><em>{project.metric}</em></span></span></button>)}
        </div>
      </section>

      <section className="contact-section" id="contact" aria-labelledby="contact-title"><div className="contact-heading reveal"><p className="eyebrow">START A CONVERSATION</p><h2 id="contact-title">一起创造<br />下一个故事。</h2></div><a className="contact-email reveal" href={mailLink} aria-label="发送项目合作咨询邮件至 imdemovo@163.com"><span>imdemovo@163.com</span><i aria-hidden="true">↗</i></a></section>
    </main>

    <footer className="footer"><a className="footer-brand" href="#top">imdemo<span>.</span></a><div className="footer-meta"><p>AI VIDEO / DIRECTION / VISUALS</p><a href={mailLink}>imdemovo@163.com</a></div><p className="copyright">© {new Date().getFullYear()} imdemo</p></footer>

    <dialog className="project-dialog" ref={dialogRef} onCancel={(event) => { event.preventDefault(); closeDialog(); }} onClose={() => { document.body.classList.remove("dialog-open"); setSelected(null); }} onClick={(event) => { if (event.target === event.currentTarget) closeDialog(); }}>
      {selected && <><button className="dialog-close" type="button" aria-label="关闭项目详情" onClick={closeDialog}>×</button><div className={`dialog-media${selected.contain ? " contain" : ""}`} style={{ "--dialog-art": `url("${selected.image}")` }}><img src={selected.image} alt={selected.alt} /></div><div className="dialog-copy"><p className="eyebrow dark">{selected.fullType}</p><h2>{selected.title}</h2><p>{selected.description}</p><dl><div><dt>FORMAT</dt><dd>{selected.format}</dd></div><div><dt>EPISODES</dt><dd>{selected.episodes}</dd></div><div><dt>{selected.metricLabel}</dt><dd>{selected.metric}</dd></div><div><dt>STATUS</dt><dd>{selected.status}</dd></div></dl>{selected.url && <a className="dialog-watch" href={selected.url} target="_blank" rel="noopener noreferrer">观看完整作品 <span aria-hidden="true">↗</span></a>}</div></>}
    </dialog>
  </>;
}

export default App;
