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
} from "lucide-react";
import { email, phone, skills } from "./profile";

const navItems = [
  { label: "首页", href: "#home" },
  { label: "项目", href: "#projects" },
  { label: "工作经历", href: "#experience" },
  { label: "关于我", href: "#about" },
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
            <a className="email" href={"mailto:" + email}>{email}</a>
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
              Infinity) <= 130,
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
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("keydown", escape);
    };
  }, [path]);
  function theme() {
    const d = document.documentElement;
    d.dataset.theme = d.dataset.theme === "dark" ? "light" : "dark";
    try {
      localStorage.setItem("theme", d.dataset.theme);
    } catch {}
  }
  return (
    <header>
      <div className="wrap bar">
        <Link className="logo" href="/#home" onClick={() => expand(false)}>
          <svg viewBox="0 0 126 58" role="img" aria-label="Jason Shang">
            <g fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 22C14 15 54 1 55 8C56 12 30 54 13 54C-2 54 15 32 41 28M41 28C52 25 58 21 56 20C51 17 36 34 41 36C45 38 54 26 57 22C50 35 54 38 69 21C78 11 64 18 69 24C80 36 56 40 64 32C67 29 78 28 84 22M86 21C82 18 74 33 79 34C85 36 93 17 86 21C82 24 91 28 99 19L92 32C99 24 109 15 107 21C100 37 108 29 122 19"/>
            </g>
          </svg>
        </Link>
        <nav aria-label="主导航" className={expanded ? "open" : ""}>
          {navItems.map(({ href, label }) => (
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
              {label}
            </a>
          ))}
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
      className="portrait"
      aria-label="向尚家璇打个招呼"
      onClick={() => setWave(true)}
    >
      <Image
        priority
        className="person"
        src="/jason.webp"
        width={1024}
        height={1536}
        alt="尚家璇的个人插画"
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
      <h3>技术栈</h3>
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
