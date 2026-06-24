// ==========================================
// 1. 천안시 7월 가상 기상 데이터셋 (Mock Weather Dataset)
// ==========================================
// 7월 특유의 장마, 폭염, 강풍(태풍) 환경을 고루 배치한 시나리오 데이터입니다.
const julyWeatherData = [
  { day: 1, dayOfWeek: "수", temp: 28, tempMax: 31, tempMin: 23, humidity: 62, rainProb: 10, precipitation: 0, windSpeed: 1.8, windDir: "남동풍", weather: "sunny", desc: "맑음", summary: "맑고 온화하여 야외 활동을 하기에 쾌적합니다." },
  { day: 2, dayOfWeek: "목", temp: 29, tempMax: 32, tempMin: 24, humidity: 65, rainProb: 20, precipitation: 0, windSpeed: 2.3, windDir: "남동풍", weather: "sunny", desc: "맑음", summary: "햇볕이 강하므로 낮 시간대 야외 활동 시 자외선 차단에 유의하세요." },
  { day: 3, dayOfWeek: "금", temp: 27, tempMax: 30, tempMin: 23, humidity: 70, rainProb: 40, precipitation: 2, windSpeed: 3.4, windDir: "남서풍", weather: "windy", desc: "바람 강함", summary: "바람이 다소 강하게 붑니다. 소지품 관리에 유의하세요. (풍속 3m/s↑ 경고)" },
  { day: 4, dayOfWeek: "토", temp: 26, tempMax: 29, tempMin: 22, humidity: 85, rainProb: 80, precipitation: 15, windSpeed: 2.1, windDir: "남풍", weather: "rainy", desc: "비 (장마 시작)", summary: "본격적인 장마가 시작됩니다. 외출 시 튼튼한 우산을 챙기세요." },
  { day: 5, dayOfWeek: "일", temp: 25, tempMax: 27, tempMin: 23, humidity: 95, rainProb: 90, precipitation: 35, windSpeed: 2.8, windDir: "남남동풍", weather: "rainy", desc: "집중호우", summary: "천안 지역에 많은 장맛비가 내립니다. 상습 침수 구역 통행에 주의하세요." },
  { day: 6, dayOfWeek: "월", temp: 26, tempMax: 28, tempMin: 22, humidity: 90, rainProb: 70, precipitation: 12, windSpeed: 2.4, windDir: "남동풍", weather: "rainy", desc: "흐리고 비", summary: "지속적인 강수로 도로가 미끄러우니 교통안전에 유의하세요." },
  { day: 7, dayOfWeek: "화", temp: 24, tempMax: 26, tempMin: 21, humidity: 92, rainProb: 95, precipitation: 75, windSpeed: 5.6, windDir: "남서풍", weather: "rainy", desc: "태풍 영향 (폭풍우)", summary: "태풍 간접 영향으로 거센 폭풍우가 몰아칩니다. 외출을 자제해 주세요. (풍속 5m/s↑ 위험)" },
  { day: 8, dayOfWeek: "수", temp: 26, tempMax: 28, tempMin: 22, humidity: 88, rainProb: 60, precipitation: 8, windSpeed: 3.2, windDir: "서풍", weather: "windy", desc: "바람불고 흐림", summary: "태풍이 물러가며 바람이 여전히 강하게 붑니다. 낙하물에 주의하세요. (풍속 3m/s↑ 경고)" },
  { day: 9, dayOfWeek: "목", temp: 28, tempMax: 31, tempMin: 23, humidity: 75, rainProb: 30, precipitation: 0, windSpeed: 1.5, windDir: "서북서풍", weather: "cloudy", desc: "흐림", summary: "비는 소강 상태를 보이나 구름이 많고 후텁지근한 날씨입니다." },
  { day: 10, dayOfWeek: "금", temp: 29, tempMax: 32, tempMin: 24, humidity: 78, rainProb: 20, precipitation: 0, windSpeed: 1.2, windDir: "북서풍", weather: "cloudy", desc: "구름 많음", summary: "기온이 오르면서 다소 습해 불쾌지수가 상승할 수 있습니다." },
  { day: 11, dayOfWeek: "토", temp: 31, tempMax: 34, tempMin: 25, humidity: 72, rainProb: 10, precipitation: 0, windSpeed: 1.7, windDir: "동풍", weather: "sunny", desc: "폭염 주의", summary: "낮 기온이 34도까지 올라 덥습니다. 충분한 수분을 섭취하세요." },
  { day: 12, dayOfWeek: "일", temp: 32, tempMax: 35, tempMin: 26, humidity: 70, rainProb: 10, precipitation: 0, windSpeed: 2.0, windDir: "남동풍", weather: "sunny", desc: "폭염 주의보", summary: "폭염 경보 수준의 무더위입니다. 가급적 실내 활동을 권장합니다." },
  { day: 13, dayOfWeek: "월", temp: 30, tempMax: 33, tempMin: 25, humidity: 82, rainProb: 60, precipitation: 5, windSpeed: 2.2, windDir: "남풍", weather: "rainy", desc: "소나기", summary: "오후에 대기 불안정으로 강한 소나기가 내릴 수 있습니다." },
  { day: 14, dayOfWeek: "화", temp: 29, tempMax: 31, tempMin: 24, humidity: 85, rainProb: 50, precipitation: 1, windSpeed: 3.8, windDir: "남서풍", weather: "windy", desc: "강한 바람", summary: "돌풍을 동반한 바람이 붑니다. 현수막 및 간판 안전에 유의하세요. (풍속 3m/s↑ 경고)" },
  { day: 15, dayOfWeek: "수", temp: 27, tempMax: 29, tempMin: 23, humidity: 90, rainProb: 80, precipitation: 25, windSpeed: 2.5, windDir: "남동풍", weather: "rainy", desc: "장마 전선 남하", summary: "다시 장마 전선이 활성화되어 전국적으로 비가 내립니다." },
  { day: 16, dayOfWeek: "목", temp: 26, tempMax: 28, tempMin: 23, humidity: 92, rainProb: 85, precipitation: 42, windSpeed: 2.9, windDir: "남남동풍", weather: "rainy", desc: "장맛비 지속", summary: "천안 동남구 일대 산사태 우려 지역은 기상 상황에 주의하세요." },
  { day: 17, dayOfWeek: "금", temp: 27, tempMax: 30, tempMin: 24, humidity: 88, rainProb: 40, precipitation: 3, windSpeed: 1.6, windDir: "남풍", weather: "cloudy", desc: "흐림/비 그침", summary: "비가 그쳐가며 습도가 매우 높아 텁텁한 날씨가 이어집니다." },
  { day: 18, dayOfWeek: "토", temp: 30, tempMax: 33, tempMin: 25, humidity: 80, rainProb: 30, precipitation: 0, windSpeed: 1.9, windDir: "서풍", weather: "sunny", desc: "점차 맑아짐", summary: "장마가 일시 소강상태를 보이며 햇볕이 드러나 기온이 상승합니다." },
  { day: 19, dayOfWeek: "일", temp: 32, tempMax: 35, tempMin: 25, humidity: 75, rainProb: 20, precipitation: 0, windSpeed: 2.1, windDir: "동풍", weather: "sunny", desc: "매우 무더움", summary: "높은 습도와 강한 햇볕으로 체감 기온이 36도에 육박합니다." },
  { day: 20, dayOfWeek: "월", temp: 31, tempMax: 33, tempMin: 26, humidity: 82, rainProb: 30, precipitation: 0, windSpeed: 1.4, windDir: "남남서풍", weather: "cloudy", desc: "흐리고 찜통더위", summary: "열대야 현상이 발생할 수 있으니 수면 중 적절한 온도를 유지하세요." },
  { day: 21, dayOfWeek: "화", temp: 29, tempMax: 31, tempMin: 24, humidity: 87, rainProb: 70, precipitation: 20, windSpeed: 2.8, windDir: "동남동풍", weather: "rainy", desc: "비 온 뒤 흐림", summary: "대기 불안정으로 돌발성 강수가 내린 뒤 후텁지근한 상태가 계속됩니다." },
  { day: 22, dayOfWeek: "수", temp: 28, tempMax: 30, tempMin: 23, humidity: 80, rainProb: 40, precipitation: 0, windSpeed: 5.1, windDir: "남서풍", weather: "windy", desc: "강풍 발생", summary: "태풍의 전조 현상으로 매우 강한 바람이 붑니다. 시설물 관리에 만전을 기하세요. (풍속 5m/s↑ 위험)" },
  { day: 23, dayOfWeek: "목", temp: 25, tempMax: 27, tempMin: 22, humidity: 95, rainProb: 95, precipitation: 85, windSpeed: 6.2, windDir: "남남서풍", weather: "rainy", desc: "태풍 상륙 (폭풍우)", summary: "태풍이 천안 인근을 관통 중입니다. 실외 절대 외출 금지 및 안전 구역에 대피하세요. (풍속 5m/s↑ 위험)" },
  { day: 24, dayOfWeek: "금", temp: 27, tempMax: 29, tempMin: 23, humidity: 85, rainProb: 50, precipitation: 10, windSpeed: 4.1, windDir: "서북서풍", weather: "windy", desc: "바람 강하고 개임", summary: "태풍 경보는 해제되었으나 여전히 돌풍이 붑니다. 낙하물 피해를 조심하세요. (풍속 3m/s↑ 경고)" },
  { day: 25, dayOfWeek: "토", temp: 29, tempMax: 32, tempMin: 24, humidity: 75, rainProb: 20, precipitation: 0, windSpeed: 2.0, windDir: "북서풍", weather: "sunny", desc: "맑아짐", summary: "태풍이 완전히 빠져나가 하늘이 맑게 갭니다. 바람도 잦아듭니다." },
  { day: 26, dayOfWeek: "일", temp: 31, tempMax: 34, tempMin: 25, humidity: 70, rainProb: 15, precipitation: 0, windSpeed: 1.5, windDir: "동풍", weather: "sunny", desc: "무더위 시작", summary: "본격적인 한여름 찜통 무더위가 시작됩니다. 선글라스와 모자를 착용하세요." },
  { day: 27, dayOfWeek: "월", temp: 32, tempMax: 35, tempMin: 26, humidity: 73, rainProb: 10, precipitation: 0, windSpeed: 1.2, windDir: "동남풍", weather: "sunny", desc: "폭염 경보", summary: "불쾌지수가 매우 높은 무더운 하루입니다. 야외 육체 활동을 중단하고 휴식하세요." },
  { day: 28, dayOfWeek: "화", temp: 33, tempMax: 36, tempMin: 27, humidity: 68, rainProb: 10, precipitation: 0, windSpeed: 1.1, windDir: "남풍", weather: "sunny", desc: "최고조 폭염", summary: "올해 최고 기온을 기록하는 폭염입니다. 한낮 온열질환(열사병) 예방에 힘쓰세요." },
  { day: 29, dayOfWeek: "수", temp: 31, tempMax: 34, tempMin: 26, humidity: 76, rainProb: 30, precipitation: 0, windSpeed: 1.9, windDir: "남남서풍", weather: "cloudy", desc: "흐리고 무더움", summary: "밤사이 기온이 25도 이상 유지되는 열대야 현상이 예상됩니다." },
  { day: 30, dayOfWeek: "목", temp: 30, tempMax: 33, tempMin: 25, humidity: 82, rainProb: 50, precipitation: 5, windSpeed: 2.2, windDir: "남동풍", weather: "rainy", desc: "소나기", summary: "낮 기온이 상승하면서 오후 한때 천안 서북구 일대에 소나기가 지날 예정입니다." },
  { day: 31, dayOfWeek: "금", temp: 28, tempMax: 31, tempMin: 24, humidity: 85, rainProb: 40, precipitation: 0, windSpeed: 3.1, windDir: "서풍", weather: "windy", desc: "구름 많고 강풍", summary: "7월의 마지막 날은 구름이 많이 끼고 다소 강한 바람이 불겠습니다. (풍속 3m/s↑ 경고)" }
];

// Wind Direction Compass angle map
const windDirectionsAngle = {
  "북풍": 180,
  "북동풍": 225,
  "동풍": 270,
  "동남풍": 315,
  "남동풍": 315,
  "남남동풍": 335,
  "남풍": 0,
  "남서풍": 45,
  "남남서풍": 25,
  "서풍": 90,
  "서북서풍": 115,
  "북서풍": 135
};

// ==========================================
// 2. 불쾌지수 계산 로직 (Discomfort Index)
// ==========================================
function calculateDiscomfortIndex(temp, humidity) {
  // 공식: DI = 0.81 * Temp + 0.01 * Humid * (0.99 * Temp - 14.3) + 46.3
  const di = 0.81 * temp + 0.01 * humidity * (0.99 * temp - 14.3) + 46.3;
  let level = "낮음";
  let tip = "대부분의 사람들이 쾌적함을 느끼는 수준입니다.";
  let color = "var(--color-normal)";
  let percent = Math.min(Math.max((di - 50) * 2.5, 10), 100); // UI progress bar % mapping

  if (di >= 80) {
    level = "매우 높음";
    tip = "전원 매우 불쾌감을 느끼는 단계입니다. 실내 냉방을 가동하고 휴식을 취하세요.";
    color = "var(--color-danger)";
  } else if (di >= 75) {
    level = "높음";
    tip = "반수 이상의 사람들이 불쾌감을 느낍니다. 에어컨 가동 및 수분 섭취가 권장됩니다.";
    color = "var(--color-warning)";
  } else if (di >= 68) {
    level = "보통";
    tip = "일부 예민한 사람들이 불쾌감을 느낄 수 있는 정도입니다.";
    color = "var(--color-sunny)";
  }

  return {
    score: di.toFixed(1),
    level: level,
    tip: tip,
    color: color,
    percent: percent
  };
}

// ==========================================
// 3. 동적 날씨 배경 이펙트 발생기
// ==========================================
function setWeatherEffect(weatherType) {
  const bg = document.getElementById("dynamic-bg");
  const container = document.getElementById("animation-container");
  
  // Reset classes and container
  bg.className = "";
  container.innerHTML = "";

  if (weatherType === "sunny") {
    bg.className = "bg-sunny";
    // Add sun rays element
    const sunRay = document.createElement("div");
    sunRay.className = "sun-ray";
    container.appendChild(sunRay);
  } 
  else if (weatherType === "rainy") {
    bg.className = "bg-rainy";
    // Spawn falling rain drops
    const maxDrops = 40;
    for (let i = 0; i < maxDrops; i++) {
      const drop = document.createElement("div");
      drop.className = "rain-drop";
      drop.style.left = `${Math.random() * 100}vw`;
      drop.style.animationDelay = `${Math.random() * 1.5}s`;
      drop.style.animationDuration = `${0.6 + Math.random() * 0.8}s`;
      container.appendChild(drop);
    }
  } 
  else if (weatherType === "windy") {
    bg.className = "bg-windy";
    // Spawn moving wind drift lines
    const maxLines = 8;
    for (let i = 0; i < maxLines; i++) {
      const line = document.createElement("div");
      line.className = "wind-line";
      line.style.top = `${20 + Math.random() * 60}%`;
      line.style.width = `${100 + Math.random() * 200}px`;
      line.style.animationDelay = `${Math.random() * 2}s`;
      line.style.animationDuration = `${1.5 + Math.random() * 1.5}s`;
      container.appendChild(line);
    }
  } 
  else {
    // Cloudy
    bg.className = "bg-cloudy";
  }
}

// ==========================================
// 4. 대시보드 데이터 바인딩 로직
// ==========================================
let activeDay = 1;

function updateDashboard(dayNum) {
  activeDay = dayNum;
  const data = julyWeatherData.find(d => d.day === dayNum);
  if (!data) return;

  // Header update
  document.getElementById("slider-day-num").innerText = data.day;
  document.getElementById("dayRangeSlider").value = data.day;

  // Main Card Update
  document.getElementById("date-text").innerText = `7월 ${data.day}일 (${data.dayOfWeek})`;
  document.getElementById("temp-val").innerText = data.temp;
  document.getElementById("temp-max").innerText = data.tempMax;
  document.getElementById("temp-min").innerText = data.tempMin;
  document.getElementById("weather-desc").innerText = data.desc;
  document.getElementById("weather-summary").innerText = data.summary;
  document.getElementById("humidity-val").innerText = `${data.humidity}%`;
  document.getElementById("rain-prob").innerText = `${data.rainProb}%`;
  document.getElementById("wind-val").innerText = `${data.windSpeed} m/s (${data.windDir})`;

  // Weather Icon Change
  const icon = document.getElementById("main-weather-icon");
  icon.className = "weather-large-icon"; // Reset
  
  if (data.weather === "sunny") {
    icon.setAttribute("data-lucide", "sun");
    icon.classList.add("text-sunny");
  } else if (data.weather === "rainy") {
    icon.setAttribute("data-lucide", "cloud-rain");
    icon.classList.add("text-rainy");
  } else if (data.weather === "windy") {
    icon.setAttribute("data-lucide", "wind");
    icon.classList.add("text-windy");
  } else {
    icon.setAttribute("data-lucide", "cloud");
    icon.classList.add("text-cloudy");
  }
  lucide.createIcons(); // Trigger Lucide replacement

  // Background animation change
  setWeatherEffect(data.weather);

  // Discomfort Index card update
  const diResult = calculateDiscomfortIndex(data.temp, data.humidity);
  document.getElementById("discomfort-score").innerText = diResult.score;
  const discomfortBadge = document.getElementById("discomfort-badge");
  discomfortBadge.innerText = diResult.level;
  discomfortBadge.className = "badge-level"; // Reset
  
  const discomfortBar = document.getElementById("discomfort-bar");
  discomfortBar.style.width = `${diResult.percent}%`;
  
  if (diResult.level === "매우 높음") {
    discomfortBadge.classList.add("danger");
    discomfortBar.style.background = "var(--color-danger)";
  } else if (diResult.level === "높음") {
    discomfortBadge.classList.add("warning");
    discomfortBar.style.background = "var(--color-warning)";
  } else if (diResult.level === "보통") {
    discomfortBadge.classList.add("normal");
    discomfortBar.style.background = "var(--color-sunny)";
  } else {
    discomfortBadge.classList.add("normal");
    discomfortBar.style.background = "var(--color-normal)";
  }
  document.getElementById("discomfort-tip").innerText = diResult.tip;

  // Wind warning & Card updates (Crucial Threshold Checks)
  const alertBanner = document.getElementById("wind-alert-banner");
  const alertTitle = document.getElementById("alert-title");
  const alertDesc = document.getElementById("alert-desc");
  const windLevelBadge = document.getElementById("wind-level-badge");
  const windStatusCard = document.getElementById("wind-status-card");
  const windMsg = document.getElementById("wind-alert-msg");
  
  // Compass Needle rotation
  const compassNeedle = document.getElementById("compass-needle");
  const rotAngle = windDirectionsAngle[data.windDir] || 0;
  compassNeedle.style.transform = `rotate(${rotAngle}deg)`;

  // Reset wind styles
  windLevelBadge.className = "badge-level";
  windStatusCard.className = "glass-card index-card";
  alertBanner.className = "alert-banner hidden";

  if (data.windSpeed >= 5.0) {
    // Danger Threshold: 5m/s or higher
    windLevelBadge.innerText = "위험";
    windLevelBadge.classList.add("danger");
    windStatusCard.classList.add("danger-glow");
    windMsg.innerHTML = `<strong>위험 수준의 강풍 발생!</strong><br>바람이 매우 강하여 안전사고가 일어날 수 있으니, 시설물을 고정하고 외출을 삼가해 주십시오.`;
    
    // Show top warning banner
    alertBanner.classList.remove("hidden");
    alertBanner.classList.add("danger");
    alertTitle.innerText = `⚠️ 강풍 위험 경보 (풍속 ${data.windSpeed} m/s)`;
    alertDesc.innerText = "시설물 결박 상태를 수시로 체크하시고 야외 노출물은 실내로 대피시키기 바랍니다.";
  } 
  else if (data.windSpeed >= 3.0) {
    // Warning Threshold: 3m/s or higher
    windLevelBadge.innerText = "경고";
    windLevelBadge.classList.add("warning");
    windStatusCard.classList.add("warning-glow");
    windMsg.innerHTML = `<strong>강풍 경고 단계입니다.</strong><br>가로수 흔들림, 소지품 날림 현상이 발생합니다. 건물 옥상이나 위험 지역 방문 시 발걸음에 유의하세요.`;
    
    // Show top warning banner
    alertBanner.classList.remove("hidden");
    alertBanner.classList.add("warning");
    alertTitle.innerText = `💨 강풍 주의보 경고 (풍속 ${data.windSpeed} m/s)`;
    alertDesc.innerText = "야외 간판, 가판대 고정에 힘써주시고, 외출 시 낙하물 낙하 등에 대비하시기 바랍니다.";
  } 
  else {
    // Normal / Gentle Breeze
    windLevelBadge.innerText = "보통";
    windLevelBadge.classList.add("normal");
    windMsg.innerHTML = `현재 풍속은 ${data.windSpeed} m/s로 안전한 범위입니다. 남동풍 계열의 온화한 바람이 대기를 순환시키고 있습니다.`;
  }

  // Outdoor activity recommendations
  const guide = document.getElementById("guide-text");
  if (data.windSpeed >= 5.0) {
    guide.innerText = "🚨 강풍과 비바람 위험이 있는 날입니다. 천안 독립기념관, 우정박물관 등 야외 견학을 취소하고 실내 미술관이나 거실에서 휴식하세요.";
  } else if (data.weather === "rainy") {
    guide.innerText = "☔ 장마철 비로 인해 야외 산책은 부적합합니다. 실내 독서나 카페 방문, 실내 복합 문화 공간 탐색을 적극 권장합니다.";
  } else if (data.tempMax >= 34) {
    guide.innerText = "🥵 폭염 특보가 발효된 상태입니다. 야외 체육 활동(등산, 조깅)은 피하시고 시원한 도서관이나 에어컨이 잘 설치된 실내 센터를 방문하세요.";
  } else {
    guide.innerText = "🌳 천안 삼거리 공원이나 각원사 태조산 산책로를 걸어보기 아주 좋은 날씨입니다. 예쁜 풍경을 사진으로 남기기에 좋습니다.";
  }

  // Sync Calendar Grid selection
  const gridItems = document.querySelectorAll(".grid-day-item");
  gridItems.forEach(item => {
    const day = parseInt(item.dataset.day);
    if (day === dayNum) {
      item.classList.add("active");
    } else {
      item.classList.remove("active");
    }
  });
}

// ==========================================
// 5. 31일 달력 그리드 익스플로러 빌더
// ==========================================
function buildCalendarGrid() {
  const grid = document.getElementById("daysGrid");
  grid.innerHTML = "";

  julyWeatherData.forEach(d => {
    const btn = document.createElement("div");
    btn.className = "grid-day-item";
    btn.dataset.day = d.day;
    
    // Add visual indicator borders for wind speed to guide user tests!
    if (d.windSpeed >= 5.0) {
      btn.classList.add("danger-wind");
    } else if (d.windSpeed >= 3.0) {
      btn.classList.add("warning-wind");
    }

    // Mini icon mapping
    let iconName = "sun";
    if (d.weather === "rainy") iconName = "cloud-rain";
    else if (d.weather === "windy") iconName = "wind";
    else if (d.weather === "cloudy") iconName = "cloud";

    btn.innerHTML = `
      <span class="day-number">7/${d.day}(${d.dayOfWeek})</span>
      <i data-lucide="${iconName}" class="grid-mini-icon ${d.windSpeed >= 5.0 ? 'text-danger' : d.windSpeed >= 3.0 ? 'text-amber' : d.weather === 'rainy' ? 'text-info' : 'text-sunny'}"></i>
      <span class="grid-temp">${d.tempMax}° / ${d.tempMin}°</span>
    `;

    btn.addEventListener("click", () => {
      updateDashboard(d.day);
    });

    grid.appendChild(btn);
  });
  lucide.createIcons();
}

// ==========================================
// 6. Chart.js 데이터 시각화 렌더러
// ==========================================
let tempChart = null;
let rainChart = null;

function renderCharts() {
  const days = julyWeatherData.map(d => `${d.day}일`);
  const maxTemps = julyWeatherData.map(d => d.tempMax);
  const minTemps = julyWeatherData.map(d => d.tempMin);
  const windSpeeds = julyWeatherData.map(d => d.windSpeed);
  const precipitations = julyWeatherData.map(d => d.precipitation);

  // 1) Temperature & Wind Chart (Dual-Axis)
  const ctx1 = document.getElementById("tempWindChart").getContext("2d");
  tempChart = new Chart(ctx1, {
    type: "line",
    data: {
      labels: days,
      datasets: [
        {
          label: "최고 기온 (°C)",
          data: maxTemps,
          borderColor: "rgba(239, 68, 68, 0.85)",
          backgroundColor: "rgba(239, 68, 68, 0.1)",
          borderWidth: 2.5,
          tension: 0.3,
          yAxisID: "y-temp",
          pointRadius: 2,
          pointHoverRadius: 6
        },
        {
          label: "최저 기온 (°C)",
          data: minTemps,
          borderColor: "rgba(30, 144, 255, 0.85)",
          backgroundColor: "rgba(30, 144, 255, 0.05)",
          borderWidth: 2.5,
          tension: 0.3,
          yAxisID: "y-temp",
          pointRadius: 2,
          pointHoverRadius: 6
        },
        {
          label: "풍속 (m/s)",
          data: windSpeeds,
          borderColor: "rgba(20, 184, 166, 0.85)",
          backgroundColor: "transparent",
          borderWidth: 2.5,
          borderDash: [4, 4],
          tension: 0.2,
          yAxisID: "y-wind",
          pointRadius: 3,
          pointHoverRadius: 7,
          pointBackgroundColor: julyWeatherData.map(d => d.windSpeed >= 5.0 ? "#ef4444" : d.windSpeed >= 3.0 ? "#fbbf24" : "rgba(20, 184, 166, 0.85)")
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: {
        mode: "index",
        intersect: false
      },
      plugins: {
        legend: {
          labels: { color: "#e2e8f0", font: { size: 10 } }
        },
        tooltip: {
          padding: 10,
          backgroundColor: "rgba(15, 23, 42, 0.9)",
          titleColor: "#fff",
          bodyColor: "#cbd5e1",
          borderColor: "rgba(255, 255, 255, 0.1)",
          borderWidth: 1
        }
      },
      scales: {
        x: {
          grid: { color: "rgba(255, 255, 255, 0.05)" },
          ticks: { color: "#94a3b8", font: { size: 9 } }
        },
        "y-temp": {
          type: "linear",
          position: "left",
          min: 15,
          max: 40,
          grid: { color: "rgba(255, 255, 255, 0.05)" },
          ticks: { color: "#f1f5f9", callback: value => `${value}°C` }
        },
        "y-wind": {
          type: "linear",
          position: "right",
          min: 0,
          max: 8,
          grid: { drawOnChartArea: false }, // Prevent overlapping grid lines
          ticks: { color: "#2dd4bf", callback: value => `${value}m/s` }
        }
      },
      onClick: (e, elements) => {
        if (elements.length > 0) {
          const index = elements[0].index;
          updateDashboard(index + 1);
        }
      }
    }
  });

  // 2) Precipitation Bar Chart
  const ctx2 = document.getElementById("precipitationChart").getContext("2d");
  rainChart = new Chart(ctx2, {
    type: "bar",
    data: {
      labels: days,
      datasets: [
        {
          label: "강수량 (mm)",
          data: precipitations,
          backgroundColor: julyWeatherData.map(d => d.precipitation > 50 ? "rgba(30, 144, 255, 0.8)" : "rgba(30, 144, 255, 0.4)"),
          borderColor: "rgba(30, 144, 255, 0.9)",
          borderWidth: 1,
          borderRadius: 4
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          labels: { color: "#e2e8f0", font: { size: 10 } }
        },
        tooltip: {
          padding: 10,
          backgroundColor: "rgba(15, 23, 42, 0.9)"
        }
      },
      scales: {
        x: {
          grid: { color: "rgba(255, 255, 255, 0.05)" },
          ticks: { color: "#94a3b8", font: { size: 9 } }
        },
        y: {
          grid: { color: "rgba(255, 255, 255, 0.05)" },
          ticks: { color: "#f1f5f9", callback: value => `${value}mm` }
        }
      },
      onClick: (e, elements) => {
        if (elements.length > 0) {
          const index = elements[0].index;
          updateDashboard(index + 1);
        }
      }
    }
  });
}

// ==========================================
// 7. 초기화 이벤트 리스너 등록
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  // 1) 달력 그리드 생성
  buildCalendarGrid();

  // 2) 7월 1일 기본 대시보드 로드
  updateDashboard(1);

  // 3) 차트 렌더링
  renderCharts();

  // 4) 슬라이더 컨트롤 연동
  const slider = document.getElementById("dayRangeSlider");
  slider.addEventListener("input", (e) => {
    updateDashboard(parseInt(e.target.value));
  });
});
