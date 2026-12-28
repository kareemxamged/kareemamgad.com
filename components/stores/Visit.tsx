import { Item, type Goods } from "./art";
import type { Words } from "./words";

type V = Words["visit"];
const SIZES = ["50", "52", "54", "56"];

/** One phone, five customers. Every screen is real text and shapes, so it stays sharp at any size and weighs nothing. */
export default function Visit({ v, check }: { v: V; check: string }) {
  const u = v.ui, left = v.ui.cur === "$";
  const money = (n: string) => (left ? `$${n}` : `${n} ${u.cur}`);
  const Web = ({ gone }: { gone?: boolean }) => <div className="s-url" dir="ltr"><i /><span>example-shop.com{gone ? "/p/oud" : ""}</span></div>;
  const Status = () => <div className="s-stat" dir="ltr"><b>9:41</b><i /></div>;

  const Product = ({ id, sold, done, wide }: { id: Goods; sold?: boolean; done?: boolean; wide?: boolean }) => (
    <div className="s-prod">
      <div className={`s-pic t-${id}`}><Item id={id} /></div>
      <h4>{u.items[id][0]}</h4>
      <p className="s-price">{money(u.items[id][1])}</p>
      {wide ? <p className="s-guide">{u.guide}</p> : null}
      <div className="s-sizes">{id === "sold" ? SIZES.map((s, i) => <span key={s} className={sold ? "is-out" : i === 1 ? "is-on" : ""}>{s}</span>) : <><i /><i /></>}</div>
      {wide ? <p className="s-dots"><i /><i /><i /></p> : null}
      <p className={`s-buy${sold ? " is-out" : ""}${done ? " is-done" : ""}`}><span>{sold ? u.notify : u.add}</span>{done ? <span>{u.added}</span> : null}</p>
    </div>
  );
  const Cart = ({ fair }: { fair?: boolean }) => {
    const [name, price] = u.items.deal;
    return (
      <div className="s-cart">
        <h4>{u.cart}</h4>
        {[0, 1].map((i) => <div key={i} className="s-line"><span className="t-deal"><Item id="deal" /></span><p>{name}<b>{fair && i ? u.free : money(price)}</b></p></div>)}
        <p className="s-total"><span>{u.total}</span><b>{money(String(+price * (fair ? 1 : 2)))}</b></p>
        <p className="s-buy"><span>{u.pay}</span></p>
      </div>
    );
  };
  const Bad = ({ id }: { id: Goods }) => id === "gone" ? <><Web gone /><div className="s-lost"><b>404</b><p>{u.lost}</p><span>{u.back}</span></div></>
    : id === "slow" ? <><Web /><i className="s-load" /><i className="s-spin" /></>
    : id === "jump" ? <><Web /><div className="s-push"><p className="s-ban">{u.banner}</p><Product id="jump" wide /></div></>
    : id === "sold" ? <><Web /><Product id="sold" sold /></>
    : <><Web /><Cart /></>;
  const Good = ({ id }: { id: Goods }) => id === "jump" ? <><Web /><p className="s-ban">{u.banner}</p><Product id="jump" wide done /></>
    : id === "deal" ? <><Web /><Cart fair /></> : <><Web /><Product id={id} /></>;

  return (
    <div className="s-visit" id="visit">
      <h2 className="d-sr">{v.h}</h2>
      <ol className="s-beats">
        {v.beats.map((b, i) => {
          const id = b.id as Goods, [name, , line] = u.items[id];
          return (
            <li key={id} className={`s-beat b-${id}`} data-beat="">
              <b className="s-huge" aria-hidden="true"><span>{b.huge}</span></b>
              <div className="s-cap">
                <div className="is-bad"><h3>{b.bad[0]}</h3><p>{b.bad[1]}</p></div>
                <div className="is-ok"><h3>{b.ok[0]}</h3><p>{b.ok[1]}</p></div>
              </div>
              <div className="s-phone" aria-hidden="true" data-nosnippet="">
                <div className="s-scr is-bad"><Status /><Bad id={id} /></div>
                <div className="s-scr is-ok"><Status /><Good id={id} /></div>
                <div className="s-clip"><div className="s-scr is-ad"><Status />
                  <div className="s-feed">
                    <p className="s-who"><i>{u.shop.slice(0, 1)}</i><span><b>{u.shop}</b>{u.ad}</span></p>
                    <div className={`s-art t-${id}`}><h4>{line}</h4><Item id={id} /></div>
                    <p className="s-shop"><span>{name}</span><b>{u.go}</b></p>
                    <p className="s-more"><i /><i /></p>
                  </div>
                </div></div>
                <i className="s-ring" /><i className="s-tap" />
              </div>
              <i className="d-sr">{i + 1}</i>
            </li>
          );
        })}
        <li className="s-beat b-last" data-beat="">
          <b className="s-huge" aria-hidden="true"><span>{v.last.huge}</span></b>
          <div className="s-cap"><div className="is-ok"><h3>{v.last.h}</h3><p>{v.last.p}</p><p className="d-go"><a className="d-btn" href="#check">{check}</a></p></div></div>
          <div className="s-phone" aria-hidden="true" data-nosnippet="">
            <div className="s-turn">
              <div className="s-scr is-front"><Status /><Web /><Product id="gone" done /></div>
              <div className="s-scr is-back"><p className="s-date">{u.owner[0]}</p><b className="s-time" dir="ltr">{u.owner[1]}</b>
                {[0, 1, 2].map((k) => <div key={k} className="s-ding" style={{ ["--k" as string]: k }}><i /><p><b>{u.owner[3]}</b><span>{u.owner[6]}</span></p>{k ? null : <><p>{u.owner[4]}</p><p>{u.owner[5]}</p></>}</div>)}
              </div>
            </div>
          </div>
        </li>
      </ol>
      <p className="s-clicks"><span>{v.clicks}</span><span className="s-coins" aria-hidden="true">{v.beats.map((b) => <i key={b.id} />)}</span></p>
      <p className="s-note">{v.note}</p>
    </div>
  );
}
