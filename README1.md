# 주말 영화 & 공영자전거 보드
- 한 줄 소개 : 영화 상영작·박스오피스와 전국 공영자전거 실시간 정보를 함께 확인하려는 대학·기숙사 친구들을 위한 웹 보드
- 만든 사람 : 김성수(kimss07)
- 사이트 주소 : https://kimss07.github.io/web-final/
- 저장소 주소 : https://github.com/kimss07/web-final
- Velog 글 : https://velog.io/@kimss07/ (작성 후 실제 글 주소로 수정)
- 키 관리 : 키는 keys.js에 적어 저장소에 함께 올립니다(공개). 브라우저가 부르는 키는 어떻게 해도 배포 사이트에서 보이므로 무료 교육용 키만 씁니다.

## 페이지
| 페이지 | 파일 | 보여 주는 것 |
|---|---|---|
| 보드 | index.html, board.js, board.css | 실시간 상영 중 영화 목록, 평점 배지, 검색, 정렬, 찜 및 찜 모두 지우기 |
| 박스오피스 | boxoffice.html, boxoffice.js, boxoffice.css | 일별 박스오피스 순위 10편, 관객 수, TMDB 영화 포스터 매칭 |
| 상세 | detail.html, detail.js, detail.css | 포스터, 개봉일, 평점, 줄거리 및 목록에 없던 장르, 상영 시간(런타임) |
| 플러스원 | pages/kimss07/ | 전국 공영자전거 실시간 현황 조회 및 확인 |

## 사용 API
| API | 제공기관 | 대표 요청 주소(키 자리는 KEY) | 키 이름 | 쓰는 페이지 |
|---|---|---|---|---|
| TMDB | TMDB | https://api.themoviedb.org/3/movie/now_playing?api_key=KEY&language=ko-KR&region=KR | TMDB_KEY | 보드, 상세, 박스오피스(포스터) |
| KOBIS | 영화진흥위원회 | https://kobis.or.kr/kobisopenapi/webservice/rest/boxoffice/searchDailyBoxOfficeList.json?key=KEY&targetDt=YYYYMMDD | KOBIS_KEY | 박스오피스 |
| [개발계정]행정안전부 한국지역정보개발원_(전국 통합데이터) 전국 공영자전거 실시간 정보 | 행정안전부 한국지역정보개발원 | https://apis.data.go.kr/B551982/pbdo_v2?serviceKey=KEY | BIKE_KEY | 플러스원 |

## 기능 확인표
| 기능 | 상태(완성, 일부, 없음) | 시연 방법 |
|---|---|---|
| 1 TMDB 실시간 목록 | 일부 | 보드 페이지 접속 후 상영 중 영화 목록과 평점 배지 표시 확인 |
| 2 요청을 바꾸는 검색 | 일부 | 검색창에 검색어 입력 후 Enter로 재요청 및 결과 갱신 확인 |
| 3 정렬 2가지 | 일부 | 정렬 옵션 2가지를 선택해 목록 순서 변경 확인 |
| 4 상세 두 번째 호출(목록에 없던 정보 2개) | 일부 | 영화 카드 클릭 후 상세 페이지에서 장르·상영 시간 등 추가 정보 확인 |
| 5 찜과 찜 모두 지우기 | 일부 | 영화 찜 토글, 찜 목록 확인 및 찜 모두 지우기 동작 확인 |
| 6 KOBIS 박스오피스 + TMDB 영화 포스터 매칭 | 일부 | 박스오피스 페이지에서 순위 목록과 포스터 매칭 결과 확인 |
| 플러스원 페이지(키가 필요한 API) | 일부 | `pages/kimss07/` 접속 후 공영자전거 실시간 데이터 조회 확인 |
| 도전 과제(했다면 이름) | 없음 | 해당 시 기능 이름 및 시연 절차 기재 |

## 주고받은 페이지
보낸 PR(아웃바운드: 내 플러스원을 받아 간 사람)

| 받아 간 사람 아이디 | PR 링크 |
|---|---|
| 030-4aud | [(PR URL)](https://kimss07.github.io/web-final/pages/030-4aud/index.html) |
| chob334-cpu | [(PR URL)](https://kimss07.github.io/web-final/pages/chob334-cpu/index.html) |
| 2651017 | [(PR URL)](https://kimss07.github.io/web-final/pages/2651017/index.html) |
| 03hyunseok04-crypto | [(PR URL)](https://kimss07.github.io/web-final/pages/03hyunseok04-crypto/index.html) |
| ktw6678 | [(PR URL)](https://kimss07.github.io/web-final/pages/ktw6678/index.html) |
| 030-4aud | [(PR URL)](https://kimss07.github.io/web-final/pages/030-4aud/index.html) |

받은 PR(인바운드: 내 사이트 메뉴에 단 동료 페이지)

| 보낸 사람 아이디 | 페이지 이름 | PR 링크 |
|---|---|---|
| 030-4aud | SNS 인증 | [(PR URL)](https://kimss07.github.io/web-final/pages/030-4aud/index.html) |
| chob334-cpu | 자리요 | [(PR URL)](https://kimss07.github.io/web-final/pages/chob334-cpu/index.html) |
| 2651017 | 영화 OST-테마곡 아카이브 | [(PR URL)](https://kimss07.github.io/web-final/pages/2651017/index.html) |
| 03hyunseok04-crypto | 일석이조 | [(PR URL)](https://kimss07.github.io/web-final/pages/03hyunseok04-crypto/index.html) |
| ktw6678 | 스파이더맨 시네마 보드 | [(PR URL)](https://kimss07.github.io/web-final/pages/ktw6678/index.html) |
| 030-4aud |  | [(PR URL)](https://kimss07.github.io/web-final/pages/030-4aud/index.html) |

## 첫 사용자 의견과 고친 것
- 받은 의견 3줄 :
  1. 영화 검색 후 정렬(평점 내림차순 등)과 찜(하트) 버튼, 찜 개수 표시가 한 화면에 모여 있어 쓰기 편하다.
  2. 공영자전거 페이지에서 화면에 보이는 대여소 개수가 적게 느껴져 전체 목록을 한 번에 더 많이 보고 싶다.
  3. 검색창에서 Enter를 누르거나 찜 모두 지우기를 눌렀을 때 결과가 바로 갱신되는지 확인하기 쉽다.
- 고친 것 1개 : 공영자전거 목록 렌더링에서 30개까지만 자르던 `slice(0, 30)` 제한을 없애고 `numOfRows`를 늘려 더 많은 대여소가 화면에 표시되도록 수정함

## 생성형 AI 사용 내역 (없으면 "없음")
- `web-final` 저장소 구조와 파일 역할(`index.html`, `board.js`, `board.css`, `pages/kimss07/app.js`, `config.js` 등)을 파악하고 작업 순서를 잡는 데 도움을 받음
- GitHub Pages 배포 흐름을 이해하고 수정 사항이 실제 사이트에 반영되는 과정을 확인하는 데 도움을 받음
- 기획서(`plan/index.html`)와 `README.md` 작성 시 필요한 항목 구성과 설명 문구 초안을 잡는 데 도움을 받음
- 영화 보드(`index.html`)에 검색창(`Enter` 입력 시 조회), 정렬 선택 상자, 편수·찜 개수 표시, 찜 모두 지우기 버튼 구조를 배치하는 데 도움을 받음
- 영화 보드(`board.js`, `board.css`)에서 평점 내림차순 정렬, 평점 0일 때 "평점 없음" 처리, 카드 내 평점 배지와 하트(`♥`/`♡`) 찜 토글, 상세 페이지(`detail.html?id=`) 이동과 하트 버튼 클릭 분리 코드를 작성하는 데 도움을 받음
- 공공데이터포털 공영자전거 API(`pages/kimss07/app.js`) 연동 시 응답 JSON에서 행 배열을 추출하고 대여소명·위치·현황(`bcyclTpkctNocs` 등) 필드를 연결하는 데 도움을 받음
- 공영자전거 목록이 화면에 적게 뜨는 원인을 짚어 보고 `targets.slice(0, 30)` 제한과 `numOfRows` 설정을 점검해 전체 목록 출력과 검색 필터 동작을 다듬는 데 도움을 받음
- 동료 저장소(`03hyunseok04-crypto/web-final` 등)에 내 플러스원 폴더(`pages/kimss07/`)를 올릴 때 직접 푸시/업로드 제한으로 막히는 경우 Fork와 Pull Request(`PR`) 절차 및 `config.js` 메뉴 연결 방식을 정리하는 데 도움을 받음
- VS Code에서 커밋·푸시 후 커밋 옆에 뜨는 GitHub Actions 실패(`×`) 표시의 의미와 확인 방법을 알아보고, `README.md`의 첫 사용자 피드백·수정 내역 문구 초안을 잡는 데 도움을 받음
- AI가 제안한 코드와 문구를 그대로 쓰지 않고 직접 실행·검토하면서 프로젝트 구조와 과제 기준에 맞게 수정해 반영함 (`README.md`, `plan/index.html`, `index.html`, `board.js`, `board.css`, `pages/kimss07/app.js`)
