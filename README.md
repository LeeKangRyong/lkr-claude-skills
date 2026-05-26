# lkr-claude-skills

Claude Code 커스텀 스킬 모음입니다.

## 스킬 목록

| 스킬 | 설명 | 트리거 | 필수 연동 |
|------|------|--------|----------|
| [school-graduation-ppt](./school-graduation-ppt) | 졸업작품 계획서 PDF + GitHub URL → Figma 발표 슬라이드 자동 생성 | PDF + GitHub URL + "PPT 만들어줘" | Figma MCP |

---

## 사전 준비

### Figma MCP 연동 (`school-graduation-ppt` 필수)

이 스킬은 Figma에 슬라이드를 직접 생성합니다. Figma MCP가 연결되지 않으면 동작하지 않습니다.

[figma.com](https://www.figma.com) 계정을 준비한 후, 아래 두 방법 중 하나로 설정하세요.

#### oh-my-claudecode 사용

```
/oh-my-claudecode:mcp-setup
```

명령 실행 후 안내에 따라 Figma 계정으로 로그인합니다.

#### OMC 없이 직접 설정

터미널에서 실행:

```bash
claude plugin install figma@claude-plugins-official
```

이후 Claude Code를 재시작하고, `/plugin` → Installed 탭 → figma 선택 → Figma 계정으로 인증을 완료합니다.

> 참고: [Figma 공식 가이드](https://help.figma.com/hc/en-us/articles/39888612464151)

---

## 설치 방법

### macOS / Linux

```bash
# 특정 스킬 설치
curl -sSL https://raw.githubusercontent.com/LeeKangRyong/lkr-claude-skills/main/install.sh | bash -s school-graduation-ppt

# 또는 레포 클론 후 스크립트 실행
git clone https://github.com/LeeKangRyong/lkr-claude-skills.git
cd lkr-claude-skills
./install.sh school-graduation-ppt
```

### Windows (PowerShell)

```powershell
# 레포 클론 후 스크립트 실행
git clone https://github.com/LeeKangRyong/lkr-claude-skills.git
cd lkr-claude-skills
.\install.ps1 school-graduation-ppt
```

### 수동 설치

```bash
# 원하는 스킬 폴더를 ~/.claude/skills/ 에 복사
cp -r school-graduation-ppt ~/.claude/skills/
```

### 심볼릭 링크 (개발자용 — 레포 수정이 즉시 반영됨)

```bash
git clone https://github.com/LeeKangRyong/lkr-claude-skills.git
ln -s $(pwd)/lkr-claude-skills/school-graduation-ppt ~/.claude/skills/school-graduation-ppt
```

---

## 사용 방법

설치 후 Claude Code에서 각 스킬의 트리거 조건에 맞게 요청하면 자동으로 로드됩니다.

예시:
```
졸업작품 PPT 만들어줘
- PDF: 졸업작품_계획서.pdf
- GitHub: https://github.com/yourname/yourproject
```

---

## 기여 / 새 스킬 추가

[CONTRIBUTING.md](.github/CONTRIBUTING.md) 참고
