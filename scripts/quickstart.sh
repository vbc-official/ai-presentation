#!/usr/bin/env bash
set -euo pipefail

SKILL_SLUG="ai-presentation"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

case "${1:---info}" in
  --info)
    printf 'Skill: %s\n' "${SKILL_SLUG}"
  printf '%s\n' "1. Người dùng muốn chuyển đổi bài tiểu luận, khóa luận, báo cáo kinh doanh, proposal hoặc tài liệu PDF/Word thành deck thuyết trình"
  printf '%s\n' "2. Người dùng cần xây dựng slide pitch deck, báo cáo kết quả quý (QBR), bài giảng đào tạo nội bộ hoặc thuyết trình môn học"
  printf '%s\n' "3. Người dùng có sẵn nội dung nhưng slide bị 'tường chữ' (wall of text), thiếu điểm nhấn thị giác hoặc không biết chọn biểu đồ nào cho số liệu"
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
