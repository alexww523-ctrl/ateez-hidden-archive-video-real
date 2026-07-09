# ATEEZ Hidden Archive QR Redeem Demo V6

GitHub + Netlify 배포용 데모입니다.

## 포함 기능
- `/` 메인 페이지: 전체 QR 등록 수 및 언락 미터 표시
- `/qr?code=ATZ-DEMO-200`: 실제 스캔 가능한 QR 생성
- `/redeem?code=ATZ-DEMO-200`: 코드 등록 + 영상 재생
- `/watch`: 영상만 단독 재생
- Netlify Functions + Netlify Blobs: 여러 기기에서 공유되는 등록 카운트 저장

## GitHub 배포 방법
1. 이 ZIP을 압축 해제합니다.
2. GitHub 새 repository를 만듭니다.
3. 압축 푼 폴더 안의 모든 파일을 repository 루트에 업로드합니다.
   - `index.html`, `qr.html`, `redeem.html`, `netlify.toml`, `package.json`이 루트에 바로 보여야 합니다.
4. Netlify에서 `Add new site` → `Import an existing project` → GitHub repository 연결
5. Build command는 비워두고, Publish directory는 `.` 로 둡니다.
6. 배포 후 아래 주소로 테스트합니다.

```
https://YOUR-SITE.netlify.app/qr?code=ATZ-DEMO-200
```

## 테스트 코드
같은 코드는 1회만 카운트됩니다. 여러 번 테스트하려면 코드를 바꿔주세요.

```
ATZ-DEMO-200
ATZ-DEMO-201
ATZ-DEMO-202
```

## 실제 영상 변경
`assets/ateez-demo-video.mp4` 파일을 교체하면 됩니다. 파일명을 바꿀 경우 `redeem.html`, `watch.html` 안의 경로도 같이 수정하세요.
