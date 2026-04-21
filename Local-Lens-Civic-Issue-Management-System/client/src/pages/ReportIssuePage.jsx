import { useEffect, useMemo, useState } from "react";
import api from "../api/api";
import IssueMap from "../components/IssueMap";

const steps = [
  { id: 1, label: "Upload", title: "Add a photo" },
  { id: 2, label: "Details", title: "Describe the issue" },
  { id: 3, label: "Submit", title: "Review and send" }
];

function buildAddressText(address = {}) {
  return [
    address.suburb,
    address.neighbourhood,
    address.city || address.town || address.village,
    address.state
  ]
    .filter(Boolean)
    .join(", ");
}

function PhotoIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
      <path d="M4 7.5A2.5 2.5 0 0 1 6.5 5h11A2.5 2.5 0 0 1 20 7.5v9A2.5 2.5 0 0 1 17.5 19h-11A2.5 2.5 0 0 1 4 16.5v-9Z" stroke="currentColor" strokeWidth="1.8" />
      <path d="m8 15 2.2-2.2a1 1 0 0 1 1.4 0L14 15l1.2-1.2a1 1 0 0 1 1.4 0L18 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="9" cy="9.5" r="1.2" fill="currentColor" />
    </svg>
  );
}

function TitleIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
      <path d="M5 7h14M8 7v10m8-10v10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function DescriptionIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
      <path d="M7 7h10M7 12h10M7 17h6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
      <path d="M12 20s6-4.35 6-10a6 6 0 1 0-12 0c0 5.65 6 10 6 10Z" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="10" r="2.3" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

function PincodeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
      <rect x="5" y="6" width="14" height="12" rx="3" stroke="currentColor" strokeWidth="1.8" />
      <path d="M9 10h.01M12 10h.01M15 10h.01M9 14h.01M12 14h.01M15 14h.01" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

function ImageUploadCard({ imagePreview, onFileSelect, onRemove, isDragging, onDragStateChange }) {
  const handleDrop = (event) => {
    event.preventDefault();
    onDragStateChange(false);
    const file = event.dataTransfer.files?.[0];
    if (file) {
      onFileSelect(file);
    }
  };

  return (
    <div
      onDragOver={(event) => {
        event.preventDefault();
        onDragStateChange(true);
      }}
      onDragLeave={() => onDragStateChange(false)}
      onDrop={handleDrop}
      className={`rounded-[28px] border-2 border-dashed p-5 transition duration-300 ${
        isDragging
          ? "border-civic-400 bg-civic-50 shadow-lg shadow-civic-500/10"
          : "border-slate-200 bg-slate-50/80 hover:border-civic-300 hover:bg-civic-50/60"
      }`}
    >
      <div className="flex flex-col items-center justify-center gap-4 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-civic-600 shadow-sm">
          <PhotoIcon />
        </div>
        <div className="space-y-2">
          <h2 className="text-xl font-bold tracking-tight text-slate-950">
            Drop a photo here or choose one from your device
          </h2>
          <p className="max-w-xl text-sm leading-6 text-slate-600">
            A clear photo helps the civic team understand the issue faster. This step is optional, but strongly recommended.
          </p>
        </div>
        <label className="primary-button cursor-pointer">
          Choose image
          <input type="file" accept="image/*" className="hidden" onChange={(event) => onFileSelect(event.target.files?.[0])} />
        </label>

        {imagePreview ? (
          <div className="w-full max-w-2xl overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm">
            <img src={imagePreview} alt="Issue preview" className="h-72 w-full object-cover" />
            <div className="flex items-center justify-between gap-4 px-5 py-4">
              <p className="text-sm font-medium text-slate-700">Preview ready for submission</p>
              <button type="button" onClick={onRemove} className="secondary-button px-4 py-2">
                Remove image
              </button>
            </div>
          </div>
        ) : (
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-slate-400">
            Supported: JPG, PNG, WEBP
          </p>
        )}
      </div>
    </div>
  );
}

function IconField({ label, icon, children, helperText }) {
  return (
    <label className="block space-y-2">
      <span className="text-sm font-semibold text-slate-700">{label}</span>
      <div className="relative">
        <span className="pointer-events-none absolute left-4 top-3.5 text-slate-400">{icon}</span>
        {children}
      </div>
      {helperText && <p className="text-xs leading-5 text-slate-500">{helperText}</p>}
    </label>
  );
}

function ReportIssuePage() {
  const [step, setStep] = useState(1);
  const [isDragging, setIsDragging] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    address: "",
    pincode: "",
    latitude: "",
    longitude: "",
    image: null
  });
  const [message, setMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isLocating, setIsLocating] = useState(false);
  const [isResolvingPincode, setIsResolvingPincode] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [imagePreview, setImagePreview] = useState("");

  useEffect(() => {
    if (!formData.image) {
      setImagePreview("");
      return;
    }

    const previewUrl = URL.createObjectURL(formData.image);
    setImagePreview(previewUrl);

    return () => {
      URL.revokeObjectURL(previewUrl);
    };
  }, [formData.image]);

  const selectedPosition =
    formData.latitude && formData.longitude
      ? {
          latitude: Number(formData.latitude),
          longitude: Number(formData.longitude)
        }
      : null;

  const canGoToNextStep = useMemo(() => {
    if (step === 1) {
      return true;
    }

    if (step === 2) {
      return (
        Boolean(formData.title.trim()) &&
        Boolean(formData.description.trim()) &&
        Boolean(formData.address.trim()) &&
        /^\d{6}$/.test(formData.pincode.trim()) &&
        Boolean(formData.latitude) &&
        Boolean(formData.longitude)
      );
    }

    return true;
  }, [formData, step]);

  const handleChange = (event) => {
    const { name, value, files } = event.target;
    setFormData((current) => ({
      ...current,
      [name]: files ? files[0] : value
    }));
  };

  const handleFileSelect = (file) => {
    if (!file) {
      return;
    }

    setFormData((current) => ({
      ...current,
      image: file
    }));
  };

  const removeImage = () => {
    setFormData((current) => ({
      ...current,
      image: null
    }));
  };

  const applyResolvedLocation = ({ latitude, longitude, addressText, pincode }) => {
    setFormData((current) => ({
      ...current,
      latitude: String(latitude),
      longitude: String(longitude),
      address: addressText || current.address,
      pincode: pincode || current.pincode
    }));
  };

  const reverseGeocode = async (latitude, longitude) => {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}&addressdetails=1`
    );

    if (!response.ok) {
      throw new Error("Could not fetch address from your current location");
    }

    const data = await response.json();
    const addressText = buildAddressText(data.address) || data.display_name || "";

    return {
      addressText,
      pincode: data.address?.postcode || ""
    };
  };

  const lookupPincode = async () => {
    const trimmedPincode = formData.pincode.trim();

    if (!/^\d{6}$/.test(trimmedPincode)) {
      setErrorMessage("Enter a valid 6-digit pincode first.");
      return;
    }

    setIsResolvingPincode(true);
    setErrorMessage("");

    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=jsonv2&countrycodes=in&postalcode=${trimmedPincode}&addressdetails=1&limit=1`
      );

      if (!response.ok) {
        throw new Error("Could not fetch area details from that pincode");
      }

      const results = await response.json();
      const firstResult = results[0];

      if (!firstResult) {
        throw new Error("No area was found for that pincode");
      }

      const addressText =
        buildAddressText(firstResult.address) || firstResult.display_name || formData.address;

      applyResolvedLocation({
        latitude: Number(firstResult.lat),
        longitude: Number(firstResult.lon),
        addressText,
        pincode: firstResult.address?.postcode || trimmedPincode
      });
    } catch (error) {
      setErrorMessage(error.message || "Could not resolve pincode details.");
    } finally {
      setIsResolvingPincode(false);
    }
  };

  const handleLocationSelect = ({ latitude, longitude }) => {
    setFormData((current) => ({
      ...current,
      latitude: String(latitude),
      longitude: String(longitude)
    }));
    setErrorMessage("");
  };

  const useCurrentLocation = () => {
    if (!navigator.geolocation) {
      setErrorMessage("Geolocation is not supported in this browser.");
      return;
    }

    setIsLocating(true);
    setErrorMessage("");

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const latitude = Number(position.coords.latitude.toFixed(6));
        const longitude = Number(position.coords.longitude.toFixed(6));

        try {
          const resolved = await reverseGeocode(latitude, longitude);

          applyResolvedLocation({
            latitude,
            longitude,
            addressText: resolved.addressText,
            pincode: resolved.pincode
          });
        } catch (error) {
          setFormData((current) => ({
            ...current,
            latitude: String(latitude),
            longitude: String(longitude)
          }));
          setErrorMessage(error.message || "Location found, but address lookup failed.");
        } finally {
          setIsLocating(false);
        }
      },
      (error) => {
        const geolocationErrors = {
          1: "Location permission was denied. You can still enter the pincode manually.",
          2: "Your location could not be determined right now.",
          3: "Location request timed out. Please try again."
        };

        setErrorMessage(
          geolocationErrors[error.code] || "Could not access your current location."
        );
        setIsLocating(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 15000
      }
    );
  };

  const validateCurrentStep = () => {
    if (step !== 2) {
      return true;
    }

    if (!formData.title.trim() || !formData.description.trim()) {
      setErrorMessage("Please add a title and description so the issue is easy to understand.");
      return false;
    }

    if (!formData.address.trim() || !/^\d{6}$/.test(formData.pincode.trim())) {
      setErrorMessage("Please fill in the area and a valid 6-digit pincode.");
      return false;
    }

    if (!formData.latitude || !formData.longitude) {
      setErrorMessage("Please use your current location or tap the map to choose the issue spot.");
      return false;
    }

    return true;
  };

  const goToNextStep = () => {
    setErrorMessage("");
    if (!validateCurrentStep()) {
      return;
    }

    setStep((current) => Math.min(current + 1, 3));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");
    setErrorMessage("");
    setIsSubmitting(true);

    const payload = new FormData();
    payload.append("title", formData.title);
    payload.append("description", formData.description);
    payload.append("address", formData.address);
    payload.append("pincode", formData.pincode);
    payload.append("latitude", formData.latitude);
    payload.append("longitude", formData.longitude);
    if (formData.image) {
      payload.append("image", formData.image);
    }

    try {
      await api.post("/issues", payload, {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      });

      setMessage("Issue submitted successfully.");
      setFormData({
        title: "",
        description: "",
        address: "",
        pincode: "",
        latitude: "",
        longitude: "",
        image: null
      });
      setStep(1);
    } catch (error) {
      setErrorMessage(error.response?.data?.message || "Issue submission failed.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
      <form className="surface-card overflow-hidden p-6 sm:p-8" onSubmit={handleSubmit}>
        <div className="space-y-6">
          <div className="space-y-3">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-civic-700">
              Guided reporting
            </p>
            <h1 className="section-title">Report an issue in three simple steps</h1>
            <p className="section-copy">
              We will guide you through adding a photo, sharing the issue details, and sending everything to the civic team.
            </p>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            {steps.map((item) => {
              const isActive = item.id === step;
              const isComplete = item.id < step;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setStep(item.id)}
                  className={`rounded-2xl border px-4 py-4 text-left transition duration-300 ${
                    isActive
                      ? "border-civic-300 bg-civic-50 shadow-sm"
                      : isComplete
                        ? "border-emerald-200 bg-emerald-50/70"
                        : "border-slate-200 bg-white hover:border-slate-300"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold ${
                      isActive
                        ? "bg-civic-600 text-white"
                        : isComplete
                          ? "bg-emerald-600 text-white"
                          : "bg-slate-100 text-slate-600"
                    }`}>
                      {item.id}
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                        Step {item.id}
                      </p>
                      <p className="mt-1 text-sm font-semibold text-slate-900">{item.label}</p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {errorMessage && (
            <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
              {errorMessage}
            </div>
          )}
          {message && (
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
              {message}
            </div>
          )}

          <div className="relative min-h-[640px] overflow-hidden">
            <div className={`space-y-5 transition-all duration-300 ${step === 1 ? "translate-x-0 opacity-100" : "pointer-events-none absolute inset-0 translate-x-8 opacity-0"}`}>
              <ImageUploadCard
                imagePreview={imagePreview}
                onFileSelect={handleFileSelect}
                onRemove={removeImage}
                isDragging={isDragging}
                onDragStateChange={setIsDragging}
              />

              <div className="rounded-[28px] border border-slate-200 bg-slate-50/80 p-5">
                <h2 className="text-lg font-bold tracking-tight text-slate-950">Why add a photo?</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Photos make it easier for the civic team to understand the issue quickly and send the right team the first time.
                </p>
              </div>
            </div>

            <div className={`space-y-6 transition-all duration-300 ${step === 2 ? "translate-x-0 opacity-100" : "pointer-events-none absolute inset-0 translate-x-8 opacity-0"}`}>
              <div className="grid gap-5 xl:grid-cols-[0.95fr_1.05fr]">
                <div className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="mb-4">
                    <h2 className="text-xl font-bold tracking-tight text-slate-950">Tell us what happened</h2>
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      Keep it simple. Describe what you saw and where it is.
                    </p>
                  </div>
                  <div className="space-y-5">
                    <IconField label="Issue title" icon={<TitleIcon />} helperText="A short title helps the team identify the complaint quickly.">
                      <input className="input-field pl-12" name="title" placeholder="Broken street light near school" value={formData.title} onChange={handleChange} required />
                    </IconField>

                    <IconField label="Description" icon={<DescriptionIcon />} helperText="Mention nearby landmarks or how urgent the issue feels.">
                      <textarea className="textarea-field pl-12" name="description" placeholder="The light has not been working for three nights and the road is very dark." value={formData.description} onChange={handleChange} required />
                    </IconField>

                    <IconField label="Area / city / state" icon={<PinIcon />} helperText="We can auto-fill this if you allow location permission.">
                      <input className="input-field pl-12" name="address" placeholder="Jayanagar, Bengaluru, Karnataka" value={formData.address} onChange={handleChange} required />
                    </IconField>

                    <IconField label="Pincode" icon={<PincodeIcon />} helperText="Enter a 6-digit pincode if you want us to suggest the area.">
                      <input className="input-field pl-12" name="pincode" placeholder="560041" value={formData.pincode} onChange={handleChange} pattern="[0-9]{6}" maxLength="6" required />
                    </IconField>
                  </div>
                </div>

                <div className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="mb-4 flex flex-wrap gap-3">
                    <button className="primary-button" type="button" onClick={useCurrentLocation} disabled={isLocating}>
                      {isLocating ? "Fetching location..." : "Use my current location"}
                    </button>
                    <button type="button" className="secondary-button" onClick={lookupPincode} disabled={isResolvingPincode}>
                      {isResolvingPincode ? "Checking pincode..." : "Get area from pincode"}
                    </button>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <h2 className="text-xl font-bold tracking-tight text-slate-950">Pick the exact spot</h2>
                      <p className="mt-2 text-sm leading-6 text-slate-600">
                        Tap the map to move the marker if the issue is slightly away from your current position.
                      </p>
                    </div>
                    <IssueMap issues={[]} selectedPosition={selectedPosition} onLocationSelect={handleLocationSelect} height={360} />
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div className="rounded-2xl bg-slate-50 p-4">
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Latitude</p>
                        <p className="mt-2 text-sm font-medium text-slate-700">{formData.latitude || "Location not selected"}</p>
                      </div>
                      <div className="rounded-2xl bg-slate-50 p-4">
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Longitude</p>
                        <p className="mt-2 text-sm font-medium text-slate-700">{formData.longitude || "Location not selected"}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className={`space-y-6 transition-all duration-300 ${step === 3 ? "translate-x-0 opacity-100" : "pointer-events-none absolute inset-0 translate-x-8 opacity-0"}`}>
              <div className="grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
                <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
                  <h2 className="text-xl font-bold tracking-tight text-slate-950">Review before you submit</h2>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Everything looks good. Take one last glance before we send this issue to the civic team.
                  </p>
                  <div className="mt-6 grid gap-4">
                    {[
                      ["Issue title", formData.title || "Not added yet"],
                      ["Description", formData.description || "Not added yet"],
                      ["Area", formData.address || "Not added yet"],
                      ["Pincode", formData.pincode || "Not added yet"]
                    ].map(([label, value]) => (
                      <div key={label} className="rounded-2xl bg-slate-50 p-4">
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">{label}</p>
                        <p className="mt-2 text-sm leading-6 text-slate-700">{value}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-5">
                  <div className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm">
                    <h2 className="text-lg font-bold tracking-tight text-slate-950">Attached photo</h2>
                    {imagePreview ? (
                      <img src={imagePreview} alt="Issue preview" className="mt-4 h-56 w-full rounded-2xl object-cover" />
                    ) : (
                      <p className="mt-3 text-sm leading-6 text-slate-600">
                        No image attached. You can go back if you want to add one.
                      </p>
                    )}
                  </div>

                  <div className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm">
                    <h2 className="text-lg font-bold tracking-tight text-slate-950">Selected location</h2>
                    <div className="mt-4">
                      <IssueMap issues={[]} selectedPosition={selectedPosition} readOnly height={240} emptyMessage="No location selected yet." />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <button type="button" onClick={() => setStep((current) => Math.max(current - 1, 1))} className="secondary-button" disabled={step === 1}>
              Back
            </button>

            <div className="flex flex-col gap-3 sm:flex-row">
              {step < 3 ? (
                <button type="button" onClick={goToNextStep} className="primary-button" disabled={!canGoToNextStep && step === 2}>
                  Continue to step {step + 1}
                </button>
              ) : (
                <button className="primary-button" type="submit" disabled={isSubmitting}>
                  {isSubmitting ? "Submitting..." : "Submit issue"}
                </button>
              )}
            </div>
          </div>
        </div>
      </form>

      <aside className="space-y-6">
        <div className="surface-card p-6">
          <h2 className="text-xl font-bold tracking-tight text-slate-950">How this works</h2>
          <div className="mt-4 space-y-4">
            {[
              "Step 1: Add a photo if you have one. It helps the team verify the issue faster.",
              "Step 2: Share the issue details and let us help with area and map location.",
              "Step 3: Review everything in plain language before sending it."
            ].map((item) => (
              <div key={item} className="flex gap-3">
                <span className="mt-1 h-2.5 w-2.5 rounded-full bg-civic-500" />
                <p className="text-sm leading-6 text-slate-600">{item}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="soft-panel p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-400">Friendly tip</p>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            If you are unsure about the exact wording, that is okay. A photo, nearby landmark, and accurate map pin are often enough for the civic team to take action.
          </p>
        </div>
      </aside>
    </section>
  );
}

export default ReportIssuePage;
