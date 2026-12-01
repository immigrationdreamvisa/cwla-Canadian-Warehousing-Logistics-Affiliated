import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  FileText,
  Image as ImageIcon,
  Loader2,
  Lock,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react';
import { OfferApiResponse, OfferFile, OfferRecord, OfferStatus } from '../types';

const API_BASE_URL = 'https://offer-letter-app-one.vercel.app/api/v1/public/offers';
const DEFAULT_COMPANY_ID = '6b0e5d5639b52e95573c6bac';

interface OfferVerificationProps {
  defaultCompanyId?: string;
  initialReference?: string;
}

type PreviewKind = 'pdf' | 'image' | 'unsupported';

function detectPreviewKind(file?: OfferFile): PreviewKind {
  if (!file?.url) return 'unsupported';

  const normalizedFormat = file.format?.trim().toLowerCase() ?? '';
  const cleanUrl = file.url.split('#')[0].split('?')[0].toLowerCase();

  if (normalizedFormat === 'pdf' || cleanUrl.endsWith('.pdf')) {
    return 'pdf';
  }

  if (
    ['png', 'jpg', 'jpeg', 'webp'].includes(normalizedFormat) ||
    /\.(png|jpe?g|webp)$/.test(cleanUrl)
  ) {
    return 'image';
  }

  return 'unsupported';
}

function buildPdfEmbedUrl(url: string): string {
  if (url.includes('#')) {
    return url;
  }
  return `${url}#toolbar=0&navpanes=0`;
}

function formatIssueDate(isoDate?: string): string {
  if (!isoDate) return '—';
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return isoDate;

  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(parsed);
}

function getStatusBadgeClasses(status: OfferStatus): string {
  const normalized = status.trim().toLowerCase();
  if (normalized === 'approved') {
    return 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800/70';
  }
  if (normalized === 'sent') {
    return 'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800/70';
  }
  if (normalized === 'draft') {
    return 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800/70';
  }
  return 'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700';
}

export const OfferVerification: React.FC<OfferVerificationProps> = ({
  defaultCompanyId = DEFAULT_COMPANY_ID,
  initialReference = '',
}) => {
  const [referenceInput, setReferenceInput] = useState<string>(
    initialReference.trim().toUpperCase()
  );
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [offerRecord, setOfferRecord] = useState<OfferRecord | null>(null);
  const [imageLoadError, setImageLoadError] = useState<boolean>(false);
  const [lastSearchedRef, setLastSearchedRef] = useState<string>('');

  const abortControllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  const verifyOffer = async (rawReference: string) => {
    const normalizedReference = rawReference.trim().toUpperCase();
    setReferenceInput(normalizedReference);
    setErrorMessage(null);
    setImageLoadError(false);

    if (!normalizedReference) {
      setOfferRecord(null);
      setErrorMessage('Please enter a valid Offer Letter Reference Number to verify.');
      return;
    }

    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    setIsLoading(true);
    setOfferRecord(null);
    setLastSearchedRef(normalizedReference);

    try {
      const params = new URLSearchParams({
        companyId: defaultCompanyId,
        reference: normalizedReference,
      });

      const response = await fetch(`${API_BASE_URL}?${params.toString()}`, {
        method: 'GET',
        headers: {
          Accept: 'application/json',
        },
        signal: controller.signal,
      });

      let payload: OfferApiResponse | null = null;
      try {
        payload = (await response.json()) as OfferApiResponse;
      } catch {
        payload = null;
      }

      if (!response.ok || !payload?.success || !payload.data) {
        const message =
          payload?.message?.trim() ||
          (response.status === 404
            ? 'Offer not found. Please verify the reference number and try again.'
            : 'Unable to verify this offer reference at the moment.');
        setErrorMessage(message);
        return;
      }

      setOfferRecord(payload.data);
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') {
        return;
      }
      setErrorMessage(
        'A network error occurred while contacting the verification registry. Please try again.'
      );
    } finally {
      if (abortControllerRef.current === controller) {
        setIsLoading(false);
      }
    }
  };

  useEffect(() => {
    const trimmed = initialReference.trim().toUpperCase();
    if (trimmed) {
      void verifyOffer(trimmed);
    }
    // Only auto-trigger when initialReference prop changes explicitly
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialReference]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    void verifyOffer(referenceInput);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const cleaned = e.target.value.toUpperCase().trim();
    setReferenceInput(cleaned);
    if (errorMessage) {
      setErrorMessage(null);
    }
  };

  const handleClear = () => {
    abortControllerRef.current?.abort();
    setReferenceInput('');
    setErrorMessage(null);
    setOfferRecord(null);
    setImageLoadError(false);
    setLastSearchedRef('');
    setIsLoading(false);
  };

  const previewKind = detectPreviewKind(offerRecord?.file);

  return (
    <section
      id="offer-verification"
      className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-slate-950 transition-colors"
    >
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Executive Header & Search Card */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white shadow-xl border border-indigo-900/50 p-6 sm:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-emerald-500/10 blur-3xl"
          />

          <div className="relative z-10 max-w-2xl mx-auto text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/15 border border-indigo-400/30 text-indigo-200 text-xs font-semibold tracking-wide uppercase">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Official Document Verification</span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
              Offer Letter Verification &amp; Document Lookup
            </h2>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Enter your official Offer Letter Reference Number to confirm authenticity and view your
              verified document securely online.
            </p>

            {/* Centered Search Form */}
            <form onSubmit={handleSubmit} className="pt-3" noValidate>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 p-2 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 shadow-lg focus-within:border-indigo-400/70 focus-within:ring-2 focus-within:ring-indigo-400/30 transition-all">
                <div className="relative flex-1 flex items-center">
                  <Search
                    aria-hidden="true"
                    className="w-5 h-5 text-indigo-300 absolute left-3.5 pointer-events-none"
                  />
                  <input
                    type="text"
                    value={referenceInput}
                    onChange={handleInputChange}
                    placeholder="Enter Reference (e.g., OFF-2026-CZY9LD)"
                    aria-label="Offer Letter Reference Number"
                    autoComplete="off"
                    spellCheck={false}
                    className="w-full bg-transparent pl-11 pr-9 py-3 text-sm sm:text-base font-mono font-semibold tracking-wider text-white placeholder:text-slate-400 placeholder:font-sans placeholder:font-normal placeholder:tracking-normal focus:outline-none uppercase"
                  />
                  {referenceInput && (
                    <button
                      type="button"
                      onClick={handleClear}
                      aria-label="Clear reference number"
                      className="absolute right-2.5 p-1 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-indigo-500 hover:bg-indigo-400 disabled:bg-indigo-500/60 text-white font-semibold text-sm sm:text-base shadow-md shadow-indigo-950/50 transition-all cursor-pointer disabled:cursor-not-allowed flex-shrink-0"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Verifying...</span>
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="w-4 h-4" />
                      <span>Verify Reference</span>
                    </>
                  )}
                </button>
              </div>
            </form>

            <p className="text-xs text-slate-400">
              Reference codes are automatically formatted to uppercase. View-only verification mode.
            </p>
          </div>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div
            role="status"
            aria-live="polite"
            className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm p-10 flex flex-col items-center justify-center text-center space-y-3"
          >
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950/70 border border-indigo-100 dark:border-indigo-900 flex items-center justify-center">
              <Loader2 className="w-6 h-6 text-indigo-600 dark:text-indigo-400 animate-spin" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Verifying Reference{' '}
                <span className="font-mono text-indigo-600 dark:text-indigo-400">
                  {lastSearchedRef}
                </span>
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Retrieving official record and preparing secure document preview...
              </p>
            </div>
          </div>
        )}

        {/* Error Alert Banner */}
        {!isLoading && errorMessage && (
          <div
            role="alert"
            className="rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/60 p-5 flex items-start gap-3.5 shadow-sm"
          >
            <div className="w-9 h-9 rounded-xl bg-rose-100 dark:bg-rose-900/60 flex items-center justify-center flex-shrink-0">
              <AlertCircle className="w-5 h-5 text-rose-600 dark:text-rose-400" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-bold text-rose-900 dark:text-rose-200">
                Verification Unsuccessful
              </h3>
              <p className="text-sm text-rose-700 dark:text-rose-300 mt-0.5">{errorMessage}</p>
            </div>
          </div>
        )}

        {/* Offer Letter Result Card */}
        {!isLoading && offerRecord && (
          <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg overflow-hidden">
            {/* Result Card Header */}
            <div className="p-6 sm:p-8 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-r from-slate-50 via-white to-indigo-50/40 dark:from-slate-900 dark:via-slate-900 dark:to-indigo-950/30">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-xs font-bold">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                      <span>Verified Official Record</span>
                    </span>

                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full border text-xs font-bold ${getStatusBadgeClasses(
                        offerRecord.status
                      )}`}
                    >
                      {offerRecord.status}
                    </span>
                  </div>

                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Offer Reference Number
                    </div>
                    <h3 className="text-xl sm:text-2xl font-extrabold font-mono tracking-tight text-slate-900 dark:text-white mt-0.5">
                      {offerRecord.reference}
                    </h3>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-sm">
                  <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-slate-100/80 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80">
                    <Calendar className="w-4 h-4 text-indigo-600 dark:text-indigo-400 flex-shrink-0" />
                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Issue Date
                      </div>
                      <div className="font-bold text-slate-900 dark:text-slate-100">
                        {formatIssueDate(offerRecord.createdAt)}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Embedded Document Preview (View-Only, No Download Option) */}
            <div className="p-6 sm:p-8 space-y-4 bg-white dark:bg-slate-900">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/70 border border-indigo-100 dark:border-indigo-900 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                    {previewKind === 'image' ? (
                      <ImageIcon className="w-4 h-4" />
                    ) : (
                      <FileText className="w-4 h-4" />
                    )}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                      Official Document Preview
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Protected view-only inspection
                    </p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300">
                  <Lock className="w-3.5 h-3.5 text-indigo-500" />
                  <span>View Only</span>
                </span>
              </div>

              {previewKind === 'pdf' && offerRecord.file?.url && (
                <div
                  onContextMenu={(e) => e.preventDefault()}
                  className="rounded-2xl bg-slate-100 dark:bg-slate-950 p-2 sm:p-3 border border-slate-200 dark:border-slate-800"
                >
                  <iframe
                    src={buildPdfEmbedUrl(offerRecord.file.url)}
                    title={`Offer Letter ${offerRecord.reference}`}
                    className="w-full h-[600px] rounded-xl border border-slate-200 dark:border-slate-700 bg-white"
                  />
                </div>
              )}

              {previewKind === 'image' && offerRecord.file?.url && !imageLoadError && (
                <div
                  onContextMenu={(e) => e.preventDefault()}
                  className="rounded-2xl bg-slate-100 dark:bg-slate-950 p-4 sm:p-6 border border-slate-200 dark:border-slate-800 flex items-center justify-center"
                >
                  <img
                    src={offerRecord.file.url}
                    alt={`Offer Document ${offerRecord.reference}`}
                    draggable={false}
                    onError={() => setImageLoadError(true)}
                    className="max-h-[600px] object-contain mx-auto rounded-xl shadow select-none"
                  />
                </div>
              )}

              {(previewKind === 'unsupported' || imageLoadError) && (
                <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 p-8 text-center space-y-2">
                  <FileText className="w-8 h-8 text-slate-400 mx-auto" />
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                    {imageLoadError
                      ? 'Unable to render the offer document image preview.'
                      : 'Inline preview is not available for this document format.'}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    The offer record above remains verified against the official registry.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
