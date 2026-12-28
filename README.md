# getcrestai.com

크레스트(Crest Game Studio) 홈페이지. 빌드 도구 없이 HTML·CSS·JS만 써요. GitHub Pages로 배포해요.

## 바꾸면 안 되는 파일
- `CNAME`, `.nojekyll`, `app-ads.txt` (스토어·광고에 등록된 내용)
- `privacy/dorogamsi/` 주소와 본문 (겉모습만 사이트에 맞춤)

## 게임이 출시되면
`assets/games.js`에서 그 게임의 `play` 칸에 Google Play 주소를 넣어요. 모든 페이지의 「곧 출시」가 스토어 버튼으로 바뀌어요.

## 게임을 추가하려면
1. 그림을 `img/<게임 id>/`에 넣어요. WebP와 PNG(또는 JPG)를 같이 둬요. 휴대폰 스크린샷은 540×960이 알맞아요.
2. `games/<기존 게임>/index.html`을 복사해 `games/<게임 id>/index.html`을 만들고 글과 그림을 바꿔요. 「이 게임 문의하기」 버튼의 메일 제목에 든 게임 이름도 같이 바꿔요. 영어는 `en/games/<게임 id>/index.html`이에요.
3. `index.html`과 `en/index.html`의 게임 목록(`<ul class="cards">`)에 카드 하나를 추가해요.
4. 스토어에 올라갈 게임이면 `assets/games.js`에 한 줄을 추가해요.
5. 링크 공유용 그림(1200×630)은 `img/og/<게임 id>.png`로 넣어요.

제목용 픽셀 글꼴(`assets/fonts/galmuri11-subset.woff`)은 지금 쓰는 글자만 남긴 파일이에요. 새 제목에 없는 글자가 있으면 그 글자만 기본 글꼴로 보여요.

## 미리보기
```
python -m http.server 8000
```
그런 다음 http://localhost:8000 을 열어요.
