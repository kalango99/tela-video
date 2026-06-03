"use client";

import { useState } from "react";
import { Icon } from "./Icons";
import { Player } from "./Player";
import { channels, comments as commentsData, fmt, videos, type Comment, type Video } from "@/lib/data";

function Topbar() {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <button className="hamburger" aria-label="Menu"><Icon name="menu" /></button>
        <a href="#" className="brand">
          <span className="logo" />
          Player<sup>BR</sup>
        </a>
      </div>
      <div className="topbar-center">
        <div className="searchbox">
          <input placeholder="Pesquisar" />
          <button className="search-btn" aria-label="Pesquisar"><Icon name="search" size={22} /></button>
        </div>
        <button className="mic-btn" aria-label="Pesquisar por voz"><Icon name="mic" size={22} /></button>
      </div>
      <div className="topbar-right">
        <button className="icon-btn" aria-label="Criar"><Icon name="create" /></button>
        <button className="icon-btn" aria-label="Notificações"><Icon name="bell" /></button>
        <div className="user-avatar" style={{ background: "#1F9E58" }}>D</div>
      </div>
    </header>
  );
}

function ActionBar({ likes }: { likes: number }) {
  const [liked, setLiked] = useState<"up" | "down" | null>(null);
  const [saved, setSaved] = useState(false);
  const likeCount = likes + (liked === "up" ? 1 : 0);

  return (
    <div className="actions">
      <div className="pill-group">
        <button
          className={`seg ${liked === "up" ? "active" : ""}`}
          onClick={() => setLiked(liked === "up" ? null : "up")}
        >
          <Icon name="like" size={22} />
          {fmt(likeCount)}
        </button>
        <span className="divider" />
        <button
          className={`seg ${liked === "down" ? "active" : ""}`}
          onClick={() => setLiked(liked === "down" ? null : "down")}
          aria-label="Não gostei"
        >
          <Icon name="dislike" size={22} />
        </button>
      </div>
      <button className="pill-btn"><Icon name="share" size={22} />Compartilhar</button>
      <button className="pill-btn"><Icon name="download" size={22} />Baixar</button>
      <button className={`pill-btn ${saved ? "active" : ""}`} onClick={() => setSaved((s) => !s)}>
        <Icon name="save" size={22} />
        {saved ? "Salvo" : "Salvar"}
      </button>
      <button className="pill-icon" aria-label="Mais"><Icon name="more" size={22} /></button>
    </div>
  );
}

function Description({ video }: { video: Video }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`description ${open ? "" : "collapsed"}`} onClick={() => setOpen((o) => !o)}>
      <div className="desc-stats">
        {video.viewsShort} de visualizações · {video.age}
      </div>
      <div className="desc-text">{video.desc}</div>
      <span className="desc-toggle">{open ? "Mostrar menos" : "...mais"}</span>
    </div>
  );
}

function CommentItem({ c }: { c: Comment }) {
  const [liked, setLiked] = useState(false);
  return (
    <div className="comment">
      <div className="avatar" style={{ background: c.color }}>
        {c.author.replace("@", "")[0].toUpperCase()}
      </div>
      <div className="body">
        <div className="head">
          <span className="author">{c.author}</span>
          <span className="when">{c.when}</span>
        </div>
        <div className="text">{c.text}</div>
        <div className="react">
          <button
            className={liked ? "liked" : ""}
            onClick={() => setLiked((l) => !l)}
            aria-label="Gostei"
          >
            <Icon name="like" size={18} />
          </button>
          <span className="count">{fmt(c.likes + (liked ? 1 : 0))}</span>
          <button aria-label="Não gostei"><Icon name="dislike" size={18} /></button>
          <button className="reply">Responder</button>
        </div>
      </div>
    </div>
  );
}

function Comments() {
  const [focused, setFocused] = useState(false);
  const [val, setVal] = useState("");
  const close = () => {
    setFocused(false);
    setVal("");
  };
  return (
    <div className="comments">
      <div className="comments-head">
        <h3>{commentsData.length * 247} comentários</h3>
        <button className="sort-btn"><Icon name="sort" size={22} />Ordenar por</button>
      </div>
      <div className={`comment-composer ${focused ? "focused" : ""}`}>
        <div
          className="avatar"
          style={{
            width: 40,
            height: 40,
            borderRadius: "50%",
            display: "grid",
            placeItems: "center",
            color: "#fff",
            background: "#1F9E58",
            fontWeight: 500,
            flexShrink: 0,
          }}
        >
          D
        </div>
        <div className="field">
          <input
            placeholder="Adicione um comentário..."
            value={val}
            onFocus={() => setFocused(true)}
            onChange={(e) => setVal(e.target.value)}
          />
          <div className="composer-actions">
            <button className="btn-text" onClick={close}>Cancelar</button>
            <button
              className="btn btn-subscribe"
              style={{ opacity: val ? 1 : 0.5, pointerEvents: val ? "auto" : "none" }}
              onClick={close}
            >
              Comentar
            </button>
          </div>
        </div>
      </div>
      {commentsData.map((c) => (
        <CommentItem key={c.id} c={c} />
      ))}
    </div>
  );
}

function RecCard({
  v,
  playing,
  onPick,
}: {
  v: Video;
  playing: boolean;
  onPick: (id: string) => void;
}) {
  const ch = channels[v.channel];
  return (
    <div
      className={`rec ${playing ? "playing" : ""}`}
      onClick={() => onPick(v.id)}
    >
      <div className="rec-thumb" style={{ backgroundImage: v.bg }}>
        {playing ? (
          <div className="now-playing">
            <Icon name="volume" size={20} />
            Tocando
          </div>
        ) : (
          <span className="dur">{v.duration}</span>
        )}
      </div>
      <div className="rec-info">
        <div className="rec-title">{v.title}</div>
        <div className="rec-channel">{ch.name}</div>
        <div className="rec-meta">
          {v.viewsShort} de visualizações · {v.age}
        </div>
      </div>
    </div>
  );
}

export function WatchPage() {
  const [currentId, setCurrentId] = useState(videos[0].id);
  const [subscribed, setSubscribed] = useState(false);
  const video = videos.find((v) => v.id === currentId)!;
  const ch = channels[video.channel];
  const likes = 18000 + video.hue * 37;

  const pick = (id: string) => {
    setCurrentId(id);
    if (typeof window !== "undefined") window.scrollTo({ top: 0 });
  };

  return (
    <>
      <Topbar />
      <div className="page">
        <main className="watch-main">
          <Player video={video} />
          <div className="watch-content">
            <h1 className="watch-title">{video.title}</h1>
            <div className="meta-bar">
              <div className="channel-block">
                <div className="channel-avatar" style={{ background: ch.color }}>
                  {ch.name[0]}
                </div>
                <div>
                  <div className="channel-name">
                    {ch.name}
                    <Icon name="verified" size={14} style={{ color: "var(--text-secondary)" }} />
                  </div>
                  <div className="channel-subs">{ch.subs} de inscritos</div>
                </div>
                <button
                  className={`btn btn-subscribe ${subscribed ? "subscribed" : ""}`}
                  style={{ marginLeft: "var(--sp-3)" }}
                  onClick={() => setSubscribed((s) => !s)}
                >
                  {subscribed ? "Inscrito" : "Inscrever-se"}
                </button>
              </div>
              <ActionBar likes={likes} />
            </div>
            <Description video={video} />
            <Comments />
          </div>
        </main>

        <aside className="sidebar">
          {videos.map((v) => (
            <RecCard key={v.id} v={v} playing={v.id === currentId} onPick={pick} />
          ))}
        </aside>
      </div>
    </>
  );
}
