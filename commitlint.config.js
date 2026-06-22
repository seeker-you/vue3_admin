export default {
  // 采用通用 Angular 提交规范
  extends: ["@commitlint/config-conventional"],
  rules: {
    // 类型必填，不可为空
    "type-empty": [2, "never"],
    // 主题描述不能为空
    "subject-empty": [2, "never"],
    // 首字母小写
    "subject-case": [2, "always", "lower-case"],
    // 标题最大长度
    "subject-max-length": [2, "always", 80]
  }
};