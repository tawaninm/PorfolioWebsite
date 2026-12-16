import type { Diagram as Data } from "@/data/diagrams";

const Box = ({ at: [title, text] }: { at: [string, string?] }) => (
  <>
    <strong>{title}</strong>
    {text && <span>{text}</span>}
  </>
);

/** An explaining figure drawn with page elements, so it takes the page colours and can be read aloud. */
export default function Diagram({ data }: { data: Data }) {
  const top = data.kind === "bars" ? Math.max(...data.bars.map(([, v]) => v)) : 0;
  return (
    <figure className="diagram">
      <figcaption>{data.caption}</figcaption>
      {data.kind === "flow" && (
        <ol className="flow">
          {data.steps.map((s) => (
            <li key={s[0]}>
              <Box at={s} />
            </li>
          ))}
        </ol>
      )}
      {data.kind === "split" && (
        <ol className="flow">
          <li>
            <Box at={data.from} />
          </li>
          <li className="pairof">
            {data.to.map((s) => (
              <div key={s[0]}>
                <Box at={s} />
              </div>
            ))}
          </li>
          <li>
            <Box at={data.end} />
          </li>
        </ol>
      )}
      {data.kind === "bars" && (
        <dl className="bars">
          {data.bars.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>
                <i style={{ width: `${(value / top) * 78}%` }} aria-hidden="true" />
                {value.toLocaleString("en")}
                {data.unit}
              </dd>
            </div>
          ))}
        </dl>
      )}
    </figure>
  );
}
