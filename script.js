// Cloudflare Worker 엔드포인트 (이소윤 팀장 전담 접수 서버)
const WORKER_ENDPOINT = "https://siheung-prugio-leesoyun.mohanni1006.workers.dev/";

// 입지 · 교통망 · 배후수요 지도 데이터
const LOCATION_MAP_DATA = {
  location: {
    img: "images/location_map.jpg",
    alt: "시화MTV 푸르지오 디오션 거북섬 핵심 입지환경도",
    caption: "세계 최대 인공서핑장 웨이브파크 맨 앞자리 · 아쿠아펫랜드 · 해양생태과학관 · 보니타가 스트리트몰 인접"
  },
  traffic: {
    img: "images/traffic_map.jpg",
    alt: "시화MTV 푸르지오 디오션 광역 교통망",
    caption: "수도권제2순환고속도로(인천~안산 구간 추진) 송도 직결 · 평택시흥·영동고속도로 · 오이도역(4호선·수인선) 연계"
  },
  demand: {
    img: "images/demand_map.jpg",
    alt: "시화MTV 푸르지오 디오션 배후수요 분석도",
    caption: "산단 종사자 약 40만 명 · 인근 주거 배후수요 약 56만 세대(156만 명) · 대부도·오이도·거북섬 연 1,000만 관광객"
  }
};

// 시화MTV 푸르지오 디오션 오피스텔 16개 타입(584실) 제원 데이터 (교육자료 및 평면도 기준)
const UNIT_TYPE_DATA = {
  "53": [
    {
      floor: "53TA",
      title: "53TA 타입 (60실)",
      zones: ["1룸+거실+주방", "좌측 프라이빗 테라스", "듀플렉스 다락(2개소)"],
      img: "images/plan_53ta.jpg",
      exclusiveArea: "53.8765㎡ (약 16.29평)",
      supplyArea: "85.2729㎡",
      contractArea: "130.8119㎡",
      realArea: "약 22.64평",
      locationLine: "101~104동 1·6호 코너 라인",
      mdItems: "침실 1, 욕실 1, 거실·주방, 거실 좌측 프라이빗 테라스, 층고 4.5m 상층부 분리형 다락 2개소 적용으로 1~2인 가구 및 세컨드하우스에 최적화된 실속형 복층 구조입니다."
    },
    {
      floor: "53TB",
      title: "53TB 타입 (60실)",
      zones: ["1룸+거실+주방", "우측 프라이빗 테라스", "듀플렉스 다락(2개소)"],
      img: "images/plan_53tb.jpg",
      exclusiveArea: "53.8765㎡ (약 16.29평)",
      supplyArea: "85.7269㎡",
      contractArea: "131.2659㎡",
      realArea: "약 22.63평",
      locationLine: "101~104동 1·6호 코너 라인",
      mdItems: "침실 1, 욕실 1, 거실·주방, 주방·거실 우측 테라스, 상층부 2개 구역으로 나뉜 넓은 다락 공간을 갖추어 주거와 홈오피스 기능을 효율적으로 분리할 수 있습니다."
    },
    {
      floor: "53TC",
      title: "53TC 타입 (64실)",
      zones: ["1룸+거실+주방", "전면 파노라마 테라스", "듀플렉스 다락(2개소)"],
      img: "images/plan_53tc.jpg",
      exclusiveArea: "53.4655㎡ (약 16.17평)",
      supplyArea: "85.3719㎡",
      contractArea: "130.5635㎡",
      realArea: "약 22.48평",
      locationLine: "101~104동 1·6호 코너 라인",
      mdItems: "거실 정면부에 테라스를 배치해 탁 트인 개방감과 채광을 극대화했으며, 4.5m 층간높이의 듀플렉스 다락 2개소로 여유로운 공간 활용이 가능합니다."
    }
  ],
  "64": [
    {
      floor: "64TA1",
      title: "64TA1 타입 (59실)",
      zones: ["2룸(침실2)+거실", "전면 테라스", "듀플렉스 다락(2개소)"],
      img: "images/plan_64ta1.jpg",
      exclusiveArea: "64.0164㎡ (약 19.36평)",
      supplyArea: "100.7088㎡",
      contractArea: "154.8186㎡",
      realArea: "약 30.47평",
      locationLine: "101~104동 3·4호 전면 라인",
      mdItems: "침실 2개와 넓은 거실, 주방, 전면 테라스에 상층부 분리형 다락 2개소까지 더해 실사용 면적 약 30.47평의 아파트급 3~4인 가족 주거 공간을 구현했습니다."
    },
    {
      floor: "64TA2",
      title: "64TA2 타입 (59실)",
      zones: ["2룸(침실2)+거실", "전면 테라스", "듀플렉스 다락(2개소)"],
      img: "images/plan_64ta2.jpg",
      exclusiveArea: "64.0888㎡ (약 19.39평)",
      supplyArea: "100.6184㎡",
      contractArea: "154.7894㎡",
      realArea: "약 30.58평",
      locationLine: "101~104동 2·5호 전면 라인",
      mdItems: "2룸 구조와 거실 전면부 테라스, 상층부 2개 구역 다락 설계가 조화를 이루며, 직사각형 반듯한 공간 배치로 가구 배치가 수월한 인기 타입입니다."
    }
  ],
  "65std": [
    {
      floor: "65TB1",
      title: "65TB1 타입 (60실)",
      zones: ["2룸(침실2)+거실", "침실2 측면 테라스", "듀플렉스 다락(2개소)"],
      img: "images/plan_65tb1.jpg",
      exclusiveArea: "65.6050㎡ (약 19.84평)",
      supplyArea: "102.2529㎡",
      contractArea: "157.7054㎡",
      realArea: "약 31.26평",
      locationLine: "101~104동 3·4호 전면 라인",
      mdItems: "전용 65.60㎡의 넉넉한 2룸 평면에 침실2와 연결되는 프라이빗 측면 테라스, 상층부 대형 다락 2개소(실사용 약 31.26평)를 갖춘 주력 주거형 타입입니다."
    },
    {
      floor: "65TB2",
      title: "65TB2 타입 (60실)",
      zones: ["2룸(침실2)+거실", "침실2 측면 테라스", "듀플렉스 다락(2개소)"],
      img: "images/plan_65tb2.jpg",
      exclusiveArea: "65.5531㎡ (약 19.83평)",
      supplyArea: "102.1092㎡",
      contractArea: "157.5178㎡",
      realArea: "약 31.25평",
      locationLine: "101~104동 2·5호 전면 라인",
      mdItems: "침실 2개와 광폭 거실, 침실2 측면 테라스 및 복층 다락 2개소로 구성되어 실거주 만족도와 임대 선호도가 모두 높은 균형 잡힌 평면입니다."
    },
    {
      floor: "65TC1",
      title: "65TC1 타입 (59실)",
      zones: ["2룸(침실2)+거실", "침실1 측면 테라스", "듀플렉스 다락(2개소)"],
      img: "images/plan_65tc1.jpg",
      exclusiveArea: "65.0979㎡ (약 19.69평)",
      supplyArea: "102.2350㎡",
      contractArea: "157.2589㎡",
      realArea: "약 30.66평",
      locationLine: "101~104동 3·4호 전면 라인",
      mdItems: "침실1 측면부 테라스를 적용하여 안방의 개방감과 휴식 기능을 높였으며, 상층부 분리형 다락 2개소로 3룸 이상의 공간 활용도를 자랑합니다."
    },
    {
      floor: "65TC2",
      title: "65TC2 타입 (59실)",
      zones: ["2룸(침실2)+거실", "침실1 측면 테라스", "듀플렉스 다락(2개소)"],
      img: "images/plan_65tc2.jpg",
      exclusiveArea: "65.1703㎡ (약 19.72평)",
      supplyArea: "102.1415㎡",
      contractArea: "157.2266㎡",
      realArea: "약 30.69평",
      locationLine: "101~104동 2·5호 전면 라인",
      mdItems: "2룸+거실+주방 구조에 침실1 측면 테라스와 층고 4.5m 복층 다락 2개소(실사용 약 30.69평)가 결합된 쾌적한 주거형 오피스텔입니다."
    }
  ],
  "special": [
    {
      floor: "65GTB",
      title: "65GTB 타입 (5실 한정)",
      zones: ["2룸+거실+주방", "좌측 대형 광폭 테라스", "듀플렉스 다락(2개소)"],
      img: "images/plan_65gtb.jpg",
      exclusiveArea: "65.1703㎡ (약 19.72평)",
      supplyArea: "102.1415㎡",
      contractArea: "157.2266㎡",
      realArea: "약 38.36평",
      locationLine: "102~104동 3·4호 희소 라인",
      mdItems: "세대 좌측 전체를 길게 감싸는 대형 광폭 테라스가 적용되어 실사용 면적이 약 38.36평에 달하는 단 5실 한정 희소 특화 타입입니다."
    },
    {
      floor: "65GTC",
      title: "65GTC 타입 (5실 한정)",
      zones: ["2룸+거실+주방", "좌측 대형 광폭 테라스", "듀플렉스 다락(2개소)"],
      img: "images/plan_65gtc.jpg",
      exclusiveArea: "65.0979㎡ (약 19.69평)",
      supplyArea: "102.2350㎡",
      contractArea: "157.2588㎡",
      realArea: "약 38.38평",
      locationLine: "102~104동 3·4호 희소 라인",
      mdItems: "거실·침실1·침실2와 나란히 이어지는 초대형 광폭 테라스와 복층 다락 2개소로 리조트 펜트하우스급 야외 라이프를 누리는 5실 한정 상품입니다."
    },
    {
      floor: "65RG",
      title: "65RG 타입 (10실 한정)",
      zones: ["2룸+거실+주방", "좌측 외부계단형 발코니", "듀플렉스 다락(2개소)"],
      img: "images/plan_65rg.jpg",
      exclusiveArea: "65.5244㎡ (약 19.82평)",
      supplyArea: "102.8261㎡",
      contractArea: "158.2104㎡",
      realArea: "약 36.66평",
      locationLine: "102~104동 2~5호 저층부 특화",
      mdItems: "좌측 외부계단형 발코니와 2룸+거실, 상층부 다락 2개소(실사용 약 36.66평)를 결합해 단 10실만 공급되는 개성 있는 특화 평면입니다."
    },
    {
      floor: "66GTA",
      title: "66GTA 타입 (10실 한정)",
      zones: ["2룸+거실+주방", "최대 규모 광폭 테라스", "듀플렉스 다락(2개소)"],
      img: "images/plan_66gta.jpg",
      exclusiveArea: "66.5068㎡ (약 20.11평)",
      supplyArea: "103.4819㎡",
      contractArea: "159.6966㎡",
      realArea: "약 39.65평",
      locationLine: "102~104동 2~5호 희소 라인",
      mdItems: "65~66㎡군 중 가장 넓은 전용면적(66.50㎡)과 좌측 초대형 광폭 테라스를 결합해 실사용 면적이 약 39.65평에 이르는 프리미엄 10실 한정 타입입니다."
    },
    {
      floor: "67TB1",
      title: "67TB1 타입 (3실 한정)",
      zones: ["2룸+거실+주방", "침실2 측면 테라스", "듀플렉스 다락(2개소)"],
      img: "images/plan_67tb1.jpg",
      exclusiveArea: "67.6735㎡ (약 20.47평)",
      supplyArea: "105.8319㎡",
      contractArea: "163.0327㎡",
      realArea: "약 32.24평",
      locationLine: "101·104동 3·4호 3실 한정",
      mdItems: "일반형 중 최대 전용면적(67.67㎡)을 자랑하며, 넓은 거실과 2룸, 침실2 측면 테라스, 다락 2개소가 적용된 단 3실 한정 희소 타입입니다."
    },
    {
      floor: "67TB2",
      title: "67TB2 타입 (3실 한정)",
      zones: ["2룸+거실+주방", "침실2 측면 테라스", "듀플렉스 다락(2개소)"],
      img: "images/plan_67tb2.jpg",
      exclusiveArea: "67.6213㎡ (약 20.46평)",
      supplyArea: "105.5618㎡",
      contractArea: "162.7186㎡",
      realArea: "약 32.23평",
      locationLine: "101·104동 2·5호 3실 한정",
      mdItems: "전용 67.62㎡의 여유로운 실내 면적과 침실2 측면 테라스, 상층부 분리형 다락 2개소를 갖춘 단 3실 한정 프리미엄 상품입니다."
    },
    {
      floor: "119P",
      title: "119P 펜트하우스 (8실 한정)",
      zones: ["최상층 하이엔드 펜트", "파노라마 오션뷰", "실사용 약 53.80평"],
      img: "images/birdseye_night.jpg",
      exclusiveArea: "119.56㎡ (약 36.16평)",
      supplyArea: "184.50㎡(추정)",
      contractArea: "286.98㎡",
      realArea: "약 53.80평",
      locationLine: "101~104동 1·2호 최상층(8실)",
      mdItems: "시화MTV 푸르지오 디오션의 정점을 상징하는 최상층 펜트하우스(단 8실)로, 계약면적 286.98㎡·실사용 약 53.80평의 압도적 스케일과 영구 오션뷰를 선사합니다."
    }
  ]
};

document.addEventListener("DOMContentLoaded", () => {
  // 1. 헤더 스크롤 효과
  const siteHeader = document.getElementById("siteHeader");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 40) {
      siteHeader.classList.add("scrolled");
    } else {
      siteHeader.classList.remove("scrolled");
    }
  });

  // 2. 입지 · 교통망 · 배후수요 지도 스위처
  const mapTabBtns = document.querySelectorAll(".map-tab-btn");
  const locationMapImg = document.getElementById("locationMapImg");
  const locationMapCaption = document.getElementById("locationMapCaption");

  mapTabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      mapTabBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const key = btn.dataset.map;
      const data = LOCATION_MAP_DATA[key];
      if (data && locationMapImg && locationMapCaption) {
        locationMapImg.src = data.img;
        locationMapImg.alt = data.alt;
        locationMapCaption.textContent = data.caption;
      }
    });
  });

  // 3. 16개 타입 평면 스위처
  let currentBlock = "53";
  let currentFloorIdx = 0;

  const blockBtns = document.querySelectorAll(".block-btn");
  const floorPillsEl = document.getElementById("floorPills");
  const floorDetailCardEl = document.getElementById("floorDetailCard");

  function renderFloorSection() {
    const units = UNIT_TYPE_DATA[currentBlock];
    const activeUnit = units[currentFloorIdx];

    floorPillsEl.innerHTML = units
      .map(
        (item, idx) =>
          `<button type="button" class="floor-pill ${idx === currentFloorIdx ? "active" : ""}" data-idx="${idx}">${item.floor}</button>`
      )
      .join("");

    floorPillsEl.querySelectorAll(".floor-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentFloorIdx = Number(btn.dataset.idx);
        renderFloorSection();
      });
    });

    const zoneChipsHtml = activeUnit.zones
      .map((z) => `<span class="zone-chip">${z}</span>`)
      .join("");

    floorDetailCardEl.innerHTML = `
      <div class="floor-plan-box" id="openPlanLightbox">
        <span class="zoom-badge">클릭하여 평면도 확대</span>
        <img src="${activeUnit.img}" alt="${activeUnit.title} 평면도" onerror="this.src='images/hero_birdseye.jpg'" />
      </div>
      <div class="floor-info-box">
        <h3>${activeUnit.title}</h3>
        <div class="floor-zone-badges">${zoneChipsHtml}</div>
        <p class="floor-desc">배치 위치: <strong>${activeUnit.locationLine}</strong></p>
        <div class="spec-grid">
          <div class="spec-cell">
            <span>주거전용면적</span>
            <strong>${activeUnit.exclusiveArea}</strong>
          </div>
          <div class="spec-cell">
            <span>실사용면적 (다락·테라스 포함)</span>
            <strong>${activeUnit.realArea}</strong>
          </div>
          <div class="spec-cell">
            <span>공급면적</span>
            <strong>${activeUnit.supplyArea}</strong>
          </div>
          <div class="spec-cell">
            <span>계약면적</span>
            <strong>${activeUnit.contractArea}</strong>
          </div>
        </div>
        <div class="floor-md-list">
          <strong>공간 구성 및 특화 포인트</strong>
          <p>${activeUnit.mdItems}</p>
        </div>
      </div>
    `;

    const planBox = document.getElementById("openPlanLightbox");
    if (planBox) {
      planBox.addEventListener("click", () => {
        openLightbox(activeUnit.img, `${activeUnit.title} — ${activeUnit.zones.join(" · ")}`);
      });
    }
  }

  blockBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      blockBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentBlock = btn.dataset.block;
      currentFloorIdx = 0;
      renderFloorSection();
    });
  });

  renderFloorSection();

  // 4. 라이트박스 모달
  const lightboxModal = document.getElementById("lightboxModal");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxClose = document.getElementById("lightboxClose");

  function openLightbox(src, title) {
    lightboxImg.src = src;
    lightboxTitle.textContent = title;
    lightboxModal.classList.add("open");
    lightboxModal.setAttribute("aria-hidden", "false");
  }

  lightboxClose.addEventListener("click", () => {
    lightboxModal.classList.remove("open");
    lightboxModal.setAttribute("aria-hidden", "true");
  });

  lightboxModal.addEventListener("click", (e) => {
    if (e.target === lightboxModal) {
      lightboxModal.classList.remove("open");
    }
  });

  // 5. 방문 날짜 최소값(오늘) 제한 및 연락처 자동 하이픈
  const visitDateInput = document.getElementById("visitDate");
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  const dd = String(today.getDate()).padStart(2, "0");
  visitDateInput.min = `${yyyy}-${mm}-${dd}`;

  const guestPhoneInput = document.getElementById("guestPhone");
  guestPhoneInput.addEventListener("input", (e) => {
    const nums = e.target.value.replace(/\D/g, "");
    if (nums.length <= 3) {
      e.target.value = nums;
    } else if (nums.length <= 7) {
      e.target.value = `${nums.slice(0, 3)}-${nums.slice(3)}`;
    } else {
      e.target.value = `${nums.slice(0, 3)}-${nums.slice(3, 7)}-${nums.slice(7, 11)}`;
    }
  });

  // 6. 개인정보 약관 토글
  const privacyToggleBtn = document.getElementById("privacyToggleBtn");
  const privacyDetail = document.getElementById("privacyDetail");
  privacyToggleBtn.addEventListener("click", () => {
    privacyDetail.classList.toggle("open");
    privacyToggleBtn.textContent = privacyDetail.classList.contains("open") ? "닫기" : "내용보기";
  });

  // 7. 상담예약 폼 제출 및 Cloudflare Worker ({ discordPayload, smsPayload }) 전송
  const reservationForm = document.getElementById("reservationForm");
  const submitBtn = document.getElementById("submitBtn");
  const confirmModal = document.getElementById("confirmModal");
  const confirmSummary = document.getElementById("confirmSummary");
  const confirmCloseBtn = document.getElementById("confirmCloseBtn");

  reservationForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("guestName").value.trim();
    const phone = guestPhoneInput.value.trim();
    const purpose = document.getElementById("consultPurpose").value;
    const interestType = document.getElementById("interestBlock").value;
    const date = visitDateInput.value;
    const time = document.getElementById("visitTime").value;
    const memo = document.getElementById("guestMemo").value.trim();
    const agree = document.getElementById("privacyAgree").checked;

    if (!name || phone.length < 12 || !date || !time) {
      alert("성함, 연락처, 방문 희망 날짜 및 시간대를 모두 입력해 주세요.");
      return;
    }
    if (!agree) {
      alert("개인정보 수집 및 이용에 동의해 주세요.");
      return;
    }

    const nowIso = new Date().toISOString();

    // 1) 디스코드 웹훅용 페이로드 (푸르지오 딥그린 컬러 임베드)
    const discordPayload = {
      username: "시화MTV 푸르지오 디오션 상담알림",
      embeds: [
        {
          title: "🌊 [시화MTV 푸르지오 디오션] 신규 VIP 상담예약 접수",
          color: 0x00594c,
          fields: [
            { name: "담당자", value: "이소윤 팀장", inline: true },
            { name: "고객 성함", value: name, inline: true },
            { name: "연락처", value: phone, inline: true },
            { name: "상담 구분", value: purpose, inline: true },
            { name: "관심 평형·타입", value: interestType, inline: true },
            { name: "방문 희망일시", value: `${date} (${time})`, inline: true },
            { name: "문의사항", value: memo || "없음", inline: false }
          ],
          footer: { text: "시화MTV 푸르지오 디오션 · 이소윤 팀장 전용 랜딩페이지" },
          timestamp: nowIso
        }
      ]
    };

    // 2) 문자(SMS) 웹훅용 페이로드 (이소윤 팀장 010-2010-8563 수신)
    const smsText = `[시화MTV 푸르지오 디오션]\n신규 상담접수(이소윤 팀장)\n성함: ${name}\n연락처: ${phone}\n구분: ${purpose}\n평형: ${interestType}\n방문: ${date} ${time}${memo ? `\n메모: ${memo}` : ""}`;

    const smsPayload = {
      to: "010-2010-8563",
      receiver: "01020108563",
      text: smsText,
      message: smsText,
      content: smsText,
      project: "시화MTV 푸르지오 디오션",
      manager: "이소윤 팀장",
      name,
      phone,
      purpose,
      interestType,
      visitDate: date,
      visitTime: time,
      memo: memo || "",
      submittedAt: nowIso
    };

    submitBtn.disabled = true;
    const originalBtnText = submitBtn.innerHTML;
    submitBtn.innerHTML = "<span>접수 중입니다...</span>";

    try {
      const response = await fetch(WORKER_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ discordPayload, smsPayload })
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.error || `서버 응답 오류: ${response.status}`);
      }

      confirmSummary.innerHTML = `
        <strong>${name}</strong>님, 시화MTV 푸르지오 디오션 VIP 상담예약이 정상 접수되었습니다.<br /><br />
        · 상담구분: ${purpose}<br />
        · 관심평형: ${interestType}<br />
        · 방문일시: ${date} (${time})<br /><br />
        전담 <strong>이소윤 팀장(1800-2602)</strong>이 입력하신 연락처(<strong>${phone}</strong>)로 신속히 안내드리겠습니다.
      `;
      confirmModal.classList.add("open");
      reservationForm.reset();
    } catch (error) {
      console.error("Worker 전송 오류:", error);
      alert("일시적인 통신 지연이 발생했습니다. 이소윤 팀장 직통전화(1800-2602) 또는 문자(010-2010-8563)로 연락 주시면 즉시 안내해 드리겠습니다.");
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnText;
    }
  });

  confirmCloseBtn.addEventListener("click", () => {
    confirmModal.classList.remove("open");
  });
});