/* 페이지: 보드(index.html)   만든 사람: 김성수(kimss07)
   맡은 기능: TMDB 실시간 목록, 검색 요청, 평점 내림차순 정렬, 평점 표시, 찜 하트 및 찜 모두 지우기
   수업 밖 문법: 없음
   생성형 AI 사용 기록: 있음 (index.html, board.js, board.css 구성 작성) */

let currentMovies = [];
let currentSort = "rating-desc";

function updateLikedUI() {
  const likedIds = loadLiked().map(Number);
  const countEl = document.getElementById("liked-count");
  const clearBtn = document.getElementById("clear-liked-btn");

  if (countEl) {
    countEl.textContent = String(likedIds.length);
  }
  if (clearBtn) {
    clearBtn.disabled = likedIds.length === 0;
  }

  const buttons = document.querySelectorAll(".heart-btn");
  buttons.forEach(function (btn) {
    const movieId = Number(btn.dataset.id);
    const isLiked = likedIds.includes(movieId);
    btn.classList.toggle("is-liked", isLiked);
    btn.setAttribute("aria-pressed", String(isLiked));
    btn.textContent = isLiked ? "♥" : "♡";
    btn.title = isLiked ? "찜 해제" : "찜하기";
  });
}

function toggleLike(movieId) {
  const likedIds = loadLiked().map(Number);
  const exists = likedIds.includes(movieId);
  const nextIds = exists
    ? likedIds.filter(function (id) { return id !== movieId; })
    : likedIds.concat(movieId);

  saveLiked(nextIds);
  updateLikedUI();
}

function clearAllLikes() {
  saveLiked([]);
  updateLikedUI();
}

function getSortedMovies(list) {
  const copy = list.slice();
  if (currentSort === "rating-desc") {
    copy.sort(function (a, b) {
      const ra = Number(a.rating) || 0;
      const rb = Number(b.rating) || 0;
      return rb - ra;
    });
  } else if (currentSort === "title-asc") {
    copy.sort(function (a, b) {
      return String(a.title || "").localeCompare(String(b.title || ""), "ko");
    });
  }
  return copy;
}

function formatRating(rating) {
  const num = Number(rating);
  if (!num || num <= 0) {
    return "평점 없음";
  }
  return "★ " + num.toFixed(1);
}

function renderMovies() {
  const statusEl = document.getElementById("board-status-anchor");
  const boardEl = document.getElementById("movie-board");
  const likedIds = loadLiked().map(Number);

  if (!currentMovies || currentMovies.length === 0) {
    boardEl.innerHTML = "";
    setState(statusEl, "empty", "표시할 영화가 없습니다.");
    updateLikedUI();
    return;
  }

  setState(statusEl, "done", "");
  const sorted = getSortedMovies(currentMovies);

  boardEl.innerHTML = sorted.map(function (movie) {
    const idNum = Number(movie.id);
    const isLiked = likedIds.includes(idNum);
    const heartChar = isLiked ? "♥" : "♡";
    const safeTitle = escapeHTML(movie.title || "제목 없음");
    const safeYear = escapeHTML(movie.year || "연도 미상");
    const safeRating = escapeHTML(formatRating(movie.rating));
    const detailHref = "detail.html?id=" + encodeURIComponent(String(idNum));

    const posterHtml = movie.poster
      ? `<img class="card-poster" src="${escapeHTML(posterUrl(movie.poster, "w342"))}" alt="${safeTitle} 포스터">`
      : `<div class="card-poster-fallback" aria-hidden="true">${escapeHTML((movie.title || "?")[0])}</div>`;

    return `
      <article class="movie-card" data-id="${idNum}">
        <div class="poster-wrap">
          <a href="${detailHref}" class="poster-link" aria-label="${safeTitle} 상세 보기">
            ${posterHtml}
          </a>
          <button
            type="button"
            class="heart-btn ${isLiked ? "is-liked" : ""}"
            data-id="${idNum}"
            aria-pressed="${String(isLiked)}"
            title="${isLiked ? "찜 해제" : "찜하기"}"
          >${heartChar}</button>
        </div>
        <div class="card-body">
          <div class="card-meta">
            <span class="rating-badge">${safeRating}</span>
            <span class="year-text">${safeYear}</span>
          </div>
          <h2 class="card-title">
            <a href="${detailHref}">${safeTitle}</a>
          </h2>
        </div>
      </article>
    `;
  }).join("");

  updateLikedUI();
}

async function fetchBoardMovies(queryText) {
  const statusEl = document.getElementById("board-status-anchor");
  const boardEl = document.getElementById("movie-board");
  const trimmed = (queryText || "").trim();

  setState(statusEl, "loading", trimmed ? `"${trimmed}" 검색 결과를 불러오는 중입니다.` : "현재 상영 영화를 불러오는 중입니다.");
  boardEl.innerHTML = "";

  try {
    const url = trimmed
      ? tmdbUrl("search/movie", { query: trimmed, page: 1 })
      : tmdbUrl("movie/now_playing", { page: 1 });

    const data = await fetchJSON(url);
    const rawList = Array.isArray(data.results) ? data.results : [];
    currentMovies = rawList.map(toMovie);

    if (currentMovies.length === 0) {
      currentMovies = [];
      renderMovies();
      setState(statusEl, "empty", trimmed ? `"${trimmed}"에 대한 검색 결과가 없습니다.` : "상영 중인 영화가 없습니다.");
      return;
    }

    renderMovies();
  } catch (err) {
    currentMovies = [];
    boardEl.innerHTML = "";
    setState(statusEl, "error", "영화 목록을 불러오지 못했습니다(" + err.message + ")");
  }
}

function initBoard() {
  const searchForm = document.getElementById("search-form");
  const searchInput = document.getElementById("search-input");
  const resetBtn = document.getElementById("reset-btn");
  const sortSelect = document.getElementById("sort-select");
  const clearLikedBtn = document.getElementById("clear-liked-btn");
  const boardEl = document.getElementById("movie-board");

  if (sortSelect) {
    sortSelect.value = currentSort;
    sortSelect.addEventListener("change", function (e) {
      currentSort = e.target.value;
      renderMovies();
    });
  }

  if (searchForm && searchInput) {
    searchForm.addEventListener("submit", function (e) {
      e.preventDefault();
      fetchBoardMovies(searchInput.value);
    });
  }

  if (resetBtn && searchInput) {
    resetBtn.addEventListener("click", function () {
      searchInput.value = "";
      fetchBoardMovies("");
    });
  }

  if (clearLikedBtn) {
    clearLikedBtn.addEventListener("click", function () {
      clearAllLikes();
    });
  }

  if (boardEl) {
    boardEl.addEventListener("click", function (e) {
      const heartBtn = e.target.closest(".heart-btn");
      if (!heartBtn) return;
      e.preventDefault();
      e.stopPropagation();
      const movieId = Number(heartBtn.dataset.id);
      if (movieId) {
        toggleLike(movieId);
      }
    });
  }

  updateLikedUI();
  fetchBoardMovies("");
}

initBoard();
