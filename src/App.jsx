import { useState } from "react";

const API_BASE = "http://localhost:8080/api";

const INCOME_OPTIONS = [
  { value: "BELOW_1L", label: "Below ₹1 Lakh", sub: "< ₹1,00,000/yr" },
  { value: "1L_TO_3L", label: "₹1L – ₹3L", sub: "₹1,00,000 – ₹3,00,000/yr" },
  { value: "3L_TO_8L", label: "₹3L – ₹8L", sub: "₹3,00,000 – ₹8,00,000/yr" },
  { value: "ABOVE_8L", label: "Above ₹8L", sub: "> ₹8,00,000/yr" },
];

const OCCUPATION_OPTIONS = [
  { value: "FARMER", label: "Farmer", icon: "🌾" },
  { value: "STUDENT", label: "Student", icon: "📚" },
  { value: "UNORGANISED", label: "Unorganised Worker", icon: "🔧" },
  { value: "SALARIED", label: "Salaried", icon: "💼" },
  { value: "UNEMPLOYED", label: "Unemployed", icon: "🔍" },
];

const LAND_OPTIONS = [
  { value: "NONE", label: "No Land" },
  { value: "SMALL", label: "Small (<2 ha)" },
  { value: "LARGE", label: "Large (≥2 ha)" },
];

const CATEGORY_OPTIONS = [
  { value: "GENERAL", label: "General" },
  { value: "OBC", label: "OBC" },
  { value: "SC", label: "SC" },
  { value: "ST", label: "ST" },
];

const NEED_OPTIONS = [
  { value: "agriculture", label: "Agriculture", color: "#166534" },
  { value: "housing", label: "Housing", color: "#92400E" },
  { value: "health", label: "Health", color: "#991B1B" },
  { value: "education", label: "Education", color: "#1E40AF" },
  { value: "employment", label: "Employment", color: "#6B21A8" },
  { value: "skill", label: "Skill Development", color: "#0F766E" },
];

const GENDER_OPTIONS = [
  { value: "MALE", label: "Male" },
  { value: "FEMALE", label: "Female" },
  { value: "OTHER", label: "Other" },
];

const CATEGORY_COLORS = {
  INCOME: { bg: "#FEF9C3", text: "#713F12", border: "#FDE047" },
  HOUSING: { bg: "#FFF7ED", text: "#9A3412", border: "#FDBA74" },
  HEALTH: { bg: "#FEF2F2", text: "#991B1B", border: "#FCA5A5" },
  EDUCATION: { bg: "#EFF6FF", text: "#1E40AF", border: "#93C5FD" },
  EMPLOYMENT: { bg: "#F5F3FF", text: "#6B21A8", border: "#C4B5FD" },
  SKILL: { bg: "#F0FDFA", text: "#0F766E", border: "#5EEAD4" },
  CREDIT: { bg: "#ECFDF5", text: "#064E3B", border: "#6EE7B7" },
};

const defaultProfile = {
  incomeRange: "",
  occupation: "",
  landOwnership: "NONE",
  category: "",
  primaryNeed: "",
  age: 30,
  state: "",
  gender: "",
};

const STATES = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  "Delhi",
  "Jammu and Kashmir",
  "Ladakh",
];

function SelectChip({ options, value, onChange, columns = 2 }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(${columns}, 1fr)`,
        gap: 8,
      }}
    >
      {options.map((opt) => {
        const selected = value === opt.value;
        return (
          <button
            key={opt.value}
            onClick={() => onChange(opt.value)}
            style={{
              padding: "10px 12px",
              borderRadius: 10,
              border: selected ? "2px solid #E25C00" : "1.5px solid #E2D8CC",
              background: selected ? "#FFF4EC" : "#FAFAF8",
              color: selected ? "#E25C00" : "#3D3530",
              fontWeight: selected ? 600 : 400,
              fontSize: 13.5,
              cursor: "pointer",
              textAlign: "left",
              transition: "all 0.15s",
              lineHeight: 1.4,
            }}
          >
            {opt.icon && (
              <span style={{ marginRight: 6, fontSize: 15 }}>{opt.icon}</span>
            )}
            <span style={{ display: "block", fontWeight: 500 }}>
              {opt.label}
            </span>
            {opt.sub && (
              <span
                style={{
                  fontSize: 11,
                  color: selected ? "#C45200" : "#9E8E83",
                  fontWeight: 400,
                }}
              >
                {opt.sub}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

function SchemeCard({ scheme, index }) {
  const cat = (scheme.category || "").toUpperCase();
  const colors = CATEGORY_COLORS[cat] || {
    bg: "#F9FAFB",
    text: "#374151",
    border: "#D1D5DB",
  };
  return (
    <div
      style={{
        background: "#FFFFFF",
        borderRadius: 14,
        border: "1.5px solid #EDE5DC",
        padding: "20px 22px",
        animation: `fadeSlideUp 0.4s ease both`,
        animationDelay: `${index * 0.07}s`,
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 4,
          height: "100%",
          background: "linear-gradient(180deg, #E25C00 0%, #F5A623 100%)",
          borderRadius: "14px 0 0 14px",
        }}
      />
      <div style={{ marginLeft: 8 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            gap: 12,
            flexWrap: "wrap",
            marginBottom: 8,
          }}
        >
          <h3
            style={{
              margin: 0,
              fontSize: 16,
              fontWeight: 700,
              color: "#1A1208",
              lineHeight: 1.3,
              flex: 1,
            }}
          >
            {scheme.name}
          </h3>
          <span
            style={{
              background: colors.bg,
              color: colors.text,
              border: `1px solid ${colors.border}`,
              borderRadius: 20,
              padding: "3px 10px",
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: 0.3,
              whiteSpace: "nowrap",
              flexShrink: 0,
            }}
          >
            {scheme.category || "SCHEME"}
          </span>
        </div>

        <div
          style={{
            background: "#FFF8F0",
            border: "1px solid #FFE4C4",
            borderRadius: 8,
            padding: "8px 12px",
            marginBottom: 10,
            fontSize: 13.5,
            color: "#7A3D00",
            fontWeight: 500,
          }}
        >
          💰 {scheme.benefitSummary}
        </div>

        <p
          style={{
            margin: 0,
            fontSize: 13,
            color: "#6B5C4E",
            lineHeight: 1.6,
            marginBottom: 12,
          }}
        >
          <span style={{ fontWeight: 600, color: "#3D2E22" }}>
            Why you qualify:{" "}
          </span>
          {scheme.reason}
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 8,
          }}
        >
          <span style={{ fontSize: 12, color: "#9E8E83" }}>
            📁 {scheme.ministry || "Government of India"}
          </span>
          {scheme.applyUrl && (
            <a
              href={scheme.applyUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: "#E25C00",
                color: "#FFFFFF",
                textDecoration: "none",
                padding: "7px 16px",
                borderRadius: 8,
                fontSize: 13,
                fontWeight: 600,
                transition: "background 0.15s",
              }}
              onMouseEnter={(e) => (e.target.style.background = "#C74F00")}
              onMouseLeave={(e) => (e.target.style.background = "#E25C00")}
            >
              Apply Now →
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

function StepDot({ n, active, done }) {
  return (
    <div
      style={{
        width: 32,
        height: 32,
        borderRadius: "50%",
        background: done ? "#E25C00" : active ? "#FFF4EC" : "#F3EDE7",
        border: active
          ? "2px solid #E25C00"
          : done
            ? "none"
            : "1.5px solid #D5C8BF",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 13,
        fontWeight: 700,
        color: done ? "#fff" : active ? "#E25C00" : "#9E8E83",
        transition: "all 0.2s",
        flexShrink: 0,
      }}
    >
      {done ? "✓" : n}
    </div>
  );
}

export default function App() {
  const [step, setStep] = useState(1);
  const [profile, setProfile] = useState(defaultProfile);
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [healthOk, setHealthOk] = useState(null);

  const set = (k, v) => setProfile((p) => ({ ...p, [k]: v }));

  const checkHealth = async () => {
    try {
      const r = await fetch(`${API_BASE}/health`);
      setHealthOk(r.ok);
    } catch {
      setHealthOk(false);
    }
  };

  const submit = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/check-eligibility`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(profile),
      });
      if (!res.ok) throw new Error(`Server error: ${res.status}`);
      const data = await res.json();
      setResults(data);
      setStep(4);
    } catch (e) {
      setError(e.message || "Failed to connect. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setProfile(defaultProfile);
    setResults(null);
    setError(null);
    setStep(1);
  };

  const steps = ["Personal", "Financial", "Needs", "Results"];

  const canNext1 = profile.age >= 1 && profile.state && profile.gender;
  const canNext2 =
    profile.incomeRange && profile.occupation && profile.category;
  const canNext3 = profile.primaryNeed;

  return (
    <div
      style={{
        fontFamily: "'Noto Serif', Georgia, serif",
        background: "#FBF7F2",
        minHeight: "100vh",
        padding: "0 0 60px",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Serif:ital,wght@0,400;0,600;0,700;1,400&family=Noto+Sans:wght@400;500;600&display=swap');
        @keyframes fadeSlideUp { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes pulse { 0%,100% { opacity:1; } 50% { opacity:0.5; } }
        * { box-sizing: border-box; }
        select, input[type=number], input[type=range] { font-family: 'Noto Sans', sans-serif; }
      `}</style>

      {/* Header */}
      <div
        style={{
          background:
            "linear-gradient(135deg, #0F2D52 0%, #1A4A7A 50%, #0F2D52 100%)",
          padding: "0",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Ashoka chakra watermark */}
        <div
          style={{
            position: "absolute",
            right: -40,
            top: -40,
            width: 280,
            height: 280,
            borderRadius: "50%",
            border: "3px solid rgba(255,255,255,0.06)",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 0,
            top: 0,
            width: 200,
            height: 200,
            borderRadius: "50%",
            border: "2px solid rgba(255,165,0,0.12)",
            pointerEvents: "none",
          }}
        />

        {/* Tricolor stripe */}
        <div style={{ display: "flex", height: 6 }}>
          <div style={{ flex: 1, background: "#FF9933" }} />
          <div style={{ flex: 1, background: "#FFFFFF" }} />
          <div style={{ flex: 1, background: "#138808" }} />
        </div>

        <div
          style={{ maxWidth: 640, margin: "0 auto", padding: "32px 24px 28px" }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              marginBottom: 12,
            }}
          >
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: "50%",
                background: "rgba(255,255,255,0.12)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 26,
                flexShrink: 0,
              }}
            >
              🇮🇳
            </div>
            <div>
              <div
                style={{
                  fontSize: 11,
                  letterSpacing: 2,
                  color: "#FF9933",
                  fontFamily: "'Noto Sans'",
                  fontWeight: 600,
                  textTransform: "uppercase",
                  marginBottom: 2,
                }}
              >
                Government of India
              </div>
              <h1
                style={{
                  margin: 0,
                  fontSize: 22,
                  fontWeight: 700,
                  color: "#FFFFFF",
                  lineHeight: 1.2,
                }}
              >
                Welfare Scheme Finder
              </h1>
            </div>
          </div>
          <p
            style={{
              margin: "0 0 20px 66px",
              fontSize: 13.5,
              color: "rgba(255,255,255,0.65)",
              fontFamily: "'Noto Sans'",
              lineHeight: 1.6,
            }}
          >
            Discover government schemes you are eligible for — powered by AI
          </p>

          {/* Step indicator */}
          {step < 4 && (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 0,
                marginLeft: 66,
              }}
            >
              {steps.slice(0, 3).map((s, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center" }}>
                  <StepDot
                    n={i + 1}
                    active={step === i + 1}
                    done={step > i + 1}
                  />
                  {i < 2 && (
                    <div
                      style={{
                        width: 40,
                        height: 2,
                        background:
                          step > i + 1 ? "#E25C00" : "rgba(255,255,255,0.2)",
                        transition: "background 0.3s",
                      }}
                    />
                  )}
                </div>
              ))}
              <span
                style={{
                  marginLeft: 10,
                  fontSize: 12,
                  color: "rgba(255,255,255,0.5)",
                  fontFamily: "'Noto Sans'",
                }}
              >
                Step {step} of 3
              </span>
            </div>
          )}
        </div>

        {/* Bottom tricolor stripe */}
        <div style={{ display: "flex", height: 4 }}>
          <div style={{ flex: 1, background: "#FF9933" }} />
          <div style={{ flex: 1, background: "#FFFFFF" }} />
          <div style={{ flex: 1, background: "#138808" }} />
        </div>
      </div>

      {/* Main content */}
      <div style={{ maxWidth: 640, margin: "0 auto", padding: "24px 16px 0" }}>
        {/* Health Check Banner */}
        {healthOk === false && (
          <div
            style={{
              background: "#FEF2F2",
              border: "1px solid #FECACA",
              borderRadius: 10,
              padding: "12px 16px",
              marginBottom: 16,
              fontSize: 13,
              color: "#991B1B",
              fontFamily: "'Noto Sans'",
            }}
          >
            ⚠️ Cannot reach backend at <code>localhost:8080</code>. Make sure
            your Spring Boot server is running.
          </div>
        )}

        {/* STEP 1 — Personal */}
        {step === 1 && (
          <div style={{ animation: "fadeSlideUp 0.3s ease both" }}>
            <div
              style={{
                background: "#fff",
                borderRadius: 16,
                border: "1.5px solid #EDE5DC",
                padding: "24px 22px",
                marginBottom: 16,
              }}
            >
              <h2
                style={{
                  margin: "0 0 4px",
                  fontSize: 18,
                  fontWeight: 700,
                  color: "#1A1208",
                }}
              >
                Personal Details
              </h2>
              <p
                style={{
                  margin: "0 0 22px",
                  fontSize: 13,
                  color: "#9E8E83",
                  fontFamily: "'Noto Sans'",
                }}
              >
                Tell us a bit about yourself
              </p>

              <label style={labelStyle}>Age</label>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  marginBottom: 20,
                }}
              >
                <input
                  type="range"
                  min={1}
                  max={100}
                  step={1}
                  value={profile.age}
                  onChange={(e) => set("age", +e.target.value)}
                  style={{ flex: 1, accentColor: "#E25C00" }}
                />
                <span
                  style={{
                    minWidth: 48,
                    textAlign: "center",
                    background: "#FFF4EC",
                    border: "1.5px solid #FFD0AA",
                    borderRadius: 8,
                    padding: "4px 8px",
                    fontSize: 16,
                    fontWeight: 700,
                    color: "#E25C00",
                    fontFamily: "'Noto Sans'",
                  }}
                >
                  {profile.age}
                </span>
              </div>

              <label style={labelStyle}>State / UT</label>
              <select
                value={profile.state}
                onChange={(e) => set("state", e.target.value)}
                style={selectStyle}
              >
                <option value="">Select your state…</option>
                {STATES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>

              <label style={labelStyle}>Gender</label>
              <SelectChip
                options={GENDER_OPTIONS}
                value={profile.gender}
                onChange={(v) => set("gender", v)}
                columns={3}
              />
            </div>
            <button
              onClick={() => setStep(2)}
              disabled={!canNext1}
              style={canNext1 ? btnPrimaryStyle : btnDisabledStyle}
            >
              Continue →
            </button>
          </div>
        )}

        {/* STEP 2 — Financial */}
        {step === 2 && (
          <div style={{ animation: "fadeSlideUp 0.3s ease both" }}>
            <div
              style={{
                background: "#fff",
                borderRadius: 16,
                border: "1.5px solid #EDE5DC",
                padding: "24px 22px",
                marginBottom: 16,
              }}
            >
              <h2
                style={{
                  margin: "0 0 4px",
                  fontSize: 18,
                  fontWeight: 700,
                  color: "#1A1208",
                }}
              >
                Financial & Social Profile
              </h2>
              <p
                style={{
                  margin: "0 0 22px",
                  fontSize: 13,
                  color: "#9E8E83",
                  fontFamily: "'Noto Sans'",
                }}
              >
                Used to match income-linked schemes
              </p>

              <label style={labelStyle}>Annual Household Income</label>
              <div style={{ marginBottom: 20 }}>
                <SelectChip
                  options={INCOME_OPTIONS}
                  value={profile.incomeRange}
                  onChange={(v) => set("incomeRange", v)}
                  columns={2}
                />
              </div>

              <label style={labelStyle}>Occupation</label>
              <div style={{ marginBottom: 20 }}>
                <SelectChip
                  options={OCCUPATION_OPTIONS}
                  value={profile.occupation}
                  onChange={(v) => set("occupation", v)}
                  columns={2}
                />
              </div>

              <label style={labelStyle}>Social Category</label>
              <div style={{ marginBottom: 20 }}>
                <SelectChip
                  options={CATEGORY_OPTIONS}
                  value={profile.category}
                  onChange={(v) => set("category", v)}
                  columns={4}
                />
              </div>

              {profile.occupation === "FARMER" && (
                <div style={{ animation: "fadeSlideUp 0.2s ease both" }}>
                  <label style={labelStyle}>Land Ownership</label>
                  <SelectChip
                    options={LAND_OPTIONS}
                    value={profile.landOwnership}
                    onChange={(v) => set("landOwnership", v)}
                    columns={3}
                  />
                </div>
              )}
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <button onClick={() => setStep(1)} style={btnSecondaryStyle}>
                ← Back
              </button>
              <button
                onClick={() => setStep(3)}
                disabled={!canNext2}
                style={
                  canNext2
                    ? { ...btnPrimaryStyle, flex: 1 }
                    : { ...btnDisabledStyle, flex: 1 }
                }
              >
                Continue →
              </button>
            </div>
          </div>
        )}

        {/* STEP 3 — Needs */}
        {step === 3 && (
          <div style={{ animation: "fadeSlideUp 0.3s ease both" }}>
            <div
              style={{
                background: "#fff",
                borderRadius: 16,
                border: "1.5px solid #EDE5DC",
                padding: "24px 22px",
                marginBottom: 16,
              }}
            >
              <h2
                style={{
                  margin: "0 0 4px",
                  fontSize: 18,
                  fontWeight: 700,
                  color: "#1A1208",
                }}
              >
                Primary Need
              </h2>
              <p
                style={{
                  margin: "0 0 22px",
                  fontSize: 13,
                  color: "#9E8E83",
                  fontFamily: "'Noto Sans'",
                }}
              >
                What kind of support are you looking for?
              </p>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(2, 1fr)",
                  gap: 10,
                }}
              >
                {NEED_OPTIONS.map((n) => {
                  const sel = profile.primaryNeed === n.value;
                  return (
                    <button
                      key={n.value}
                      onClick={() => set("primaryNeed", n.value)}
                      style={{
                        padding: "14px 16px",
                        borderRadius: 12,
                        border: sel
                          ? `2px solid ${n.color}`
                          : "1.5px solid #E2D8CC",
                        background: sel ? `${n.color}15` : "#FAFAF8",
                        color: sel ? n.color : "#3D3530",
                        fontWeight: sel ? 700 : 500,
                        fontSize: 14,
                        cursor: "pointer",
                        transition: "all 0.15s",
                        textAlign: "left",
                        fontFamily: "'Noto Sans'",
                      }}
                    >
                      {n.label}
                    </button>
                  );
                })}
              </div>

              {/* Profile summary */}
              <div
                style={{
                  marginTop: 24,
                  background: "#F9F5EF",
                  borderRadius: 10,
                  padding: "14px 16px",
                  border: "1px solid #EDE5DC",
                }}
              >
                <div
                  style={{
                    fontSize: 11,
                    letterSpacing: 1.2,
                    fontFamily: "'Noto Sans'",
                    color: "#9E8E83",
                    fontWeight: 600,
                    marginBottom: 10,
                    textTransform: "uppercase",
                  }}
                >
                  Your Profile Summary
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {[
                    `Age ${profile.age}`,
                    profile.state,
                    profile.gender,
                    profile.incomeRange?.replace(/_/g, " "),
                    profile.occupation,
                    profile.category,
                  ]
                    .filter(Boolean)
                    .map((tag) => (
                      <span
                        key={tag}
                        style={{
                          background: "#EFE8DF",
                          color: "#5C4A38",
                          borderRadius: 20,
                          padding: "4px 10px",
                          fontSize: 12,
                          fontFamily: "'Noto Sans'",
                          fontWeight: 500,
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                </div>
              </div>
            </div>

            {error && (
              <div
                style={{
                  background: "#FEF2F2",
                  border: "1px solid #FECACA",
                  borderRadius: 10,
                  padding: "12px 16px",
                  marginBottom: 12,
                  fontSize: 13,
                  color: "#991B1B",
                  fontFamily: "'Noto Sans'",
                }}
              >
                ❌ {error}
              </div>
            )}

            <div style={{ display: "flex", gap: 10 }}>
              <button onClick={() => setStep(2)} style={btnSecondaryStyle}>
                ← Back
              </button>
              <button
                onClick={submit}
                disabled={!canNext3 || loading}
                style={
                  canNext3 && !loading
                    ? { ...btnPrimaryStyle, flex: 1 }
                    : { ...btnDisabledStyle, flex: 1 }
                }
              >
                {loading ? (
                  <span
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      justifyContent: "center",
                    }}
                  >
                    <span
                      style={{
                        width: 16,
                        height: 16,
                        border: "2.5px solid rgba(255,255,255,0.4)",
                        borderTopColor: "#fff",
                        borderRadius: "50%",
                        animation: "spin 0.7s linear infinite",
                        display: "inline-block",
                      }}
                    />
                    Finding Schemes…
                  </span>
                ) : (
                  "🔍 Find My Schemes"
                )}
              </button>
            </div>
          </div>
        )}

        {/* STEP 4 — Results */}
        {step === 4 && results && (
          <div style={{ animation: "fadeSlideUp 0.3s ease both" }}>
            {/* Results header */}
            <div
              style={{
                background: "linear-gradient(135deg, #0F2D52, #1A4A7A)",
                borderRadius: 16,
                padding: "20px 22px",
                marginBottom: 16,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: 11,
                    color: "#FF9933",
                    fontFamily: "'Noto Sans'",
                    fontWeight: 600,
                    letterSpacing: 1.5,
                    textTransform: "uppercase",
                    marginBottom: 4,
                  }}
                >
                  AI-Matched Results
                </div>
                <div style={{ fontSize: 22, fontWeight: 700, color: "#fff" }}>
                  {results.length} Scheme{results.length !== 1 ? "s" : ""} Found
                </div>
                <div
                  style={{
                    fontSize: 13,
                    color: "rgba(255,255,255,0.6)",
                    fontFamily: "'Noto Sans'",
                    marginTop: 4,
                  }}
                >
                  Personalised for your profile in {profile.state}
                </div>
              </div>
              <div style={{ fontSize: 42 }}>🎯</div>
            </div>

            {results.length === 0 ? (
              <div
                style={{
                  background: "#fff",
                  borderRadius: 16,
                  border: "1.5px solid #EDE5DC",
                  padding: "32px 22px",
                  textAlign: "center",
                }}
              >
                <div style={{ fontSize: 40, marginBottom: 12 }}>🔍</div>
                <h3 style={{ margin: "0 0 8px", color: "#1A1208" }}>
                  No exact matches found
                </h3>
                <p
                  style={{
                    margin: 0,
                    color: "#9E8E83",
                    fontSize: 14,
                    fontFamily: "'Noto Sans'",
                  }}
                >
                  Try adjusting your profile — Gemini AI found no top matches
                  with the current criteria.
                </p>
              </div>
            ) : (
              <div
                style={{ display: "flex", flexDirection: "column", gap: 12 }}
              >
                {results.map((s, i) => (
                  <SchemeCard key={s.schemeCode || i} scheme={s} index={i} />
                ))}
              </div>
            )}

            <button
              onClick={reset}
              style={{
                width: "100%",
                marginTop: 20,
                padding: "14px 20px",
                background: "transparent",
                border: "1.5px solid #C4B0A0",
                borderRadius: 12,
                color: "#5C4A38",
                fontSize: 15,
                fontWeight: 600,
                cursor: "pointer",
                fontFamily: "'Noto Sans'",
                transition: "all 0.15s",
              }}
              onMouseEnter={(e) => {
                e.target.style.background = "#F3EDE7";
              }}
              onMouseLeave={(e) => {
                e.target.style.background = "transparent";
              }}
            >
              ← Check Another Profile
            </button>

            <div
              style={{
                marginTop: 16,
                padding: "12px 16px",
                background: "#F0F7FF",
                borderRadius: 10,
                border: "1px solid #BFDBFE",
                fontSize: 12,
                color: "#1E40AF",
                fontFamily: "'Noto Sans'",
                lineHeight: 1.6,
              }}
            >
              ℹ️ Results are AI-generated guidance only. Please verify
              eligibility on official government portals before applying.
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div
        style={{
          maxWidth: 640,
          margin: "40px auto 0",
          padding: "0 16px",
          textAlign: "center",
          fontSize: 12,
          color: "#B0A090",
          fontFamily: "'Noto Sans'",
          lineHeight: 1.8,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 8,
            marginBottom: 6,
          }}
        >
          <div
            style={{
              width: 80,
              height: 3,
              background: "#FF9933",
              borderRadius: 2,
            }}
          />
          <div
            style={{
              width: 80,
              height: 3,
              background: "#FFFFFF",
              borderRadius: 2,
              border: "1px solid #E2D8CC",
            }}
          />
          <div
            style={{
              width: 80,
              height: 3,
              background: "#138808",
              borderRadius: 2,
            }}
          />
        </div>
        Powered by Gemini AI · Spring Boot · Made with ❤️ for Bharat
      </div>
    </div>
  );
}

const labelStyle = {
  display: "block",
  fontSize: 12,
  fontWeight: 600,
  letterSpacing: 0.8,
  textTransform: "uppercase",
  color: "#9E8E83",
  fontFamily: "'Noto Sans'",
  marginBottom: 8,
};

const selectStyle = {
  width: "100%",
  padding: "11px 14px",
  borderRadius: 10,
  border: "1.5px solid #E2D8CC",
  background: "#FAFAF8",
  fontSize: 14,
  color: "#3D3530",
  marginBottom: 20,
  appearance: "none",
  backgroundImage:
    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%239E8E83' d='M6 8L1 3h10z'/%3E%3C/svg%3E\")",
  backgroundRepeat: "no-repeat",
  backgroundPosition: "right 14px center",
  cursor: "pointer",
};

const btnPrimaryStyle = {
  width: "100%",
  padding: "15px 20px",
  background: "linear-gradient(135deg, #E25C00 0%, #F57C00 100%)",
  color: "#FFFFFF",
  border: "none",
  borderRadius: 12,
  fontSize: 15,
  fontWeight: 700,
  cursor: "pointer",
  fontFamily: "'Noto Sans'",
  letterSpacing: 0.3,
  transition: "opacity 0.15s",
};

const btnDisabledStyle = {
  width: "100%",
  padding: "15px 20px",
  background: "#EDE5DC",
  color: "#B0A090",
  border: "none",
  borderRadius: 12,
  fontSize: 15,
  fontWeight: 700,
  cursor: "not-allowed",
  fontFamily: "'Noto Sans'",
};

const btnSecondaryStyle = {
  padding: "14px 18px",
  background: "transparent",
  border: "1.5px solid #C4B0A0",
  borderRadius: 12,
  color: "#5C4A38",
  fontSize: 14,
  fontWeight: 600,
  cursor: "pointer",
  fontFamily: "'Noto Sans'",
};
