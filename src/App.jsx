import { useState, useEffect } from "react";

const ALARM_MESSAGES = [
  { text: "NO ALARM.", color: "#ffffff" },
  { text: "ALM-300 APC ALARM: X AXIS BATTERY VOLTAGE LOW", color: "#ffffff" },
  { text: "ALM-417 SERVO ALARM: X AXIS EXCESS ERROR", color: "#ffffff" },
  { text: "ALM-750 SPINDLE SPEED FLUCTUATION DETECTED", color: "#ffffff" },
  { text: "ALM-090 REFERENCE RETURN INCOMPLETE", color: "#ffffff" },
  { text: "ALM-506 OVERTRAVEL: +Z AXIS HARDWARE OT", color: "#ffffff" },
  { text: "ALM-138 SPINDLE ORIENTATION FAILED", color: "#ffffff" },
  { text: "ALM-020 PARAMETER WRITE ENABLE ON", color: "#ffffff" },
  { text: "ALM-445 SOFT THERMAL: SPINDLE MOTOR OVERHEAT", color: "#ffffff" },
  { text: "ALM-810 FSSB: AXIS CARD NOT READY", color: "#ffffff" },
  { text: "NO ALARM.", color: "#ffffff" },
];

const styles = {
  root: {
    background: "#1a1a2e",
    color: "#e0e0e0",
    fontFamily: "'Courier New', monospace",
    fontSize: "12px",
    padding: "4px",
    minHeight: "600px",
    border: "2px solid #444",
    userSelect: "none",
  },
  titleBar: {
    background: "#2a2a4a",
    color: "#ffffff",
    padding: "2px 6px",
    fontSize: "11px",
    borderBottom: "1px solid #555",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  menuBar: {
    background: "#2a2a4a",
    padding: "1px 6px",
    fontSize: "10px",
    color: "#ccc",
    display: "flex",
    gap: "16px",
  },
  actualPosLabel: {
    background: "#aa3333",
    color: "#fff",
    fontSize: "11px",
    fontWeight: "bold",
    padding: "1px 6px",
    display: "inline-block",
  },
  subTitle: {
    color: "#00ffff",
    textAlign: "center",
    fontSize: "13px",
    fontWeight: "bold",
    padding: "1px 0",
    background: "#111133",
    letterSpacing: "4px",
    position: "relative",
  },
  progNumber: {
    color: "#ff44ff",
    fontSize: "22px",
    fontWeight: "bold",
    letterSpacing: "2px",
    position: "absolute",
    right: "4px",
    top: "0",
  },
  panel: {
    border: "1px solid #555",
    background: "#0d0d1a",
  },
  panelHeader: {
    background: "#003399",
    color: "#ffffff",
    textAlign: "center",
    fontSize: "10px",
    fontWeight: "bold",
    padding: "2px",
    letterSpacing: "1px",
  },
  axisRow: {
    display: "flex",
    alignItems: "center",
    padding: "1px 4px",
    borderBottom: "1px solid #222",
  },
  axisLabel: {
    color: "#ffffff",
    fontSize: "20px",
    fontWeight: "bold",
    width: "28px",
    minWidth: "28px",
  },
  axisValue: {
    color: "#00ff44",
    fontSize: "22px",
    fontWeight: "bold",
    textAlign: "right",
    flex: 1,
    letterSpacing: "1px",
  },
  axisValueYellow: {
    color: "#ffff00",
    fontSize: "22px",
    fontWeight: "bold",
    textAlign: "right",
    flex: 1,
    letterSpacing: "1px",
  },
  uRow: {
    display: "flex",
    alignItems: "center",
    padding: "1px 4px",
    marginTop: "4px",
  },
  servoRow: {
    display: "flex",
    alignItems: "center",
    padding: "2px 4px",
    gap: "4px",
  },
  servoAxis: { color: "#fff", width: "16px", fontSize: "11px" },
  servoBarBg: {
    flex: 1,
    height: "14px",
    background: "#222",
    border: "1px solid #555",
    position: "relative",
    overflow: "hidden",
  },
  servoPct: {
    color: "#eee",
    fontSize: "10px",
    width: "28px",
    textAlign: "right",
  },
  // All softkeys same size
  softkey: {
    background: "#555",
    color: "#fff",
    fontSize: "10px",
    fontWeight: "bold",
    padding: "4px 0",
    border: "1px solid #777",
    flex: 1,
    textAlign: "center",
    cursor: "pointer",
    minWidth: 0,
  },
  // All function keys same size
  funckey: {
    background: "#dddddd",
    color: "#000",
    fontSize: "13px",
    fontWeight: "bold",
    padding: "6px 0",
    border: "2px outset #aaa",
    flex: 1,
    textAlign: "center",
    cursor: "pointer",
    minWidth: 0,
  },
  funckeyActive: {
    background: "#bbbbbb",
    color: "#000",
    fontSize: "13px",
    fontWeight: "bold",
    padding: "6px 0",
    border: "2px inset #888",
    flex: 1,
    textAlign: "center",
    cursor: "pointer",
    minWidth: 0,
  },
};

function AxisPanel({ title, axes, uValue, valueStyle }) {
  return (
    <div style={styles.panel}>
      <div style={styles.panelHeader}>{title}</div>
      {axes.map(({ label, value }) => (
        <div key={label} style={styles.axisRow}>
          <span style={styles.axisLabel}>{label}</span>
          <span style={valueStyle || styles.axisValue}>{value}</span>
        </div>
      ))}
      <div style={styles.uRow}>
        <span
          style={{ color: "#44ff44", fontSize: "11px", marginRight: "2px" }}
        >
          ■
        </span>
        <span style={{ ...styles.axisLabel, fontSize: "14px" }}>U</span>
        <span style={{ ...(valueStyle || styles.axisValue), fontSize: "18px" }}>
          {uValue}
        </span>
      </div>
    </div>
  );
}

function ServoBar({ axis, pct, color }) {
  const fillColor =
    color === "red" ? "#cc2222" : color === "yellow" ? "#cccc00" : "#2244cc";
  return (
    <div style={styles.servoRow}>
      <span style={styles.servoAxis}>{axis}</span>
      <div style={styles.servoBarBg}>
        <div
          style={{
            height: "100%",
            width: `${pct}%`,
            background: fillColor,
            position: "absolute",
            left: 0,
            top: 0,
          }}
        />
      </div>
      <span style={styles.servoPct}>{pct}%</span>
    </div>
  );
}

export default function CNCScreenDisplay() {
  const [activeFunc, setActiveFunc] = useState("CST1");
  const [alarmIndex, setAlarmIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setAlarmIndex((prev) => (prev + 1) % ALARM_MESSAGES.length);
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  const isAlarm = !ALARM_MESSAGES[alarmIndex].text.includes("NO ALARM");

  const programLines = [
    { text: "G01 G91 G94 F300.00000 X266.000 ;", active: true },
    { text: "G01 G91 G94 F300.00000 X34.000 Z-1.500 ;", active: false },
    { text: "M1112(MT DRAWBAR OUT);", active: false },
    { text: "G04X.1;", active: false },
    { text: "N14030M4999(TRANSFER DELAY);", active: false },
    {
      text: "IF[#1013EQ0]GOT014040(JUMP IF NO MODULAR IN RAM);",
      active: false,
    },
    { text: "#3006=1(TOOL IS CLAMPED);", active: false },
    { text: "GOT014030;", active: false },
    { text: "N14040(HERE IF NO MODULAR IN RAM);", active: false },
    { text: "W1132=#[900+17](ADAPTOR TOOL NUMBER);", active: false },
    { text: "M1306(GET NEXT TOOL FROM MACRO);", active: false },
    { text: "M1107(NEXT TO ACTIVE);", active: false },
    { text: "M1106(ACTIVE TO WEDGELOCK);", active: false },
    { text: "G10L52;", active: false },
    { text: "N1320P1R#[925+00](SET X ENDLIMIT);", active: false },
    { text: "G11;", active: false },
  ];

  const modalCodes = [
    [
      {
        text: "G01",
        style: { background: "#00aa00", color: "#000", padding: "0 2px" },
      },
      { text: "G22" },
      { text: "G50" },
      { text: "F 300.0000" },
      { text: "H  4999" },
    ],
    [{ text: "G97" }, { text: "G80" }, { text: "G40.1 H  66 M" }],
    [
      {
        text: "G91",
        style: { background: "#0044aa", color: "#fff", padding: "0 2px" },
      },
      { text: "G98" },
      { text: "G50.2 D  66 M" },
    ],
    [{ text: "G69" }, { text: "G67" }, { text: "G13.1" }],
    [{ text: "G94" }, { text: "G54" }, { text: "G50.1 S  300" }],
    [{ text: "G71" }, { text: "G64" }, { text: "G43.7 REPEAT0/0" }],
    [{ text: "G40" }, { text: "G18" }, { text: "G15" }],
    [{ text: "G25" }, { text: "G69." }, { text: "1G05.5" }],
    [{ text: "HD.T  66" }, { text: "NX.T  0" }],
  ];

  // All softkeys same width — 12 equal slots
  const softkeyLabels = [
    "",
    "PRESET",
    "ORIGIN",
    "",
    "PTSPRE",
    "RUNPRE",
    "",
    "",
    "",
    "",
    "",
    "",
  ];
  const funcRow1 = ["POS", "PROG", "OFST", "CST1"];
  const funcRow2 = ["SYS", "MSG", "GRAH", "CST2"];

  return (
    <div style={styles.root}>
      {/* Title Bar */}
      <div style={styles.titleBar}>
        <span>CNC Screen Display Function - 10.91.75.152:8193</span>
        <span>— □ ✕</span>
      </div>

      {/* Menu Bar */}
      <div style={styles.menuBar}>
        {["File", "View", "Option", "Help"].map((m) => (
          <span key={m} style={{ cursor: "pointer" }}>
            {m}
          </span>
        ))}
      </div>

      {/* Actual Position label */}
      <div style={{ padding: "1px 4px", background: "#1a1a2e" }}>
        <span style={styles.actualPosLabel}>ACTUAL POSITION</span>
      </div>

      {/* SubTitle */}
      <div
        style={{
          ...styles.subTitle,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <span>VTC KELCH SUB</span>
        <span style={styles.progNumber}>000009126 N14020</span>
      </div>

      {/* TOP GRID */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr 68px",
          gap: "2px",
          marginTop: "2px",
        }}
      >
        <AxisPanel
          title="RELATIVE"
          axes={[
            { label: "X", value: "2131.162" },
            { label: "Z", value: "−885.318" },
            { label: "C", value: "282.176" },
          ]}
          uValue="0.006"
        />
        <AxisPanel
          title="ABSOLUTE"
          axes={[
            { label: "X", value: "3634.469" },
            { label: "Z", value: "−1349.268" },
            { label: "C", value: "354.000" },
          ]}
          uValue="1895.783"
        />
        <div style={styles.panel}>
          <div style={styles.panelHeader}>SERVO LOAD METER</div>
          <ServoBar axis="X" pct={6} color="red" />
          <ServoBar axis="Z" pct={31} color="yellow" />
          <ServoBar axis="C" pct={12} color="blue" />
          <div style={{ marginTop: "6px" }}>
            <ServoBar axis="V" pct={0} color="red" />
          </div>
        </div>
        {/* Right Buttons — same size */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "2px",
            padding: "2px",
          }}
        >
          {[
            { label: "ALL", bg: "#cccc00", color: "#000" },
            { label: "HANDLE", bg: "#335577", color: "#fff" },
            { label: "MONITO\nR", bg: "#335577", color: "#fff" },
          ].map(({ label, bg, color }) => (
            <div
              key={label}
              style={{
                background: bg,
                color,
                fontWeight: "bold",
                fontSize: "11px",
                padding: "5px 4px",
                border: "1px solid #888",
                textAlign: "center",
                cursor: "pointer",
                whiteSpace: "pre-line",
                lineHeight: "1.2",
                flex: 1,
              }}
            >
              {label}
            </div>
          ))}
        </div>
      </div>

      {/* MIDDLE GRID */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr 68px",
          gap: "2px",
          marginTop: "2px",
        }}
      >
        <AxisPanel
          title="MACHINE"
          axes={[
            { label: "X", value: "3634.469" },
            { label: "Z", value: "−885.333" },
            { label: "C", value: "0.605" },
          ]}
          uValue="1895.783"
        />
        <AxisPanel
          title="DISTANCE TO GO"
          axes={[
            { label: "X", value: "225.280" },
            { label: "Z", value: "0.000" },
            { label: "C", value: "0.000" },
          ]}
          uValue="0.000"
          valueStyle={styles.axisValueYellow}
        />
        <div style={styles.panel}>
          <div style={styles.panelHeader}>PROGRAM</div>
          <div
            style={{
              padding: "2px 4px",
              fontSize: "9.5px",
              color: "#cccccc",
              lineHeight: "1.45",
              height: "155px",
              overflow: "hidden",
            }}
          >
            {programLines.map((line, i) => (
              <div
                key={i}
                style={
                  line.active
                    ? { color: "#00ffff", background: "#003366" }
                    : { color: "#cccccc" }
                }
              >
                {line.text}
              </div>
            ))}
          </div>
        </div>
        <div />
      </div>

      {/* F + MODAL ROW */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "180px 1fr 68px",
          gap: "2px",
          marginTop: "2px",
        }}
      >
        <div style={styles.panel}>
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              padding: "2px 4px",
              borderTop: "1px solid #333",
            }}
          >
            <span
              style={{
                color: "#fff",
                fontSize: "13px",
                fontWeight: "bold",
                width: "20px",
              }}
            >
              F
            </span>
            <span
              style={{ color: "#00ff44", fontSize: "26px", fontWeight: "bold" }}
            >
              300
            </span>
            <span
              style={{ color: "#aaaaaa", fontSize: "10px", marginLeft: "2px" }}
            >
              MM/MIN
            </span>
          </div>
          <div
            style={{ padding: "1px 6px", fontSize: "10px", color: "#aaaaaa" }}
          >
            S <span style={{ color: "#cccccc" }}>0/MIN</span>
          </div>
          <div
            style={{ padding: "1px 6px", fontSize: "10px", color: "#aaaaaa" }}
          >
            SLM <span style={{ color: "#cccccc" }}>0%</span>
          </div>
          <div
            style={{
              padding: "2px 4px",
              borderTop: "1px solid #333",
              fontSize: "10px",
            }}
          >
            {[
              ["PARTS COUNT", "231"],
              ["RUN TIME", "503H21M49S"],
              ["CYCLE TIME", "0H52M46S"],
            ].map(([label, val]) => (
              <div
                key={label}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  margin: "1px 0",
                }}
              >
                <span style={{ color: "#aaaaaa" }}>{label}</span>
                <span style={{ color: "#00ff44" }}>{val}</span>
              </div>
            ))}
          </div>
        </div>
        <div style={styles.panel}>
          <div style={styles.panelHeader}>MODAL</div>
          <div
            style={{
              padding: "2px 4px",
              fontSize: "10px",
              lineHeight: "1.5",
              color: "#cccccc",
            }}
          >
            {modalCodes.map((row, i) => (
              <div
                key={i}
                style={{ display: "flex", gap: "4px", flexWrap: "wrap" }}
              >
                {row.map((item, j) => (
                  <span
                    key={j}
                    style={item.style || { color: "#00ff44", fontSize: "10px" }}
                  >
                    {item.text}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div />
      </div>

      {/* ── ALARM BAR ── exact Fanuc style: black bg, white text, no border flash */}
      <div
        style={{
          background: isAlarm ? "#1a0000" : "#000000",
          color: "#ffffff",
          fontSize: "11px",
          fontFamily: "'Courier New', monospace",
          fontWeight: "normal",
          padding: "3px 6px",
          marginTop: "2px",
          borderTop: isAlarm ? "1px solid #660000" : "1px solid #333",
          borderBottom: isAlarm ? "1px solid #660000" : "1px solid #333",
          letterSpacing: "0.5px",
          minHeight: "18px",
        }}
      >
        {ALARM_MESSAGES[alarmIndex].text}
      </div>

      {/* Input + Status Bar */}
      <div style={{ display: "flex", gap: "2px", marginTop: "1px" }}>
        <div
          style={{
            background: "#111",
            color: "#00ff44",
            fontSize: "11px",
            padding: "2px 6px",
            border: "1px solid #333",
            flex: 1,
          }}
        >
          A &gt;_
        </div>
        <div
          style={{
            background: "#111",
            border: "1px solid #333",
            padding: "2px 6px",
            fontSize: "10px",
            color: "#00ff44",
          }}
        >
          MEM SIRT MTN ***
        </div>
        <div
          style={{
            background: "#111",
            border: "1px solid #333",
            padding: "2px 6px",
            fontSize: "10px",
            color: "#fff",
          }}
        >
          12:18:36
        </div>
        <div
          style={{
            background: "#111",
            border: "1px solid #333",
            padding: "2px 6px",
            fontSize: "10px",
            color: "#00ffff",
          }}
        >
          PATH1
        </div>
      </div>

      {/* Softkeys — all equal width */}
      <div
        style={{
          display: "flex",
          gap: "2px",
          marginTop: "3px",
          background: "#222",
          padding: "3px",
        }}
      >
        {softkeyLabels.map((label, i) => (
          <div key={i} style={styles.softkey}>
            {label}
          </div>
        ))}
      </div>

      {/* Function Keys — all equal width */}
      <div
        style={{ background: "#cccccc", padding: "4px 6px", marginTop: "3px" }}
      >
        <div style={{ color: "#333", fontSize: "9px", marginBottom: "3px" }}>
          Function Key
        </div>
        <div style={{ display: "flex", gap: "4px", marginBottom: "3px" }}>
          {funcRow1.map((k) => (
            <div
              key={k}
              style={activeFunc === k ? styles.funckeyActive : styles.funckey}
              onClick={() => setActiveFunc(k)}
            >
              {k}
            </div>
          ))}
        </div>
        <div style={{ display: "flex", gap: "4px" }}>
          {funcRow2.map((k) => (
            <div
              key={k}
              style={activeFunc === k ? styles.funckeyActive : styles.funckey}
              onClick={() => setActiveFunc(k)}
            >
              {k}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
