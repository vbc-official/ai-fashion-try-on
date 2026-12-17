#!/usr/bin/env bash
set -euo pipefail

SKILL_SLUG="ai-fashion-try-on"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

case "${1:---info}" in
  --info)
    printf 'Skill: %s\n' "${SKILL_SLUG}"
  printf '%s\n' "1. Người dùng gửi ảnh cá nhân và ảnh món đồ (áo, váy, quần, blazer) muốn xem khi mặc lên người sẽ trông như thế nào"
  printf '%s\n' "2. Người dùng phân vân món đồ có hợp dáng người (quả lê, đồng hồ cát, chữ nhật, tam giác ngược) hay tông da (warm/cool/neutral undertone) của mình không"
  printf '%s\n' "3. Người dùng muốn phối thêm phụ kiện/giày/túi từ 1 món đồ sẵn có theo hướng capsule wardrobe (ít món nhưng mặc được nhiều dịp)"
    ;;
  --template)
    python "${SCRIPT_DIR}/run_skill.py" --template "${2:-input-template.json}"
    ;;
  --validate)
    python "${SCRIPT_DIR}/run_skill.py" --validate "${2:?Missing JSON file}"
    ;;
  *)
    echo "Usage: bash scripts/quickstart.sh [--info | --template FILE | --validate FILE]"
    exit 1
    ;;
esac
