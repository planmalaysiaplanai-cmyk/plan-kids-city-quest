(() => {
  const palette = {
    blue: ["#d9f5ff", "#28aee8"], purple: ["#eee1ff", "#8d5de7"], green: ["#e2ffd4", "#52bd58"],
    orange: ["#fff0c5", "#f39a24"], pink: ["#ffe0ef", "#e9579e"], teal: ["#d7fff8", "#22b9ad"]
  };
  const art = {
    school: '<rect x="27" y="37" width="66" height="45" rx="4"/><path d="M20 37 60 17l40 20"/><path d="M38 82V60h18v22M68 49h10v10H68M35 49h10v10H35" fill="none" stroke="#fff" stroke-width="5"/>',
    hospital: '<rect x="27" y="32" width="66" height="50" rx="6"/><path d="M52 40h16v14h14v14H68v14H52V68H38V54h14z" fill="#fff"/>',
    library: '<path d="M28 75h64M33 75V36l18-10v49M58 75V26l18 10v39" fill="none" stroke="#fff" stroke-width="7" stroke-linejoin="round"/><path d="M40 48h7M65 48h7" stroke="#fff" stroke-width="5"/>',
    playground: '<path d="M30 78V28M90 78V28M30 30h60M44 30l16 42 16-42" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M48 75h16" stroke="#fff" stroke-width="6"/>',
    house: '<path d="m22 48 38-30 38 30v35H22z"/><path d="M50 83V60h20v23M35 53h12v10H35M73 53h12v10H73" fill="none" stroke="#fff" stroke-width="5"/>',
    market: '<path d="M24 39h72l-7 12H31zM31 55v27h58V55"/><path d="M40 61v21M58 61v21M76 61v21" stroke="#fff" stroke-width="5"/>',
    bus: '<rect x="20" y="30" width="80" height="45" rx="10"/><path d="M28 42h64v17H28z" fill="#fff" opacity=".9"/><circle cx="38" cy="78" r="8"/><circle cx="82" cy="78" r="8"/>',
    train: '<rect x="22" y="31" width="76" height="46" rx="10"/><path d="M30 43h20v15H30zM56 43h30v15H56z" fill="#fff" opacity=".9"/><circle cx="39" cy="79" r="7"/><circle cx="81" cy="79" r="7"/>',
    bicycle: '<circle cx="34" cy="72" r="16" fill="none" stroke="#fff" stroke-width="6"/><circle cx="86" cy="72" r="16" fill="none" stroke="#fff" stroke-width="6"/><path d="M34 72 51 43h15l20 29M51 43l13 29M55 43h-9M75 43h12" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>',
    car: '<path d="M24 67 34 43h45l17 24v15H24z"/><path d="M39 46h33l9 17H31z" fill="#fff" opacity=".9"/><circle cx="40" cy="82" r="8"/><circle cx="80" cy="82" r="8"/>',
    tree: '<path d="M55 55h10v30H55z"/><circle cx="60" cy="33" r="22"/><circle cx="38" cy="49" r="18"/><circle cx="82" cy="49" r="18"/>',
    sun: '<circle cx="60" cy="52" r="20"/><path d="M60 18v12M60 74v12M26 52h12M82 52h12M36 28l9 9M75 67l9 9M84 28l-9 9M45 67l-9 9" stroke="#fff" stroke-width="6" stroke-linecap="round"/>',
    map: '<path d="m22 31 25-9 26 9 25-9v56l-25 9-26-9-25 9z" fill="none" stroke="#fff" stroke-width="6"/><path d="M47 22v56M73 31v56" stroke="#fff" stroke-width="5"/>',
    fire: '<rect x="27" y="40" width="66" height="38" rx="6"/><path d="M37 40V29h17v11M70 40V25h13v15" fill="none" stroke="#fff" stroke-width="5"/><circle cx="43" cy="81" r="7"/><circle cx="79" cy="81" r="7"/>',
    pool: '<path d="M25 52c8-8 16 8 24 0s16 8 24 0 16 8 24 0M25 70c8-8 16 8 24 0s16 8 24 0 16 8 24 0" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M60 20v21M49 31h22" stroke="#fff" stroke-width="6" stroke-linecap="round"/>',
    bin: '<path d="M35 35h50l-5 52H40zM31 35h58M48 25h24" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>',
    newspaper: '<rect x="26" y="25" width="68" height="62" rx="4"/><path d="M35 38h50M35 49h20M35 61h50M35 73h30" stroke="#fff" stroke-width="5"/>',
    helmet: '<path d="M28 67c0-29 14-44 32-44s32 15 32 44z"/><path d="M22 67h76v11H22z" fill="#fff" opacity=".9"/>',
    clock: '<circle cx="60" cy="55" r="30" fill="none" stroke="#fff" stroke-width="6"/><path d="M60 36v21l14 10" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>',
    calendar: '<rect x="27" y="29" width="66" height="57" rx="7"/><path d="M27 45h66M42 20v16M78 20v16M42 57h8M57 57h8M72 57h8M42 70h8M57 70h8" stroke="#fff" stroke-width="5" stroke-linecap="round"/>',
    calculator: '<rect x="32" y="23" width="56" height="65" rx="6"/><rect x="42" y="33" width="36" height="13" rx="2" fill="#fff"/><path d="M44 57h6M58 57h6M72 57h6M44 71h6M58 71h6M72 71h6" stroke="#fff" stroke-width="5" stroke-linecap="round"/>',
    rain: '<path d="M33 60h53c12 0 17-18 2-23-5-18-31-21-40-4-18-5-28 24-15 27z"/><path d="M43 75v10M60 75v10M77 75v10" stroke="#fff" stroke-width="6" stroke-linecap="round"/>',
    drone: '<path d="M42 50h36v20H42zM25 39l17 11M95 39 78 50M25 72l17-12M95 72 78 60" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/><circle cx="23" cy="37" r="8" fill="none" stroke="#fff" stroke-width="5"/><circle cx="97" cy="37" r="8" fill="none" stroke="#fff" stroke-width="5"/>',
    default: '<circle cx="60" cy="52" r="28" fill="none" stroke="#fff" stroke-width="6"/><path d="M60 32v20l15 12" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>'
  };

  const kindFor = (text) => {
    const rules = [[/school|learn|education/i,"school"],[/hospital|clinic|medical/i,"hospital"],[/library|book/i,"library"],[/playground|swing/i,"playground"],[/house|home|housing/i,"house"],[/market|shop|store/i,"market"],[/bus|transit/i,"bus"],[/train|rail/i,"train"],[/bicy|cycl/i,"bicycle"],[/motorcycle|car|parking|vehicle|traffic|road/i,"car"],[/tree|forest|park|garden|plant|green/i,"tree"],[/sunlight|solar|sun|heat/i,"sun"],[/map|zone|land use/i,"map"],[/fire|rescue/i,"fire"],[/swimming pool|pool/i,"pool"],[/rubbish|waste|recycl|bin/i,"bin"],[/newspaper|news/i,"newspaper"],[/helmet|safety gear/i,"helmet"],[/thermometer|temperature/i,"sun"],[/clock|time/i,"clock"],[/calendar|date/i,"calendar"],[/calculator|calculate/i,"calculator"],[/rainwater|rain|flood|water|drain/i,"rain"],[/drone/i,"drone"]];
    return (rules.find(([pattern]) => pattern.test(text)) || [null,"default"])[1];
  };

  window.visual9 = function (text) {
    const kind = kindFor(text);
    const [light, color] = palette[{school:"blue",hospital:"pink",library:"purple",playground:"green",house:"orange",market:"pink",bus:"orange",train:"blue",bicycle:"green",car:"blue",tree:"green",sun:"orange",map:"purple",fire:"pink",pool:"blue",bin:"teal",newspaper:"purple",helmet:"orange",clock:"purple",calendar:"blue",calculator:"green",rain:"blue",drone:"teal",default:"purple"}[kind] || "purple"];
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 110"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${light}"/><stop offset="1" stop-color="${color}"/></linearGradient></defs><rect x="4" y="4" width="112" height="102" rx="24" fill="url(#g)"/><g fill="${color}" stroke="${color}" stroke-linejoin="round">${art[kind] || art.default}</g></svg>`;
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  };
})();
