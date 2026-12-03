import React, { useState, useRef, useLayoutEffect, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { calculatePopupPosition } from '../utils/popupPosition';
import { speakDutch as speakDutchAudio } from '../utils/speech';

const INITIAL_MATCH_LIMIT = 5;

const extractTargetRect = (anchorRect) => {
  if (!anchorRect) return null;
  if (anchorRect.targetRect) return anchorRect.targetRect;
  if (anchorRect.left != null && anchorRect.top != null) {
    return {
      left: anchorRect.left,
      right: anchorRect.right ?? anchorRect.left + (anchorRect.width || 0),
      top: anchorRect.top,
      bottom: anchorRect.bottom ?? anchorRect.top + (anchorRect.height || 0),
      width: anchorRect.width ?? 0,
      height: anchorRect.height ?? 0,
    };
  }
  return null;
};

export default function WordLookupPopup({
  words,
  anchorRect,
  popupPos,
  onUpdatePos,
  onClose,
  onSpeak,
  onToggleKnown,
  isWordKnown,
  wordStatuses,
  clickedWordRaw,
  rawWordStatus,
  onRawWordToggle,
  accentColor = 'brand',
  lang,
  isTr,
  maxInitialItems = INITIAL_MATCH_LIMIT,
  zIndexClass = 'z-50',
}) {
  const effectiveIsTr = isTr !== undefined ? Boolean(isTr) : lang === 'tr';
  const popupRef = useRef(null);
  const prevWordsRef = useRef(words);
  const [showAllMatches, setShowAllMatches] = useState(false);

  const computePosition = useCallback(
    (measuredHeight, measuredWidth) => {
      const targetRect = extractTargetRect(anchorRect);
      return calculatePopupPosition({
        clickX: anchorRect?.clickX,
        clickY: anchorRect?.clickY,
        targetRect,
        preferredWidth: 300,
        estimatedHeight: 220,
        actualHeight: measuredHeight > 0 ? measuredHeight : undefined,
        actualWidth: measuredWidth > 0 ? measuredWidth : undefined,
      });
    },
    [anchorRect]
  );

  const [internalPos, setInternalPos] = useState(() => popupPos || computePosition());

  useLayoutEffect(() => {
    if (prevWordsRef.current !== words) {
      prevWordsRef.current = words;
      if (showAllMatches) {
        setShowAllMatches(false);
        return;
      }
    }

    if (!words || words.length === 0 || !popupRef.current) return;

    const measuredHeight = popupRef.current.offsetHeight;
    const measuredWidth = popupRef.current.offsetWidth;
    const refined = computePosition(measuredHeight, measuredWidth);

    setInternalPos((prev) => {
      if (
        prev &&
        prev.x === refined.x &&
        prev.y === refined.y &&
        prev.width === refined.width &&
        prev.maxHeight === refined.maxHeight &&
        prev.placement === refined.placement
      ) {
        return prev;
      }
      return refined;
    });

    if (typeof onUpdatePos === 'function') {
      if (
        !popupPos ||
        popupPos.x !== refined.x ||
        popupPos.y !== refined.y ||
        popupPos.width !== refined.width ||
        popupPos.maxHeight !== refined.maxHeight ||
        popupPos.placement !== refined.placement
      ) {
        onUpdatePos(refined);
      }
    }
    // Intentionally exclude popupPos/onUpdatePos to avoid update loops after measurement
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [words, showAllMatches, anchorRect, computePosition]);

  useEffect(() => {
    if (!words || words.length === 0) return undefined;
    const handleResize = () => {
      if (!popupRef.current) return;
      const refined = computePosition(popupRef.current.offsetHeight, popupRef.current.offsetWidth);
      setInternalPos(refined);
      if (typeof onUpdatePos === 'function') {
        onUpdatePos(refined);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [words, computePosition, onUpdatePos]);

  if (!words || words.length === 0 || typeof document === 'undefined') {
    return null;
  }

  const activePos = popupPos || internalPos || { x: 12, y: 65, width: 300, maxHeight: 380 };
  const visibleWords = showAllMatches ? words : words.slice(0, maxInitialItems);
  const hiddenCount = Math.max(0, words.length - visibleWords.length);

  const isIndigo = accentColor === 'indigo';
  const headingColorClass = isIndigo ? 'text-indigo-400' : 'text-brand-400';
  const speakHoverClass = isIndigo ? 'hover:text-indigo-300' : 'hover:text-brand-300';
  const penColorClass = isIndigo ? 'text-indigo-400' : 'text-brand-400';

  const resolvedRawStatus =
    rawWordStatus !== undefined
      ? rawWordStatus
      : clickedWordRaw && wordStatuses
        ? wordStatuses[String(clickedWordRaw).toLowerCase()]
        : undefined;

  let trackColor = 'bg-slate-700/80';
  let thumbColor = 'bg-slate-400';
  let translateClass = 'translate-x-[18px]';
  if (resolvedRawStatus === 'unknown') {
    trackColor = 'bg-rose-900/60';
    thumbColor = 'bg-rose-500';
    translateClass = 'translate-x-[2px]';
  } else if (resolvedRawStatus === 'known') {
    trackColor = 'bg-emerald-900/60';
    thumbColor = 'bg-emerald-500';
    translateClass = 'translate-x-[34px]';
  }

  const resolveWordStatus = (wordObj) => {
    if (typeof isWordKnown === 'function') {
      const res = isWordKnown(wordObj);
      if (res === 'known' || res === 'unknown') return res;
      if (res === true) return 'known';
      if (res === false) return 'unknown';
      return null;
    }
    if (wordStatuses && typeof wordObj?.nl === 'string') {
      return wordStatuses[wordObj.nl.toLowerCase()] || null;
    }
    return null;
  };

  const handleSpeakClick = (nlWord, e) => {
    e.stopPropagation();
    if (typeof onSpeak === 'function') {
      onSpeak(nlWord, e);
    } else {
      speakDutchAudio(nlWord);
    }
  };

  const firstWordNl = typeof words[0]?.nl === 'string' ? words[0].nl : '';
  const headerWordLabel = typeof clickedWordRaw === 'string' && clickedWordRaw ? clickedWordRaw : firstWordNl;

  const backdropZIndexClass = (() => {
    const bracketMatch = /^z-\[(\d+)\]$/.exec(zIndexClass);
    if (bracketMatch) {
      return `z-[${Math.max(0, Number(bracketMatch[1]) - 1)}]`;
    }
    const scaleMatch = /^z-(\d+)$/.exec(zIndexClass);
    if (scaleMatch) {
      const val = Number(scaleMatch[1]);
      if (val >= 10 && val <= 50 && val % 10 === 0) {
        return `z-${val - 10}`;
      }
      return `z-[${Math.max(0, val - 1)}]`;
    }
    return 'z-40';
  })();

  return createPortal(
    <>
      <div
        className={`fixed inset-0 ${backdropZIndexClass}`}
        onClick={(e) => {
          e.stopPropagation();
          if (typeof onClose === 'function') onClose();
        }}
      />
      <div
        ref={popupRef}
        data-word-lookup-popup="true"
        className={`fixed bg-slate-800 border border-slate-600 p-3 sm:p-4 rounded-2xl shadow-2xl ${zIndexClass} w-[290px] sm:w-[300px] max-w-[calc(100vw-24px)] box-border overflow-y-auto scrollbar-thin scrollbar-thumb-slate-600 animate-fadeIn`}
        style={{
          left: `${activePos.x}px`,
          top: `${activePos.y}px`,
          maxHeight: `${activePos.maxHeight || 380}px`,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar: Raw clicked word + quick status toggle or close button */}
        <div className="mb-3 pb-3 border-b border-slate-700/80 flex justify-between items-center gap-3">
          <div className="flex flex-col truncate min-w-0 flex-1">
            <span className="text-[13px] font-bold text-slate-200 truncate">
              <i className={`fa-solid fa-pen-nib ${penColorClass} mr-1.5`}></i>
              {headerWordLabel}
            </span>
            {typeof onRawWordToggle === 'function' && (
              <span className="text-[10px] text-slate-400 leading-tight mt-0.5">
                {effectiveIsTr ? 'Sadece İşaretle' : 'Mark Only'}
              </span>
            )}
          </div>

          {typeof onRawWordToggle === 'function' ? (
            <div className={`relative w-14 h-6 rounded-full transition-colors duration-300 flex-shrink-0 ${trackColor}`}>
              <div
                className="absolute left-0 w-1/2 h-full z-10 cursor-pointer rounded-l-full"
                onClick={(e) => onRawWordToggle('left', e)}
              ></div>
              <div
                className="absolute right-0 w-1/2 h-full z-10 cursor-pointer rounded-r-full"
                onClick={(e) => onRawWordToggle('right', e)}
              ></div>
              <div
                className={`absolute top-[2px] w-5 h-5 rounded-full shadow-md transition-transform duration-300 ease-in-out ${thumbColor} ${translateClass}`}
              ></div>
            </div>
          ) : (
            typeof onClose === 'function' && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onClose();
                }}
                className="text-slate-400 hover:text-slate-200 p-1 rounded-md hover:bg-slate-700/60 transition-colors cursor-pointer flex-shrink-0"
                title={effectiveIsTr ? 'Kapat' : 'Close'}
                aria-label={effectiveIsTr ? 'Kapat' : 'Close'}
              >
                <i className="fa-solid fa-xmark text-xs"></i>
              </button>
            )
          )}
        </div>

        {/* Matched dictionary entries */}
        <div className="space-y-3">
          {visibleWords.map((wordObj, idx) => {
            if (!wordObj || typeof wordObj !== 'object') return null;
            const nlText = typeof wordObj.nl === 'string' ? wordObj.nl : '';
            const trText = typeof wordObj.tr === 'string' ? wordObj.tr : '';
            const enText = typeof wordObj.en === 'string' ? wordObj.en : '';
            const exampleText = typeof wordObj.example === 'string' ? wordObj.example : '';
            const currentStatus = resolveWordStatus(wordObj);
            return (
              <div key={`${nlText}-${idx}`} className="border-b border-slate-700 last:border-0 pb-3 last:pb-0">
                <div className="flex justify-between items-center mb-1 gap-2">
                  <h3 className={`font-bold ${headingColorClass} text-[15px] leading-tight truncate flex-1`}>
                    {nlText}
                  </h3>
                  <button
                    type="button"
                    onClick={(e) => handleSpeakClick(nlText, e)}
                    className={`text-slate-400 ${speakHoverClass} p-1 flex-shrink-0 cursor-pointer`}
                    title={effectiveIsTr ? 'Dinle' : 'Listen'}
                    aria-label={effectiveIsTr ? `${nlText} dinle` : `Listen to ${nlText}`}
                  >
                    <i className="fa-solid fa-volume-high text-xs"></i>
                  </button>
                </div>

                <div className="leading-snug mb-1.5 flex flex-col gap-0.5">
                  {effectiveIsTr ? (
                    <>
                      {trText && (
                        <div>
                          <span className="text-[10px] font-bold text-slate-400 mr-1 tracking-wider">TR</span>
                          <span className="text-[14px] font-bold text-slate-100">{trText}</span>
                        </div>
                      )}
                      {enText && (
                        <div>
                          <span className="text-[10px] font-bold text-slate-500 mr-1 tracking-wider">GB</span>
                          <span className="text-[13px] font-normal text-slate-400">{enText}</span>
                        </div>
                      )}
                    </>
                  ) : (
                    <>
                      {enText && (
                        <div>
                          <span className="text-[10px] font-bold text-slate-400 mr-1 tracking-wider">GB</span>
                          <span className="text-[14px] font-bold text-slate-100">{enText}</span>
                        </div>
                      )}
                      {trText && (
                        <div>
                          <span className="text-[10px] font-bold text-slate-500 mr-1 tracking-wider">TR</span>
                          <span className="text-[13px] font-normal text-slate-400">{trText}</span>
                        </div>
                      )}
                    </>
                  )}
                </div>

                {exampleText && (
                  <p className="text-[11px] text-slate-400 italic mb-2 leading-snug">"{exampleText}"</p>
                )}

                {typeof onToggleKnown === 'function' && (
                  <div className="flex gap-2 mt-1.5">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleKnown(wordObj, true);
                      }}
                      className={`flex-1 py-1.5 rounded-md text-xs transition-all border cursor-pointer ${
                        currentStatus === 'known'
                          ? 'bg-emerald-600 border-emerald-500 text-white shadow-inner scale-[0.98]'
                          : 'bg-slate-700/50 border-slate-600 hover:bg-emerald-900/40 hover:border-emerald-700/50 text-slate-300'
                      }`}
                      title={effectiveIsTr ? 'Biliyorum' : 'I know'}
                    >
                      <i className="fa-solid fa-check"></i>
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleKnown(wordObj, false);
                      }}
                      className={`flex-1 py-1.5 rounded-md text-xs transition-all border cursor-pointer ${
                        currentStatus === 'unknown'
                          ? 'bg-rose-600 border-rose-500 text-white shadow-inner scale-[0.98]'
                          : 'bg-slate-700/50 border-slate-600 hover:bg-rose-900/40 hover:border-rose-700/50 text-slate-300'
                      }`}
                      title={effectiveIsTr ? 'Bilmiyorum' : "I don't know"}
                    >
                      <i className="fa-solid fa-xmark"></i>
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Show more / Show less expander when matches exceed initial cap */}
        {words.length > maxInitialItems && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setShowAllMatches((prev) => !prev);
            }}
            className="w-full mt-3 py-1.5 px-3 rounded-lg text-xs font-semibold bg-slate-700/60 hover:bg-slate-700 text-slate-200 border border-slate-600/80 transition-colors cursor-pointer flex items-center justify-center gap-1.5"
          >
            {showAllMatches ? (
              <>
                <i className="fa-solid fa-chevron-up text-[10px]"></i>
                <span>{effectiveIsTr ? 'Daha az göster' : 'Show less'}</span>
              </>
            ) : (
              <>
                <i className="fa-solid fa-chevron-down text-[10px]"></i>
                <span>{effectiveIsTr ? `Daha fazla göster (+${hiddenCount})` : `Show more (+${hiddenCount})`}</span>
              </>
            )}
          </button>
        )}
      </div>
    </>,
    document.body
  );
}
