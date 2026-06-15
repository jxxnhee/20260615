const SERVICE_KEY = "d5a05e33460a5d992efc71615bb5533bf305fb4c63cc82c61c1f1e968ad52dd9";

document.getElementById("searchBtn").addEventListener("click", searchWifi);

async function searchWifi() {
  const keyword = document.getElementById("keyword").value.trim();

  if (!keyword) {
    alert("지역명을 입력해주세요.");
    return;
  }

  const result = document.getElementById("result");
  result.innerHTML = "검색 중...";

  const url =
    `https://apis.data.go.kr/1741000/free_wifi_info` +
    `?serviceKey=${encodeURIComponent(SERVICE_KEY)}` +
    `&pageNo=1` +
    `&numOfRows=20` +
    `&type=json`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    console.log(data);

    const items =
      data?.response?.body?.items || [];

    const filtered = items.filter(item =>
      JSON.stringify(item).includes(keyword)
    );

    if (filtered.length === 0) {
      result.innerHTML = "검색 결과가 없습니다.";
      return;
    }

    result.innerHTML = filtered.map(item => `
      <div class="card">
        <h3>${item.INSTL_PLACE_NM || "장소명 없음"}</h3>
        <p><strong>주소:</strong> ${item.REFINE_LOTNO_ADDR || item.REFINE_ROADNM_ADDR || "-"}</p>
        <p><strong>SSID:</strong> ${item.SSID || "-"}</p>
        <p><strong>제공사:</strong> ${item.SVC_PROVDR_NM || "-"}</p>
      </div>
    `).join("");

  } catch (error) {
    console.error(error);
    result.innerHTML = `
      오류가 발생했습니다.<br>
      CodePen에서는 CORS 문제로 인해 직접 호출이 차단될 수 있습니다.
    `;
  }
}
