import { useState, useEffect, useMemo } from 'react';
import QRCode from 'qrcode';
import {
  CopyButton,
  DownloadButton,
  ResetButton,
  ValidationMessage,
  downloadTextFile,
  inputClassName,
  labelClassName,
} from '../../components/ToolActions';

type ContentMode = 'text' | 'wifi' | 'email' | 'phone';
type ErrorLevel = 'L' | 'M' | 'Q' | 'H';

function escapeWifi(val: string): string {
  return val.replace(/([\\;,:"])/g, '\\$1');
}

export function QrCodeGenerator() {
  const [mode, setMode] = useState<ContentMode>('text');
  const [textValue, setTextValue] = useState('https://smartkitw.netlify.app');
  const [wifiSsid, setWifiSsid] = useState('');
  const [wifiPassword, setWifiPassword] = useState('');
  const [wifiEncryption, setWifiEncryption] = useState<'WPA' | 'WEP' | 'nopass'>('WPA');
  const [emailTo, setEmailTo] = useState('');
  const [emailSubject, setEmailSubject] = useState('');
  const [phoneNum, setPhoneNum] = useState('');

  const [size, setSize] = useState(320);
  const [errorLevel, setErrorLevel] = useState<ErrorLevel>('M');
  const [darkColor, setDarkColor] = useState('#050814');
  const [lightColor, setLightColor] = useState('#FFFFFF');

  const [pngUrl, setPngUrl] = useState('');
  const [svgMarkup, setSvgMarkup] = useState('');
  const [error, setError] = useState<string | null>(null);

  const payload = useMemo(() => {
    if (mode === 'text') return textValue.trim();
    if (mode === 'wifi') {
      if (!wifiSsid.trim()) return '';
      return `WIFI:T:${wifiEncryption};S:${escapeWifi(wifiSsid.trim())};P:${escapeWifi(
        wifiPassword
      )};;`;
    }
    if (mode === 'email') {
      if (!emailTo.trim()) return '';
      const subjectParam = emailSubject.trim()
        ? `?subject=${encodeURIComponent(emailSubject.trim())}`
        : '';
      return `mailto:${emailTo.trim()}${subjectParam}`;
    }
    if (!phoneNum.trim()) return '';
    return `tel:${phoneNum.trim().replace(/\s+/g, '')}`;
  }, [mode, textValue, wifiSsid, wifiPassword, wifiEncryption, emailTo, emailSubject, phoneNum]);

  useEffect(() => {
    let cancelled = false;
    if (!payload) {
      setPngUrl('');
      setSvgMarkup('');
      setError(null);
      return;
    }

    async function renderQr() {
      try {
        const opts = {
          width: size,
          margin: 2,
          errorCorrectionLevel: errorLevel,
          color: {
            dark: darkColor,
            light: lightColor,
          },
        };
        const [dataUrl, svg] = await Promise.all([
          QRCode.toDataURL(payload, opts),
          QRCode.toString(payload, { ...opts, type: 'svg' }),
        ]);
        if (!cancelled) {
          setPngUrl(dataUrl);
          setSvgMarkup(svg);
          setError(null);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Unable to generate QR code for this input.');
          setPngUrl('');
          setSvgMarkup('');
        }
      }
    }

    renderQr();
    return () => {
      cancelled = true;
    };
  }, [payload, size, errorLevel, darkColor, lightColor]);

  function handleDownloadPng() {
    if (!pngUrl) return;
    const link = document.createElement('a');
    link.href = pngUrl;
    link.download = 'smartkit-qrcode.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  function handleDownloadSvg() {
    if (!svgMarkup) return;
    downloadTextFile('smartkit-qrcode.svg', svgMarkup, 'image/svg+xml;charset=utf-8');
  }

  function handleReset() {
    setMode('text');
    setTextValue('');
    setWifiSsid('');
    setWifiPassword('');
    setWifiEncryption('WPA');
    setEmailTo('');
    setEmailSubject('');
    setPhoneNum('');
    setSize(320);
    setErrorLevel('M');
    setDarkColor('#050814');
    setLightColor('#FFFFFF');
    setPngUrl('');
    setSvgMarkup('');
    setError(null);
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-7 space-y-6">
        <div
          role="tablist"
          aria-label="QR content type"
          className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-[#070c1b] border border-slate-800/90 w-fit"
        >
          {(
            [
              { id: 'text', label: 'URL / Text' },
              { id: 'wifi', label: 'Wi-Fi' },
              { id: 'email', label: 'Email' },
              { id: 'phone', label: 'Phone' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={mode === tab.id}
              onClick={() => setMode(tab.id)}
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                mode === tab.id ? 'bg-blue-600 text-white' : 'text-slate-300 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {mode === 'text' && (
          <div>
            <label htmlFor="qr-text" className={labelClassName}>
              Website URL or plain text
            </label>
            <textarea
              id="qr-text"
              rows={3}
              value={textValue}
              onChange={(e) => setTextValue(e.target.value)}
              placeholder="https://example.com or any text message..."
              className="w-full rounded-xl bg-[#070c1b] border border-slate-700/80 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none resize-y"
            />
          </div>
        )}

        {mode === 'wifi' && (
          <div className="space-y-4">
            <div>
              <label htmlFor="qr-ssid" className={labelClassName}>
                Network name (SSID)
              </label>
              <input
                id="qr-ssid"
                type="text"
                value={wifiSsid}
                onChange={(e) => setWifiSsid(e.target.value)}
                placeholder="Home Wi-Fi"
                className={inputClassName}
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="qr-pass" className={labelClassName}>
                  Password
                </label>
                <input
                  id="qr-pass"
                  type="text"
                  value={wifiPassword}
                  onChange={(e) => setWifiPassword(e.target.value)}
                  disabled={wifiEncryption === 'nopass'}
                  placeholder="Network password"
                  className={inputClassName}
                />
              </div>
              <div>
                <label htmlFor="qr-enc" className={labelClassName}>
                  Security type
                </label>
                <select
                  id="qr-enc"
                  value={wifiEncryption}
                  onChange={(e) => setWifiEncryption(e.target.value as 'WPA' | 'WEP' | 'nopass')}
                  className={inputClassName}
                >
                  <option value="WPA">WPA / WPA2 / WPA3</option>
                  <option value="WEP">WEP</option>
                  <option value="nopass">None (Open)</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {mode === 'email' && (
          <div className="space-y-4">
            <div>
              <label htmlFor="qr-email" className={labelClassName}>
                Recipient email
              </label>
              <input
                id="qr-email"
                type="email"
                value={emailTo}
                onChange={(e) => setEmailTo(e.target.value)}
                placeholder="hello@example.com"
                className={inputClassName}
              />
            </div>
            <div>
              <label htmlFor="qr-subject" className={labelClassName}>
                Subject <span className="text-slate-500 font-normal">Optional</span>
              </label>
              <input
                id="qr-subject"
                type="text"
                value={emailSubject}
                onChange={(e) => setEmailSubject(e.target.value)}
                placeholder="Inquiry from QR code"
                className={inputClassName}
              />
            </div>
          </div>
        )}

        {mode === 'phone' && (
          <div>
            <label htmlFor="qr-phone" className={labelClassName}>
              Phone number (with country code)
            </label>
            <input
              id="qr-phone"
              type="tel"
              value={phoneNum}
              onChange={(e) => setPhoneNum(e.target.value)}
              placeholder="+1 555 010 9988"
              className={inputClassName}
            />
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
          <div>
            <div className="flex items-center justify-between mb-2">
              <label htmlFor="qr-size" className="text-sm font-medium text-slate-200">
                Export size
              </label>
              <span className="text-xs font-mono text-blue-400 tabular-nums">{size} × {size}px</span>
            </div>
            <input
              id="qr-size"
              type="range"
              min="180"
              max="800"
              step="20"
              value={size}
              onChange={(e) => setSize(Number(e.target.value))}
              className="w-full accent-blue-500 cursor-pointer"
            />
          </div>

          <div>
            <label htmlFor="qr-ecl" className={labelClassName}>
              Error correction
            </label>
            <select
              id="qr-ecl"
              value={errorLevel}
              onChange={(e) => setErrorLevel(e.target.value as ErrorLevel)}
              className={inputClassName}
            >
              <option value="L">Low (7% recovery)</option>
              <option value="M">Medium (15% recovery)</option>
              <option value="Q">Quartile (25% recovery)</option>
              <option value="H">High (30% recovery)</option>
            </select>
          </div>

          <div>
            <label htmlFor="qr-dark" className={labelClassName}>
              Foreground color
            </label>
            <div className="flex items-center gap-3 rounded-xl bg-[#070c1b] border border-slate-700/80 px-3 h-11">
              <input
                id="qr-dark"
                type="color"
                value={darkColor}
                onChange={(e) => setDarkColor(e.target.value)}
                className="w-7 h-7 rounded cursor-pointer bg-transparent border-0"
              />
              <span className="font-mono text-xs text-slate-300 uppercase">{darkColor}</span>
            </div>
          </div>

          <div>
            <label htmlFor="qr-light" className={labelClassName}>
              Background color
            </label>
            <div className="flex items-center gap-3 rounded-xl bg-[#070c1b] border border-slate-700/80 px-3 h-11">
              <input
                id="qr-light"
                type="color"
                value={lightColor}
                onChange={(e) => setLightColor(e.target.value)}
                className="w-7 h-7 rounded cursor-pointer bg-transparent border-0"
              />
              <span className="font-mono text-xs text-slate-300 uppercase">{lightColor}</span>
            </div>
          </div>
        </div>

        <ValidationMessage message={error} />

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <DownloadButton label="Download PNG" onClick={handleDownloadPng} disabled={!pngUrl} />
          <DownloadButton label="Download SVG" onClick={handleDownloadSvg} disabled={!svgMarkup} />
          <CopyButton text={payload} label="Copy Payload" disabled={!payload} />
          <ResetButton onClick={handleReset} />
        </div>
      </div>

      <div className="lg:col-span-5 flex flex-col items-center">
        <div className="w-full rounded-2xl bg-[#070c1b] border border-slate-800/90 p-6 flex flex-col items-center justify-center min-h-[300px]">
          {pngUrl ? (
            <>
              <div className="rounded-xl p-3 bg-white shadow-xl shadow-black/40">
                <img
                  src={pngUrl}
                  alt="Generated QR Code"
                  className="w-56 h-56 sm:w-64 sm:h-64 object-contain"
                />
              </div>
              <p className="mt-4 text-xs text-slate-400 text-center">
                Test scan with your phone camera before printing.
              </p>
            </>
          ) : (
            <p className="text-sm text-slate-500 text-center px-4">
              Enter content on the left to preview your QR code instantly.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
