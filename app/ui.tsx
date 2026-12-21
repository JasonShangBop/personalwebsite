"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import {
  ArrowUpRight,
  ArrowRight,
  ArrowLeft,
  X,
  Menu,
  Moon,
  Sun,
  Copy,
  Mail,
  Check,
  Images,
  House,
  FolderKanban,
  Boxes,
  Milestone,
  UserRound,
  Download,
} from "lucide-react";
import { email, phone, skills } from "./profile";

const navItems = [
  { label: "首页", href: "#home", icon: House },
  { label: "项目", href: "#projects", icon: FolderKanban },
  { label: "技能", href: "#skills", icon: Boxes },
  { label: "经历", href: "#experience", icon: Milestone },
  { label: "关于", href: "#about", icon: UserRound },
];

function Popup({
  children,
  title,
  close,
}: {
  children: React.ReactNode;
  title: string;
  close: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current!;
    d.showModal();
    return () => d.close();
  }, []);
  return (
    <dialog
      ref={ref}
      aria-label={title}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div className="modal">
        <button className="round close" aria-label="关闭" onClick={close}>
          <X size={19} />
        </button>
        {children}
      </div>
    </dialog>
  );
}
export function Contact() {
  const [open, setOpen] = useState(false),
    [status, setStatus] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("已复制");
    } catch {
      setStatus("请手动复制上方邮箱");
    }
  }
  return (
    <>
      <button
        className="contact"
        onClick={() => {
          setOpen(true);
          setStatus("");
        }}
      >
        联系我 <ArrowUpRight size={17} />
      </button>
      {open && (
        <Popup title="联系我" close={() => setOpen(false)}>
          <h2>联系我</h2>
          <p>想聊聊项目，欢迎给我打电话或写邮件。</p>
          <div className="contactInfo">
            <a href={"tel:" + phone.replaceAll(" ", "")}>{phone}</a>
            <a className="email" href={"mailto:" + email}>
              {email}
            </a>
          </div>
          <div className="actions">
            <a className="btn primary" href={"mailto:" + email}>
              <Mail size={17} /> 写邮件
            </a>
            <button className="btn" onClick={copy}>
              {status === "已复制" ? <Check size={17} /> : <Copy size={17} />}
              <span aria-live="polite">{status || "复制邮箱"}</span>
            </button>
          </div>
        </Popup>
      )}
    </>
  );
}

export function Header() {
  const path = usePathname();
  const [section, select] = useState("#home"),
    [expanded, expand] = useState(false);
  useEffect(() => {
    function update() {
      const current = navItems
        .filter(
          (item) =>
            (document.querySelector(item.href)?.getBoundingClientRect().top ??
              Infinity) <=
            window.innerHeight * 0.35,
        )
        .pop();
      select(
        window.scrollY + innerHeight >=
          document.documentElement.scrollHeight - 3
          ? "#about"
          : (current?.href ?? "#home"),
      );
    }
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape") expand(false);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("keydown", escape);
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("keydown", escape);
      window.removeEventListener("resize", update);
    };
  }, [path]);
  function theme() {
    const d = document.documentElement;
    d.dataset.theme = d.dataset.theme === "light" ? "dark" : "light";
    try {
      localStorage.setItem("theme", d.dataset.theme);
    } catch {}
  }
  return (
    <header>
      <div className="wrap bar">
        <Link className="logo" href="/#home" onClick={() => expand(false)}>
          <span>JASON</span>
          <strong>SHANG</strong>
        </Link>
        <nav aria-label="主导航" className={expanded ? "open" : ""}>
          {navItems.map(({ href, label }, i) => (
            <a
              key={href}
              href={"/" + href}
              aria-current={
                (path === "/" ? section : "#projects") === href
                  ? "location"
                  : undefined
              }
              onClick={() => expand(false)}
            >
              <small aria-hidden="true">0{i + 1}</small> {label}
            </a>
          ))}
          <Link
            className="menuContact"
            href="/#contact"
            onClick={() => expand(false)}
          >
            <small aria-hidden="true">06</small> 联系方式
          </Link>
        </nav>
        <div className="tools">
          <button
            className="round theme"
            aria-label="切换明暗主题"
            onClick={theme}
          >
            <Sun className="sun" size={21} />
            <Moon className="moon" size={20} />
          </button>
          <Contact />
          <a
            className="btn primary chamfer"
            href="/resume.pdf"
            download="尚家璇-个人简历.pdf"
          >
            <Download size={16} /> 下载简历
          </a>
          <button
            className="round menu"
            aria-label="导航菜单"
            aria-expanded={expanded}
            onClick={() => expand(!expanded)}
          >
            {expanded ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      <nav className="tabs" aria-label="快捷导航">
        {navItems.map(({ href, label, icon: Icon }) => (
          <a
            key={href}
            href={"/" + href}
            onClick={() => expand(false)}
            aria-current={
              (path === "/" ? section : "#projects") === href
                ? "location"
                : undefined
            }
          >
            <Icon size={21} />
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}

const album = [
  [
    "court",
    "球场上的我",
    "本科时，我在河北经贸大学信息技术学院篮球队打球，也当过队长。",
  ],
  [
    "forest",
    "从山林到实验室",
    "大黑山就在大连大学附近。读研时，我研究过怎么识别巡检照片里远处的小火点。",
  ],
];
export function Portrait() {
  const [wave, setWave] = useState(false);
  useEffect(() => {
    if (!wave) return;
    const timer = setTimeout(() => setWave(false), 2000);
    return () => clearTimeout(timer);
  }, [wave]);
  return (
    <button
      className="portrait brackets"
      aria-label="向尚家璇打个招呼"
      onClick={() => setWave(true)}
    >
      <Image
        priority
        className="person"
        src="/avatar-placeholder.svg"
        width={480}
        height={480}
        alt="临时头像，红色背景上的人物剪影"
      />
      {wave && <span role="status">你好呀！</span>}
    </button>
  );
}

export function Album() {
  const [index, setIndex] = useState<number | null>(null);
  return (
    <>
      <button
        className="albumLink"
        aria-label="打开生活相册"
        onClick={() => setIndex(0)}
      >
        <Images size={17} /> 看看相册
      </button>
      {index !== null && (
        <Popup title="生活相册" close={() => setIndex(null)}>
          <Image
            className="album"
            width={500}
            height={500}
            src={"/" + album[index][0] + ".webp"}
            alt={album[index][1]}
          />
          <h2>{album[index][1]}</h2>
          <p>{album[index][2]}</p>
          <div className="pager">
            <button
              className="round"
              aria-label="上一张"
              onClick={() =>
                setIndex((index + album.length - 1) % album.length)
              }
            >
              <ArrowLeft />
            </button>
            <span aria-live="polite">
              {index + 1} / {album.length}
            </span>
            <button
              className="round"
              aria-label="下一张"
              onClick={() => setIndex((index + 1) % album.length)}
            >
              <ArrowRight />
            </button>
          </div>
        </Popup>
      )}
    </>
  );
}
export function Keyboard() {
  const [active, set] = useState(0);
  return (
    <div className="keyboard">
      <div className="keys" aria-label="技术栈">
        {skills.map(([label], i) => (
          <button
            key={label}
            aria-pressed={i === active}
            onClick={() => set(i)}
          >
            {label}
          </button>
        ))}
      </div>
      <p aria-live="polite">
        <strong>{skills[active][0]}</strong> · {skills[active][1]}
      </p>
    </div>
  );
}
