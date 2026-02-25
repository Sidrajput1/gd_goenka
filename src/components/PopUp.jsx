import axios from 'axios';
import React, { useCallback, useEffect, useState } from 'react'

function PopUp() {
    const [latest,setLatest] = useState(null);
    const [open,setOpen] = useState(false);

    const close = useCallback(() => setOpen(false), []);

     useEffect(() => {
    let isMounted = true;

    (async () => {
      try {
        // Fetch popups
        const res = await axios.get("https://gdgoenkabettiah.com/gdapi/get_pop.php", {
          withCredentials: true,
        });
        if (res.data?.success && Array.isArray(res.data.photos) && res.data.photos.length > 0) {
          // Pick latest by uploaded_at
          const latestItem = [...res.data.photos].sort(
            (a, b) => new Date(b.uploaded_at) - new Date(a.uploaded_at)
          )[0];

          if (isMounted) {
            setLatest(latestItem);
            setOpen(true);
          }
        }
      } catch (e) {
        // silent fail; you can console.error if you want
      }
    })();

    return () => {
      isMounted = false;
    };
  }, []);

   useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  // Prevent body scroll when open
  useEffect(() => {
    if (!open) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = original;
    };
  }, [open]);

  if (!open || !latest) return null;
  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center"
      aria-modal="true"
      role="dialog"
      aria-labelledby="popup-title"
      aria-describedby="popup-desc"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={close}
      />

      {/* Modal */}
      <div className="relative z-[101] mx-4 w-full  max-w-2xl overflow-hidden rounded-2xl bg-white/50 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b px-5 py-4">
          <h3 id="popup-title" className="text-lg font-semibold font-primary text-orange-600">
            {latest.title || ""}
          </h3>
          <button
            onClick={close}
            aria-label="Close popup"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-gray-500 hover:bg-gray-100 hover:text-gray-700 transition"
          >
            ×
          </button>
        </div>

        {/* Image */}
        {latest.image_url && (
          <div className="relative">
            <img
             // src={latest.image_url}
              src={`https://gdgoenkabettiah.com/gdapi/${latest.image_url.replace(
                    "./",
                    ""
                  )}`}
              alt={latest.title || "Popup"}
              className="h-full w-full object-contain"
              loading="eager"
            />
          </div>
        )}

        {/* Body */}
        <div className="space-y-3 px-5 py-4">
          {latest.description && (
            <p id="popup-desc" className="text-sm text-gray-700 leading-relaxed">
              {latest.description}
            </p>
          )}
          {/* <p className="text-xs text-gray-400">
            Posted on {new Date(latest.uploaded_at).toLocaleString()}
          </p> */}
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 border-t bg-transparent px-5 py-3">
          <button
            onClick={close}
            className="px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}

export default PopUp