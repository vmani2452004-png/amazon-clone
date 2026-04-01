import { useState,useEffect,useRef } from "react";

function Language() {
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState(
   localStorage.getItem("lang") || "EN"
  );
  const ref = useRef();
  const languages = [
     { code: "EN", label: "English" },
    { code: "TA", label: "Tamil" },
    { code: "HI", label: "Hindi" },
    { code: "TE", label: "Telugu"},
    { code: "KN", label: "Kannada"},
    { code: "ML", label: "Malayalam"},
    { code: "MT", label: "Marathi"}  
  ];
   useEffect(() => {
    const handleClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClick);
    return () =>
      document.removeEventListener("mousedown", handleClick);
  }, []);

  
  useEffect(() => {
    localStorage.setItem("lang", lang);
  }, [lang]);

  return (
  <div className="lang-box" ref={ref}>

      <div
        className="lang-selected"
        onClick={() => setOpen(!open)}
      >
        <img
          src="https://upload.wikimedia.org/wikipedia/en/4/41/Flag_of_India.svg"
          alt="flag"
          className="flag"
        />
        <span>{lang}</span>
        
        <span className="arrow">▼</span>
      </div>

      {open && (
        <div className="lang-dropdown">
          {languages.map((item) => (
            <label key={item.code} className="lang-item">
              <input
                type="radio"
                name="language"
                checked={lang === item.code}
                onChange={() => {
                  setLang(item.code);
                  setOpen(false);
                }}
              />
              {item.label}
            </label>
          ))}
        </div>
      )}
    </div>
  );
}

export default Language;