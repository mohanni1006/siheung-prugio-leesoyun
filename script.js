// Cloudflare Worker 엔드포인트 (이소윤 팀장 전담 접수 서버)
const WORKER_ENDPOINT = "https://siheung-prugio-leesoyun.mohanni1006.workers.dev/";

// 시화MTV 푸르지오 디오션 오피스텔 15개 타입(576실) 제원 데이터 (간결 키워드 구성)
const UNIT_TYPE_DATA = {
  "53": [
    {
      floor: "53TA",
      title: "53TA 타입 (60실)",
      zones: ["1룸+거실+주방", "좌측 프라이빗 테라스", "듀플렉스 다락(2개소)"],
      img: "images/53 TA.jpg",
      exclusiveArea: "53.8765㎡ (약 16.29평)",
      supplyArea: "85.2729㎡",
      contractArea: "130.8119㎡",
      realArea: "약 22.64평",
      locationLine: "101~104동 1·6호 코너 라인",
      keyPoints: ["침실 1 · 욕실 1 · 거실·주방", "거실 좌측 테라스", "층고 4.5m 분리형 다락 2개소", "1~2인 가구 · 세컨드하우스 추천"]
    },
    {
      floor: "53TB",
      title: "53TB 타입 (60실)",
      zones: ["1룸+거실+주방", "우측 프라이빗 테라스", "듀플렉스 다락(2개소)"],
      img: "images/53 TB.jpg",
      exclusiveArea: "53.8765㎡ (약 16.29평)",
      supplyArea: "85.7269㎡",
      contractArea: "131.2659㎡",
      realArea: "약 22.63평",
      locationLine: "101~104동 1·6호 코너 라인",
      keyPoints: ["침실 1 · 욕실 1 · 거실·주방", "주방·거실 우측 테라스", "상층부 2개 구역 다락", "주거·홈오피스 공간 분리"]
    },
    {
      floor: "53TC",
      title: "53TC 타입 (64실)",
      zones: ["1룸+거실+주방", "전면 파노라마 테라스", "듀플렉스 다락(2개소)"],
      img: "images/53 TC.jpg",
      exclusiveArea: "53.4655㎡ (약 16.17평)",
      supplyArea: "85.3719㎡",
      contractArea: "130.5635㎡",
      realArea: "약 22.48평",
      locationLine: "101~104동 1·6호 코너 라인",
      keyPoints: ["침실 1 · 욕실 1 · 거실·주방", "거실 정면부 테라스", "층고 4.5m 복층 다락 2개소", "채광·개방감 극대화"]
    }
  ],
  "64": [
    {
      floor: "64TA1",
      title: "64TA1 타입 (59실)",
      zones: ["2룸(침실2)+거실", "전면 테라스", "듀플렉스 다락(2개소)"],
      img: "images/64 TA1.jpg",
      exclusiveArea: "64.0164㎡ (약 19.36평)",
      supplyArea: "100.7088㎡",
      contractArea: "154.8186㎡",
      realArea: "약 30.47평",
      locationLine: "101~104동 3·4호 전면 라인",
      keyPoints: ["침실 2 · 욕실 1 · 광폭 거실", "거실 전면 프라이빗 테라스", "상층부 분리형 다락 2개소", "실사용 약 30.47평 아파트급 구조"]
    },
    {
      floor: "64TA2",
      title: "64TA2 타입 (59실)",
      zones: ["2룸(침실2)+거실", "전면 테라스", "듀플렉스 다락(2개소)"],
      img: "images/64 TA2.jpg",
      exclusiveArea: "64.0888㎡ (약 19.39평)",
      supplyArea: "100.6184㎡",
      contractArea: "154.7894㎡",
      realArea: "약 30.58평",
      locationLine: "101~104동 2·5호 전면 라인",
      keyPoints: ["침실 2 · 욕실 1 · 거실·주방", "거실 전면 테라스", "상층부 2개 구역 다락", "반듯한 직사각형 공간 배치"]
    }
  ],
  "65std": [
    {
      floor: "65TB1",
      title: "65TB1 타입 (60실)",
      zones: ["2룸(침실2)+거실", "침실2 측면 테라스", "듀플렉스 다락(2개소)"],
      img: "images/65 TB1.jpg",
      exclusiveArea: "65.6050㎡ (약 19.84평)",
      supplyArea: "102.2529㎡",
      contractArea: "157.7054㎡",
      realArea: "약 31.26평",
      locationLine: "101~104동 3·4호 전면 라인",
      keyPoints: ["전용 65.60㎡ 넉넉한 2룸", "침실2 연결 측면 테라스", "상층부 대형 다락 2개소", "실사용 약 31.26평 주력 평면"]
    },
    {
      floor: "65TB2",
      title: "65TB2 타입 (60실)",
      zones: ["2룸(침실2)+거실", "침실2 측면 테라스", "듀플렉스 다락(2개소)"],
      img: "images/65 TB2.jpg",
      exclusiveArea: "65.5531㎡ (약 19.83평)",
      supplyArea: "102.1092㎡",
      contractArea: "157.5178㎡",
      realArea: "약 31.25평",
      locationLine: "101~104동 2·5호 전면 라인",
      keyPoints: ["침실 2 · 광폭 거실·주방", "침실2 측면 테라스", "복층 다락 2개소 설계", "실거주·임대 선호도 우수"]
    },
    {
      floor: "65TC1",
      title: "65TC1 타입 (59실)",
      zones: ["2룸(침실2)+거실", "침실1 측면 테라스", "듀플렉스 다락(2개소)"],
      img: "images/65 TC1.jpg",
      exclusiveArea: "65.0979㎡ (약 19.69평)",
      supplyArea: "102.2350㎡",
      contractArea: "157.2589㎡",
      realArea: "약 30.66평",
      locationLine: "101~104동 3·4호 전면 라인",
      keyPoints: ["침실 2 · 욕실 1 · 거실·주방", "안방(침실1) 측면 테라스", "상층부 분리형 다락 2개소", "3룸 이상 공간 활용도"]
    },
    {
      floor: "65TC2",
      title: "65TC2 타입 (59실)",
      zones: ["2룸(침실2)+거실", "침실1 측면 테라스", "듀플렉스 다락(2개소)"],
      img: "images/65 TC2.jpg",
      exclusiveArea: "65.1703㎡ (약 19.72평)",
      supplyArea: "102.1415㎡",
      contractArea: "157.2266㎡",
      realArea: "약 30.69평",
      locationLine: "101~104동 2·5호 전면 라인",
      keyPoints: ["침실 2 · 욕실 1 · 거실·주방", "침실1 측면 프라이빗 테라스", "층고 4.5m 다락 2개소", "실사용 약 30.69평 쾌적 설계"]
    }
  ],
  "special": [
    {
      floor: "65GTB",
      title: "65GTB 타입 (5실 한정)",
      zones: ["2룸+거실+주방", "좌측 대형 광폭 테라스", "듀플렉스 다락(2개소)"],
      img: "images/65 GTB.jpg",
      exclusiveArea: "65.1703㎡ (약 19.72평)",
      supplyArea: "102.1415㎡",
      contractArea: "157.2266㎡",
      realArea: "약 38.36평",
      locationLine: "102~104동 3·4호 희소 라인",
      keyPoints: ["좌측 전체 대형 광폭 테라스", "실사용 약 38.36평 압도적 면적", "상층부 다락 2개소", "단 5실 한정 희소 특화 타입"]
    },
    {
      floor: "65GTC",
      title: "65GTC 타입 (5실 한정)",
      zones: ["2룸+거실+주방", "좌측 대형 광폭 테라스", "듀플렉스 다락(2개소)"],
      img: "images/65 GTC.jpg",
      exclusiveArea: "65.0979㎡ (약 19.69평)",
      supplyArea: "102.2350㎡",
      contractArea: "157.2588㎡",
      realArea: "약 38.38평",
      locationLine: "102~104동 3·4호 희소 라인",
      keyPoints: ["거실·침실 연계 초대형 테라스", "실사용 약 38.38평 리조트형", "복층 다락 2개소", "단 5실 한정 프리미엄"]
    },
    {
      floor: "65RG",
      title: "65RG 타입 (10실 한정)",
      zones: ["2룸+거실+주방", "좌측 외부계단형 발코니", "듀플렉스 다락(2개소)"],
      img: "images/65 RG.jpg",
      exclusiveArea: "65.5244㎡ (약 19.82평)",
      supplyArea: "102.8261㎡",
      contractArea: "158.2104㎡",
      realArea: "약 36.66평",
      locationLine: "102~104동 2~5호 저층부 특화",
      keyPoints: ["좌측 외부계단형 발코니", "실사용 약 36.66평 특화 평면", "상층부 다락 2개소", "단 10실 한정 공급"]
    },
    {
      floor: "66GTA",
      title: "66GTA 타입 (10실 한정)",
      zones: ["2룸+거실+주방", "최대 규모 광폭 테라스", "듀플렉스 다락(2개소)"],
      img: "images/66 GTA.jpg",
      exclusiveArea: "66.5068㎡ (약 20.11평)",
      supplyArea: "103.4819㎡",
      contractArea: "159.6966㎡",
      realArea: "약 39.65평",
      locationLine: "102~104동 2~5호 희소 라인",
      keyPoints: ["좌측 초대형 광폭 테라스", "실사용 약 39.65평 최대 체감면적", "상층부 다락 2개소", "단 10실 한정 하이엔드"]
    },
    {
      floor: "67TB1",
      title: "67TB1 타입 (3실 한정)",
      zones: ["2룸+거실+주방", "침실2 측면 테라스", "듀플렉스 다락(2개소)"],
      img: "images/67 TB1.jpg",
      exclusiveArea: "67.6735㎡ (약 20.47평)",
      supplyArea: "105.8319㎡",
      contractArea: "163.0327㎡",
      realArea: "약 32.24평",
      locationLine: "101·104동 3·4호 3실 한정",
      keyPoints: ["일반형 최대 전용 67.67㎡", "침실2 측면 프라이빗 테라스", "상층부 다락 2개소", "단 3실 한정 희소 라인"]
    },
    {
      floor: "67TB2",
      title: "67TB2 타입 (3실 한정)",
      zones: ["2룸+거실+주방", "침실2 측면 테라스", "듀플렉스 다락(2개소)"],
      img: "images/67 TB2.jpg",
      exclusiveArea: "67.6213㎡ (약 20.46평)",
      supplyArea: "105.5618㎡",
      contractArea: "162.7186㎡",
      realArea: "약 32.23평",
      locationLine: "101·104동 2·5호 3실 한정",
      keyPoints: ["전용 67.62㎡ 여유로운 실내", "침실2 측면 테라스", "상층부 분리형 다락 2개소", "단 3실 한정 프리미엄"]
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

  // 2. 라이트박스 모달 (입지도·갤러리·평면도 공용 확대)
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

  document.querySelectorAll(".zoomable-map").forEach((el) => {
    el.addEventListener("click", () => {
      const img = el.querySelector("img");
      if (img) {
        openLightbox(img.src, el.dataset.title || img.alt);
      }
    });
  });

  lightboxClose.addEventListener("click", () => {
    lightboxModal.classList.remove("open");
    lightboxModal.setAttribute("aria-hidden", "true");
  });

  lightboxModal.addEventListener("click", (e) => {
    if (e.target === lightboxModal) {
      lightboxModal.classList.remove("open");
    }
  });

  // 3. 15개 타입 평면 스위처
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

    const keyTagsHtml = activeUnit.keyPoints
      .map((k) => `<span>✓ ${k}</span>`)
      .join("");

    floorDetailCardEl.innerHTML = `
      <div class="floor-plan-box" id="openPlanLightbox">
        <span class="zoom-badge">클릭하여 평면도 확대</span>
        <img src="${activeUnit.img}" alt="${activeUnit.title} 평면도" onerror="this.src='images/항공조감도.jpg'" />
      </div>
      <div class="floor-info-box">
        <h3>${activeUnit.title}</h3>
        <div class="floor-zone-badges">${zoneChipsHtml}</div>
        <p class="floor-desc">배치 라인: <strong>${activeUnit.locationLine}</strong></p>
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
        <div class="floor-key-tags">${keyTagsHtml}</div>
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

  // 4. 방문 날짜 최소값(오늘) 제한 및 연락처 자동 하이픈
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

  // 5. 개인정보 약관 토글
  const privacyToggleBtn = document.getElementById("privacyToggleBtn");
  const privacyDetail = document.getElementById("privacyDetail");
  privacyToggleBtn.addEventListener("click", () => {
    privacyDetail.classList.toggle("open");
    privacyToggleBtn.textContent = privacyDetail.classList.contains("open") ? "닫기" : "내용보기";
  });

  // 6. 상담예약 폼 제출 및 Cloudflare Worker ({ discordPayload, smsPayload }) 전송
  const reservationForm = document.getElementById("reservationForm");
  const submitBtn = document.getElementById("submitBtn");
  const confirmModal = document.getElementById("confirmModal");
  const confirmSummary = document.getElementById("confirmSummary");
  const confirmCloseBtn = document.getElementById("confirmCloseBtn");

  reservationForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("guestName").value.trim();
    const phone = guestPhoneInput.value.trim();
    const date = visitDateInput.value;
    const time = document.getElementById("visitTime").value;
    const memo = document.getElementById("guestMemo").value.trim();
    const agree = document.getElementById("privacyAgree").checked;

    if (!name || phone.length < 12 || !date) {
      alert("성함, 연락처, 방문 희망 날짜를 모두 입력해 주세요.");
      return;
    }
    if (!agree) {
      alert("개인정보 수집 및 이용에 동의해 주세요.");
      return;
    }

    const nowIso = new Date().toISOString();
    const visitScheduleText = time ? `${date} (${time})` : `${date} (시간 미지정)`;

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
            { name: "방문 희망일시", value: visitScheduleText, inline: true },
            { name: "문의사항", value: memo || "없음", inline: false }
          ],
          footer: { text: "시화MTV 푸르지오 디오션 · 이소윤 팀장 전용 랜딩페이지" },
          timestamp: nowIso
        }
      ]
    };

    // 2) 문자(SMS) 웹훅용 페이로드 (이소윤 팀장 010-2010-8563 수신)
    const smsText = `[시화MTV 푸르지오 디오션]\n신규 상담접수(이소윤 팀장)\n성함: ${name}\n연락처: ${phone}\n방문: ${date}${time ? ` ${time}` : ""}${memo ? `\n문의: ${memo}` : ""}`;

    const smsPayload = {
      to: "010-2010-8563",
      receiver: "010-2010-8563",
      text: smsText,
      message: smsText,
      content: smsText,
      project: "시화MTV 푸르지오 디오션",
      manager: "이소윤 팀장",
      name,
      phone,
      visitDate: date,
      visitTime: time || "",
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
        · 방문일시: ${visitScheduleText}${memo ? `<br />· 문의사항: ${memo}` : ""}<br /><br />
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

  // 7. 접속 시 안내 팝업창 (images/popup.png 자동 노출 및 오늘 하루 보지 않기)
  const entryPopup = document.getElementById("entryPopup");
  const entryPopupImg = document.getElementById("entryPopupImg");
  const entryPopupLink = document.getElementById("entryPopupLink");
  const popupHideTodayBtn = document.getElementById("popupHideTodayBtn");
  const popupCloseBtn = document.getElementById("popupCloseBtn");

  if (entryPopup) {
    const POPUP_STORAGE_KEY = "prugio_popup_hide_date";
    const todayStr = `${yyyy}-${mm}-${dd}`;
    const hiddenDate = localStorage.getItem(POPUP_STORAGE_KEY);

    const closeEntryPopup = () => {
      entryPopup.classList.remove("open");
      entryPopup.setAttribute("aria-hidden", "true");
    };

    if (entryPopupImg) {
      const fallbacks = ["images/popup.PNG", "images/popup.jpg", "images/popup.JPG"];
      let fallbackIdx = 0;
      entryPopupImg.addEventListener("error", () => {
        if (fallbackIdx < fallbacks.length) {
          entryPopupImg.src = fallbacks[fallbackIdx++];
        } else {
          closeEntryPopup();
        }
      });
    }

    if (hiddenDate !== todayStr) {
      entryPopup.classList.add("open");
      entryPopup.setAttribute("aria-hidden", "false");
    }

    if (entryPopupLink) {
      entryPopupLink.addEventListener("click", () => {
        closeEntryPopup();
      });
    }

    if (popupHideTodayBtn) {
      popupHideTodayBtn.addEventListener("click", () => {
        localStorage.setItem(POPUP_STORAGE_KEY, todayStr);
        closeEntryPopup();
      });
    }

    if (popupCloseBtn) {
      popupCloseBtn.addEventListener("click", closeEntryPopup);
    }

    entryPopup.addEventListener("click", (e) => {
      if (e.target === entryPopup) {
        closeEntryPopup();
      }
    });
  }
});
