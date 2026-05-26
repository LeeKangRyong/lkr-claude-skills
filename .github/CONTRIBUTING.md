# 새 스킬 추가하기

## 스킬 구조

모든 스킬은 레포 루트 바로 아래에 폴더로 위치합니다:

```
lkr-claude-skills/
└── your-skill-name/
    ├── SKILL.md          ← 필수
    ├── evals/
    │   └── evals.json    ← 권장
    └── references/       ← 선택
        └── (도메인별 참고 파일들)
```

## SKILL.md 필수 구조

```markdown
---
name: your-skill-name
description: |
  한 줄 요약.

  ALWAYS trigger when: [트리거 조건]

  Also trigger for: [추가 트리거 키워드]
---

# 스킬 제목

## Inputs
...

## Step 1 — ...
...
```

## 체크리스트

- [ ] 폴더명 = `SKILL.md`의 `name` 필드와 일치
- [ ] `description`에 명확한 트리거 조건 포함
- [ ] `evals/evals.json` 에 최소 1개 테스트 케이스 포함
- [ ] `README.md` 스킬 목록 테이블에 행 추가

## evals.json 형식

```json
{
  "skill_name": "your-skill-name",
  "evals": [
    {
      "id": 1,
      "prompt": "사용자 요청 예시",
      "expected_output": "기대 결과 설명",
      "assertions": [
        { "text": "검증 항목", "passed": null, "evidence": null }
      ]
    }
  ]
}
```
