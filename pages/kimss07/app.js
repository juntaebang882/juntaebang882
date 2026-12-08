function renderStations(rows) {
  const result = document.getElementById("result");
  if (!result) {
    return;
  }

  const filterInput = getSearchInput();
  const keyword = filterInput ? filterInput.value.trim().toLowerCase() : "";

  const targets = keyword
    ? rows.filter((item) => JSON.stringify(item).toLowerCase().includes(keyword))
    : rows;

  if (targets.length === 0) {
    setState(result, "empty", "찾은 결과가 없습니다.");
    return;
  }

  setState(result, "done", "");

  const cards = targets.map((row) => {
    const stationName = pickFirstValue(row, FIELD_MAP.nameKeys, "대여소 정보 없음");
    const stationAddr = pickFirstValue(row, FIELD_MAP.addrKeys, "주소 정보 없음");
    const bikeCount = pickFirstValue(row, FIELD_MAP.countKeys, "-");

    return (
      '<article class="bike-card">' +
      "<h2>" + escapeHTML(stationName) + "</h2>" +
      "<p>위치: " + escapeHTML(stationAddr) + "</p>" +
      "<p>현황: " + escapeHTML(bikeCount) + "</p>" +
      "</article>"
    );
  });

  result.innerHTML = '<div class="bike-grid">' + cards.join("") + "</div>";
}
