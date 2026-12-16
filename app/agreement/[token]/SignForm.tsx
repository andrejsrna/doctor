"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  DETAIL_FIELDS,
  type AgreementDetails,
} from "@/lib/agreements/masterBuyout";
import s from "./agreement.module.css";

type Uploaded = { name: string; size: number; type: string; key: string };
type Pending = { name: string; progress: number; error?: string };

const empty = Object.fromEntries(
  DETAIL_FIELDS.map((f) => [f.key, ""]),
) as AgreementDetails;

function putWithProgress(
  url: string,
  file: File,
  type: string,
  onProgress: (p: number) => void,
) {
  return new Promise<void>((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("PUT", url);
    xhr.setRequestHeader("Content-Type", type);
    xhr.upload.onprogress = (e) =>
      e.lengthComputable && onProgress(e.loaded / e.total);
    xhr.onload = () =>
      xhr.status >= 200 && xhr.status < 300
        ? resolve()
        : reject(new Error(`Upload failed (${xhr.status})`));
    xhr.onerror = () =>
      reject(new Error("Upload failed, check your connection"));
    xhr.send(file);
  });
}

function SignaturePad({
  onChange,
}: {
  onChange: (dataUrl: string | null) => void;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);
  const dirty = useRef(false);

  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const ratio = window.devicePixelRatio || 1;
    c.width = c.offsetWidth * ratio;
    c.height = c.offsetHeight * ratio;
    const ctx = c.getContext("2d")!;
    ctx.scale(ratio, ratio);
    ctx.lineWidth = 2.2;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = "#10103a";
  }, []);

  const pos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top] as const;
  };
  const down = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drawing.current = true;
    const ctx = e.currentTarget.getContext("2d")!;
    const [x, y] = pos(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 0.1, y + 0.1);
    ctx.stroke();
  };
  const move = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawing.current) return;
    const ctx = e.currentTarget.getContext("2d")!;
    const [x, y] = pos(e);
    ctx.lineTo(x, y);
    ctx.stroke();
    dirty.current = true;
  };
  const up = () => {
    if (!drawing.current) return;
    drawing.current = false;
    if (dirty.current && ref.current)
      onChange(ref.current.toDataURL("image/png"));
  };
  const clear = () => {
    const c = ref.current;
    if (!c) return;
    c.getContext("2d")!.clearRect(0, 0, c.width, c.height);
    dirty.current = false;
    onChange(null);
  };

  return (
    <div className={s.padWrap}>
      <canvas
        ref={ref}
        className={s.pad}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        aria-label="Draw your signature"
      />
      <button type="button" className={s.clear} onClick={clear}>
        Clear
      </button>
    </div>
  );
}

export default function SignForm({ token }: { token: string }) {
  const router = useRouter();
  const [details, setDetails] = useState<AgreementDetails>(empty);
  const [files, setFiles] = useState<Uploaded[]>([]);
  const [pending, setPending] = useState<Pending[]>([]);
  const [signature, setSignature] = useState<string | null>(null);
  const [signerName, setSignerName] = useState("");
  const [agree, setAgree] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const uploading = pending.some((p) => !p.error && p.progress < 1);
  const missing = DETAIL_FIELDS.filter(
    (f) => f.required && !details[f.key].trim(),
  ).map((f) => f.label);
  const ready =
    !missing.length &&
    !!signature &&
    signerName.trim().length >= 2 &&
    agree &&
    !uploading &&
    !busy;

  async function addFiles(list: FileList | null) {
    if (!list) return;
    for (const file of Array.from(list)) {
      const type = file.type || "application/octet-stream";
      setPending((p) => [...p, { name: file.name, progress: 0 }]);
      const mark = (patch: Partial<Pending>) =>
        setPending((p) =>
          p.map((x) => (x.name === file.name ? { ...x, ...patch } : x)),
        );
      try {
        const res = await fetch(`/api/agreements/${token}/upload`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name: file.name, size: file.size, type }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Upload failed");
        await putWithProgress(data.uploadUrl, file, type, (progress) =>
          mark({ progress }),
        );
        mark({ progress: 1 });
        setFiles((f) => [...f, data.file]);
      } catch (e) {
        mark({ error: e instanceof Error ? e.message : "Upload failed" });
      }
    }
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!ready) return;
    setBusy(true);
    setError(null);
    try {
      const res = await fetch(`/api/agreements/${token}/sign`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ details, files, signature, signerName, agree }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok)
        throw new Error(data.error || "Signing failed, please try again");
      router.refresh();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Signing failed");
      setBusy(false);
    }
  }

  return (
    <form className={s.form} id="sign" onSubmit={submit} noValidate>
      <h2 className={s.formTitle}>Schedule A – your details</h2>
      <p className={s.note}>
        Fields marked * are required. Payment details are only used to pay the
        fee and are not shown on the agreement page.
      </p>
      <div className={s.grid}>
        {DETAIL_FIELDS.map((f) => (
          <label
            key={f.key}
            className={f.long ? `${s.field} ${s.wide}` : s.field}
          >
            <span className={s.fieldLabel}>
              {f.label}
              {f.required && " *"}
            </span>
            {f.long ? (
              <textarea
                rows={f.key === "bio" ? 4 : 2}
                maxLength={f.max}
                value={details[f.key]}
                onChange={(e) =>
                  setDetails((d) => ({ ...d, [f.key]: e.target.value }))
                }
              />
            ) : (
              <input
                type={
                  f.key === "email"
                    ? "email"
                    : f.key.endsWith("Url") || f.key === "wavLink"
                      ? "url"
                      : "text"
                }
                maxLength={f.max}
                value={details[f.key]}
                autoComplete={
                  f.key === "legalName"
                    ? "name"
                    : f.key === "email"
                      ? "email"
                      : f.key === "country"
                        ? "country-name"
                        : "off"
                }
                onChange={(e) =>
                  setDetails((d) => ({ ...d, [f.key]: e.target.value }))
                }
              />
            )}
            {f.hint && <span className={s.hint}>{f.hint}</span>}
          </label>
        ))}
      </div>

      <h2 className={s.formTitle}>Files</h2>
      <p className={s.note}>
        Mastered WAV (24-bit) and the extended / DJ version if you have one.
        WAV, AIFF, FLAC or ZIP, up to 3 GB each.
      </p>
      <label className={s.drop}>
        <input
          type="file"
          multiple
          accept=".wav,.wave,.aif,.aiff,.flac,.zip,audio/*"
          onChange={(e) => addFiles(e.target.files)}
        />
        <span>Choose files to upload</span>
      </label>
      {pending.length > 0 && (
        <ul className={s.files}>
          {pending.map((p) => (
            <li key={p.name}>
              <span>{p.name}</span>
              <span
                className={p.error ? s.err : p.progress >= 1 ? s.ok : undefined}
              >
                {p.error ||
                  (p.progress >= 1
                    ? "Uploaded"
                    : `${Math.round(p.progress * 100)} %`)}
              </span>
            </li>
          ))}
        </ul>
      )}

      <h2 className={s.formTitle}>Sign</h2>
      <p className={s.note}>
        Draw your signature with your finger or mouse, then type your full legal
        name.
      </p>
      <SignaturePad onChange={setSignature} />
      <label className={s.field}>
        <span className={s.fieldLabel}>Full name of the signatory *</span>
        <input
          type="text"
          value={signerName}
          maxLength={120}
          onChange={(e) => setSignerName(e.target.value)}
        />
      </label>
      <label className={s.check}>
        <input
          type="checkbox"
          checked={agree}
          onChange={(e) => setAgree(e.target.checked)}
        />
        <span>
          I have read the agreement above and I agree to it. I confirm the track
          is unreleased and not signed or promised anywhere else.
        </span>
      </label>

      {missing.length > 0 && (
        <p className={s.note}>Still missing: {missing.join(", ")}</p>
      )}
      {error && (
        <p className={s.err} role="alert">
          {error}
        </p>
      )}
      <button type="submit" className={s.submit} disabled={!ready}>
        {busy
          ? "Signing…"
          : uploading
            ? "Waiting for upload…"
            : "Sign the agreement"}
      </button>
    </form>
  );
}
