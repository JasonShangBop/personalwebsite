"use client";
import Link from "next/link";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import { useSelectedLayoutSegment } from "next/navigation";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  Contrast,
  Film,
  X,
  Copy,
  Mail,
  Check,
} from "lucide-react";
import { email, phone } from "./profile";
import features from "./features.json";

const navItems = [
  { label: "首页", segment: null },
  { label: "工作", segment: "work" },
  ...(features.projectsEnabled ? [{ label: "项目", segment: "projects" }] : []),
];

function Popup({
  children,
  title,
  close,
  onKeyDown,
}: {
  children: React.ReactNode;
  title: string;
  close: () => void;
  onKeyDown?: React.KeyboardEventHandler<HTMLDialogElement>;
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
      onKeyDown={onKeyDown}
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
const photos = [
  {
    src: "/album/life.webp",
    name: "FINCH",
    reward: "$1,024",
    label: "生活记录",
    alt: "群山环绕的湖边小屋",
  },
  {
    src: "/album/pet.webp",
    name: "JEFF",
    reward: "$404",
    label: "宠物日常",
    alt: "看向镜头的猫咪",
  },
];

export function Album() {
  const [index, setIndex] = useState<number | null>(null);
  const photo = index === null ? null : photos[index];
  function step(delta: number) {
    setIndex((i) =>
      i === null ? null : (i + delta + photos.length) % photos.length,
    );
  }
  return (
    <>
      <div className="albumLinks">
        {photos.slice(0, 2).map(({ src, name, label, reward }, i) => (
          <button
            className="chamfer"
            key={src}
            aria-haspopup="dialog"
            onClick={() => setIndex(i)}
          >
            <span className="wanted" aria-hidden="true">
              WANTED
            </span>
            <strong>{name}</strong>
            <span className="albumLabel">{label}</span>
            <span className="reward" aria-hidden="true">
              REWARD <b>{reward}</b>
            </span>
          </button>
        ))}
      </div>
      {photo && index !== null && (
        <Popup
          title="生活相册"
          close={() => setIndex(null)}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") step(-1);
            if (event.key === "ArrowRight") step(1);
          }}
        >
          <div className="viewer">
            <h2>
              <Film size={20} /> {photo.name}
            </h2>
            <div className="photoFrame">
              <Image
                key={photo.src}
                src={photo.src}
                alt={photo.alt}
                fill
                loading="eager"
              />
            </div>
            <div className="photoControls">
              <button
                className="round"
                aria-label="上一张"
                onClick={() => step(-1)}
              >
                <ArrowLeft size={19} />
              </button>
              <span aria-live="polite" aria-atomic="true">
                {photo.label}　{index + 1} / {photos.length}
              </span>
              <button
                className="round"
                aria-label="下一张"
                onClick={() => step(1)}
              >
                <ArrowRight size={19} />
              </button>
            </div>
          </div>
        </Popup>
      )}
    </>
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
        className="footerIcon"
        aria-label="联系我"
        title="联系我"
        onClick={() => {
          setOpen(true);
          setStatus("");
        }}
      >
        <Mail size={22} />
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
  const activeSegment = useSelectedLayoutSegment();
  const activeIndex = navItems.findIndex(
    (item) => item.segment === activeSegment,
  );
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
        <Link className="logo" href="/" aria-label="Jason Shang 首页">
          <svg viewBox="0 0 62 36" width="55" height="32" aria-hidden="true">
            <g transform="translate(8 1) skewX(-12)">
              <path
                fill="var(--fill)"
                d="M5 0H24V27L17 34H6L0 28V19H9V26H15V8H5Z"
              />
              <path
                fill="currentColor"
                d="M34 0H54V8H36V13H48L54 19V27L47 34H26V26H45V21H33L27 15V7Z"
              />
            </g>
          </svg>
          <span>JASON</span>
          <strong>SHANG</strong>
        </Link>
        <nav
          aria-label="主导航"
          style={
            {
              "--tabs": navItems.length,
              "--index": activeIndex,
            } as CSSProperties
          }
        >
          {navItems.map(({ label, segment }) => (
            <Link
              key={label}
              href={segment ? "/" + segment + "/" : "/"}
              aria-current={segment === activeSegment ? "page" : undefined}
            >
              {label}
            </Link>
          ))}
        </nav>
        <button
          className="round theme"
          aria-label="切换明暗主题"
          title="切换明暗主题"
          onClick={theme}
        >
          <Contrast size={19} />
        </button>
      </div>
    </header>
  );
}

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
